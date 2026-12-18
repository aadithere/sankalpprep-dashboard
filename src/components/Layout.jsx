import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  BookOpen,
  Bookmark,
  Check,
  ChevronRight,
  Compass,
  FileCheck2,
  Flame,
  GraduationCap,
  ListChecks,
  LogOut,
  MessageCircle,
  Moon,
  Search,
  Sun,
  TrendingUp,
  Trophy,
  UserRound
} from 'lucide-react';
import { useAuth } from '../auth';
import { useData } from '../dataContext';
import { usePrefs } from '../prefs';
import { daysUntil, getExamInfo } from '../lib/exams';
import { useTheme } from '../theme';
import BrandLogo from './BrandLogo';
import CountUp from './CountUp';
import PageSkeleton from './Skeleton';
import { ProgressBar } from './ui';

const NAV = [
  { to: '/study', label: 'Study', icon: BookOpen },
  { to: '/foundation', label: 'Foundation', icon: GraduationCap },
  { to: '/quiz', label: 'Quiz', icon: ListChecks },
  { to: '/tests', label: 'Tests', icon: FileCheck2 },
  { to: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { to: '/progress', label: 'Progress', icon: TrendingUp },
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/doubts', label: 'Doubts', icon: MessageCircle },
  { to: '/profile', label: 'Profile', icon: UserRound }
];

const TITLES = {
  '/study': 'Study',
  '/foundation': 'Foundation Classes',
  '/quiz': 'Quiz',
  '/tests': 'Test Centre',
  '/leaderboard': 'Leaderboard',
  '/progress': 'Progress',
  '/explore': 'Explore',
  '/doubts': 'Doubts',
  '/profile': 'Profile',
  '/test-history': 'Test History',
  '/review': 'Question Review'
};

const NOTIFICATIONS = [
  { title: 'CBSE Class 10 Maths Mock Test 04 starts at 6 PM', meta: 'Live today', dot: 'bg-primary' },
  { title: 'Sankalp AI answered your doubt', meta: 'Light · 2 h ago', dot: 'bg-tertiary' },
  { title: 'Mock Test 09 result is out — 274/320', meta: 'Sunday, 13 Dec', dot: 'bg-secondary' }
];

const SAVED = [
  { title: 'Electricity · Series Circuits', meta: 'Question · Science', to: '/review' },
  { title: 'Real Numbers: Board Question Bank', meta: 'Practice set · Mathematics', to: '/explore' },
  { title: 'CBSE Class 10 Science Previous Year Paper 2025', meta: 'High yield · CBSE', to: '/study' }
];

function Sidebar() {
  const { data } = useData();
  const { prefs } = usePrefs();
  const { student } = data;
  const trackLabel = prefs.track || 'Class 10 Boards';
  const exam = getExamInfo(prefs.trackId || '', prefs.session || '');
  const days = exam.announced ? daysUntil(exam.start) : null;
  return (
    <aside className="pp-scroll sticky top-0 hidden h-screen w-[256px] shrink-0 flex-col overflow-y-auto border-r border-line bg-surface px-4 py-5 lg:flex">
      <Link
        to="/"
        aria-label="SankalpPrep home"
        className="pp-focus group flex items-center gap-3 rounded-2xl px-2 py-1.5 transition-colors hover:bg-surface-2"
      >
        <BrandLogo size={42} className="shrink-0 drop-shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5" />
        <div className="min-w-0">
          <p className="font-display text-[19px] font-bold leading-none tracking-tight text-ink">SankalpPrep</p>
          <p className="mt-1 truncate text-[11.5px] font-medium text-ink-3">{trackLabel}</p>
        </div>
      </Link>

      <p className="pp-eyebrow mb-2 mt-9 px-2">Workspace</p>
      <nav className="flex flex-col gap-1">
        {NAV.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `pp-focus group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-[14px] transition-colors ${
                isActive
                  ? 'bg-primary-soft font-semibold text-on-primary-soft'
                  : 'font-medium text-ink-2 hover:bg-surface-2 hover:text-ink'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={18} strokeWidth={isActive ? 2.3 : 1.9} />
                <span>{label}</span>
                {isActive && <ChevronRight size={15} className="ml-auto opacity-70" />}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="flex-1" />

      <div className="rounded-[20px] border border-line-2 bg-surface-2 p-4">
        <p className="pp-eyebrow">Exam countdown</p>
        {exam.announced && days !== null ? (
          <p className="mt-2 flex items-baseline gap-1.5">
            <CountUp value={Math.max(0, days)} className="pp-display-num text-[34px] font-bold text-ink" />
            <span className="text-[12px] font-medium text-ink-2">days to {exam.name}</span>
          </p>
        ) : (
          <p className="mt-2 text-[15px] font-bold leading-snug text-ink">
            {exam.name}
            <span className="mt-1 block text-[12px] font-medium text-ink-2">
              Date not announced · expected {exam.expected}
            </span>
          </p>
        )}
        {exam.announced && (
          <p className="mt-1 text-[11.5px] text-ink-3">
            Starts {new Date(`${exam.start}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
          </p>
        )}
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-[12px] font-medium text-ink-2">
            <span>Daily goal</span>
            <span className="font-bold text-ink">{prefs.minutes || 20} min</span>
          </div>
          <ProgressBar value={74} />
        </div>
        <div className="mt-4 flex items-center gap-2 border-t border-line pt-3 text-[12px] text-ink-2">
          <Check size={14} className="text-success" />
          AI mentor · Sankalp AI · 24×7
        </div>
      </div>
    </aside>
  );
}

