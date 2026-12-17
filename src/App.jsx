import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { ThemeProvider } from './theme';
import { DataProvider } from './dataContext';
import Layout from './components/Layout';
import Study from './pages/Study';
import Progress from './pages/Progress';
import Explore from './pages/Explore';
import Doubts from './pages/Doubts';
import Profile from './pages/Profile';
import TestHistory from './pages/TestHistory';
import QuestionReview from './pages/QuestionReview';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.__lenis?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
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
      <DataProvider>
        <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Navigate to="/study" replace />} />
            <Route path="/study" element={<Study />} />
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
    </ThemeProvider>
  );
}
