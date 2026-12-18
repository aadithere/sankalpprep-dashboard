import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { supabase, isSupabaseConfigured } from './lib/supabase';
import { useAuth } from './auth';
import { defaultSession, inferTrackId } from './lib/exams';

const KEY = 'pp-prefs-v1';

const DEFAULTS = {
  onboardingDone: false,
  name: '',
  track: '',
  trackId: '',
  session: '',
  subjects: [],
  minutes: 20,
  level: '',
  plan: null,
  xp: 0,
  photo: '',
  cardTheme: 'lavender',
  ai: { provider: 'openrouter', key: '', model: '', baseUrl: '' }
};

const PrefsContext = createContext({
  prefs: DEFAULTS,
  ready: true,
  completeOnboarding: () => {},
  updatePrefs: () => {},
  addXp: () => {},
  setPhoto: () => {},
  setCardTheme: () => {},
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

function rowToPrefs(row, user) {
  return {
    onboardingDone: !!row.onboarding_done,
    name: row.name || (user?.email ? user.email.split('@')[0] : ''),
    track: row.track || '',
    trackId: row.track_id || inferTrackId(row.track || ''),
    session: row.session || defaultSession(row.track_id || inferTrackId(row.track || '')),
    subjects: Array.isArray(row.subjects) ? row.subjects : [],
    minutes: row.minutes || 20,
    level: row.level || '',
    plan: row.plan || null,
    xp: Number(row.xp) || 0,
    photo: row.photo || '',
    cardTheme: row.card_theme || 'lavender'
  };
}

function prefsToRow(prefs, user) {
  return {
    id: user.id,
    email: user.email || null,
    name: prefs.name || null,
    track: prefs.track || null,
    track_id: prefs.trackId || null,
    session: prefs.session || null,
    subjects: prefs.subjects || [],
    minutes: prefs.minutes || 20,
    level: prefs.level || null,
    xp: Number(prefs.xp) || 0,
    photo: prefs.photo || null,
    card_theme: prefs.cardTheme || 'lavender',
    plan: prefs.plan || null,
    onboarding_done: !!prefs.onboardingDone,
    updated_at: new Date().toISOString()
  };
}

export function PrefsProvider({ children }) {
  const { user } = useAuth();
  const [prefs, setPrefs] = useState(load);
  const [ready, setReady] = useState(true);
  const hydratedFor = useRef(null);
  const saveTimer = useRef(null);

  // Load the profile from Supabase when a user signs in.
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase || !user) {
      hydratedFor.current = null;
      setReady(true);
      return undefined;
    }
    let alive = true;
    setReady(false);
    (async () => {
      try {
        const { data, error } = await supabase.from('profiles').select('*').eq('id', user.id).maybeSingle();
        if (!alive) return;
        if (!error && data) {
          if (data.onboarding_done) {
            setPrefs(prev => ({ ...prev, ...rowToPrefs(data, user), ai: prev.ai }));
          } else {
            setPrefs(prev => ({ ...prev, name: prev.name || data.name || '' }));
          }
        }
      } catch {
        /* keep local prefs if the table is not ready */
      }
      if (alive) {
        hydratedFor.current = user.id;
        setReady(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, [user]);

  // Save local prefs to localStorage, and to Supabase (debounced) for signed-in users.
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(prefs));
    } catch {
      /* storage is optional */
    }

    if (!isSupabaseConfigured || !supabase || !user) return undefined;
    if (hydratedFor.current !== user.id) return undefined;
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      supabase
        .from('profiles')
        .upsert(prefsToRow(prefs, user), { onConflict: 'id' })
        .then(() => {})
        .catch(() => {});
    }, 500);
    return () => clearTimeout(saveTimer.current);
  }, [prefs, user]);

  const completeOnboarding = patch =>
    setPrefs(prev => {
      const first = !prev.onboardingDone;
      const trackId = patch.trackId || prev.trackId || inferTrackId(patch.track || prev.track || '');
      return {
        ...prev,
        ...patch,
        trackId,
        session: patch.session ?? prev.session ?? defaultSession(trackId),
        onboardingDone: true,
        xp: (Number(prev.xp) || 0) + (first ? 50 : 0)
      };
    });

  const updatePrefs = patch => setPrefs(prev => ({ ...prev, ...patch }));
  const addXp = points =>
    setPrefs(prev => ({ ...prev, xp: Math.max(0, (Number(prev.xp) || 0) + points) }));
  const setPhoto = photo => setPrefs(prev => ({ ...prev, photo }));
  const setCardTheme = cardTheme => setPrefs(prev => ({ ...prev, cardTheme }));
  const setAi = ai => setPrefs(prev => ({ ...prev, ai: { ...prev.ai, ...ai } }));
  const resetOnboarding = () =>
    setPrefs(prev => ({ ...prev, onboardingDone: false, plan: null, track: '', trackId: '', session: '', subjects: [] }));

  return (
    <PrefsContext.Provider
      value={{
        prefs,
        ready,
        completeOnboarding,
        updatePrefs,
        addXp,
        setPhoto,
        setCardTheme,
        setAi,
        resetOnboarding
      }}
    >
      {children}
    </PrefsContext.Provider>
  );
}

export const usePrefs = () => useContext(PrefsContext);
