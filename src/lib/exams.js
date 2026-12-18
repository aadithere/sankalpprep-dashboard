// Exam dates for the countdown card. Only announced dates get a live countdown.
// Dates checked: CBSE 2027 date sheet (released 6 Nov 2026), NTA JEE Main 2027 notice,
// NEET UG 2027 is not announced yet.

export const TRACKS_META = {
  cbse10: { id: 'cbse10', title: 'Class 10 Boards', sub: 'CBSE · Maths, Science, English, SST, AI 417' },
  cbse12: { id: 'cbse12', title: 'Class 12 Boards', sub: 'CBSE 2027 board exams' },
  neet: { id: 'neet', title: 'NEET', sub: 'Medical entrance · 720 marks' },
  jee: { id: 'jee', title: 'JEE', sub: 'Engineering entrance · Main + Advanced' }
};

export const SESSIONS = {
  cbse10: [
    { id: '2026-27', label: '2026-27', sub: 'Boards start 16 Feb 2027' },
    { id: '2027-28', label: '2027-28', sub: 'Date sheet not announced yet' }
  ],
  cbse12: [
    { id: '2026-27', label: '2026-27', sub: 'Boards start 16 Feb 2027' },
    { id: '2027-28', label: '2027-28', sub: 'Date sheet not announced yet' }
  ],
  neet: [
    { id: '2027', label: '2027', sub: 'Exam date not announced yet' },
    { id: '2028', label: '2028', sub: 'Exam date not announced yet' }
  ],
  jee: [
    { id: '2027', label: '2027', sub: 'Session 1 starts 20 Jan 2027' },
    { id: '2028', label: '2028', sub: 'Exam date not announced yet' }
  ]
};

const EXAMS = {
  'cbse10:2026-27': {
    name: 'CBSE Class 10 Boards',
    announced: true,
    start: '2027-02-16',
    end: '2027-03-09',
    note: 'Announced by CBSE. Theory exams: 16 Feb – 9 Mar 2027.'
  },
  'cbse10:2027-28': {
    name: 'CBSE Class 10 Boards',
    announced: false,
    expected: 'February 2028',
    note: 'CBSE has not announced the 2027-28 date sheet yet.'
  },
  'cbse12:2026-27': {
    name: 'CBSE Class 12 Boards',
    announced: true,
    start: '2027-02-16',
    end: '2027-04-09',
    note: 'Announced by CBSE. Theory exams: 16 Feb – 9 Apr 2027.'
  },
  'cbse12:2027-28': {
    name: 'CBSE Class 12 Boards',
    announced: false,
    expected: 'February 2028',
    note: 'CBSE has not announced the 2027-28 date sheet yet.'
  },
  'neet:2027': {
    name: 'NEET UG 2027',
    announced: false,
    expected: 'May 2027',
    note: 'NTA has not announced the NEET UG 2027 exam date yet.'
  },
  'neet:2028': {
    name: 'NEET UG 2028',
    announced: false,
    expected: 'May 2028',
    note: 'NTA has not announced the NEET UG 2028 exam date yet.'
  },
  'jee:2027': {
    name: 'JEE Main 2027',
    announced: true,
    start: '2027-01-20',
    end: '2027-01-28',
    note: 'Session 1: 20–28 Jan 2027. Session 2: 2–7 Apr 2027 (announced by NTA).'
  },
  'jee:2028': {
    name: 'JEE Main 2028',
    announced: false,
    expected: 'January 2028',
    note: 'NTA has not announced the JEE Main 2028 exam date yet.'
  }
};

export function inferTrackId(trackTitle = '') {
  const t = String(trackTitle).toLowerCase();
  if (t.includes('neet')) return 'neet';
  if (t.includes('jee')) return 'jee';
  if (t.includes('class 12')) return 'cbse12';
  return 'cbse10';
}

export function defaultSession(trackId) {
  const list = SESSIONS[trackId] || SESSIONS.cbse10;
  return list[0].id;
}

export function daysUntil(dateIso) {
  const target = new Date(`${dateIso}T00:00:00`);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.ceil((target - today) / 86400000);
}

export function formatExamDate(iso) {
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function getExamInfo(trackId, session) {
  const tid = TRACKS_META[trackId] ? trackId : inferTrackId(trackId ? TRACKS_META[trackId]?.title : '');
  const sid = session || defaultSession(tid);
  const info = EXAMS[`${tid}:${sid}`] || EXAMS[`${tid}:${defaultSession(tid)}`];
  const days = info.announced ? daysUntil(info.start) : null;
  return { ...info, trackId: tid, session: sid, days };
}
