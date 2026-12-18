import { createContext, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from './lib/supabase';

const AuthContext = createContext({
  user: null,
  ready: true,
  configured: isSupabaseConfigured,
  guest: false,
  signIn: async () => {},
  signUp: async () => {},
  signOut: async () => {},
  enterGuest: () => {},
  exitGuest: () => {}
});

const GUEST_KEY = 'pp-guest';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(!isSupabaseConfigured);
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
      value={{ user, ready, configured: isSupabaseConfigured, guest, signIn, signUp, signOut, enterGuest, exitGuest }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
