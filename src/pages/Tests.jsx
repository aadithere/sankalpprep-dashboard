import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileCheck2,
  FileText,
  Flame,
  ListChecks,
  Loader2,
  PenLine,
  RotateCcw,
  ScanText,
  Sparkles,
  Target,
  Timer,
  Trophy,
  X
} from 'lucide-react';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import ShinyText from '../components/reactbits/ShinyText';
import BlurText from '../components/reactbits/BlurText';
import TiltedCard from '../components/reactbits/TiltedCard';
import ClickSpark from '../components/reactbits/ClickSpark';
import StarBorder from '../components/reactbits/StarBorder';
import CountUp from '../components/CountUp';
import { usePrefs } from '../prefs';
import { getSubject, gradeObjectivePaper, gradeSubjectivePaper, sectionTones, testSubjects } from '../lib/testSubjects';
import { scanAnswerImage } from '../lib/ocr';
import { Badge, Card, IconTile, PageHeader, ProgressBar, SectionHead } from '../components/ui';

const ATTEMPTS_KEY = 'pp-test-attempts-v1';
const KEYS = ['A', 'B', 'C', 'D'];

function formatTime(total) {
  const s = Math.max(0, total);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(sec).padStart(2, '0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

function loadAttempts() {
  try {
    const raw = localStorage.getItem(ATTEMPTS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function wordCount(text) {
  return String(text || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export default function Tests() {
  const { prefs, addXp } = usePrefs();
  const [view, setView] = useState('home');
  const [attempts, setAttempts] = useState(loadAttempts);
  const [subjectId, setSubjectId] = useState(testSubjects[0].id);
  const paper = getSubject(subjectId);
  const objectiveQuestions = paper.objectiveQuestions;
  const subjectiveQuestions = paper.subjectiveQuestions;
  const subjectiveSections = paper.subjectiveSections;

  // Objective test state
  const [objIndex, setObjIndex] = useState(0);
  const [objAnswers, setObjAnswers] = useState(() => Array(paper.objectiveQuestions.length).fill(-1));
  const [objTime, setObjTime] = useState(paper.objectiveMinutes * 60);
  const [objResult, setObjResult] = useState(null);
  const [objXp, setObjXp] = useState(0);
  const objAnswersRef = useRef(objAnswers);
  objAnswersRef.current = objAnswers;

  // Subjective test state
  const [subAnswers, setSubAnswers] = useState({});
  const [subTime, setSubTime] = useState(paper.subjectiveMinutes * 60);
  const [subResult, setSubResult] = useState(null);
  const [subXp, setSubXp] = useState(0);
  const [ocr, setOcr] = useState({});
  const [previews, setPreviews] = useState({});
  const subAnswersRef = useRef(subAnswers);
  subAnswersRef.current = subAnswers;

  const saveAttempt = attempt => {
    setAttempts(prev => {
      const next = [attempt, ...prev].slice(0, 10);
      try {
        localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(next));
      } catch {
        /* storage is optional */
      }
      return next;
    });
  };

  const startObjective = () => {
    setObjIndex(0);
    setObjAnswers(Array(objectiveQuestions.length).fill(-1));
    setObjTime(paper.objectiveMinutes * 60);
    setObjResult(null);
    setObjXp(0);
    setView('objective');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const finishObjective = () => {
    if (objResult) return;
    const result = gradeObjectivePaper(objectiveQuestions, objAnswersRef.current);
    const xp = result.correct * 2 + (result.percent >= 70 ? 20 : 0);
    setObjResult(result);
    setObjXp(xp);
    if (xp) addXp(xp);
    saveAttempt({
      type: 'objective',
      label: `${paper.short} · Objective test`,
      score: result.score,
      max: result.max,
      percent: result.percent,
      at: new Date().toISOString()
    });
    setView('objectiveResult');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (view !== 'objective' || objResult) return undefined;
    const id = setInterval(() => {
      setObjTime(t => {
        if (t <= 1) {
          clearInterval(id);
          finishObjective();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, objResult]);

  const startSubjective = () => {
    setSubAnswers({});
    setSubTime(paper.subjectiveMinutes * 60);
    setSubResult(null);
    setSubXp(0);
    setOcr({});
    setPreviews({});
    setView('subjective');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const finishSubjective = () => {
    if (subResult) return;
    const result = gradeSubjectivePaper(subjectiveSections, subjectiveQuestions, subAnswersRef.current);
    const xp = Math.round(result.score);
    setSubResult(result);
    setSubXp(xp);
    if (xp) addXp(xp);
    saveAttempt({
      type: 'subjective',
      label: `${paper.short} · Written test`,
      score: result.score,
      max: result.max,
      percent: result.percent,
      at: new Date().toISOString()
    });
    setView('subjectiveResult');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (view !== 'subjective' || subResult) return undefined;
    const id = setInterval(() => {
      setSubTime(t => {
        if (t <= 1) {
          clearInterval(id);
          finishSubjective();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, subResult]);

  const handleScan = async (qid, file) => {
    if (!file) return;
    setOcr(prev => ({ ...prev, [qid]: { busy: true, progress: 4, error: '' } }));
    try {
      const text = await scanAnswerImage(file, p =>
        setOcr(prev => ({ ...prev, [qid]: { ...prev[qid], busy: true, progress: p } }))
      );
      setPreviews(prev => ({ ...prev, [qid]: URL.createObjectURL(file) }));
      setSubAnswers(prev => {
        const cur = prev[qid] || '';
        const joined = cur.trim() ? `${cur.trim()}\n${text}` : text;
        return { ...prev, [qid]: joined };
      });
      setOcr(prev => ({
        ...prev,
        [qid]: {
          busy: false,
          progress: 100,
          error: text ? '' : 'No text found. Write darker, hold the phone steady and try again.'
        }
      }));
    } catch (err) {
      setOcr(prev => ({
        ...prev,
        [qid]: { busy: false, progress: 0, error: err?.message || 'Could not read the image. Try again.' }
      }));
    }
  };

  const answeredObjective = objAnswers.filter(a => a >= 0).length;
  const answeredSubjective = subjectiveQuestions.filter(q => (subAnswers[q.id] || '').trim()).length;

  const header = (
    <AnimatedContent trigger="mount" distance={16} duration={0.55}>
      <PageHeader
        eyebrow={`CBSE Class 10 · ${paper.label}`}
        title="Test Centre"
        desc="Objective and written tests built from the official CBSE Class 10 sample papers, with answers from the marking scheme."
      >
        <Badge tone="warning">
          <Flame size={13} /> {Number(prefs.xp || 0)} XP
        </Badge>
      </PageHeader>
    </AnimatedContent>
  );

  return (
    <ClickSpark sparkColor="#2966ff" sparkSize={10} sparkRadius={26} sparkCount={8} className="pp-test-root">
      {view === 'home' && (
        <>
          {header}

          {/* Subject picker */}
          <AnimatedContent trigger="mount" distance={16} duration={0.55} delay={0.04}>
            <div className="mb-6 rounded-[22px] border border-line bg-surface p-2" role="tablist" aria-label="Choose subject">
              <div className="flex flex-wrap gap-1.5">
                {testSubjects.map(s => {
                  const on = s.id === paper.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      onClick={() => setSubjectId(s.id)}
                      className={`pp-focus inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-2xl px-4 py-2.5 text-[13.5px] font-bold transition-colors sm:flex-none ${
                        on ? 'bg-primary text-on-primary' : 'text-ink-2 hover:bg-surface-2 hover:text-ink'
                      }`}
                    >
                      {s.name}
                      <span className={`text-[11px] font-semibold ${on ? 'opacity-75' : 'text-ink-3'}`}>{s.code}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </AnimatedContent>

          {/* Hero */}
          <AnimatedContent trigger="mount" distance={18} duration={0.6}>
            <section className="pp-test-hero relative overflow-hidden rounded-[26px] p-7 text-white sm:p-9">
              <span className="pp-test-orb pp-test-orb-a" aria-hidden="true" />
              <span className="pp-test-orb pp-test-orb-b" aria-hidden="true" />
              <div className="relative z-10 max-w-[700px]">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white/85">
                  <ShinyText
                    text={`Official ${paper.papers.join(' + ')} · ${paper.name}`}
                    color="#cfe4ff"
                    shineColor="#ffffff"
                    speed={3}
                  />
                </p>
                <h2 className="mt-3 font-display text-[32px] font-extrabold leading-[1.08] tracking-tight sm:text-[44px]">
                  <BlurText text="Practice the real paper." delay={80} duration={0.7} trigger="load" />
                </h2>
                <p className="mt-3 max-w-[560px] text-[14.5px] leading-relaxed text-white/85">
                  Every question comes from a real CBSE sample paper. Check your answers against the official marking
                  scheme key points. Type your answers or scan your handwritten pages.
                </p>
                <div className="mt-5 flex flex-wrap gap-2 text-[12px] font-semibold">
                  <span className="pp-test-chip">20-question objective test</span>
                  <span className="pp-test-chip">60-mark board pattern test</span>
                  <span className="pp-test-chip">Type or scan answers</span>
                  <span className="pp-test-chip">Marking scheme feedback</span>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <StarBorder
                    as="button"
                    type="button"
                    theme="dark"
                    color="#ffe6a3"
                    trailColor="#ffd166"
                    backgroundColor="rgba(255,255,255,0.95)"
                    textColor="#123a7a"
                    borderColor="rgba(255,255,255,0.35)"
                    radius={999}
                    onClick={startObjective}
                  >
                    <ListChecks size={16} /> Start objective test
                  </StarBorder>
                  <StarBorder
                    as="button"
                    type="button"
                    theme="dark"
                    color="#ffffff"
                    trailColor="#8be8ff"
                    backgroundColor="rgba(255,255,255,0.12)"
                    textColor="#ffffff"
                    borderColor="rgba(255,255,255,0.3)"
                    radius={999}
                    onClick={startSubjective}
                  >
                    <PenLine size={16} /> Start 60-mark test
                  </StarBorder>
                </div>
              </div>
            </section>
          </AnimatedContent>

          {/* Test cards */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <AnimatedContent trigger="mount" distance={20} duration={0.6} delay={0.08}>
              <TiltedCard
                containerWidth="100%"
                containerHeight="452px"
                imageWidth="100%"
                imageHeight="452px"
                radius={28}
                rotateAmplitude={7}
                scaleOnHover={1.02}
                glare={0.35}
                shadow={0.25}
                className="pp-test-tilt"
                onClick={startObjective}
              >
                <div className="pp-test-face">
                  <span className="pp-test-face-glow pp-test-face-glow-blue" aria-hidden="true" />
                  <div className="relative z-10 flex h-full flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <IconTile tone="primary">
                        <ListChecks size={24} />
                      </IconTile>
                      <Badge tone="primary">20 questions · 20 marks</Badge>
                    </div>
                    <h3 className="mt-6 font-display text-[30px] font-extrabold leading-tight text-ink lg:text-[34px]">
                      Objective Test
                    </h3>
                    <p className="mt-2.5 max-w-[520px] text-[15px] leading-relaxed text-ink-2 lg:text-[16px]">
                      {objectiveQuestions.length} real CBSE objective questions for {paper.label} (
                      {paper.papers.join(' and ')}). One mark each, no negative marking.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2.5 text-[13.5px] font-semibold text-ink-2">
                      <span className="inline-flex items-center gap-2">
                        <Timer size={16} className="text-primary" /> 20 minutes
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-success" /> Auto-checked
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <Sparkles size={16} className="text-warning" /> +2 XP per correct answer
                      </span>
                    </div>
                    <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                      <span className="min-w-0 text-[13.5px] font-semibold text-ink-3">Instant score + answer key</span>
                      <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-primary px-6 py-3 text-[15px] font-bold text-on-primary">
                        Start test <ArrowRight size={17} />
                      </span>
                    </div>
                  </div>
                </div>
              </TiltedCard>
            </AnimatedContent>

            <AnimatedContent trigger="mount" distance={20} duration={0.6} delay={0.14}>
              <TiltedCard
                containerWidth="100%"
                containerHeight="452px"
                imageWidth="100%"
                imageHeight="452px"
                radius={28}
                rotateAmplitude={7}
                scaleOnHover={1.02}
                glare={0.35}
                shadow={0.25}
                className="pp-test-tilt"
                onClick={startSubjective}
              >
                <div className="pp-test-face">
                  <span className="pp-test-face-glow pp-test-face-glow-violet" aria-hidden="true" />
                  <div className="relative z-10 flex h-full flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <IconTile tone="tertiary">
                        <PenLine size={24} />
                      </IconTile>
                      <Badge tone="tertiary">60 marks · {subjectiveQuestions.length} questions</Badge>
                    </div>
                    <h3 className="mt-6 font-display text-[30px] font-extrabold leading-tight text-ink lg:text-[34px]">
                      Board Pattern Test
                    </h3>
                    <p className="mt-2.5 max-w-[540px] text-[15px] leading-relaxed text-ink-2 lg:text-[16px]">
                      Full written paper from the CBSE sample paper for {paper.label}. Type your answer or scan your
                      handwritten page.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2.5 text-[13.5px] font-semibold text-ink-2">
                      <span className="inline-flex items-center gap-2">
                        <Timer size={16} className="text-tertiary" /> 2 h 30 min
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <ScanText size={16} className="text-success" /> Scan image to text
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <FileCheck2 size={16} className="text-warning" /> Marking scheme check
                      </span>
                    </div>
                    <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                      <span className="min-w-0 text-[13.5px] font-semibold text-ink-3">Type or scan · edit before submit</span>
                      <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-6 py-3 text-[15px] font-bold text-bg">
                        Start test <ArrowRight size={17} />
                      </span>
                    </div>
                  </div>
                </div>
              </TiltedCard>
            </AnimatedContent>
          </div>

          {/* Source note + recent attempts */}
          <div className="mt-6 grid gap-5 lg:grid-cols-12">
            <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.2} className="lg:col-span-7">
              <Card className="h-full p-6">
                <SectionHead
                  title="Where the questions come from"
                  desc={`Real CBSE Class 10 ${paper.label} sample papers and marking schemes.`}
                  action={<Badge tone="success">Official source</Badge>}
                />
                <ul className="flex flex-col gap-3 text-[13px] leading-relaxed text-ink-2">
                  {paper.papers.map((p, i) => (
                    <li key={p} className="flex gap-2.5">
                      <Target size={15} className={`mt-0.5 shrink-0 ${i === 0 ? 'text-primary' : 'text-tertiary'}`} />
                      <span>
                        <strong className="font-semibold text-ink">{p}:</strong> CBSE sample question paper and marking
                        scheme for {paper.label} (Class X).
                      </span>
                    </li>
                  ))}
                  <li className="flex gap-2.5">
                    <Check size={15} className="mt-0.5 shrink-0 text-success" />
                    <span>
                      Written answers are scored on the marking scheme key points (half marks included). Scanned
                      answers use on-device text recognition; edit the text if a word is misread.
                    </span>
                  </li>
                </ul>
              </Card>
            </AnimatedContent>

            <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.26} className="lg:col-span-5">
              <Card className="h-full p-6">
                <SectionHead title="Your recent attempts" desc="Saved on this device." />
                {attempts.length === 0 ? (
                  <div className="flex items-center gap-3 rounded-2xl bg-surface-2 px-4 py-4 text-[13px] text-ink-2">
                    <IconTile tone="neutral" className="!h-9 !w-9 !rounded-xl">
                      <FileText size={16} />
                    </IconTile>
                    No tests yet. Start with the objective test.
                  </div>
                ) : (
                  <ul className="flex flex-col gap-2.5">
                    {attempts.slice(0, 4).map((a, i) => (
                      <li
                        key={`${a.at}-${i}`}
                        className="flex items-center justify-between gap-3 rounded-2xl bg-surface-2 px-4 py-3"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-bold text-ink">{a.label}</p>
                          <p className="mt-0.5 text-[11.5px] text-ink-3">
                            {new Date(a.at).toLocaleDateString('en-GB', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-surface px-3 py-1 text-[12.5px] font-bold text-ink">
                          {a.score}/{a.max}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </AnimatedContent>
          </div>
        </>
      )}

      {view === 'objective' && (
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setView('home')}
              className="pp-focus inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink-2 hover:text-primary"
            >
              <ArrowLeft size={15} /> Back to Test Centre
            </button>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5 text-[12.5px] font-bold text-ink">
                <ListChecks size={14} className="text-primary" /> {answeredObjective}/{objectiveQuestions.length}{' '}
                answered
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-bold ${
                  objTime <= 120 ? 'bg-danger-soft text-danger' : 'bg-surface-2 text-ink'
                }`}
              >
                <Clock size={14} /> {formatTime(objTime)}
              </span>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {(() => {
                const q = objectiveQuestions[objIndex];
                const selected = objAnswers[objIndex];
                return (
                  <Card className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <Badge tone="primary">{q.topic}</Badge>
                      <span className="text-[12.5px] font-semibold text-ink-2">
                        Question {objIndex + 1} of {objectiveQuestions.length}
                      </span>
                      <span className="ml-auto text-[12px] font-semibold text-ink-3">1 mark · no negative marking</span>
                    </div>
                    <div className="mt-4">
                      <ProgressBar value={objIndex + 1} max={objectiveQuestions.length} />
                    </div>
                    <h2 className="mt-6 whitespace-pre-line text-[19px] font-bold leading-snug text-ink sm:text-[22px]">
                      {q.q}
                    </h2>
                    <div className="mt-6 grid gap-3" role="group" aria-label="Options">
                      {q.options.map((opt, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() =>
                            setObjAnswers(prev => {
                              const next = [...prev];
                              next[objIndex] = i;
                              return next;
                            })
                          }
                          aria-pressed={selected === i}
                          className={`pp-focus pp-test-option ${selected === i ? 'is-selected' : ''}`}
                        >
                          <span className="pp-quiz-key">{KEYS[i]}</span>
                          <span className="flex-1 text-left">{opt}</span>
                          {selected === i && <Check size={17} className="shrink-0 text-primary" />}
                        </button>
                      ))}
                    </div>
                    <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setObjIndex(i => Math.max(0, i - 1))}
                        disabled={objIndex === 0}
                        className="pp-focus inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-[13px] font-bold text-ink disabled:opacity-40"
                      >
                        <ChevronLeft size={16} /> Previous
                      </button>
                      <span className="text-[12px] text-ink-3">{q.source}</span>
                      {objIndex < objectiveQuestions.length - 1 ? (
                        <button
                          type="button"
                          onClick={() => setObjIndex(i => Math.min(objectiveQuestions.length - 1, i + 1))}
                          className="pp-focus inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-primary px-5 py-2 text-[13px] font-bold text-on-primary"
                        >
                          Next <ChevronRight size={16} />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={finishObjective}
                          className="pp-focus inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-success px-5 py-2 text-[13px] font-bold text-white"
                        >
                          Submit test <Check size={16} />
                        </button>
                      )}
                    </div>
                  </Card>
                );
              })()}
            </div>

            <div className="lg:col-span-4">
              <Card className="p-6">
                <SectionHead title="Question palette" desc="Tap a number to jump." />
                <div className="grid grid-cols-5 gap-2">
                  {objectiveQuestions.map((q, i) => {
                    const answered = objAnswers[i] >= 0;
                    const current = i === objIndex;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setObjIndex(i)}
                        aria-label={`Question ${i + 1}${answered ? ' answered' : ' not answered'}`}
                        aria-current={current ? 'step' : undefined}
                        className={`pp-focus pp-test-palette ${answered ? 'is-answered' : ''} ${current ? 'is-current' : ''}`}
                      >
                        {i + 1}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-4 flex flex-wrap gap-3 text-[11.5px] text-ink-3">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-primary" /> Answered
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-surface-2" /> Not answered
                  </span>
                </div>
                <div className="mt-5 rounded-2xl bg-surface-2 px-4 py-3 text-[12.5px] leading-relaxed text-ink-2">
                  You can change an answer any time before you submit. The test submits itself when the timer reaches
                  zero.
                </div>
                <button type="button" onClick={finishObjective} className="pp-duo-btn is-primary mt-4 w-full">
                  Submit test <ArrowRight size={17} />
                </button>
              </Card>
            </div>
          </div>
        </div>
      )}

      {view === 'objectiveResult' && objResult && (
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setView('home')}
              className="pp-focus inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink-2 hover:text-primary"
            >
              <ArrowLeft size={15} /> Back to Test Centre
            </button>
            <Badge tone="warning">
              <Flame size={13} /> {Number(prefs.xp || 0)} XP
            </Badge>
          </div>

          <Card className="p-7 text-center sm:p-10">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-primary-soft text-on-primary-soft">
              <Trophy size={28} />
            </div>
            <p className="pp-eyebrow mt-5">{paper.short} · Objective test complete</p>
            <h2 className="mt-2 font-display text-[40px] font-extrabold text-ink">
              <CountUp value={objResult.score} className="pp-display-num" /> / {objResult.max}
            </h2>
            <p className="mt-2 text-[14.5px] text-ink-2">
              {objResult.correct} of {objResult.total} correct · {objResult.percent}% ·{' '}
              <span className="font-bold text-ink">+{objXp} XP</span>
            </p>
            <div className="mx-auto mt-6 max-w-md">
              <ProgressBar
                value={objResult.percent}
                tone={objResult.percent >= 70 ? 'success' : objResult.percent >= 40 ? 'primary' : 'warning'}
              />
            </div>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={startObjective} className="pp-duo-btn is-primary">
                <RotateCcw size={16} /> Try again
              </button>
              <button
                type="button"
                onClick={() => setView('home')}
                className="pp-duo-btn min-h-[44px] border border-line bg-surface text-ink"
                style={{ boxShadow: 'none', background: 'var(--surface)', color: 'var(--ink)' }}
              >
                Test Centre
              </button>
            </div>
          </Card>

          <div className="mt-6">
            <SectionHead
              title="Answer review"
              desc="Every answer below is from the CBSE marking scheme."
              action={<Badge tone="neutral">{objectiveQuestions.length} questions</Badge>}
            />
            <div className="flex flex-col gap-3">
              {objectiveQuestions.map((q, i) => {
                const picked = objAnswers[i];
                const correct = picked === q.answer;
                return (
                  <Card key={q.id} className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={correct ? 'success' : picked < 0 ? 'neutral' : 'danger'}>
                        {correct ? 'Correct' : picked < 0 ? 'Not answered' : 'Wrong'}
                      </Badge>
                      <span className="text-[12px] font-semibold text-ink-2">Q{i + 1}</span>
                      <Badge tone="primary">{q.topic}</Badge>
                      <span className="ml-auto text-[11.5px] font-semibold text-ink-3">{q.source}</span>
                    </div>
                    <p className="mt-3 whitespace-pre-line text-[14.5px] font-semibold leading-snug text-ink">{q.q}</p>
                    <div className="mt-3 grid gap-2 text-[13px] sm:grid-cols-2">
                      <div
                        className={`rounded-2xl px-3.5 py-2.5 font-medium ${
                          correct ? 'bg-success-soft text-ink' : 'bg-danger-soft text-ink'
                        }`}
                      >
                        <span className="text-[11px] font-bold uppercase tracking-wide text-ink-3">Your answer</span>
                        <p className="mt-0.5">
                          {picked >= 0 ? `${KEYS[picked]}) ${q.options[picked]}` : 'Not answered'}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-success-soft px-3.5 py-2.5 font-medium text-ink">
                        <span className="text-[11px] font-bold uppercase tracking-wide text-ink-3">Correct answer</span>
                        <p className="mt-0.5">
                          {KEYS[q.answer]}) {q.options[q.answer]}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 rounded-2xl bg-surface-2 px-4 py-3 text-[13px] leading-relaxed text-ink-2">
                      <strong className="font-semibold text-ink">Why: </strong>
                      {q.explain}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {view === 'subjective' && (
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setView('home')}
              className="pp-focus inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink-2 hover:text-primary"
            >
              <ArrowLeft size={15} /> Back to Test Centre
            </button>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5 text-[12.5px] font-bold text-ink">
                <PenLine size={14} className="text-tertiary" /> {answeredSubjective}/{subjectiveQuestions.length}{' '}
                answered
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-bold ${
                  subTime <= 300 ? 'bg-danger-soft text-danger' : 'bg-surface-2 text-ink'
                }`}
              >
                <Clock size={14} /> {formatTime(subTime)}
              </span>
            </div>
          </div>

          <Card className="mb-5 flex flex-wrap items-center justify-between gap-3 p-5">
            <div>
              <p className="text-[14px] font-bold text-ink">
                {paper.short} · Board Pattern Test · 60 marks
              </p>
              <p className="mt-0.5 text-[12.5px] text-ink-2">
                {subjectiveQuestions.length} questions from {paper.papers.join(' and ')}. Type your answer or upload a
                photo of your handwritten page.
              </p>
            </div>
            <button type="button" onClick={finishSubjective} className="pp-duo-btn is-primary min-h-[44px]">
              Submit test <ArrowRight size={16} />
            </button>
          </Card>

          {subjectiveSections.map(sec => (
            <section key={sec.id} className="mt-7" aria-label={sec.name}>
              <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h2 className="text-[19px] font-bold text-ink">{sec.name}</h2>
                  <p className="mt-0.5 text-[12.5px] text-ink-2">{sec.note}</p>
                </div>
                <Badge tone={sectionTones[subjectiveSections.indexOf(sec) % sectionTones.length]}>
                  {sec.marks} marks
                </Badge>
              </div>
              <div className="flex flex-col gap-4">
                {subjectiveQuestions
                  .filter(q => q.section === sec.id)
                  .map(q => {
                    const value = subAnswers[q.id] || '';
                    const ocrState = ocr[q.id];
                    const preview = previews[q.id];
                    return (
                      <Card key={q.id} className="p-5 sm:p-6">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="grid h-8 min-w-8 place-items-center rounded-xl bg-primary-soft px-2 text-[12.5px] font-extrabold text-on-primary-soft">
                            Q{q.number}
                          </span>
                          <Badge tone="neutral">{q.marks} marks</Badge>
                          <span className="ml-auto text-[11.5px] font-semibold text-ink-3">{q.source}</span>
                        </div>
                        <p className="mt-3 whitespace-pre-line text-[14.5px] font-semibold leading-relaxed text-ink">
                          {q.q}
                        </p>

                        <div className="mt-4">
                          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-ink-2">
                              <PenLine size={13} /> Your answer
                            </span>
                            <label className="pp-focus pp-test-scan-btn cursor-pointer">
                              {ocrState?.busy ? (
                                <>
                                  <Loader2 size={14} className="animate-spin" /> Reading image… {ocrState.progress || 0}%
                                </>
                              ) : (
                                <>
                                  <Camera size={14} /> Scan or upload image
                                </>
                              )}
                              <input
                                type="file"
                                accept="image/*"
                                capture="environment"
                                className="sr-only"
                                disabled={ocrState?.busy}
                                onChange={e => {
                                  const file = e.target.files?.[0];
                                  e.target.value = '';
                                  handleScan(q.id, file);
                                }}
                              />
                            </label>
                          </div>
                          <textarea
                            value={value}
                            onChange={e => setSubAnswers(prev => ({ ...prev, [q.id]: e.target.value }))}
                            placeholder="Type your answer here, or scan a photo of your handwritten answer."
                            rows={q.marks >= 4 ? 7 : 4}
                            className="pp-test-textarea pp-focus"
                            aria-label={`Answer for question ${q.number}`}
                          />
                          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-ink-3">
                            <span>{wordCount(value)} words</span>
                            {preview && (
                              <span className="inline-flex items-center gap-2">
                                <img
                                  src={preview}
                                  alt={`Scanned answer for question ${q.number}`}
                                  className="h-8 w-12 rounded-md border border-line object-cover"
                                />
                                Scanned page added. Edit the text if a word is misread.
                              </span>
                            )}
                          </div>
                          {ocrState?.error && (
                            <p className="mt-2 rounded-2xl bg-warning-soft px-3.5 py-2.5 text-[12px] font-medium text-warning">
                              {ocrState.error}
                            </p>
                          )}
                        </div>
                      </Card>
                    );
                  })}
              </div>
            </section>
          ))}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-[22px] border border-line bg-surface p-5">
            <p className="text-[13px] text-ink-2">
              Check your answers before you submit. You get marks for marking-scheme key points found in your answer.
            </p>
            <button type="button" onClick={finishSubjective} className="pp-duo-btn is-primary min-h-[44px]">
              Submit 60-mark test <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {view === 'subjectiveResult' && subResult && (
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setView('home')}
              className="pp-focus inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink-2 hover:text-primary"
            >
              <ArrowLeft size={15} /> Back to Test Centre
            </button>
            <Badge tone="warning">
              <Flame size={13} /> {Number(prefs.xp || 0)} XP
            </Badge>
          </div>

          <Card className="p-7 text-center sm:p-10">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-tertiary-soft text-on-tertiary-soft">
              <FileCheck2 size={28} />
            </div>
            <p className="pp-eyebrow mt-5">{paper.short} · Board pattern test complete</p>
            <h2 className="mt-2 font-display text-[40px] font-extrabold text-ink">
              <CountUp value={subResult.score} className="pp-display-num" /> / {subResult.max}
            </h2>
            <p className="mt-2 text-[14.5px] text-ink-2">
              {subResult.percent}% · <span className="font-bold text-ink">+{subXp} XP</span> · checked against the
              CBSE marking scheme
            </p>
            <div className="mx-auto mt-6 max-w-md">
              <ProgressBar
                value={subResult.percent}
                tone={subResult.percent >= 70 ? 'success' : subResult.percent >= 40 ? 'primary' : 'warning'}
              />
            </div>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={startSubjective} className="pp-duo-btn is-primary">
                <RotateCcw size={16} /> Try again
              </button>
              <button
                type="button"
                onClick={() => setView('home')}
                className="pp-duo-btn min-h-[44px] border border-line bg-surface text-ink"
                style={{ boxShadow: 'none', background: 'var(--surface)', color: 'var(--ink)' }}
              >
                Test Centre
              </button>
            </div>
          </Card>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {subResult.bySection.map((sec, i) => (
              <Card key={sec.id} className="p-5">
                <p className="text-[12px] font-bold uppercase tracking-wide text-ink-3">Section {sec.id}</p>
                <p className="mt-1 text-[15px] font-bold text-ink">{sec.name.split('·')[1]}</p>
                <p className="mt-2 font-display text-[26px] font-extrabold text-ink">
                  {sec.scored}/{sec.marks}
                </p>
                <div className="mt-3">
                  <ProgressBar
                    value={sec.scored}
                    max={sec.marks}
                    tone={sectionTones[i % sectionTones.length]}
                  />
                </div>
                <p className="mt-2 text-[11.5px] text-ink-3">
                  {sec.attempted}/{sec.questions} attempted
                </p>
              </Card>
            ))}
          </div>

          <div className="mt-7">
            <SectionHead
              title="Marks and model answers"
              desc="Green points were found in your answer. Missed points show what the marking scheme wanted."
            />
            <div className="flex flex-col gap-4">
              {subjectiveQuestions.map(q => {
                const r = subResult.results.find(x => x.id === q.id);
                const answer = subAnswers[q.id] || '';
                return (
                  <Card key={q.id} className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="grid h-8 min-w-8 place-items-center rounded-xl bg-primary-soft px-2 text-[12.5px] font-extrabold text-on-primary-soft">
                        Q{q.number}
                      </span>
                      <Badge tone={r.marks === q.marks ? 'success' : r.marks > 0 ? 'warning' : 'danger'}>
                        {r.marks} / {q.marks} marks
                      </Badge>
                      <Badge tone="neutral">Section {q.section}</Badge>
                      <span className="ml-auto text-[11.5px] font-semibold text-ink-3">{q.source}</span>
                    </div>
                    <p className="mt-3 whitespace-pre-line text-[14px] font-semibold leading-relaxed text-ink">{q.q}</p>

                    {answer.trim() ? (
                      <details className="mt-3 rounded-2xl bg-surface-2 px-4 py-3">
                        <summary className="cursor-pointer text-[12.5px] font-bold text-ink-2">Your answer</summary>
                        <p className="mt-2 whitespace-pre-line text-[13px] leading-relaxed text-ink">{answer}</p>
                      </details>
                    ) : (
                      <p className="mt-3 rounded-2xl bg-surface-2 px-4 py-3 text-[12.5px] text-ink-3">Not attempted.</p>
                    )}

                    <div className="mt-3 flex flex-wrap gap-2">
                      {r.matched.map(point => (
                        <span
                          key={point}
                          className="inline-flex items-center gap-1.5 rounded-full bg-success-soft px-3 py-1 text-[11.5px] font-semibold text-ink"
                        >
                          <Check size={12} className="text-success" /> {point}
                        </span>
                      ))}
                      {r.missed.map(point => (
                        <span
                          key={point}
                          className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1 text-[11.5px] font-semibold text-ink-3"
                        >
                          <X size={12} /> {point}
                        </span>
                      ))}
                    </div>

                    <div className="mt-3 rounded-2xl border border-line-2 px-4 py-3.5">
                      <p className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wide text-ink-3">
                        <Sparkles size={13} className="text-primary" /> CBSE model answer
                      </p>
                      <p className="mt-1.5 whitespace-pre-line text-[13px] leading-relaxed text-ink-2">{q.model}</p>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </ClickSpark>
  );
}
