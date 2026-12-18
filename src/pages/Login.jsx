import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Lock, Mail } from 'lucide-react';
import Mascot from '../components/Mascot';
import { useAuth } from '../auth';
import { usePrefs } from '../prefs';

function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.6 39.6 16.2 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4.1 5.5l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"
      />
    </svg>
  );
}

export default function Login() {
  const navigate = useNavigate();
  const {
    configured,
    googleEnabled,
    googleClientId,
    signIn,
    signUp,
    signInWithGoogle,
    signInWithGoogleIdToken,
    enterGuest
  } = useAuth();
  const { prefs } = usePrefs();
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const field =
    'pp-focus h-12 w-full rounded-2xl border border-line bg-surface-2 pl-11 pr-4 text-[14px] text-ink placeholder:text-ink-3';

  const afterAuth = () => {
    navigate(prefs.onboardingDone ? '/study' : '/welcome', { replace: true });
  };

  // Show errors that Supabase sends back in the URL after a Google redirect.
  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    const query = new URLSearchParams(window.location.search);
    const desc = hash.get('error_description') || query.get('error_description');
    if (desc) {
      setError(desc.replace(/\+/g, ' '));
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, []);

  // Google One Tap: shows the one-tap Google prompt when a Client ID is set
  // and the Google provider is switched on in Supabase.
  useEffect(() => {
    if (!configured || !googleEnabled || !googleClientId) return undefined;
    let cancelled = false;

    const init = () => {
      if (cancelled || !window.google?.accounts?.id) return;
      window.google.accounts.id.initialize({
        client_id: googleClientId,
        auto_select: true,
        cancel_on_tap_outside: true,
        callback: async res => {
          try {
            await signInWithGoogleIdToken(res.credential);
            navigate(prefs.onboardingDone ? '/study' : '/welcome', { replace: true });
          } catch (err) {
            setError(err?.message || 'Google sign-in failed. Try the Google button.');
          }
        }
      });
      window.google.accounts.id.prompt();
    };

    const existing = document.getElementById('google-gsi');
    if (existing) {
      if (window.google?.accounts?.id) init();
      else existing.addEventListener('load', init);
    } else {
      const script = document.createElement('script');
      script.id = 'google-gsi';
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.onload = init;
      document.head.appendChild(script);
    }

    return () => {
      cancelled = true;
      try {
        window.google?.accounts?.id?.cancel?.();
      } catch {
        /* ignore */
      }
    };
  }, [configured, googleEnabled, googleClientId, signInWithGoogleIdToken, navigate, prefs.onboardingDone]);

  const google = async () => {
    setError('');
    if (!configured) {
      setError('Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env first.');
      return;
    }
    if (!googleEnabled) {
      setError(
        'Google sign-in is not switched on yet. Add your Google OAuth Client ID and Secret in Supabase → Authentication → Providers → Google, then add VITE_GOOGLE_CLIENT_ID to .env.'
      );
      return;
    }
    setBusy(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(err?.message || 'Google sign-in failed.');
      setBusy(false);
    }
  };

  const submit = async e => {
    e.preventDefault();
    setError('');
    const em = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(em)) {
      setError('Enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setBusy(true);
    try {
      if (mode === 'signup') {
        await signUp(em, password);
        navigate('/welcome', { replace: true });
      } else {
        await signIn(em, password);
        afterAuth();
      }
    } catch (err) {
      setError(err?.message || 'Something went wrong. Try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="pp-login flex min-h-screen items-center justify-center px-5 py-10">
      <div className="grid w-full max-w-[980px] gap-8 lg:grid-cols-2 lg:items-center">
        <div>
          <div className="flex items-center gap-3">
            <span className="relative grid h-11 w-11 place-items-center rounded-[14px] bg-primary font-display text-[22px] font-extrabold text-on-primary">
              S
              <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-bg bg-secondary" />
            </span>
            <div>
              <p className="font-display text-[21px] font-bold leading-none tracking-tight text-ink">SankalpPrep</p>
              <p className="mt-1 text-[12px] font-medium text-ink-3">Class 10 · AI 417 · NEET · JEE</p>
            </div>
          </div>
          <h1 className="mt-8 text-[36px] font-extrabold leading-[1.05] text-ink sm:text-[44px]">
            One account.
            <br />
            Your plan, XP and ID card.
          </h1>
          <p className="mt-4 max-w-[440px] text-[15px] leading-relaxed text-ink-2">
            Sign in to save your AI study plan, XP, leaderboard rank and ID card photo to your account.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-[12px] font-semibold text-ink-2">
            {['AI-picked sample papers', 'Repeat-question quiz', 'XP leaderboard', 'Custom ID card'].map(t => (
              <span key={t} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5">
                <Check size={13} className="text-success" /> {t}
              </span>
            ))}
          </div>
          <div className="mt-8 hidden items-center gap-3 lg:flex">
            <Mascot size={84} />
            <div className="pp-speech mb-2">I keep your progress safe. No staff, only me.</div>
          </div>
        </div>

        <div className="pp-card p-7 sm:p-8">
          <div className="flex rounded-full bg-surface-2 p-1">
            {[
              { id: 'signin', label: 'Sign in' },
              { id: 'signup', label: 'Create account' }
            ].map(t => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setMode(t.id);
                  setError('');
                }}
                aria-pressed={mode === t.id}
                className={`pp-focus flex-1 rounded-full px-4 py-2 text-[13.5px] font-bold transition-colors ${
                  mode === t.id ? 'bg-surface text-ink shadow-sm' : 'text-ink-2 hover:text-ink'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {!configured ? (
            <div className="mt-6">
              <p className="text-[14px] font-semibold text-ink">Supabase is not configured</p>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-2">
                Add <code className="rounded bg-surface-2 px-1.5 py-0.5 text-[12px]">VITE_SUPABASE_URL</code> and{' '}
                <code className="rounded bg-surface-2 px-1.5 py-0.5 text-[12px]">VITE_SUPABASE_ANON_KEY</code> to{' '}
                <code className="rounded bg-surface-2 px-1.5 py-0.5 text-[12px]">.env</code> to turn on login. The app
                works in local mode without them.
              </p>
              <button type="button" onClick={afterAuth} className="pp-duo-btn is-primary mt-6 w-full">
                Continue in local mode <ArrowRight size={18} />
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={google}
                disabled={busy}
                className="pp-focus mt-6 inline-flex h-12 w-full items-center justify-center gap-3 rounded-2xl border border-line bg-surface text-[14px] font-bold text-ink transition-colors hover:border-primary disabled:opacity-60"
              >
                <GoogleMark /> Continue with Google
              </button>
              {googleEnabled && googleClientId && (
                <p className="mt-2 text-center text-[11.5px] text-ink-3">
                  Google One Tap is on. A one-tap prompt appears when you are signed in to Google.
                </p>
              )}
              {!googleEnabled && (
                <p className="mt-2 text-center text-[11.5px] text-ink-3">
                  Google sign-in turns on after the Google Client ID is added in Supabase.
                </p>
              )}

              <div className="my-5 flex items-center gap-3 text-[11.5px] font-semibold text-ink-3">
                <span className="h-px flex-1 bg-line" /> or use email <span className="h-px flex-1 bg-line" />
              </div>

              <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
                <label className="block">
                  <span className="mb-1.5 block text-[12px] font-semibold text-ink-2">Email</span>
                  <span className="relative block">
                    <Mail size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-3" />
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="you@email.com"
                      autoComplete="email"
                      aria-label="Email"
                      className={field}
                    />
                  </span>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[12px] font-semibold text-ink-2">Password</span>
                  <span className="relative block">
                    <Lock size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-3" />
                    <input
                      type="password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder={mode === 'signup' ? 'At least 6 characters' : 'Your password'}
                      autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                      aria-label="Password"
                      className={field}
                    />
                  </span>
                  <span className="mt-1.5 flex items-start gap-1.5 text-[11.5px] leading-snug text-ink-3">
                    <Lock size={12} className="mt-0.5 shrink-0" />
                    Passwords are hashed with bcrypt by Supabase Auth. Plain passwords are never stored.
                  </span>
                </label>
                {error && (
                  <p role="alert" className="rounded-2xl bg-danger-soft px-4 py-3 text-[12.5px] font-medium text-danger">
                    {error}
                  </p>
                )}
                <button type="submit" disabled={busy} className="pp-duo-btn is-primary mt-1 w-full">
                  {busy ? 'Please wait…' : mode === 'signup' ? 'Create account' : 'Sign in'}
                  {!busy && <ArrowRight size={18} />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    enterGuest();
                    afterAuth();
                  }}
                  className="pp-focus mx-auto mt-1 rounded-full px-3 py-1.5 text-[12.5px] font-semibold text-ink-3 hover:text-ink"
                >
                  Try as guest without an account
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
