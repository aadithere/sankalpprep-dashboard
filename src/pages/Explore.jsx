import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  BookOpenCheck,
  ChevronDown,
  ChevronRight,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Trophy
} from 'lucide-react';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import { useData } from '../dataContext';
import { Badge, Card, IconTile, PageHeader, SectionHead, difficultyTone } from '../components/ui';

const setTone = { blue: 'primary', mint: 'tertiary', peach: 'secondary', lilac: 'success' };
const diffRank = { Hard: 3, Medium: 2, Easy: 1 };

const selectCls =
  'pp-select pp-focus h-11 rounded-2xl border border-line bg-surface px-3.5 text-[13px] font-medium text-ink-2 hover:border-primary';

export default function Explore() {
  const navigate = useNavigate();
  const { data } = useData();
  const { explore } = data;
  const [searchParams] = useSearchParams();
  const urlQ = searchParams.get('q') || '';

  const [q, setQ] = useState(urlQ);
  const [subject, setSubject] = useState('All');
  const [difficulty, setDifficulty] = useState(explore.difficulties[0]);
  const [chapter, setChapter] = useState(explore.chapters[0]);
  const [type, setType] = useState(explore.types[0]);
  const [sort, setSort] = useState(explore.sorts[0]);
  const [showAllSets, setShowAllSets] = useState(false);
  const [showAllTests, setShowAllTests] = useState(false);

  useEffect(() => {
    setQ(urlQ);
  }, [urlQ]);

  const query = q.trim().toLowerCase();

  const sets = useMemo(() => {
    let list = explore.sets.filter(s => {
      const matchQ = !query || `${s.title} ${s.subtitle} ${s.subject} ${s.chapter}`.toLowerCase().includes(query);
      return (
        matchQ &&
        (subject === 'All' || s.subject === subject) &&
        (difficulty === explore.difficulties[0] || s.difficulty === difficulty) &&
        (chapter === explore.chapters[0] || s.chapter === chapter) &&
        (type === explore.types[0] || s.type === type)
      );
    });
    if (sort === 'Shortest first') list = [...list].sort((a, b) => a.minutes - b.minutes);
    if (sort === 'Hardest first') list = [...list].sort((a, b) => diffRank[b.difficulty] - diffRank[a.difficulty]);
    return list;
  }, [query, subject, difficulty, chapter, type, sort, explore]);

  const tests = useMemo(
    () =>
      explore.tests.filter(t => {
        const matchQ = !query || `${t.title} ${t.subtitle} ${t.extra}`.toLowerCase().includes(query);
        const matchSubject =
          subject === 'All' ||
          (subject === 'Mathematics' ? t.pattern === 'JEE' : ['Botany', 'Zoology'].includes(subject) ? t.pattern === 'NEET' : true);
        return matchQ && matchSubject;
      }),
    [query, subject, explore]
  );

  const filtersActive =
    q !== '' ||
    subject !== 'All' ||
    difficulty !== explore.difficulties[0] ||
    chapter !== explore.chapters[0] ||
    type !== explore.types[0] ||
    sort !== explore.sorts[0];

  const clearAll = () => {
    setQ('');
    setSubject('All');
    setDifficulty(explore.difficulties[0]);
    setChapter(explore.chapters[0]);
    setType(explore.types[0]);
    setSort(explore.sorts[0]);
  };

  const visibleSets = showAllSets ? sets : sets.slice(0, 6);
  const visibleTests = showAllTests ? tests : tests.slice(0, 4);
  const total = sets.length + tests.length;

  return (
    <div>
      <AnimatedContent trigger="mount" distance={16} duration={0.55}>
        <PageHeader
          eyebrow="Question bank & mock tests"
          title="Explore"
          desc="Search NEET and JEE questions, practice sets, previous year papers and full-length mock tests."
        />
      </AnimatedContent>

      <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.06}>
        <Card className="p-5">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
            <label className="relative flex-1">
              <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-3" />
              <input
                value={q}
                onChange={e => setQ(e.target.value)}
                placeholder="Search NEET & JEE questions, tests, videos"
                aria-label="Search question bank"
                className="pp-focus h-12 w-full rounded-2xl border border-line bg-surface-2 pl-11 pr-4 text-[14px] text-ink placeholder:text-ink-3"
              />
            </label>
            <div className="flex items-center gap-2.5">
              <span className="hidden items-center gap-1.5 text-[12.5px] font-semibold text-ink-2 sm:flex">
                <SlidersHorizontal size={15} /> Filters
              </span>
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                aria-label="Sort results"
                className={selectCls}
              >
                {explore.sorts.map(s => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {explore.subjects.map(s => (
              <button
                key={s}
                type="button"
                aria-pressed={subject === s}
                onClick={() => setSubject(s)}
                className={`pp-focus rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                  subject === s
                    ? 'bg-primary text-on-primary'
                    : 'border border-line bg-surface text-ink-2 hover:border-primary hover:text-primary'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-line-2 pt-4">
            <select
              value={difficulty}
              onChange={e => setDifficulty(e.target.value)}
              aria-label="Difficulty"
              className={selectCls}
            >
              {explore.difficulties.map(s => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <select value={chapter} onChange={e => setChapter(e.target.value)} aria-label="Chapter" className={selectCls}>
              {explore.chapters.map(s => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <select value={type} onChange={e => setType(e.target.value)} aria-label="Question type" className={selectCls}>
              {explore.types.map(s => (
                <option key={s}>{s}</option>
              ))}
            </select>
            {filtersActive && (
              <button
                type="button"
                onClick={clearAll}
                className="pp-focus ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[12.5px] font-semibold text-primary hover:bg-primary-soft"
              >
                <RotateCcw size={14} /> Clear filters
              </button>
            )}
          </div>
        </Card>
      </AnimatedContent>

      {total === 0 ? (
        <Card className="mt-6 flex flex-col items-center justify-center px-6 py-16 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-surface-2 text-ink-3">
            <Search size={24} />
          </span>
          <h3 className="mt-4 text-[19px] font-bold text-ink">No results match your filters</h3>
          <p className="mt-1.5 max-w-sm text-[13.5px] text-ink-2">
            Try a different keyword or subject. You can also clear all filters and start again.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="pp-focus mt-5 rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-bg"
          >
            Clear filters
          </button>
        </Card>
      ) : (
        <>
          <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.12}>
            <section className="mt-8">
              <SectionHead
                title="Question sets"
                desc="Topic-wise practice sets with instant solutions"
                action={<Badge tone="neutral">{sets.length} sets</Badge>}
              />
              {sets.length === 0 ? (
                <Card className="px-6 py-8 text-center text-[13.5px] text-ink-3">
                  No question sets match these filters. Mock tests below may still help.
                </Card>
              ) : (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {visibleSets.map(s => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => navigate('/review')}
                      className="pp-card pp-focus group flex h-full flex-col p-5 text-left transition-[translate,border-color] duration-200 hover:-translate-y-0.5 hover:border-primary"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <IconTile tone={setTone[s.tone] || 'primary'}>
                          <BookOpenCheck size={20} />
                        </IconTile>
                        <Badge tone={difficultyTone[s.difficulty]}>{s.difficulty}</Badge>
                      </div>
                      <h3 className="mt-4 text-[16.5px] font-bold leading-snug text-ink group-hover:text-primary">
                        {s.title}
                      </h3>
                      <p className="mt-1 mb-5 text-[13px] text-ink-2">{s.subtitle}</p>
                      <div className="mt-auto flex items-center justify-between gap-3 border-t border-line-2 pt-4">
                        <span className="text-[12.5px] font-medium text-ink-2">
                          {s.questions} Questions · {s.minutes} mins
                        </span>
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-ink-3 transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary">
                          <ChevronRight size={16} />
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
              {sets.length > 6 && (
                <div className="mt-5 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAllSets(v => !v)}
                    className="pp-focus inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                  >
                    {showAllSets ? 'Show less' : 'Load more sets'}
                    <ChevronDown size={15} className={`transition-transform ${showAllSets ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              )}
            </section>
          </AnimatedContent>

          <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.18}>
            <section className="mt-9">
              <SectionHead
                title="Mock tests"
                desc="Full-length and part tests with all-India ranking"
                action={<Badge tone="neutral">{tests.length} tests</Badge>}
              />
              {tests.length === 0 ? (
                <Card className="px-6 py-8 text-center text-[13.5px] text-ink-3">
                  No mock tests match this search.
                </Card>
              ) : (
                <div className="grid gap-5 lg:grid-cols-2">
                  {visibleTests.map(t => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => navigate('/test-history')}
                      className="pp-card pp-focus group flex h-full items-start gap-4 p-5 text-left transition-[translate,border-color] duration-200 hover:-translate-y-0.5 hover:border-primary"
                    >
                      <IconTile tone={t.pattern === 'NEET' ? 'secondary' : 'primary'} className="!h-12 !w-12">
                        <Trophy size={21} />
                      </IconTile>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge tone={t.pattern === 'NEET' ? 'secondary' : 'primary'}>{t.pattern}</Badge>
                          <span className="text-[12px] font-medium text-ink-3">
                            {String(t.extra || '').replace(/Expert Faculty|Active Faculty|Faculty/g, 'AI Powered')}
                          </span>
                        </div>
                        <h3 className="mt-2 text-[16px] font-bold leading-snug text-ink group-hover:text-primary">
                          {t.title}
                        </h3>
                        <p className="mt-1 text-[13px] text-ink-2">{t.subtitle}</p>
                        <p className="mt-3 flex items-center justify-between gap-3 text-[12.5px] font-medium text-ink-2">
                          {t.meta}
                          <span className="inline-flex items-center gap-1 font-semibold text-primary">
                            View test <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
              {tests.length > 4 && (
                <div className="mt-5 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAllTests(v => !v)}
                    className="pp-focus inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                  >
                    {showAllTests ? 'Show less' : 'Load more tests'}
                    <ChevronDown size={15} className={`transition-transform ${showAllTests ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              )}
            </section>
          </AnimatedContent>
        </>
      )}
    </div>
  );
}
