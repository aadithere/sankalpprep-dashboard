import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  CalendarDays,
  Check,
  Clock,
  Flame,
  GraduationCap,
  Sparkles,
  Target,
  Zap
} from 'lucide-react';
import Mascot from '../components/Mascot';
import { usePrefs } from '../prefs';
import { aiChat, hasKey, parseJsonLoose } from '../lib/ai';
import { buildLocalPlan, repeatRadar } from '../lib/foundationData';
import { SESSIONS, getExamInfo } from '../lib/exams';

const TRACKS = [
  {
    id: 'cbse10',
    title: 'Class 10 Boards',
    sub: 'CBSE Maths, Science, English, SST + AI 417',
    icon: BookOpen,
    color: '#2966ff',
    subjects: ['Mathematics', 'Science', 'English', 'Social Science', 'Hindi', 'AI 417']
  },
  {
    id: 'cbse12',
    title: 'Class 12 Boards',
    sub: 'CBSE 2027 board exams',
    icon: GraduationCap,
    color: '#00aab6',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English']
  },
  {
    id: 'neet',
    title: 'NEET',
    sub: 'Medical entrance · 720 marks',
    icon: Target,
    color: '#217b44',
    subjects: ['Physics', 'Chemistry', 'Botany', 'Zoology']
  },
  {
    id: 'jee',
    title: 'JEE',
    sub: 'Engineering entrance · Main + Advanced',
    icon: Zap,
    color: '#ff8c67',
    subjects: ['Physics', 'Chemistry', 'Mathematics']
  }
];

const MINUTES = [
  { value: 10, label: 'Casual', sub: '10 min a day', xp: 20 },
  { value: 20, label: 'Regular', sub: '20 min a day', xp: 40, badge: 'Most picked' },
  { value: 30, label: 'Serious', sub: '30 min a day', xp: 60 },
  { value: 45, label: 'Intense', sub: '45 min a day', xp: 90 }
];

const LEVELS = [
  { id: 'new', label: 'New to this', sub: 'Start from zero. Easy wins first.' },
  { id: 'basics', label: 'Know the basics', sub: 'Quick revision + practice sets.' },
  { id: 'confident', label: 'Confident', sub: 'Hard questions + full mock papers.' }
];

const GEN_LINES = [
  'Reading your goal, session and subjects…',
  'Picking free CBSE sample papers by Sankalp AI…',
  'Checking last 5 years for repeat questions…',
  'Building your daily plan…'
];

const TOTAL_STEPS = 8; // 0 welcome, 1 name, 2 track, 3 session, 4 subjects, 5 minutes, 6 level, 7 plan