function Topbar({ theme, toggleTheme }) {
  const { data } = useData();
  const { prefs } = usePrefs();
  const { guest, signOut, exitGuest } = useAuth();
  const { student } = data;
  const displayName = prefs.name || student.name;
  const displayInitials =
    displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(p => p[0])
      .join('')
      .toUpperCase() || student.initials;
  const trackLabel = prefs.track || 'Class 10 Boards';
  const navigate = useNavigate();
  const location = useLocation();
  const [q, setQ] = useState('');
  const [panel, setPanel] = useState(null);
  const panelRef = useRef(null);
  const title = TITLES[location.pathname] || 'Dashboard';

  useEffect(() => {
    const onDown = e => {
      if (panelRef.current && !panelRef.current.contains(e.target)) setPanel(null);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, []);

  useEffect(() => {
    setPanel(null);
  }, [location.pathname]);

  const submit = e => {
    e.preventDefault();
    const query = q.trim();
    navigate(query ? `/explore?q=${encodeURIComponent(query)}` : '/explore');
    setQ('');
  };

  const logOut = async () => {
    if (guest) exitGuest();
    else await signOut();
    navigate('/login', { replace: true });
  };

  const iconBtn =
    'pp-focus relative grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-ink-2 transition-colors hover:border-primary hover:text-primary';

  return (
    <header
      className="sticky top-0 z-30 flex h-[68px] items-center gap-4 border-b border-line px-8 backdrop-blur-xl"
      style={{ background: 'color-mix(in srgb, var(--bg) 80%, transparent)' }}
    >
      <div className="mr-auto flex min-w-0 items-center gap-2 text-[13.5px]">
        <Link
          to="/"
          aria-label="SankalpPrep home"
          className="pp-focus hidden rounded-md text-ink-3 transition-colors hover:text-primary sm:inline"
        >
          SankalpPrep
        </Link>
        <ChevronRight size={14} className="hidden text-ink-3 sm:inline" />
        <span className="truncate font-semibold text-ink">{title}</span>
      </div>

      <form onSubmit={submit} className="relative hidden md:block">
        <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-3" />
        <input
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Search"
          aria-label="Search"
          className="pp-focus h-10 w-[240px] rounded-full border border-line bg-surface pl-10 pr-4 text-[13.5px] text-ink placeholder:text-ink-3 xl:w-[320px]"
        />
      </form>

      <div className="relative flex items-center gap-2.5" ref={panelRef}>
        <button
          type="button"
          onClick={() => navigate('/leaderboard')}
          aria-label="XP and leaderboard"
          className="pp-focus hidden items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-2 text-[12.5px] font-bold text-ink transition-colors hover:border-primary hover:text-primary sm:inline-flex"
        >
          <Flame size={14} className="text-warning" /> {Number(prefs.xp || 0)} XP
        </button>
        <button
          type="button"
          aria-label="Notifications"
          aria-expanded={panel === 'notifications'}
          onClick={() => setPanel(p => (p === 'notifications' ? null : 'notifications'))}
          className={iconBtn}
        >
          <Bell size={17} />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-secondary ring-2 ring-surface" />
        </button>
        <button
          type="button"
          aria-label="Saved items"
          aria-expanded={panel === 'saved'}
          onClick={() => setPanel(p => (p === 'saved' ? null : 'saved'))}
          className={iconBtn}
        >
          <Bookmark size={17} />
        </button>
        <button type="button" aria-label="Toggle theme" onClick={toggleTheme} className={iconBtn}>
          {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
        </button>

        {panel === 'notifications' && (
          <div className="pp-card absolute right-0 top-[52px] z-50 w-[330px] p-2">
            <p className="px-3 pb-1 pt-2 text-[12px] font-bold text-ink">Notifications</p>
            {NOTIFICATIONS.map(n => (
              <div key={n.title} className="flex gap-3 rounded-2xl px-3 py-2.5 hover:bg-surface-2">
                <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.dot}`} />
                <div>
                  <p className="text-[13px] font-medium leading-snug text-ink">{n.title}</p>
                  <p className="mt-0.5 text-[11.5px] text-ink-3">{n.meta}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {panel === 'saved' && (
          <div className="pp-card absolute right-0 top-[52px] z-50 w-[330px] p-2">
            <p className="px-3 pb-1 pt-2 text-[12px] font-bold text-ink">Saved</p>
            {SAVED.map(s => (
              <button
                key={s.title}
                type="button"
                onClick={() => {
                  setPanel(null);
                  navigate(s.to);
                }}
                className="block w-full rounded-2xl px-3 py-2.5 text-left hover:bg-surface-2"
              >
                <p className="text-[13px] font-medium leading-snug text-ink">{s.title}</p>
                <p className="mt-0.5 text-[11.5px] text-ink-3">{s.meta}</p>
              </button>
            ))}
          </div>
        )}

        <Link
          to="/profile"
          aria-label="Open profile"
          className="pp-focus ml-1 flex items-center gap-2.5 rounded-full border-l border-line py-1 pl-4 pr-1 transition-colors hover:text-primary"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary-soft text-[12.5px] font-bold text-on-primary-soft">
            {displayInitials}
          </span>
          <span className="hidden leading-tight xl:block">
            <span className="block text-[13px] font-semibold text-ink">{displayName}</span>
            <span className="block text-[11px] text-ink-3">{trackLabel}</span>
          </span>
        </Link>

        <button type="button" onClick={logOut} aria-label="Log out" title="Log out" className={iconBtn}>
          <LogOut size={17} />
        </button>
      </div>
    </header>
  );
}

export default function Layout() {
  const { theme, toggleTheme } = useTheme();
  const { loading: dataLoading } = useData();
  const location = useLocation();
  const [routeLoading, setRouteLoading] = useState(true);

  useEffect(() => {
    setRouteLoading(true);
    const timer = setTimeout(() => setRouteLoading(false), 650);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  const loading = dataLoading || routeLoading;

  return (
    <div className="flex min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-primary focus:px-4 focus:py-2 focus:text-[14px] focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar theme={theme} toggleTheme={toggleTheme} />
        <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-[1440px] flex-1 px-6 py-8 outline-none md:px-10">
          {loading ? <PageSkeleton path={location.pathname} /> : <Outlet />}
        </main>
        <footer className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 pb-6 text-[12px] text-ink-3 md:px-10">
          <span>SankalpPrep · CBSE Class 10 exam practice</span>
          <span>Demo data · v1.0</span>
        </footer>
      </div>
    </div>
  );
}
