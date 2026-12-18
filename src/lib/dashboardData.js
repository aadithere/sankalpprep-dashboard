import { supabase, isSupabaseConfigured } from './supabase';

export { isSupabaseConfigured };

const fmtShortDate = iso => {
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
};

const fmtLongDate = iso => {
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
};

const fmtMessageTime = iso => {
  const d = new Date(iso);
  const now = new Date();
  const sameDay = d.toDateString() === now.toDateString();
  if (sameDay) return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (d.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
};

const subjectTone = { Mathematics: 'primary', Science: 'tertiary', English: 'success', 'Social Science': 'secondary' };

export async function fetchDashboardData(mock) {
  if (!isSupabaseConfigured || !supabase) return mock;

  const [studentsRes, dppRes, setsRes, mocksRes, scoresRes, doubtsRes, msgsRes, activityRes] =
    await Promise.all([
      supabase.from('students').select('*').limit(1),
      supabase.from('dpp_sets').select('*').order('sort_order'),
      supabase.from('practice_sets').select('*').order('sort_order'),
      supabase.from('mock_tests').select('*').order('taken_on', { ascending: false }),
      supabase.from('mock_subject_scores').select('*'),
      supabase.from('doubts').select('*').order('created_at', { ascending: false }),
      supabase.from('doubt_messages').select('*').order('created_at', { ascending: true }),
      supabase.from('study_activity').select('*')
    ]);

  const firstError = [
    studentsRes,
    dppRes,
    setsRes,
    mocksRes,
    scoresRes,
    doubtsRes,
    msgsRes,
    activityRes
  ].find(r => r.error);
  if (firstError?.error) throw firstError.error;
  if (!studentsRes.data?.length) return mock;

  const s = studentsRes.data[0];
  const student = {
    name: s.name,
    firstName: s.first_name,
    role: s.role,
    initials: s.initials,
    targetExam: s.target_exam,
    targetCollege: s.target_college || '',
    language: s.language || '',
    scholarshipTier: s.scholarship_tier || '',
    cohort: s.cohort || '',
    mentor: s.mentor || '',
    rollNo: s.roll_no || '',
    validTill: s.valid_till || ''
  };

  const study = {
    ...mock.study,
    dpp: (dppRes.data || []).map(d => ({
      id: d.id,
      title: d.title,
      subject: d.subject,
      chapter: d.chapter,
      minutes: d.minutes,
      questions: d.questions,
      difficulty: d.difficulty
    }))
  };

  const explore = {
    ...mock.explore,
    sets: (setsRes.data || []).map(r => ({
      id: r.id,
      title: r.title,
      subtitle: r.subtitle,
      questions: r.questions,
      difficulty: r.difficulty,
      minutes: r.minutes,
      subject: r.subject,
      chapter: r.chapter,
      type: r.question_type,
      tone: r.tone
    }))
  };

  const mocks = mocksRes.data || [];
  const scores = scoresRes.data || [];
  const scoresFor = id => scores.filter(r => r.mock_test_id === id);

  const historyRows = mocks.map(m => ({
    id: m.id,
    name: m.name,
    date: fmtShortDate(m.taken_on),
    pattern: m.pattern,
    score: m.score,
    max: m.max_score,
    accuracy: m.accuracy,
    rank: m.rank
  }));

  const ascending = [...mocks].reverse();
  const scoreSeries = ascending.map(m => ({ label: m.label, score: m.score }));

  const latest = mocks[0];
  const latestScores = scoresFor(latest.id);
  const latestMock = {
    exam: mock.progress.latestMock.exam,
    title: latest.name,
    series: latest.series || mock.progress.latestMock.series,
    status: `Completed ${fmtLongDate(latest.taken_on)}`,
    total: latest.score,
    max: latest.max_score,
    subjects: latestScores.map(r => ({
      label: r.subject,
      value: `${r.score}/${r.max_score}`,
      pct: Math.round((r.score / r.max_score) * 100)
    }))
  };

  const breakdowns = {};
  mocks.forEach(m => {
    const rows = scoresFor(m.id);
    if (rows.length) {
      breakdowns[m.name] = rows.map(r => ({ label: r.subject, score: r.score, max: r.max_score }));
    }
  });

  const avg = Math.round(mocks.reduce((sum, m) => sum + m.score, 0) / Math.max(1, mocks.length));
  const testHistory = {
    ...mock.testHistory,
    tests: historyRows,
    breakdowns: Object.keys(breakdowns).length ? breakdowns : mock.testHistory.breakdowns,
    summary: [
      {
        id: 'avg',
        label: 'Average Score',
        value: avg,
        suffix: `/${latest.max_score}`,
        delta: '+6 pts',
        note: 'vs CBSE Mock 04',
        icon: 'sparkles'
      },
      {
        id: 'rank',
        label: 'Cohort Rank',
        value: latest.rank,
        prefix: '#',
        delta: 'Top 12%',
        note: 'vs 1,240 aspirants',
        icon: 'trophy'
      }
    ],
    activity: Array.from({ length: 12 }, (_, wi) =>
      Array.from({ length: 7 }, (_, di) => {
        const row = (activityRes.data || []).find(a => a.week_index === wi && a.day_index === di);
        return row ? row.level : 0;
      })
    )
  };

  // 12 weeks × 7 days heatmap is directly driven by study_activity rows.
  if (!activityRes.data?.length) testHistory.activity = mock.testHistory.activity;

  const progress = {
    ...mock.progress,
    latestMock,
    scoreSeries: scoreSeries.length ? scoreSeries : mock.progress.scoreSeries,
    subjectMastery: latestScores.length
      ? latestScores.map(r => ({
          label: r.subject,
          pct: Math.round((r.score / r.max_score) * 100),
          tone: subjectTone[r.subject] || 'primary'
        }))
      : mock.progress.subjectMastery,
    stats: mock.progress.stats.map(st => {
      if (st.id === 'score') return { ...st, value: latest.score };
      if (st.id === 'rank') return { ...st, value: latest.rank };
      if (st.id === 'syllabus') return { ...st, value: 74 };
      return st;
    })
  };

  const messages = msgsRes.data || [];
  const threads = (doubtsRes.data || []).map(d => {
    const list = messages.filter(m => m.doubt_id === d.id);
    const last = list[list.length - 1];
    return {
      id: d.id,
      subject: d.subject,
      title: d.title,
      time: last ? fmtMessageTime(last.created_at) : fmtMessageTime(d.created_at),
      unread: 0,
      messages: list.map(m => ({
        from: m.sender,
        text: m.body,
        time: fmtMessageTime(m.created_at)
      }))
    };
  });

  const doubts = {
    mentor: mock.doubts.mentor,
    threads: threads.length ? threads : mock.doubts.threads
  };

  return {
    ...mock,
    student,
    study,
    explore,
    progress,
    testHistory,
    doubts
  };
}