export default function Onboarding() {
  const navigate = useNavigate();
  const { prefs, completeOnboarding } = usePrefs();

  const [step, setStep] = useState(0);
  const [name, setName] = useState(prefs.name || '');
  const [trackId, setTrackId] = useState(prefs.trackId || '');
  const [session, setSession] = useState(prefs.session || '');
  const [picked, setPicked] = useState(prefs.subjects?.length ? prefs.subjects : []);
  const [minutes, setMinutes] = useState(prefs.minutes || 20);
  const [level, setLevel] = useState('');
  const [phase, setPhase] = useState('idle');
  const [genIndex, setGenIndex] = useState(0);
  const [plan, setPlan] = useState(null);
  const [aiNote, setAiNote] = useState('');

  const timers = useRef([]);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      timers.current.forEach(clearInterval);
    };
  }, []);

  const track = TRACKS.find(t => t.id === trackId);
  const sessionOptions = trackId ? SESSIONS[trackId] || [] : [];
  const examInfo = trackId ? getExamInfo(trackId, session || SESSIONS[trackId][0].id) : null;

  const chooseTrack = t => {
    setTrackId(t.id);
    const firstSession = SESSIONS[t.id][0].id;
    setSession(firstSession);
    if (t.id === 'cbse10') setPicked(['Mathematics', 'Science', 'English', 'Social Science', 'AI 417']);
    else setPicked(t.subjects.slice(0, 4));
  };

  const toggleSubject = s => {
    setPicked(prev => (prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]));
  };

  const startPlan = () => {
    setStep(TOTAL_STEPS - 1);
    setPhase('gen');
    setGenIndex(0);
    setPlan(null);
    setAiNote('');

    let idx = 0;

    const buildFinal = async () => {
      const trackObj = TRACKS.find(t => t.id === trackId);
      const levelObj = LEVELS.find(l => l.id === level);
      const base = buildLocalPlan({
        name,
        track: trackObj?.title,
        subjects: picked,
        minutes,
        level: levelObj?.label
      });
      let result = base;

      if (hasKey(prefs.ai)) {
        try {
          const text = await aiChat(prefs.ai, {
            system:
              'You are Sankalp AI, a friendly study coach for Indian CBSE students. Reply with JSON only. No markdown.',
            json: true,
            maxTokens: 700,
            prompt: `Make a short daily study plan. Return JSON: {"title":string,"summary":string,"dailyMinutes":number,"xp":number,"steps":[{"id":string,"title":string,"subject":string,"minutes":number,"xp":number}],"why":[string]}. Student name: ${name || 'Student'}. Track: ${trackObj?.title}. Session: ${session}. Subjects: ${picked.join(', ')}. Daily minutes: ${minutes}. Level: ${levelObj?.label}. Give exactly 4 steps. If the track is Class 10, name CBSE sample papers and repeat topics like AI Project Cycle and Evaluation. Keep sentences short.`
          });
          const parsed = parseJsonLoose(text);
          if (parsed && Array.isArray(parsed.steps) && parsed.steps.length) {
            result = {
              ...base,
              ...parsed,
              dailyMinutes: minutes,
              xp: Number(parsed.xp) || base.xp,
              steps: parsed.steps.slice(0, 5).map((s, i) => ({
                id: s.id || `ai-${i}`,
                title: String(s.title || 'Practice set'),
                subject: String(s.subject || picked[0] || 'Foundation'),
                minutes: Math.max(3, Number(s.minutes) || 8),
                xp: Number(s.xp) || 20,
                done: false
              })),
              why: Array.isArray(parsed.why) && parsed.why.length ? parsed.why.slice(0, 4).map(String) : base.why,
              source: 'ai'
            };
          }
        } catch (err) {
          if (alive.current) setAiNote(err?.message || 'AI is busy. Used the built-in plan.');
        }
      }

      if (!alive.current) return;
      setPlan(result);
      setPhase('ready');
    };

    const timer = setInterval(() => {
      idx += 1;
      if (!alive.current) {
        clearInterval(timer);
        return;
      }
      if (idx >= GEN_LINES.length) {
        clearInterval(timer);
        setGenIndex(GEN_LINES.length);
        buildFinal();
      } else {
        setGenIndex(idx);
      }
    }, 620);
    timers.current.push(timer);
  };

  const back = () => {
    timers.current.forEach(clearInterval);
    timers.current = [];
    setPhase('idle');
    setStep(s => Math.max(0, s - 1));
  };

  const finish = () => {
    completeOnboarding({
      name: name.trim() || 'Student',
      track: track?.title || 'Class 10 Boards',
      trackId: track?.id || 'cbse10',
      session: session || SESSIONS[track?.id || 'cbse10'][0].id,
      subjects: picked.length ? picked : track?.subjects || [],
      minutes,
      level: LEVELS.find(l => l.id === level)?.label || 'Know the basics',
      plan
    });
    const goFoundation = trackId === 'cbse10';
    navigate(goFoundation ? '/foundation' : '/study', { replace: true });
  };

  const skip = () => {
    const basePlan = buildLocalPlan({
      name: 'Student',
      track: 'Class 10 Boards',
      subjects: ['AI 417', 'Mathematics', 'Science'],
      minutes: 20,
      level: 'Know the basics'
    });
    completeOnboarding({
      name: 'Student',
      track: 'Class 10 Boards',
      trackId: 'cbse10',
      session: '2026-27',
      subjects: ['AI 417', 'Mathematics', 'Science'],
      minutes: 20,
      level: 'Know the basics',
      plan: basePlan
    });
    navigate('/study', { replace: true });
  };

  const progress = Math.min(100, Math.round((step / (TOTAL_STEPS - 1)) * 100));

  return (
    <div className="pp-onboard min-h-screen w-full px-5 py-6 sm:px-8">
      <div className="mx-auto flex w-full max-w-[720px] flex-col">
        {/* top bar */}
        <div className="flex items-center gap-4">
          {step > 0 ? (
            <button type="button" onClick={back} aria-label="Go back" className="pp-duo-icon-btn">
              <ArrowLeft size={20} />
            </button>
          ) : (
            <span className="grid h-10 w-10 place-items-center rounded-[14px] bg-primary font-display text-[20px] font-extrabold text-on-primary">
              S
            </span>
          )}
          <div className="h-4 flex-1 overflow-hidden rounded-full bg-surface-2" aria-hidden="true">
            <div
              className="h-full rounded-full bg-primary transition-[width] duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          {step < TOTAL_STEPS - 1 && (
            <button
              type="button"
              onClick={skip}
              className="pp-focus rounded-full px-3 py-1.5 text-[13px] font-bold text-ink-3 hover:text-ink"
            >
              Skip
            </button>
          )}
        </div>

        <div className="mt-8 flex-1">
          {/* Step 0: welcome */}
          {step === 0 && (
            <div className="pp-onboard-step text-center">
              <div className="pp-mascot-bob mx-auto w-fit">
                <Mascot size={168} />
              </div>
              <p className="pp-eyebrow mt-4">Sankalp AI · your personal coach</p>
              <h1 className="mt-3 text-[36px] font-extrabold leading-[1.05] text-ink sm:text-[46px]">
                Learn with AI.
                <br />
                <span className="text-primary">No staff. No waiting.</span>
              </h1>
              <p className="mx-auto mt-4 max-w-[500px] text-[15.5px] leading-relaxed text-ink-2">
                I set your daily plan, pick the best free sample papers and explain every doubt in
                seconds. Answer 5 quick questions and I will build your path.
              </p>
              <div className="pp-onboard-chips">
                <span><Check size={14} /> CBSE sample papers</span>
                <span><Check size={14} /> Oswaal · Next Toppers · PW</span>
                <span><Check size={14} /> Class 10 with AI 417</span>
              </div>
              <button type="button" onClick={() => setStep(1)} className="pp-duo-btn is-primary mt-8 w-full max-w-[360px]">
                Let&apos;s go <ArrowRight size={19} />
              </button>
            </div>
          )}

          {/* Step 1: name */}
          {step === 1 && (
            <div className="pp-onboard-step">
              <div className="mb-5 flex items-end gap-3">
                <Mascot size={92} className="shrink-0" />
                <div className="pp-speech mb-2">Hi! What should I call you?</div>
              </div>
              <h1 className="text-[28px] font-extrabold leading-tight text-ink sm:text-[34px]">
                What is your name?
              </h1>
              <p className="mt-2 text-[14.5px] text-ink-2">Your AI coach uses it to cheer you on.</p>
              <input
                autoFocus
                value={name}
                onChange={e => setName(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && name.trim().length >= 2) setStep(2);
                }}
                placeholder="e.g. Rahul"
                maxLength={30}
                aria-label="Your name"
                className="pp-focus mt-7 h-[58px] w-full rounded-2xl border-2 border-line bg-surface px-5 text-[18px] font-semibold text-ink placeholder:text-ink-3"
              />
              <button
                type="button"
                disabled={name.trim().length < 2}
                onClick={() => setStep(2)}
                className="pp-duo-btn is-primary mt-7 w-full"
              >
                Continue <ArrowRight size={19} />
              </button>
            </div>
          )}

          {/* Step 2: track */}
          {step === 2 && (
            <div className="pp-onboard-step">
              <h1 className="text-[28px] font-extrabold leading-tight text-ink sm:text-[34px]">
                What are you preparing for?
              </h1>
              <p className="mt-2 text-[14.5px] text-ink-2">
                Pick one. Sankalp AI changes papers, lessons and the exam countdown to match.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                {TRACKS.map(t => {
                  const Icon = t.icon;
                  const active = trackId === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => chooseTrack(t)}
                      aria-pressed={active}
                      className={`pp-duo-opt ${active ? 'is-selected' : ''}`}
                    >
                      <span
                        className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white"
                        style={{ background: t.color }}
                      >
                        <Icon size={22} />
                      </span>
                      <span className="min-w-0 flex-1 text-left">
                        <span className="block text-[16px] font-extrabold text-ink">{t.title}</span>
                        <span className="mt-0.5 block text-[12.5px] text-ink-2">{t.sub}</span>
                      </span>
                      {active && (
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary text-on-primary">
                          <Check size={16} strokeWidth={3} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 flex items-start gap-3 rounded-2xl border border-line bg-surface p-4 text-[13px] leading-relaxed text-ink-2">
                <Brain size={18} className="mt-0.5 shrink-0 text-primary" />
                <p>
                  <span className="font-bold text-ink">AI 417</span> is part of Class 10 Boards here. Pick it in the
                  next steps to get the CBSE AI sample papers, repeat topics and quizzes.
                </p>
              </div>
              <button
                type="button"
                disabled={!trackId}
                onClick={() => setStep(3)}
                className="pp-duo-btn is-primary mt-7 w-full"
              >
                Continue <ArrowRight size={19} />
              </button>
            </div>
          )}

          {/* Step 3: session */}
          {step === 3 && (
            <div className="pp-onboard-step">
              <div className="mb-4 flex items-center gap-2 text-[13px] font-bold text-ink-2">
                <CalendarDays size={16} className="text-primary" /> Exam session
              </div>
              <h1 className="text-[28px] font-extrabold leading-tight text-ink sm:text-[34px]">
                Which session are you in?
              </h1>
              <p className="mt-2 text-[14.5px] text-ink-2">
                I show the exam countdown from the official announced date.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                {sessionOptions.map(s => {
                  const active = session === s.id;
                  const info = getExamInfo(trackId, s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSession(s.id)}
                      aria-pressed={active}
                      className={`pp-duo-opt ${active ? 'is-selected' : ''}`}
                    >
                      <span className="min-w-0 flex-1 text-left">
                        <span className="block text-[16px] font-extrabold text-ink">
                          {info.name} · {s.label}
                        </span>
                        <span className="mt-0.5 block text-[12.5px] text-ink-2">
                          {info.announced
                            ? `Announced: starts ${new Date(`${info.start}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`
                            : `Not announced yet · expected ${info.expected}`}
                        </span>
                      </span>
                      {active && (
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary text-on-primary">
                          <Check size={16} strokeWidth={3} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              {examInfo && (
                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-line bg-surface p-4 text-[12.5px] leading-relaxed text-ink-2">
                  <CalendarDays size={17} className="mt-0.5 shrink-0 text-primary" />
                  <p>
                    {examInfo.announced ? (
                      <>
                        <span className="font-bold text-ink">{examInfo.days} days</span> to {examInfo.name}.{' '}
                        {examInfo.note}
                      </>
                    ) : (
                      <>
                        <span className="font-bold text-ink">{examInfo.name}</span>: {examInfo.note}
                      </>
                    )}
                  </p>
                </div>
              )}
              <button
                type="button"
                disabled={!session}
                onClick={() => setStep(4)}
                className="pp-duo-btn is-primary mt-7 w-full"
              >
                Continue <ArrowRight size={19} />
              </button>
            </div>
          )}

          {/* Step 4: subjects */}
          {step === 4 && (
            <div className="pp-onboard-step">
              <h1 className="text-[28px] font-extrabold leading-tight text-ink sm:text-[34px]">
                Which subjects should I focus on?
              </h1>
              <p className="mt-2 text-[14.5px] text-ink-2">
                Pick as many as you like for {track?.title}. Tap again to remove.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {(track?.subjects || []).map(s => {
                  const active = picked.includes(s);
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => toggleSubject(s)}
                      aria-pressed={active}
                      className={`pp-duo-chip ${active ? 'is-selected' : ''}`}
                    >
                      {active && <Check size={15} strokeWidth={3} />}
                      {s === 'AI 417' ? 'Artificial Intelligence (417)' : s}
                    </button>
                  );
                })}
              </div>
              {picked.includes('AI 417') && (
                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-line bg-surface p-4 text-[13px] text-ink-2">
                  <Brain size={18} className="mt-0.5 shrink-0 text-primary" />
                  <p>
                    <span className="font-bold text-ink">AI 417 (Class 10)</span> is a CBSE skill subject. I auto-pick
                    the latest CBSE sample paper, Oswaal, Next Toppers and PW papers, repeated topics from the last
                    5 years and repeat-question quizzes.
                  </p>
                </div>
              )}
              <button
                type="button"
                disabled={!picked.length}
                onClick={() => setStep(5)}
                className="pp-duo-btn is-primary mt-7 w-full"
              >
                Continue <ArrowRight size={19} />
              </button>
            </div>
          )}

          {/* Step 5: daily minutes */}
          {step === 5 && (
            <div className="pp-onboard-step">
              <div className="mb-4 flex items-center gap-2 text-[13px] font-bold text-ink-2">
                <Clock size={16} className="text-primary" /> Daily goal
              </div>
              <h1 className="text-[28px] font-extrabold leading-tight text-ink sm:text-[34px]">
                How much time can you give each day?
              </h1>
              <p className="mt-2 text-[14.5px] text-ink-2">Short and daily beats long and rare. You can change it later.</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {MINUTES.map(m => {
                  const active = minutes === m.value;
                  return (
                    <button
                      key={m.value}
                      type="button"
                      onClick={() => setMinutes(m.value)}
                      aria-pressed={active}
                      className={`pp-duo-opt relative ${active ? 'is-selected' : ''}`}
                    >
                      <span className="min-w-0 flex-1 text-left">
                        <span className="flex items-center gap-2 text-[16px] font-extrabold text-ink">
                          {m.label}
                          {m.badge && (
                            <span className="rounded-full bg-secondary-soft px-2 py-0.5 text-[10.5px] font-bold text-on-secondary-soft">
                              {m.badge}
                            </span>
                          )}
                        </span>
                        <span className="mt-0.5 block text-[12.5px] text-ink-2">{m.sub}</span>
                      </span>
                      <span className="flex items-center gap-1 text-[12px] font-bold text-warning">
                        <Flame size={14} /> +{m.xp} XP
                      </span>
                    </button>
                  );
                })}
              </div>
              <button type="button" onClick={() => setStep(6)} className="pp-duo-btn is-primary mt-7 w-full">
                Continue <ArrowRight size={19} />
              </button>
            </div>
          )}

          {/* Step 6: level */}
          {step === 6 && (
            <div className="pp-onboard-step">
              <h1 className="text-[28px] font-extrabold leading-tight text-ink sm:text-[34px]">
                How do you feel about {track?.title}?
              </h1>
              <p className="mt-2 text-[14.5px] text-ink-2">I set the difficulty of the first lessons from this.</p>
              <div className="mt-6 flex flex-col gap-3">
                {LEVELS.map(l => {
                  const active = level === l.id;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setLevel(l.id)}
                      aria-pressed={active}
                      className={`pp-duo-opt ${active ? 'is-selected' : ''}`}
                    >
                      <span className="min-w-0 flex-1 text-left">
                        <span className="block text-[16px] font-extrabold text-ink">{l.label}</span>
                        <span className="mt-0.5 block text-[12.5px] text-ink-2">{l.sub}</span>
                      </span>
                      {active && (
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary text-on-primary">
                          <Check size={16} strokeWidth={3} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                disabled={!level}
                onClick={startPlan}
                className="pp-duo-btn is-success mt-7 w-full"
              >
                <Sparkles size={18} /> Build my AI plan
              </button>
            </div>
          )}

          {step === TOTAL_STEPS - 1 && phase === 'gen' && (
            <div className="pp-onboard-step text-center">
              <div className="pp-mascot-bob mx-auto w-fit">
                <Mascot size={132} />
              </div>
              <h1 className="mt-4 text-[26px] font-extrabold text-ink sm:text-[32px]">Sankalp AI is building your path…</h1>
              <div className="mx-auto mt-7 flex max-w-[440px] flex-col gap-2.5 text-left">
                {GEN_LINES.map((line, i) => {
                  const done = genIndex > i;
                  const current = genIndex === i;
                  return (
                    <div
                      key={line}
                      className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-[14px] transition-colors ${
                        done || current ? 'border-primary/40 bg-surface font-semibold text-ink' : 'border-line-2 bg-surface/50 text-ink-3'
                      }`}
                    >
                      <span
                        className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${
                          done ? 'bg-success text-white' : current ? 'bg-primary-soft text-primary' : 'bg-surface-2 text-ink-3'
                        }`}
                      >
                        {done ? <Check size={14} strokeWidth={3} /> : <span className={current ? 'pp-dot-pulse' : ''}>•</span>}
                      </span>
                      {line}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {step === TOTAL_STEPS - 1 && phase === 'ready' && plan && (
            <div className="pp-onboard-step">
              <div className="flex items-center gap-4">
                <Mascot size={96} className="shrink-0" />
                <div>
                  <p className="pp-eyebrow">Your plan is ready</p>
                  <h1 className="mt-1 text-[26px] font-extrabold leading-tight text-ink sm:text-[32px]">{plan.title}</h1>
                </div>
              </div>
              <p className="mt-3 text-[14.5px] leading-relaxed text-ink-2">{plan.summary}</p>

              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="pp-plan-stat">
                  <Clock size={16} className="text-primary" />
                  <p className="pp-display-num mt-1 text-[22px] font-bold text-ink">{plan.dailyMinutes} min</p>
                  <p className="text-[11.5px] text-ink-3">Daily goal</p>
                </div>
                <div className="pp-plan-stat">
                  <Flame size={16} className="text-warning" />
                  <p className="pp-display-num mt-1 text-[22px] font-bold text-ink">{plan.xp} XP</p>
                  <p className="text-[11.5px] text-ink-3">Daily XP</p>
                </div>
                <div className="pp-plan-stat">
                  <Sparkles size={16} className="text-tertiary" />
                  <p className="pp-display-num mt-1 text-[22px] font-bold text-ink">
                    {plan.source === 'ai' ? 'Live AI' : 'Smart'}
                  </p>
                  <p className="text-[11.5px] text-ink-3">Plan engine</p>
                </div>
              </div>

              <div className="mt-5 rounded-[20px] border border-line bg-surface p-5">
                <p className="text-[12px] font-bold uppercase tracking-wider text-ink-3">Today · Step 1</p>
                <ul className="mt-3 flex flex-col gap-3">
                  {plan.steps.map((s, i) => (
                    <li key={s.id || i} className="flex items-center gap-3">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary-soft text-[12px] font-bold text-on-primary-soft">
                        {i + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[14px] font-bold text-ink">{s.title}</p>
                        <p className="text-[12px] text-ink-2">
                          {s.subject} · {s.minutes} min · +{s.xp} XP
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {plan.why.map(w => (
                  <span key={w} className="rounded-full bg-surface-2 px-3 py-1.5 text-[12px] font-medium text-ink-2">
                    {w}
                  </span>
                ))}
              </div>

              {aiNote && (
                <p className="mt-4 rounded-2xl bg-warning-soft px-4 py-3 text-[12.5px] font-medium text-warning">
                  {aiNote}
                </p>
              )}

              <button type="button" onClick={finish} className="pp-duo-btn is-success mt-7 w-full">
                Start learning · +50 XP <ArrowRight size={19} />
              </button>
              <button type="button" onClick={back} className="pp-duo-btn is-ghost mt-2 w-full">
                Change my answers
              </button>
            </div>
          )}
        </div>

        <p className="mt-8 text-center text-[12px] text-ink-3">
          Repeat topics ready for AI 417: {repeatRadar.length} · AI powered
        </p>
      </div>
    </div>
  );
}
