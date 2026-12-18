import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { ThemeProvider } from './theme';
import { AuthProvider, useAuth } from './auth';
import { PrefsProvider, usePrefs } from './prefs';
import { DataProvider } from './dataContext';
import Layout from './components/Layout';
import Snowfall from './components/Snowfall';
import Study from './pages/Study';
import Progress from './pages/Progress';
import Explore from './pages/Explore';
import Doubts from './pages/Doubts';
import Profile from './pages/Profile';
import TestHistory from './pages/TestHistory';
import QuestionReview from './pages/QuestionReview';
import Foundation from './pages/Foundation';
import Quiz from './pages/Quiz';
import Tests from './pages/Tests';
import Leaderboard from './pages/Leaderboard';
import Login from './pages/Login';
import Onboarding from './pages/Onboarding';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.__lenis?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Splash({ label = 'Loading…' }) {
  return (
    <div className="grid min-h-screen place-items-center bg-bg text-[13.5px] font-medium text-ink-2" role="status">
      {label}
    </div>
  );
}

function RequireAuth({ children }) {
  const { user, ready, guest, configured } = useAuth();
  if (!configured) return children;
  if (!ready) return <Splash />;
  if (!user && !guest) return <Navigate to="/login" replace />;
  return children;
}

function RequireOnboarding({ children }) {
  const { prefs, ready } = usePrefs();
  if (!ready) return <Splash label="Loading your profile…" />;
  if (!prefs.onboardingDone) return <Navigate to="/welcome" replace />;
  return children;
}

function WelcomeRoute() {
  const { prefs, ready } = usePrefs();
  if (!ready) return <Splash label="Loading your profile…" />;
  if (prefs.onboardingDone) return <Navigate to="/study" replace />;
  return <Onboarding />;
}

function LoginRoute() {
  const { user, ready, guest, configured } = useAuth();
  const { prefs, ready: prefsReady } = usePrefs();
  if (configured && ready && (user || guest) && prefsReady) {
    return <Navigate to={prefs.onboardingDone ? '/study' : '/welcome'} replace />;
  }
  return <Login />;
}

export default function App() {
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    const lenis = new Lenis({ duration: 0.9, smoothWheel: true });
    window.__lenis = lenis;
    let raf;
    const loop = time => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  return (
    <ThemeProvider>
      <AuthProvider>
        <PrefsProvider>
          <DataProvider>
            <BrowserRouter>
              <ScrollToTop />
              <Snowfall />
              <Routes>
                <Route path="/login" element={<LoginRoute />} />
                <Route
                  path="/welcome"
                  element={
                    <RequireAuth>
                      <WelcomeRoute />
                    </RequireAuth>
                  }
                />
                <Route
                  element={
                    <RequireAuth>
                      <RequireOnboarding>
                        <Layout />
                      </RequireOnboarding>
                    </RequireAuth>
                  }
                >
                  <Route index element={<Navigate to="/study" replace />} />
                  <Route path="/study" element={<Study />} />
                  <Route path="/foundation" element={<Foundation />} />
                  <Route path="/quiz" element={<Quiz />} />
                  <Route path="/tests" element={<Tests />} />
                  <Route path="/leaderboard" element={<Leaderboard />} />
                  <Route path="/progress" element={<Progress />} />
                  <Route path="/explore" element={<Explore />} />
                  <Route path="/doubts" element={<Doubts />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/test-history" element={<TestHistory />} />
                  <Route path="/review" element={<QuestionReview />} />
                  <Route path="*" element={<Navigate to="/study" replace />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </DataProvider>
        </PrefsProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
