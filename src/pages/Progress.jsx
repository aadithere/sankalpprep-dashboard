import { ChevronRight, Flame, Sparkles, TrendingUp, Trophy } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import Spotlight from '../components/reactbits/SpotlightCard';
import CountUp from '../components/CountUp';
import { LineChart, ProgressRing } from '../components/Charts';
import { useData } from '../dataContext';
import { useTheme } from '../theme';
import { Badge, Card, IconTile, PageHeader, ProgressBar, SectionHead, tone } from '../components/ui';

const statIcons = { sparkles: Sparkles, trophy: Trophy, flame: Flame };

export default function Progress() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { data } = useData();
  const { progress } = data;
  const mock = progress.latestMock;
  const series = progress.scoreSeries;
  const prev = series.length > 1 ? series[series.length - 2] : null;
  const delta = prev ? mock.total - prev.score : 0;
  const spotlightVars = {
    '--spotlight-card-surface': 'var(--surface)',
    '--spotlight-card-border': 'var(--line)',
    '--spotlight-card-shadow': 'var(--shadow)'
  };

  return (
    <div>
      <AnimatedContent trigger="mount" distance={16} duration={0.55}>
        <PageHeader
          eyebrow="Performance overview"
          title="Progress"
          desc="Your mock test results, rank movement and syllabus coverage in one place."
        >
          <button
            type="button"
            onClick={() => navigate('/test-history')}
            className="pp-focus inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
          >
            Full test history <ChevronRight size={15} />
          </button>
        </PageHeader>
      </AnimatedContent>

      <div className="grid gap-5 lg:grid-cols-12">
        <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.06} className="lg:col-span-7">
          <section className="relative h-full overflow-hidden rounded-[20px] border border-line bg-surface p-7 shadow-[var(--shadow)]">
            <span className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-art-1/50" />
            <span className="pointer-events-none absolute -bottom-24 right-16 h-44 w-44 rounded-full bg-art-4/40" />
            <div className="relative flex items-start justify-between gap-4">
              <div>
                <p className="pp-eyebrow">{mock.exam}</p>
                <h2 className="mt-2 text-[27px] font-bold leading-tight text-ink">{mock.title}</h2>
                <p className="mt-1 text-[13.5px] text-ink-2">{mock.series}</p>
              </div>
              <IconTile tone="primary" className="!h-12 !w-12 shrink-0">
                <Trophy size={22} />
              </IconTile>
            </div>

            <div className="relative mt-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-2 text-[13px] font-medium text-ink-2">
                  <span className="h-2 w-2 rounded-full bg-success" />
                  {mock.status}
                </p>
                <p className="mt-4 flex items-baseline gap-1.5">
                  <CountUp value={mock.total} className="pp-display-num text-[56px] font-extrabold text-ink" />
                  <span className="font-display text-[22px] font-bold text-ink-3">/{mock.max}</span>
                </p>
                <p className="mt-1 text-[13px] font-medium text-ink-2">Overall mock score</p>
              </div>
              <Badge tone="success" className="!px-3 !py-1.5 !text-[12.5px]">
                <TrendingUp size={14} /> {delta >= 0 ? '+' : ''}{delta} vs {prev?.label || 'last mock'}
              </Badge>
            </div>

            <div className="relative mt-6 grid gap-3 border-t border-line-2 pt-5 sm:grid-cols-3">
              {mock.subjects.map(s => (
                <div key={s.label} className="rounded-2xl bg-surface-2 px-4 py-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[12.5px] font-semibold text-ink-2">{s.label}</span>
                    <span className="pp-display-num text-[16px] font-bold text-ink">{s.value}</span>
                  </div>
                  <ProgressBar value={s.pct} tone={s.pct >= 80 ? 'success' : s.pct >= 70 ? 'primary' : 'warning'} className="mt-2.5 !h-1.5" />
                </div>
              ))}
            </div>
          </section>
        </AnimatedContent>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5">
          {progress.stats.map((s, i) => {
            const Icon = statIcons[s.icon] || Sparkles;
            return (
              <AnimatedContent key={s.id} trigger="mount" distance={18} duration={0.6} delay={0.12 + i * 0.06}>
                <Spotlight
                  theme={theme}
                  className="pp-spotlight h-full"
                  style={spotlightVars}
                  spotlightColor={tone(s.tone).hex}
                >
                  <div className="flex items-start justify-between gap-3">
                    <IconTile tone={s.tone} className="!h-10 !w-10 !rounded-[14px]">
                      <Icon size={18} />
                    </IconTile>
                    <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2 py-1 text-[11.5px] font-bold text-success">
                      <TrendingUp size={12} />
                      {s.delta}
                    </span>
                  </div>
                  <p className="mt-5 text-[12.5px] font-semibold text-ink-2">{s.label}</p>
                  <p className="mt-1 flex items-baseline">
                    <CountUp
                      value={s.value}
                      prefix={s.prefix || ''}
                      suffix={s.suffix || ''}
                      delay={0.15 + i * 0.08}
                      className="pp-display-num text-[32px] font-bold text-ink"
                    />
                  </p>
                </Spotlight>
              </AnimatedContent>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.3} className="lg:col-span-8">
          <Card className="h-full p-6">
            <SectionHead
              title="Mock test score progression"
              desc="Last 9 full-length mocks · out of 320"
              action={<Badge tone="primary">+23 pts since Mock 05</Badge>}
            />
            <LineChart data={progress.scoreSeries} height={280} />
          </Card>
        </AnimatedContent>

        <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.36} className="lg:col-span-4">
          <Card className="h-full p-6">
            <SectionHead title="Mastery & coverage" desc="Syllabus coverage and average score per subject" />
            <div className="flex items-center justify-center py-2">
              <ProgressRing value={74} size={150} stroke={13} sublabel="overall syllabus" />
            </div>
            <div className="mt-5 flex flex-col gap-3.5">
              {progress.subjectMastery.map(s => (
                <div key={s.label}>
                  <div className="mb-1.5 flex items-center justify-between text-[13px]">
                    <span className="font-semibold text-ink">{s.label}</span>
                    <span className="font-bold text-ink-2">{s.pct}%</span>
                  </div>
                  <ProgressBar value={s.pct} tone={s.tone} />
                </div>
              ))}
            </div>
          </Card>
        </AnimatedContent>
      </div>

      <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.42}>
        <Card className="mt-5 p-6">
          <SectionHead
            title="Focus areas this week"
            desc="Chapters with the lowest accuracy in the last 3 mock tests"
            action={
              <button
                type="button"
                onClick={() => navigate('/explore')}
                className="pp-focus inline-flex items-center gap-1 text-[13px] font-semibold text-primary hover:underline"
              >
                Practice these <ChevronRight size={15} />
              </button>
            }
          />
          <div className="grid gap-3 md:grid-cols-3">
            {progress.focusAreas.map((f, i) => (
              <div key={f.label} className="flex items-center gap-4 rounded-2xl border border-line-2 bg-surface-2 px-4 py-4">
                <span className="pp-display-num grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-surface text-[17px] font-bold text-ink">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-semibold text-ink">{f.label}</p>
                  <p className="mt-0.5 text-[12px] text-ink-3">{f.subject}</p>
                </div>
                <Badge tone={f.accuracy < 56 ? 'danger' : 'warning'}>{f.accuracy}%</Badge>
              </div>
            ))}
          </div>
        </Card>
      </AnimatedContent>
    </div>
  );
}
