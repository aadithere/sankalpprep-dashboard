import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  Check,
  ChevronRight,
  Flag,
  Lightbulb,
  MessageCircle,
  Share2,
  Sparkles,
  X
} from 'lucide-react';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import { useData } from '../dataContext';
import { Badge, Card, IconTile, PageHeader, SectionHead } from '../components/ui';

export default function QuestionReview() {
  const navigate = useNavigate();
  const { data } = useData();
  const q = data.questionReview;
  const [selected, setSelected] = useState(null);
  const [showSolution, setShowSolution] = useState(false);
  const [bookmarked, setBookmarked] = useState(true);
  const [flagged, setFlagged] = useState(false);
  const [copied, setCopied] = useState(false);

  const isCorrect = selected === q.correct;

  const pick = key => {
    setSelected(key);
    setShowSolution(true);
  };

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      /* clipboard may be blocked; still show feedback */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const actionBtn = active =>
    `pp-focus inline-flex h-10 items-center gap-2 rounded-full border px-3.5 text-[12.5px] font-semibold transition-colors ${
      active
        ? 'border-primary bg-primary-soft text-on-primary-soft'
        : 'border-line bg-surface text-ink-2 hover:border-primary hover:text-primary'
    }`;

  return (
    <div>
      <button
        type="button"
        onClick={() => navigate('/test-history')}
        className="pp-focus mb-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink-2 transition-colors hover:text-primary"
      >
        <ArrowLeft size={15} /> Back to Test History
      </button>

      <PageHeader eyebrow={`Question ${q.number} · ${q.paper}`} title="Question Review" desc={q.subtitle}>
        <button type="button" onClick={() => setBookmarked(b => !b)} aria-pressed={bookmarked} className={actionBtn(bookmarked)}>
          <Bookmark size={15} fill={bookmarked ? 'currentColor' : 'none'} />
          {bookmarked ? 'Saved' : 'Save'}
        </button>
        <button type="button" onClick={() => setFlagged(f => !f)} aria-pressed={flagged} className={actionBtn(flagged)}>
          <Flag size={15} fill={flagged ? 'currentColor' : 'none'} />
          {flagged ? 'Flagged' : 'Flag'}
        </button>
        <button type="button" onClick={share} className={actionBtn(false)}>
          <Share2 size={15} /> Share
        </button>
      </PageHeader>

      <div className="grid gap-5 lg:grid-cols-12">
        <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.06} className="lg:col-span-8">
          <Card className="p-7">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="primary">{q.meta.find(m => m.label === 'Subject')?.value || 'Science'}</Badge>
              <Badge tone="tertiary">Multiple Choice</Badge>
              <Badge tone="neutral">Numerical</Badge>
              <Badge tone="danger" className="ml-auto">
                High difficulty
              </Badge>
            </div>
            <h2 className="mt-4 text-[22px] font-bold leading-snug text-ink">{q.chapterTitle}</h2>
            <p className="mt-1 text-[13px] text-ink-3">Single correct option · +4 marks for correct, −1 for wrong</p>

            <p className="mt-6 text-[15.5px] leading-[1.75] text-ink">{q.stem}</p>

            <div className="mt-6 flex flex-col gap-3" role="group" aria-label="Answer options">
              {q.options.map(o => {
                const answered = selected !== null;
                const correctOption = answered && o.key === q.correct;
                const wrongPick = answered && selected === o.key && o.key !== q.correct;
                let cls = 'border-line bg-surface text-ink hover:border-primary hover:bg-primary-soft/40';
                let keyCls = 'border-line bg-surface text-ink-2';
                if (correctOption) {
                  cls = 'border-success bg-success-soft text-ink';
                  keyCls = 'border-success bg-success text-white';
                } else if (wrongPick) {
                  cls = 'border-danger bg-danger-soft text-ink';
                  keyCls = 'border-danger bg-danger text-white';
                } else if (answered) {
                  cls = 'border-line bg-surface text-ink-2 opacity-70';
                }
                return (
                  <button
                    key={o.key}
                    type="button"
                    onClick={() => pick(o.key)}
                    aria-pressed={selected === o.key}
                    className={`pp-focus flex w-full items-center gap-4 rounded-2xl border px-4 py-4 text-left transition-colors ${cls}`}
                  >
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border text-[13px] font-bold ${keyCls}`}
                    >
                      {o.key}
                    </span>
                    <span className="flex-1 text-[14.5px] font-medium">{o.text}</span>
                    {correctOption && (
                      <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-success">
                        <Check size={16} /> Correct answer
                      </span>
                    )}
                    {wrongPick && (
                      <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-danger">
                        <X size={16} /> Your answer
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {selected !== null && (
              <div
                className={`mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-[13.5px] font-semibold ${
                  isCorrect ? 'bg-success-soft text-success' : 'bg-danger-soft text-danger'
                }`}
                role="status"
              >
                <span className="inline-flex items-center gap-2">
                  {isCorrect ? <Check size={17} /> : <X size={17} />}
                  {isCorrect
                    ? 'Correct! +4 marks added to your score.'
                    : `Not quite. The correct answer is option ${q.correct}.`}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelected(null);
                    setShowSolution(false);
                  }}
                  className="pp-focus text-[12.5px] font-bold underline underline-offset-2"
                >
                  Try again
                </button>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line-2 pt-5">
              <button
                type="button"
                onClick={() => setShowSolution(s => !s)}
                className="pp-focus inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-bg transition-transform hover:-translate-y-0.5"
              >
                <Sparkles size={15} /> {showSolution ? 'Hide solution' : 'Show solution'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/doubts')}
                className="pp-focus inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
              >
                <MessageCircle size={15} /> Ask a doubt
              </button>
            </div>

            {showSolution && (
              <div className="mt-5 rounded-2xl bg-surface-2 p-5">
                <h3 className="flex items-center gap-2 text-[15px] font-bold text-ink">
                  <Sparkles size={16} className="text-primary" /> Solution
                </h3>
                <ol className="mt-3 flex list-decimal flex-col gap-2.5 pl-5 text-[13.5px] leading-relaxed text-ink-2">
                  {q.explanation.map(step => (
                    <li key={step} className="pl-1 marker:font-bold marker:text-primary">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </Card>
        </AnimatedContent>

        <div className="flex flex-col gap-5 lg:col-span-4">
          <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.12}>
            <Card className="p-6">
              <SectionHead title="Problem metadata" />
              <dl className="divide-y divide-line-2">
                {q.meta.map(m => (
                  <div key={m.label} className="flex items-start justify-between gap-4 py-3">
                    <dt className="text-[12.5px] font-medium text-ink-3">{m.label}</dt>
                    <dd className="max-w-[58%] text-right text-[13px] font-semibold leading-snug text-ink">
                      {m.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>
          </AnimatedContent>

          <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.18}>
            <Card className="p-6">
              <SectionHead title="Your attempt" />
              {selected === null ? (
                <div className="flex items-center gap-3 rounded-2xl bg-surface-2 px-4 py-3.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-surface text-ink-3">
                    <ChevronRight size={17} />
                  </span>
                  <p className="text-[13px] text-ink-2">Not attempted yet. Pick an option to see the solution.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between rounded-2xl bg-surface-2 px-4 py-3">
                    <span className="text-[12.5px] font-medium text-ink-2">Your answer</span>
                    <span className="text-[13px] font-bold text-ink">Option {selected}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-surface-2 px-4 py-3">
                    <span className="text-[12.5px] font-medium text-ink-2">Result</span>
                    <Badge tone={isCorrect ? 'success' : 'danger'}>{isCorrect ? 'Correct · +4' : 'Wrong · −1'}</Badge>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-surface-2 px-4 py-3">
                    <span className="text-[12.5px] font-medium text-ink-2">Difficulty</span>
                    <span className="text-[13px] font-bold text-ink">High</span>
                  </div>
                </div>
              )}
            </Card>
          </AnimatedContent>

          <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.24}>
            <div className="rounded-[20px] border border-line-2 bg-surface-2 p-5">
              <IconTile tone="warning" className="!h-9 !w-9 !rounded-xl">
                <Lightbulb size={17} />
              </IconTile>
              <p className="pp-eyebrow mt-3">Quick tip</p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-2">
                First check whether the battery stays connected. Charge stays constant when it is disconnected, and
                voltage stays constant when it is connected.
              </p>
            </div>
          </AnimatedContent>
        </div>
      </div>

      {copied && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[13px] font-semibold text-bg shadow-xl"
        >
          <Check size={15} /> Link copied to clipboard
        </div>
      )}
    </div>
  );
}
