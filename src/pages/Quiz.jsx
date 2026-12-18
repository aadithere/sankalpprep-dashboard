import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Clock, Flame, RotateCcw, Sparkles, Trophy, X } from 'lucide-react';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import { usePrefs } from '../prefs';
import { buildQuiz, quizTopics } from '../lib/quizBank';
import { hasKey } from '../lib/ai';
import { Badge, Card, PageHeader } from '../components/ui';

const QUESTION_TIME = 20;
const XP_CORRECT = 10;
const XP_BONUS = 15;
const KEYS = ['A', 'B', 'C', 'D'];

export default function Quiz() {
  const navigate = useNavigate();
  const { prefs, addXp } = usePrefs();
  const [stage, setStage] = useState('setup');
  const [topic, setTopic] = useState('mixed');
  const [questions, setQuestions] = useState([]);
  const [source, setSource] = useState('local');
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [error, setError] = useState('');
  const timerRef = useRef(null);

  const current = questions[index];

  useEffect(() => {
    if (stage !== 'play' || answered) return undefined;
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          setAnswered(true);
          setSelected(-1);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [stage, answered, index]);

  const start = async topicId => {
    setError('');
    setTopic(topicId);
    setStage('loading');
    try {
      const res = await buildQuiz(prefs.ai, topicId, 6);
      setQuestions(res.questions);
      setSource(res.source);
      setIndex(0);
      setSelected(null);
      setAnswered(false);
      setCorrectCount(0);
      setXpEarned(0);
      setTimeLeft(QUESTION_TIME);
      setStage('play');
    } catch (err) {
      setError(err?.message || 'Could not build the quiz. Try again.');
      setStage('setup');
    }
  };

  const choose = i => {
    if (answered || !current) return;
    clearInterval(timerRef.current);
    setSelected(i);
    setAnswered(true);
    if (i === current.answer) {
      setCorrectCount(c => c + 1);
      setXpEarned(x => x + XP_CORRECT);
      addXp(XP_CORRECT);
    }
  };

  const next = () => {
    if (!answered) return;
    const last = index >= questions.length - 1;
    if (last) {
      const totalCorrect = correctCount;
      const bonus = totalCorrect / Math.max(1, questions.length) >= 0.7 ? XP_BONUS : 0;
      if (bonus) {
        addXp(bonus);
        setXpEarned(x => x + bonus);
      }
      setStage('result');
      return;
    }
    setIndex(i => i + 1);
    setSelected(null);
    setAnswered(false);
    setTimeLeft(QUESTION_TIME);
  };

  const restart = () => {
    clearInterval(timerRef.current);
    setStage('setup');
    setQuestions([]);
  };

  return (
    <div>
      <AnimatedContent trigger="mount" distance={16} duration={0.55}>
        <PageHeader
          eyebrow="Repeat-question practice · AI 417"
          title="Quiz"
          desc="Short quizzes built from topics that repeat in CBSE Class 10 AI 417 papers. Correct answers earn XP."
        >
          <Badge tone="warning">
            <Flame size={13} /> {Number(prefs.xp || 0)} XP
          </Badge>
        </PageHeader>
      </AnimatedContent>

      {stage === 'setup' && (
        <div className="grid gap-5 lg:grid-cols-12">
          <Card className="p-6 lg:col-span-8">
            <h2 className="text-[18px] font-bold text-ink">Pick a topic</h2>
            <p className="mt-1 text-[13px] text-ink-2">6 questions. 20 seconds each. +{XP_CORRECT} XP per correct answer.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {quizTopics.map(t => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => start(t.id)}
                  className="pp-focus rounded-2xl border border-line bg-surface p-4 text-left transition-colors hover:border-primary"
                >
                  <p className="text-[14.5px] font-bold text-ink">{t.label}</p>
                  <p className="mt-1 text-[12px] text-ink-2">{t.sub}</p>
                </button>
              ))}
            </div>
            {error && (
              <p className="mt-4 rounded-2xl bg-danger-soft px-4 py-3 text-[12.5px] font-medium text-danger">{error}</p>
            )}
          </Card>
          <Card className="p-6 lg:col-span-4">
            <h2 className="text-[18px] font-bold text-ink">How it works</h2>
            <ul className="mt-4 flex flex-col gap-3 text-[13px] leading-relaxed text-ink-2">
              <li className="flex gap-2">
                <Sparkles size={15} className="mt-0.5 shrink-0 text-primary" />
                {hasKey(prefs.ai)
                  ? 'Sankalp AI writes fresh questions from the repeat topics using your key.'
                  : 'Uses the built-in AI 417 question bank. Add an AI key in Profile for fresh questions each time.'}
              </li>
              <li className="flex gap-2">
                <Check size={15} className="mt-0.5 shrink-0 text-success" />
                +{XP_CORRECT} XP for each correct answer, +{XP_BONUS} XP bonus at 70% or more.
              </li>
              <li className="flex gap-2">
                <Trophy size={15} className="mt-0.5 shrink-0 text-warning" />
                XP moves you up the leaderboard.
              </li>
            </ul>
          </Card>
        </div>
      )}

      {stage === 'loading' && (
        <Card className="grid min-h-[320px] place-items-center p-8 text-center">
          <div>
            <Sparkles size={28} className="mx-auto text-primary" />
            <p className="mt-3 text-[16px] font-bold text-ink">
              {hasKey(prefs.ai) ? 'Sankalp AI is writing your quiz…' : 'Building your quiz…'}
            </p>
            <p className="mt-1 text-[13px] text-ink-2">Picking repeated topics from AI 417 papers.</p>
          </div>
        </Card>
      )}

      {stage === 'play' && current && (
        <Card className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <Badge tone="primary">{current.topic || 'AI 417'}</Badge>
            <span className="text-[12.5px] font-semibold text-ink-2">
              Question {index + 1} of {questions.length}
            </span>
            <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5 text-[12.5px] font-bold text-ink">
              <Clock size={14} className={timeLeft <= 5 && !answered ? 'text-danger' : 'text-ink-3'} />
              {answered ? '—' : `${timeLeft}s`}
            </span>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface-2">
            <div
              className="h-full rounded-full bg-primary transition-[width] duration-500"
              style={{ width: `${((index + (answered ? 1 : 0)) / questions.length) * 100}%` }}
            />
          </div>

          <h2 className="mt-6 text-[20px] font-bold leading-snug text-ink sm:text-[24px]">{current.q}</h2>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {current.options.map((opt, i) => {
              let cls = '';
              if (answered) {
                if (i === current.answer) cls = 'is-correct';
                else if (i === selected) cls = 'is-wrong';
              }
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => choose(i)}
                  disabled={answered}
                  className={`pp-focus pp-quiz-option ${cls}`}
                >
                  <span className="pp-quiz-key">{KEYS[i]}</span>
                  <span className="flex-1">{opt}</span>
                  {answered && i === current.answer && <Check size={17} className="shrink-0 text-success" />}
                  {answered && i === selected && i !== current.answer && (
                    <X size={17} className="shrink-0 text-danger" />
                  )}
                </button>
              );
            })}
          </div>

          {answered && (
            <div
              className={`mt-5 rounded-2xl px-4 py-3.5 text-[13.5px] leading-relaxed ${
                selected === current.answer ? 'bg-success-soft text-ink' : 'bg-warning-soft text-ink'
              }`}
            >
              <p className="font-bold">
                {selected === current.answer
                  ? `Correct · +${XP_CORRECT} XP`
                  : selected === -1
                    ? "Time's up"
                    : 'Not quite'}
              </p>
              {current.explain && <p className="mt-1 text-ink-2">{current.explain}</p>}
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[12.5px] text-ink-3">
              {source === 'ai' ? 'Questions by open-source AI model' : 'Built-in AI 417 question bank'}
            </span>
            <button
              type="button"
              onClick={next}
              disabled={!answered}
              className="pp-duo-btn is-primary min-h-[44px]"
            >
              {index >= questions.length - 1 ? 'See result' : 'Next question'} <ArrowRight size={17} />
            </button>
          </div>
        </Card>
      )}

      {stage === 'result' && (
        <Card className="p-7 text-center sm:p-10">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-primary-soft text-on-primary-soft">
            <Trophy size={28} />
          </div>
          <p className="pp-eyebrow mt-5">Quiz complete</p>
          <h2 className="mt-2 text-[32px] font-extrabold text-ink">
            {correctCount} / {questions.length} correct
          </h2>
          <p className="mt-2 text-[14.5px] text-ink-2">
            You earned <span className="font-bold text-ink">+{xpEarned} XP</span>. Total: {Number(prefs.xp || 0)} XP.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={restart} className="pp-duo-btn is-primary">
              <RotateCcw size={16} /> Play again
            </button>
            <button
              type="button"
              onClick={() => navigate('/leaderboard')}
              className="pp-duo-btn min-h-[44px] border border-line bg-surface text-ink"
              style={{ boxShadow: 'none' }}
            >
              <Trophy size={16} /> Leaderboard
            </button>
          </div>
        </Card>
      )}
    </div>
  );
}
