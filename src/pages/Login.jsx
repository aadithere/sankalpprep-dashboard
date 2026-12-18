import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Lock, Mail, Star } from 'lucide-react';
import Mascot from '../components/Mascot';
import { isChristmasSeason } from '../lib/festive';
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

function Brand({ dark = false }) {
  return (
    <div className="flex items-center gap-3">
      <span className="relative grid h-10 w-10 place-items-center rounded-[13px] bg-primary font-display text-[20px] font-extrabold text-on-primary">
        S
        <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-bg bg-secondary" />
      </span>
      <div>
        <p className={`font-display text-[19px] font-bold leading-none tracking-tight ${dark ? 'text-white' : 'text-ink'}`}>
          SankalpPrep
        </p>
        <p className={`mt-1 text-[11.5px] font-medium ${dark ? 'text-[#9fb2e6]' : 'text-ink-3'}`}>
          Class 10 · AI 417 · NEET · JEE
        </p>
      </div>
    </div>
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
  const [animKey, setAnimKey] = useState(0);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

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
    <div className="pp-auth min-h-screen lg:grid lg:grid-cols-[1.05fr_0.95fr]">
      {/* Left: night study scene with the mascot */}
      <aside className="pp-auth-scene relative hidden overflow-hidden p-10 lg:flex lg:flex-col xl:p-14">
        <div className="relative z-10">
          <Brand dark />
        </div>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center text-center">
          <div className="relative">
            <div className="pp-auth-glow" aria-hidden="true" />
            <div className="pp-mascot-bob relative">
              <Mascot size={300} />
            </div>
          </div>
          <h1 className="mt-6 max-w-[460px] font-display text-[38px] font-extrabold leading-[1.06] tracking-tight text-white xl:text-[46px]">
            One small promise,
            <br />
            every single day.
          </h1>
          <p className="mt-4 max-w-[360px] text-[15px] leading-relaxed text-[#b9c8f2]">
            Your plan, XP and ID card stay saved on every device.
          </p>
          {isChristmasSeason() && (
            <p className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#ffd98a]/30 bg-[#ffd98a]/10 px-3.5 py-1.5 text-[12.5px] font-semibold text-[#ffd98a]">
              <Star size={13} className="fill-[#ffd98a]" /> Merry Christmas from SankalpPrep
            </p>
          )}
        </div>
      </aside>

      {/* Right: sign-in form */}
      <main className="flex min-h-screen flex-col items-center justify-center px-5 py-10 sm:px-8">
        <div className="mb-8 flex items-center gap-4 lg:hidden">
          <Mascot size={76} />
          <Brand />
        </div>

        <div className="w-full max-w-[400px]">
          <h2 className="font-display text-[28px] font-extrabold leading-tight tracking-tight text-ink sm:text-[32px]">
            {mode === 'signup' ? 'Create your account' : 'Welcome back'}
          </h2>
          <p className="mt-1.5 text-[14px] text-ink-2">
            {mode === 'signup' ? 'Start your plan in under a minute.' : 'Sign in to pick up where you left off.'}
          </p>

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
              <div
                className="relative mt-6 flex rounded-full bg-surface-2 p-1"
                role="tablist"
                aria-label="Sign in or create account"
              >
                <span
                  aria-hidden="true"
                  className="pp-seg-pill"
                  style={{ translate: mode === 'signup' ? '100% 0' : '0% 0' }}
                >
                  <span key={animKey} className={`pp-seg-pill-inner ${animKey ? 'is-squish' : ''}`} />
                </span>
                {[
                  { id: 'signin', label: 'Sign in' },
                  { id: 'signup', label: 'Create account' }
                ].map(t => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={mode === t.id}
                    onClick={() => {
                      if (t.id === mode) return;
                      setMode(t.id);
                      setAnimKey(k => k + 1);
                      setError('');
                    }}
                    className={`pp-focus relative z-10 flex-1 rounded-full px-4 py-2 text-[13px] font-bold transition-colors duration-200 ${
                      mode === t.id ? 'text-ink' : 'text-ink-2 hover:text-ink'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={google}
                disabled={busy}
                className="pp-focus mt-5 inline-flex h-12 w-full items-center justify-center gap-3 rounded-2xl border border-line bg-surface text-[14px] font-bold text-ink transition-colors hover:border-primary disabled:opacity-60"
              >
                <GoogleMark /> Continue with Google
              </button>
              <p className="mt-2 text-center text-[11.5px] text-ink-3">
                {googleEnabled && googleClientId
                  ? 'Google One Tap is on. A one-tap prompt appears when you are signed in to Google.'
                  : 'Google sign-in turns on after the Google Client ID is added in Supabase.'}
              </p>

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
                      className="pp-auth-field"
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
                      className="pp-auth-field"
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
      </main>
    </div>
  );
}
