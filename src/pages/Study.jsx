import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BellRing,
  BookOpenCheck,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock,
  MessageCircle,
  Radio,
  Sparkles,
  Trophy
} from 'lucide-react';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import Spotlight from '../components/reactbits/SpotlightCard';
import StarBorder from '../components/reactbits/StarBorder';
import { useData } from '../dataContext';
import { useTheme } from '../theme';
import { Badge, Card, IconTile, PageHeader, SectionHead, difficultyTone } from '../components/ui';

const subjectTone = { Physics: 'primary', Chemistry: 'tertiary', Mathematics: 'secondary' };

export default function Study() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { data } = useData();
  const { student, study, today } = data;
  const [subject, setSubject] = useState('All Subjects');
  const [reminded, setReminded] = useState(false);
  const [plan, setPlan] = useState(study.plan);

  const dpp = study.dpp.filter(d => subject === 'All Subjects' || d.subject === subject);
  const doneCount = plan.filter(p => p.done).length;

  const spotlightVars = {
    '--spotlight-card-surface': 'var(--surface)',
    '--spotlight-card-border': 'var(--line)',
    '--spotlight-card-shadow': 'var(--shadow)'
  };

  return (
    <div>
      <AnimatedContent trigger="mount" distance={16} duration={0.55}>
        <PageHeader
          eyebrow={`${today.day}, ${today.date}`}
          title={`Good evening, ${student.firstName}`}
          desc="Three sessions left today. Your next live test starts at 6 PM — keep the 18-day streak going."
        >
          <StarBorder
            as="button"
            type="button"
            onClick={() => navigate('/doubts')}
            theme={theme}
            color="#2966ff"
            trailColor="#2966ff"
            backgroundColor="var(--surface)"
            textColor="var(--ink)"
            borderColor="var(--line)"
            radius={999}
            duration={3.5}
            hover="brighten"
            className="!px-4 !py-2 !text-[13px] !font-semibold"
          >
            <MessageCircle size={15} />
            Ask a doubt
          </StarBorder>
        </PageHeader>
      </AnimatedContent>

      <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.08}>
        <div className="mb-2">
          <SectionHead
            title="Live today"
            desc="Rank Booster Mock Series · join from any device"
            action={
              <button
                type="button"
                onClick={() => navigate('/explore')}
                className="pp-focus inline-flex items-center gap-1 text-[13px] font-semibold text-primary hover:underline"
              >
                Browse all <ChevronRight size={15} />
              </button>
            }
          />
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="relative min-h-[220px] overflow-hidden rounded-[20px] bg-primary p-7 text-on-primary shadow-[var(--shadow)]">
            <span className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-white/10" />
            <span className="pointer-events-none absolute -right-2 top-14 h-36 w-36 rounded-full border border-white/20" />
            <span className="pointer-events-none absolute -bottom-7 right-8 select-none font-display text-[64px] font-extrabold leading-none text-white/15">
              18:00
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11.5px] font-semibold">
              <Radio size={13} />
              {study.liveTests[0].time} · Live
            </span>
            <h3 className="mt-4 max-w-[340px] text-[25px] font-bold leading-[1.12]">
              {study.liveTests[0].title}
            </h3>
            <p className="mt-2 text-[13.5px] opacity-80">{study.liveTests[0].meta}</p>
            <div className="relative mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/test-history')}
                className="pp-focus rounded-full bg-on-primary px-5 py-2.5 text-[13px] font-bold text-primary transition-transform hover:-translate-y-0.5"
              >
                View test series
              </button>
              <span className="text-[12.5px] font-medium opacity-80">3 hours · 720 marks</span>
            </div>
          </div>

          <Spotlight
            theme={theme}
            className="pp-spotlight flex min-h-[220px] flex-col"
            style={spotlightVars}
            spotlightColor="#2966ff"
          >
            <div className="flex items-start justify-between gap-3">
              <IconTile tone="tertiary">
                <Trophy size={20} />
              </IconTile>
              <Badge tone="primary">{study.liveTests[1].pattern}</Badge>
            </div>
            <h3 className="mt-4 max-w-[330px] text-[21px] font-bold leading-[1.18] text-ink">
              {study.liveTests[1].title}
            </h3>
            <p className="mt-1.5 text-[13.5px] text-ink-2">{study.liveTests[1].meta}</p>
            <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
              <button
                type="button"
                onClick={() => setReminded(r => !r)}
                className={`pp-focus inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[13px] font-semibold transition-colors ${
                  reminded
                    ? 'border-success/40 bg-success-soft text-success'
                    : 'border-line bg-surface text-ink hover:border-primary hover:text-primary'
                }`}
                aria-pressed={reminded}
              >
                {reminded ? <CheckCircle2 size={16} /> : <BellRing size={16} />}
                {reminded ? 'Reminder set' : 'Set reminder'}
              </button>
              <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink-2">
                <Clock size={14} />
                {study.liveTests[1].time}
              </span>
            </div>
          </Spotlight>
        </div>
      </AnimatedContent>

      <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.16}>
        <Card className="mt-5 flex flex-wrap items-center gap-4 p-5">
          <IconTile tone="secondary">
            <Sparkles size={20} />
          </IconTile>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-[16px] font-bold text-ink">High yield · {study.highYield.title}</h3>
              <Badge tone="secondary">NEET</Badge>
            </div>
            <p className="mt-1 text-[13px] text-ink-2">{study.highYield.note}</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/explore?q=AIIMS')}
            className="pp-focus inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-[13px] font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
          >
            Open paper <ChevronRight size={15} />
          </button>
        </Card>
      </AnimatedContent>

      <div className="mt-8 grid gap-5 lg:grid-cols-12">
        <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.2} className="lg:col-span-8">
          <Card className="p-6">
            <SectionHead
              title="Daily Practice Problems"
              desc="Handpicked by faculty · new set every day at 4 PM"
            />
            <div className="mb-3 flex flex-wrap gap-2">
              {study.highYield.subjects.map(s => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSubject(s)}
                  className={`pp-focus rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                    subject === s
                      ? 'bg-ink text-bg'
                      : 'border border-line bg-surface text-ink-2 hover:border-primary hover:text-primary'
                  }`}
                  aria-pressed={subject === s}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="divide-y divide-line-2">
              {dpp.map(d => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => navigate('/review')}
                  className="pp-focus group flex w-full items-center gap-4 py-4 text-left"
                >
                  <IconTile tone={subjectTone[d.subject] || 'primary'} className="!h-10 !w-10 !rounded-[14px]">
                    <BookOpenCheck size={18} />
                  </IconTile>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14.5px] font-semibold text-ink group-hover:text-primary">
                      {d.title}
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-ink-3">
                      {d.subject} · {d.chapter}
                    </p>
                  </div>
                  <div className="hidden shrink-0 items-center gap-2 sm:flex">
                    <span className="text-[12.5px] text-ink-2">
                      {d.minutes} Mins · {d.questions} Qs
                    </span>
                    <Badge tone={difficultyTone[d.difficulty]}>{d.difficulty}</Badge>
                  </div>
                  <ChevronRight
                    size={17}
                    className="shrink-0 text-ink-3 transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                  />
                </button>
              ))}
              {dpp.length === 0 && (
                <p className="py-6 text-center text-[13px] text-ink-3">No practice sets for this subject yet.</p>
              )}
            </div>
          </Card>
        </AnimatedContent>

        <div className="flex flex-col gap-5 lg:col-span-4">
          <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.26}>
            <Card className="p-6">
              <SectionHead
                title="Today’s plan"
                action={<Badge tone="primary">{doneCount} of {plan.length} done</Badge>}
              />
              <ul className="flex flex-col gap-1">
                {plan.map((p, i) => (
                  <li key={p.title}>
                    <button
                      type="button"
                      onClick={() =>
                        setPlan(prev => prev.map((item, idx) => (idx === i ? { ...item, done: !item.done } : item)))
                      }
                      className="pp-focus flex w-full items-start gap-3 rounded-xl px-1 py-2 text-left"
                      aria-pressed={p.done}
                    >
                      {p.done ? (
                        <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-primary" />
                      ) : (
                        <Circle size={19} className="mt-0.5 shrink-0 text-ink-3" />
                      )}
                      <span className="min-w-0">
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-ink-3">
                          {p.time}
                        </span>
                        <span
                          className={`block text-[13.5px] font-semibold ${
                            p.done ? 'text-ink-3 line-through' : 'text-ink'
                          }`}
                        >
                          {p.title}
                        </span>
                        <span className="block text-[12px] text-ink-3">{p.note}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </Card>
          </AnimatedContent>

          <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.32}>
            <div className="relative overflow-hidden rounded-[20px] border border-line bg-surface-2 p-6">
              <span className="pointer-events-none absolute -bottom-10 -right-10 h-36 w-36 rounded-full bg-art-4/60" />
              <IconTile tone="primary" className="bg-surface">
                <MessageCircle size={20} />
              </IconTile>
              <h3 className="mt-4 text-[17px] font-bold text-ink">Stuck on a concept?</h3>
              <p className="mt-1.5 max-w-[260px] text-[13px] text-ink-2">
                Ask your doubt and a faculty mentor replies in about 10 minutes.
              </p>
              <button
                type="button"
                onClick={() => navigate('/doubts')}
                className="pp-focus relative mt-4 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-[13px] font-semibold text-bg transition-transform hover:-translate-y-0.5"
              >
                Open doubts <ChevronRight size={15} />
              </button>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </div>
  );
}
