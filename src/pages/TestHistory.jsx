import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Sparkles, TrendingUp, Trophy } from 'lucide-react';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import Spotlight from '../components/reactbits/SpotlightCard';
import CountUp from '../components/CountUp';
import { BarChart, Heatmap } from '../components/Charts';
import { useData } from '../dataContext';
import { useTheme } from '../theme';
import { Badge, Card, IconTile, PageHeader, ProgressBar, SectionHead, tone } from '../components/ui';

const TABS = ['All Tests', 'NEET Pattern', 'JEE Pattern'];
const statIcons = { sparkles: Sparkles, trophy: Trophy };

export default function TestHistory() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { data } = useData();
  const { testHistory } = data;
  const [tab, setTab] = useState(TABS[0]);
  const breakdownKeys = Object.keys(testHistory.breakdowns);
  const [mockKey, setMockKey] = useState(breakdownKeys[0]);

  useEffect(() => {
    if (!breakdownKeys.includes(mockKey)) setMockKey(breakdownKeys[0]);
  }, [breakdownKeys, mockKey]);

  const rows = useMemo(() => {
    if (tab === 'NEET Pattern') return testHistory.tests.filter(t => t.pattern === 'NEET');
    if (tab === 'JEE Pattern') return testHistory.tests.filter(t => t.pattern === 'JEE');
    return testHistory.tests;
  }, [tab, testHistory]);

  const breakdown = testHistory.breakdowns[mockKey];
  const totalScore = breakdown.reduce((sum, b) => sum + b.score, 0);
  const totalMax = breakdown.reduce((sum, b) => sum + b.max, 0);
  const best = [...breakdown].sort((a, b) => b.score / b.max - a.score / a.max)[0];

  const spotlightVars = {
    '--spotlight-card-surface': 'var(--surface)',
    '--spotlight-card-border': 'var(--line)',
    '--spotlight-card-shadow': 'var(--shadow)'
  };

  return (
    <div>
      <AnimatedContent trigger="mount" distance={16} duration={0.55}>
        <PageHeader
          eyebrow="Performance archive"
          title="Test History"
          desc="Every mock test, subject score and weekly study pattern in one view."
        />
      </AnimatedContent>

      <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.05}>
        <div className="mb-6 inline-flex flex-wrap gap-1 rounded-full border border-line bg-surface p-1 shadow-sm">
          {TABS.map(t => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              aria-pressed={tab === t}
              className={`pp-focus rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                tab === t ? 'bg-ink text-bg' : 'text-ink-2 hover:text-ink'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </AnimatedContent>

      <div className="grid gap-5 md:grid-cols-2">
        {testHistory.summary.map((s, i) => {
          const Icon = statIcons[s.icon] || Sparkles;
          const t = i === 0 ? 'primary' : 'tertiary';
          return (
            <AnimatedContent key={s.id} trigger="mount" distance={18} duration={0.6} delay={0.1 + i * 0.06}>
              <Spotlight
                theme={theme}
                className="pp-spotlight h-full"
                style={spotlightVars}
                spotlightColor={tone(t).hex}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <IconTile tone={t} className="!h-10 !w-10 !rounded-[14px]">
                      <Icon size={18} />
                    </IconTile>
                    <p className="text-[12.5px] font-semibold text-ink-2">{s.label}</p>
                  </div>
                  <Badge tone="success">
                    <TrendingUp size={12} /> {s.delta}
                  </Badge>
                </div>
                <div className="mt-5 flex flex-wrap items-end justify-between gap-2">
                  <p className="flex items-baseline">
                    <CountUp
                      value={s.value}
                      prefix={s.prefix || ''}
                      suffix={s.suffix || ''}
                      delay={0.15 + i * 0.08}
                      className="pp-display-num text-[38px] font-extrabold text-ink"
                    />
                  </p>
                  <p className="text-[12.5px] text-ink-3">{s.note}</p>
                </div>
              </Spotlight>
            </AnimatedContent>
          );
        })}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.22} className="lg:col-span-7">
          <Card className="h-full p-6">
            <SectionHead
              title="Subject-wise score breakdown"
              desc="Compare subject scores out of their maximum marks"
              action={
                <select
                  value={mockKey}
                  onChange={e => setMockKey(e.target.value)}
                  aria-label="Choose mock test"
                  className="pp-select pp-focus h-9 rounded-full border border-line bg-surface px-3 text-[12.5px] font-semibold text-ink-2 hover:border-primary"
                >
                  {breakdownKeys.map(k => (
                    <option key={k}>{k}</option>
                  ))}
                </select>
              }
            />
            <BarChart key={mockKey} data={breakdown} height={230} />
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line-2 pt-4 text-[13px] text-ink-2">
              <span>
                Total{' '}
                <strong className="font-bold text-ink">
                  {totalScore}/{totalMax}
                </strong>{' '}
                · {Math.round((totalScore / totalMax) * 100)}%
              </span>
              <span>
                Best subject: <strong className="font-semibold text-ink">{best.label}</strong>
              </span>
            </div>
          </Card>
        </AnimatedContent>

        <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.28} className="lg:col-span-5">
          <Card className="h-full p-6">
            <SectionHead title="Weekly activity" desc="Each square is one study day · height = hours" />
            <Heatmap activity={testHistory.activity} weekDays={testHistory.weekDays} />
            <div className="mt-5 flex items-center gap-2 rounded-2xl bg-surface-2 px-4 py-3 text-[12.5px] text-ink-2">
              <TrendingUp size={15} className="shrink-0 text-success" />
              18-day streak is active. Keep 2 hours on weekdays to hold it.
            </div>
          </Card>
        </AnimatedContent>
      </div>

      <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.34}>
        <Card className="mt-5 overflow-hidden">
          <div className="p-6 pb-2">
            <SectionHead
              title="All tests"
              desc={`${rows.length} ${rows.length === 1 ? 'test' : 'tests'} in this view · open a row for question review`}
              action={<Badge tone="neutral">{testHistory.tests.length} total</Badge>}
            />
          </div>
          <div className="overflow-x-auto px-6 pb-4">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line text-[11px] font-bold uppercase tracking-wider text-ink-3">
                  <th className="py-3 pr-4 font-bold">Test</th>
                  <th className="px-4 py-3 font-bold">Date</th>
                  <th className="px-4 py-3 font-bold">Pattern</th>
                  <th className="px-4 py-3 font-bold">Score</th>
                  <th className="px-4 py-3 font-bold">Accuracy</th>
                  <th className="px-4 py-3 font-bold">Rank</th>
                  <th className="py-3 pl-4" />
                </tr>
              </thead>
              <tbody>
                {rows.map(t => (
                  <tr
                    key={t.id}
                    tabIndex={0}
                    onClick={() => navigate('/review')}
                    onKeyDown={e => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        navigate('/review');
                      }
                    }}
                    className="pp-focus group cursor-pointer border-b border-line-2 transition-colors last:border-0 hover:bg-surface-2"
                  >
                    <td className="py-4 pr-4 text-[13.5px] font-semibold text-ink group-hover:text-primary">
                      {t.name}
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-[13px] text-ink-2">{t.date}</td>
                    <td className="px-4 py-4">
                      <Badge tone={t.pattern === 'NEET' ? 'secondary' : 'primary'}>{t.pattern}</Badge>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <span className="pp-display-num text-[15px] font-bold text-ink">{t.score}</span>
                      <span className="text-[12px] font-medium text-ink-3">/{t.max}</span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2.5">
                        <ProgressBar
                          value={t.accuracy}
                          max={100}
                          tone={t.accuracy >= 75 ? 'success' : t.accuracy >= 68 ? 'primary' : 'warning'}
                          className="!h-1.5 !w-16"
                        />
                        <span className="text-[12.5px] font-semibold text-ink-2">{t.accuracy}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-[13px] font-bold text-ink-2">#{t.rank}</td>
                    <td className="py-4 pl-4 text-right">
                      <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                        Review <ArrowUpRight size={14} />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </AnimatedContent>
    </div>
  );
}
