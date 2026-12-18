import { createContext, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured, supabaseUrl, supabaseKey } from './lib/supabase';

const AuthContext = createContext({
  user: null,
  ready: true,
  configured: isSupabaseConfigured,
  guest: false,
  googleEnabled: false,
  googleClientId: '',
  signIn: async () => {},
  signUp: async () => {},
  signInWithGoogle: async () => {},
  signInWithGoogleIdToken: async () => {},
  signOut: async () => {},
  enterGuest: () => {},
  exitGuest: () => {}
});

const GUEST_KEY = 'pp-guest';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(!isSupabaseConfigured);
  const [googleEnabled, setGoogleEnabled] = useState(false);
  const googleClientId = (import.meta.env.VITE_GOOGLE_CLIENT_ID || '').trim();
  const [guest, setGuest] = useState(() => {
    try {
      return sessionStorage.getItem(GUEST_KEY) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return undefined;
    let alive = true;
    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!alive) return;
        setUser(data.session?.user ?? null);
        setReady(true);
      })
      .catch(() => {
        if (alive) setReady(true);
      });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => {
      alive = false;
      sub?.subscription?.unsubscribe();
    };
  }, []);

  // Ask Supabase which sign-in providers are switched on (public settings endpoint).
  useEffect(() => {
    if (!isSupabaseConfigured || !supabaseUrl || !supabaseKey) return undefined;
    let alive = true;
    fetch(`${supabaseUrl}/auth/v1/settings`, { headers: { apikey: supabaseKey } })
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (alive && data?.external?.google) setGoogleEnabled(true);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const signIn = async (email, password) => {
    if (!supabase) throw new Error('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
    setUser(data.user);
    return data.user;
  };

  const signUp = async (email, password) => {
    if (!supabase) throw new Error('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) throw new Error(error.message);
    if (data.session?.user) {
      setUser(data.session.user);
      return data.session.user;
    }
    // Email confirmation is on for this project. Try a sign-in right away.
    const { data: login, error: loginError } = await supabase.auth.signInWithPassword({ email, password });
    if (loginError) throw new Error('Account created. Check your email to confirm it, then sign in.');
    setUser(login.user);
    return login.user;
  };

  // Google OAuth redirect flow (works on web and inside the Android/desktop WebView).
  const signInWithGoogle = async () => {
    if (!supabase) throw new Error('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/login`,
        queryParams: { prompt: 'select_account' }
      }
    });
    if (error) throw new Error(error.message);
  };

  // Google One Tap / Identity Services: sign in with the Google ID token directly.
  const signInWithGoogleIdToken = async credential => {
    if (!supabase) throw new Error('Supabase is not configured.');
    const { data, error } = await supabase.auth.signInWithIdToken({ provider: 'google', token: credential });
    if (error) throw new Error(error.message);
    setUser(data.user);
    return data.user;
  };

  const signOut = async () => {
    try {
      sessionStorage.removeItem(GUEST_KEY);
    } catch {
      /* ignore */
    }
    setGuest(false);
    if (supabase) await supabase.auth.signOut();
    setUser(null);
  };

  const enterGuest = () => {
    try {
      sessionStorage.setItem(GUEST_KEY, '1');
    } catch {
      /* ignore */
    }
    setGuest(true);
  };

  const exitGuest = () => {
    try {
      sessionStorage.removeItem(GUEST_KEY);
    } catch {
      /* ignore */
    }
    setGuest(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        ready,
        configured: isSupabaseConfigured,
        guest,
        googleEnabled,
        googleClientId,
        signIn,
        signUp,
        signInWithGoogle,
        signInWithGoogleIdToken,
        signOut,
        enterGuest,
        exitGuest
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
