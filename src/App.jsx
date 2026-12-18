import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { ThemeProvider } from './theme';
import { PrefsProvider, usePrefs } from './prefs';
import { DataProvider } from './dataContext';
import Layout from './components/Layout';
import Study from './pages/Study';
import Progress from './pages/Progress';
import Explore from './pages/Explore';
import Doubts from './pages/Doubts';
import Profile from './pages/Profile';
import TestHistory from './pages/TestHistory';
import QuestionReview from './pages/QuestionReview';
import Foundation from './pages/Foundation';
import Onboarding from './pages/Onboarding';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.__lenis?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function RequireOnboarding({ children }) {
  const { prefs } = usePrefs();
  if (!prefs.onboardingDone) return <Navigate to="/welcome" replace />;
  return children;
}

function WelcomeRoute() {
  const { prefs } = usePrefs();
  if (prefs.onboardingDone) return <Navigate to="/study" replace />;
  return <Onboarding />;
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
      <PrefsProvider>
        <DataProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route path="/welcome" element={<WelcomeRoute />} />
              <Route
                element={
                  <RequireOnboarding>
                    <Layout />
                  </RequireOnboarding>
                }
              >
                <Route index element={<Navigate to="/study" replace />} />
                <Route path="/study" element={<Study />} />
                <Route path="/foundation" element={<Foundation />} />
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
    </ThemeProvider>
  );
}
