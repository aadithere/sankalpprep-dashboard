import { createContext, useContext, useEffect, useState } from 'react';

const KEY = 'pp-prefs-v1';

const DEFAULTS = {
  onboardingDone: false,
  name: '',
  track: '',
  subjects: [],
  minutes: 20,
  level: '',
  plan: null,
  ai: { provider: 'openai', key: '', model: '', baseUrl: '' }
};

const PrefsContext = createContext({
  prefs: DEFAULTS,
  completeOnboarding: () => {},
  setAi: () => {},
  resetOnboarding: () => {}
});

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULTS;
    const saved = JSON.parse(raw);
    return { ...DEFAULTS, ...saved, ai: { ...DEFAULTS.ai, ...(saved.ai || {}) } };
  } catch {
    return DEFAULTS;
  }
}

export function PrefsProvider({ children }) {
  const [prefs, setPrefs] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(prefs));
    } catch {
      /* storage is optional */
    }
  }, [prefs]);

  const completeOnboarding = patch => setPrefs(prev => ({ ...prev, ...patch, onboardingDone: true }));
  const setAi = ai => setPrefs(prev => ({ ...prev, ai: { ...prev.ai, ...ai } }));
  const resetOnboarding = () =>
    setPrefs(prev => ({ ...prev, onboardingDone: false, plan: null, track: '', subjects: [] }));

  return (
    <PrefsContext.Provider value={{ prefs, completeOnboarding, setAi, resetOnboarding }}>
      {children}
    </PrefsContext.Provider>
  );
}

export const usePrefs = () => useContext(PrefsContext);
