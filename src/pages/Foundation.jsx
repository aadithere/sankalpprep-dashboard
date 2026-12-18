import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpenCheck,
  Brain,
  Check,
  Clock,
  Flame,
  GraduationCap,
  ListChecks,
  RefreshCw,
  Sparkles,
  Target
} from 'lucide-react';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import { usePrefs } from '../prefs';
import { aiChat, hasKey } from '../lib/ai';
import {
  ai417Units,
  defaultLessons,
  papers,
  repeatRadar,
  sources,
  subjects
} from '../lib/foundationData';
import { Badge, Card, IconTile, PageHeader, ProgressBar, SectionHead } from '../components/ui';

const heatTone = heat => (heat >= 90 ? 'danger' : heat >= 80 ? 'warning' : 'primary');

const FILTERS = subjects.filter(s => s.id !== 'all');

export default function Foundation() {
  const navigate = useNavigate();
  const { prefs, addXp } = usePrefs();
  const [filter, setFilter] = useState('ai417');
  const [analysis, setAnalysis] = useState('');
  const [aiBusy, setAiBusy] = useState(false);
  const [aiError, setAiError] = useState('');

  const planSteps = prefs.plan?.steps?.length ? prefs.plan.steps : defaultLessons;
  const [steps, setSteps] = useState(() => planSteps.map(s => ({ ...s, done: !!s.done })));
  const doneCount = steps.filter(s => s.done).length;

  const shownPapers = useMemo(
    () => papers.filter(p => p.subject === filter || p.subject === 'all'),
    [filter]
  );

  const runAnalysis = async () => {
    setAiError('');
    if (!hasKey(prefs.ai)) {
      setAiError('No AI key yet. Add it in Profile → AI settings. This is the built-in repeat list.');
      return;
    }
    setAiBusy(true);
    try {
      const lines = repeatRadar
        .map(r => `- ${r.topic}: ${r.marks}; appeared in ${r.years.join(', ')}; ${r.detail}`)
        .join('\n');
      const text = await aiChat(prefs.ai, {
        system:
          'You are Sankalp AI, a CBSE Class 10 Artificial Intelligence (417) coach. Give short, clear, exam-focused advice. No markdown headings.',
        maxTokens: 500,
        prompt: `Here is the repeat-topic list for CBSE Class 10 AI 417:\n${lines}\nStudent track: ${prefs.track || 'Class 10 AI 417'}, daily minutes: ${prefs.minutes || 20}.\nWrite 5 short bullet points: what to revise first, what to practise from CBSE sample papers, and one common mistake to avoid. Use simple English.`
      });
      setAnalysis(text.trim());
    } catch (err) {
      setAiError(err?.message || 'AI request failed. Try again.');
    } finally {
      setAiBusy(false);
    }
  };

  const repick = () => {
    // AI auto-pick: rotate featured filters so the student sees fresh official sources.
    const order = ['ai417', 'all', 'maths', 'science', 'english', 'sst'];
    setFilter(f => order[(order.indexOf(f) + 1) % order.length]);
  };

  return (
    <div>
      <AnimatedContent trigger="mount" distance={16} duration={0.55}>
        <PageHeader
          eyebrow="CBSE Class 10 · Foundation"
          title="Foundation Classes"
          desc="Sankalp AI auto-picks free sample papers from CBSE official, Oswaal, Next Toppers, PW and more. It also finds the questions that repeat every year. No staff. All AI."
        >
          <Badge tone="primary">
            <Sparkles size={13} /> AI auto-picked
          </Badge>
        </PageHeader>
      </AnimatedContent>

      {/* AI 417 hero */}
      <AnimatedContent trigger="mount" distance={18} duration={0.6}>
        <section
          className="pp-foundation-hero relative overflow-hidden rounded-[26px] p-7 text-white sm:p-9"
          aria-label="Featured subject: Artificial Intelligence 417"
        >
          <span className="pp-foundation-watermark" aria-hidden="true">417</span>
          <div className="relative z-10 max-w-[640px]">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/75">
              Featured subject · CBSE Skill Education
            </p>
            <h2 className="mt-2 flex flex-wrap items-center gap-3 text-[30px] font-extrabold leading-tight sm:text-[38px]">
              <Brain size={34} className="shrink-0" /> Artificial Intelligence
              <span className="rounded-full bg-white/20 px-3 py-1 text-[13px] font-bold">Code 417</span>
              <span className="rounded-full bg-white/20 px-3 py-1 text-[13px] font-bold">Class 10</span>
            </h2>
            <p className="mt-3 max-w-[540px] text-[14.5px] leading-relaxed text-white/85">
              AI Project Cycle, Data Science, Computer Vision, NLP, Neural Networks and Evaluation.
              Sankalp AI keeps the latest sample paper, marking scheme and repeat topics ready for you.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-[12px] font-semibold">
              <span className="rounded-full bg-white/15 px-3 py-1.5">50 marks · 2 hours</span>
              <span className="rounded-full bg-white/15 px-3 py-1.5">Part A · Employability Skills 10 marks</span>
              <span className="rounded-full bg-white/15 px-3 py-1.5">Part B · Subject Skills 40 marks</span>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://skilleducation.cbseit.in/web_material/sample_question_papers/2026-2027/X/417_AI_SQP.pdf"
                target="_blank"
                rel="noreferrer"
                className="pp-focus inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13.5px] font-bold text-[#2a1b6b] transition-transform hover:-translate-y-0.5"
              >
                Latest CBSE paper 2026-27 <ArrowUpRight size={15} />
              </a>
              <a
                href="https://skilleducation.cbseit.in/web_material/sample_question_papers/2026-2027/X/417_AI_MS.pdf"
                target="_blank"
                rel="noreferrer"
                className="pp-focus inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-2.5 text-[13.5px] font-bold text-white transition-colors hover:bg-white/20"
              >
                Marking scheme <ArrowUpRight size={15} />
              </a>
              <button
                type="button"
                onClick={() => navigate('/tests')}
                className="pp-focus inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-2.5 text-[13.5px] font-bold text-white transition-colors hover:bg-white/20"
              >
                <ListChecks size={15} /> Take the real paper test
              </button>
              <button
                type="button"
                onClick={() => navigate('/quiz')}
                className="pp-focus inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-2.5 text-[13.5px] font-bold text-white transition-colors hover:bg-white/20"
              >
                <ListChecks size={15} /> Repeat-question quiz
              </button>
            </div>
          </div>
        </section>
      </AnimatedContent>

      {/* Auto-picked sample papers */}
      <section className="mt-10" aria-label="Auto-picked sample papers">
        <SectionHead
          title="Auto-picked sample papers"
          desc="Free papers from trusted sources. Sankalp AI picks the newest session first."
          action={
            <button
              type="button"
              onClick={repick}
              className="pp-focus inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-[12.5px] font-semibold text-ink-2 transition-colors hover:border-primary hover:text-primary"
            >
              <RefreshCw size={14} /> Re-pick
            </button>
          }
        />
        <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Filter sample papers by subject">
          {FILTERS.map(f => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`pp-focus rounded-full px-4 py-2 text-[12.5px] font-bold transition-colors ${
                filter === f.id
                  ? 'bg-primary text-on-primary'
                  : 'border border-line bg-surface text-ink-2 hover:border-primary hover:text-primary'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {shownPapers.map(p => {
            const src = sources[p.source] || sources.cbse;
            return (
              <Card key={p.id} className="flex h-full flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <Badge tone={src.tone}>{src.name}</Badge>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-success">
                    <BadgeCheck size={14} /> Free
                  </span>
                </div>
                <h3 className="mt-3.5 text-[15.5px] font-bold leading-snug text-ink">{p.title}</h3>
                <p className="mt-1.5 text-[12.5px] text-ink-2">{p.meta}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <Badge tone="neutral">{p.session}</Badge>
                  {p.tag && <Badge tone="primary">{p.tag}</Badge>}
                </div>
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {p.links.map(l => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noreferrer"
                      className="pp-focus inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-2 text-[12px] font-bold text-ink transition-colors hover:border-primary hover:text-primary"
                    >
                      {l.label} <ArrowUpRight size={13} />
                    </a>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 rounded-2xl border border-line-2 bg-surface-2 px-4 py-3 text-[12px] text-ink-2">
          <span className="font-bold text-ink">Sources:</span>
          {Object.entries(sources).map(([id, s]) => (
            <span key={id} className="rounded-full bg-surface px-2.5 py-1 font-medium">
              {s.name}
            </span>
          ))}
        </div>
      </section>

      {/* Repeat radar + AI analysis */}
      <section className="mt-10 grid gap-5 lg:grid-cols-12" aria-label="Repeat question radar">
        <Card className="p-6 lg:col-span-7">
          <SectionHead
            title="Repeat radar · last 5 years"
            desc="Topics that keep coming back in CBSE sample papers and board papers for AI 417."
            action={<Badge tone="warning">AI pattern hint</Badge>}
          />
          <ul className="flex flex-col gap-4">
            {repeatRadar.map(r => (
              <li key={r.topic} className="rounded-2xl border border-line-2 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[14.5px] font-bold text-ink">{r.topic}</h3>
                  <Badge tone={heatTone(r.heat)}>{r.heat}% repeat</Badge>
                  <span className="ml-auto text-[12px] font-semibold text-ink-2">{r.marks}</span>
                </div>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-2">{r.detail}</p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex gap-1.5">
                    {[2023, 2024, 2025, 2026].map(y => {
                      const hit = r.years.includes(y);
                      return (
                        <span
                          key={y}
                          title={`${y}: ${hit ? 'asked' : 'not seen'}`}
                          className={`rounded-md px-1.5 py-0.5 text-[10.5px] font-bold ${
                            hit ? 'bg-primary-soft text-on-primary-soft' : 'bg-surface-2 text-ink-3 line-through'
                          }`}
                        >
                          &apos;{String(y).slice(2)}
                        </span>
                      );
                    })}
                  </div>
                  <div className="flex-1">
                    <ProgressBar value={r.heat} tone={heatTone(r.heat)} height="h-1.5" />
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[11.5px] text-ink-3">
            Repeat radar is an AI hint from past papers. Always cross-check with the latest CBSE marking scheme.
          </p>
        </Card>

        <div className="flex flex-col gap-5 lg:col-span-5">
          <Card className="p-6">
            <SectionHead
              title="Ask open-source AI to analyse"
              desc="An open model checks the repeat list and gives a revision order."
              action={
                <IconTile tone="primary" className="!h-10 !w-10">
                  <Sparkles size={18} />
                </IconTile>
              }
            />
            <button
              type="button"
              onClick={runAnalysis}
              disabled={aiBusy}
              className="pp-focus inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-[13px] font-bold text-on-primary transition-transform hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
            >
              <Sparkles size={15} /> {aiBusy ? 'Sankalp AI is thinking…' : 'Run AI analysis'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/quiz')}
              className="pp-focus mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-[13px] font-bold text-ink transition-colors hover:border-primary hover:text-primary"
            >
              <ListChecks size={15} /> Quiz on repeat topics <ArrowRight size={14} />
            </button>
            {aiError && (
              <p className="mt-3 rounded-2xl bg-warning-soft px-4 py-3 text-[12.5px] font-medium text-warning">{aiError}</p>
            )}
            {analysis ? (
              <div className="mt-4 whitespace-pre-wrap rounded-2xl bg-surface-2 px-4 py-4 text-[13px] leading-relaxed text-ink">
                {analysis}
              </div>
            ) : (
              <ul className="mt-4 flex flex-col gap-2.5 text-[13px] leading-relaxed text-ink-2">
                <li className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-success" /> Revise AI Project Cycle and Evaluation first.</li>
                <li className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-success" /> Part A Employability Skills is 10 easy marks. Do not skip it.</li>
                <li className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-success" /> Solve the latest CBSE SQP in 2 hours, then check with the marking scheme.</li>
              </ul>
            )}
                          {!hasKey(prefs.ai) && (
              <p className="mt-4 text-[11.5px] text-ink-3">
                Add a free OpenRouter key in Profile → AI settings to switch on live AI.
              </p>
            )}
          </Card>

          <Card className="p-6">
            <SectionHead
              title={prefs.plan?.title || 'Today · AI class plan'}
              desc={prefs.plan?.summary || 'Four short tasks built by Sankalp AI.'}
              action={<Badge tone="success">{doneCount}/{steps.length} done</Badge>}
            />
            <div className="mb-4">
              <ProgressBar value={(doneCount / Math.max(1, steps.length)) * 100} tone="success" />
            </div>
            <ul className="flex flex-col gap-2.5">
              {steps.map((s, i) => (
                <li key={s.id || i}>
                  <button
                    type="button"
                    onClick={() => {
                      const nextDone = !s.done;
                      addXp(nextDone ? s.xp || 15 : -(s.xp || 15));
                      setSteps(prev => prev.map((x, j) => (j === i ? { ...x, done: nextDone } : x)));
                    }}
                    aria-pressed={s.done}
                    className={`pp-focus flex w-full items-center gap-3 rounded-2xl border px-3.5 py-3 text-left transition-colors ${
                      s.done ? 'border-success/40 bg-success-soft/50' : 'border-line-2 hover:border-primary/50'
                    }`}
                  >
                    <span
                      className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 ${
                        s.done ? 'border-success bg-success text-white' : 'border-line text-transparent'
                      }`}
                    >
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block truncate text-[13.5px] font-bold ${s.done ? 'text-ink-2 line-through' : 'text-ink'}`}>
                        {s.title}
                      </span>
                      <span className="mt-0.5 flex items-center gap-2 text-[11.5px] text-ink-3">
                        <Clock size={11} /> {s.minutes} min · +{s.xp} XP · {s.subject}
                      </span>
                    </span>
                    <Flame size={15} className={s.done ? 'text-success' : 'text-ink-3'} />
                  </button>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      {/* Syllabus map */}
      <section className="mt-10" aria-label="AI 417 syllabus map">
        <SectionHead
          title="AI 417 · Class 10 syllabus map"
          desc="Every unit in one view. Practice questions from the papers above."
          action={
            <Badge tone="tertiary">
              <GraduationCap size={13} /> Code 417
            </Badge>
          }
        />
        <div className="grid gap-4 md:grid-cols-2">
          {ai417Units.map(u => (
            <Card key={u.name} className="flex items-start gap-4 p-5">
              <IconTile tone={u.priority === 'Must do' ? 'primary' : u.priority === 'High' ? 'tertiary' : 'neutral'}>
                {u.priority === 'Must do' ? <Target size={19} /> : <BookOpenCheck size={19} />}
              </IconTile>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[14.5px] font-bold text-ink">{u.name}</h3>
                  <Badge tone={u.priority === 'Must do' ? 'danger' : u.priority === 'High' ? 'warning' : 'neutral'}>
                    {u.priority}
                  </Badge>
                </div>
                <p className="mt-1 text-[12.5px] leading-relaxed text-ink-2">{u.detail}</p>
                <p className="mt-2 text-[11.5px] font-semibold text-ink-3">{u.weight}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
