import { createContext, useContext, useEffect, useState } from 'react';
import * as mock from './data';
import { fetchDashboardData, isSupabaseConfigured } from './lib/dashboardData';

const mockBundle = {
  student: mock.student,
  today: mock.today,
  study: mock.study,
  progress: mock.progress,
  explore: mock.explore,
  doubts: mock.doubts,
  testHistory: mock.testHistory,
  questionReview: mock.questionReview
};

const DataContext = createContext({
  data: mockBundle,
  loading: false,
  source: 'mock'
});

export function DataProvider({ children }) {
  const [data, setData] = useState(mockBundle);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    const minDelay = new Promise(resolve => setTimeout(resolve, 700));
    const load = isSupabaseConfigured
      ? fetchDashboardData(mockBundle).catch(() => mockBundle)
      : Promise.resolve(mockBundle);

    Promise.all([load, minDelay]).then(([bundle]) => {
      if (!alive) return;
      setData(bundle);
      setLoading(false);
    });

    return () => {
      alive = false;
    };
  }, []);

  return (
    <DataContext.Provider value={{ data, loading, source: isSupabaseConfigured ? 'supabase' : 'mock' }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
