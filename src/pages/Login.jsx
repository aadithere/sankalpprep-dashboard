import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Lock, Mail } from 'lucide-react';
import Mascot from '../components/Mascot';
import { useAuth } from '../auth';
import { usePrefs } from '../prefs';

export default function Login() {
  const navigate = useNavigate();
  const { configured, signIn, signUp, enterGuest } = useAuth();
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
              <button
                type="button"
                onClick={afterAuth}
                className="pp-duo-btn is-primary mt-6 w-full"
              >
                Continue in local mode <ArrowRight size={18} />
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-6 flex flex-col gap-4" noValidate>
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
              </label>
              {error && (
                <p role="alert" className="rounded-2xl bg-danger-soft px-4 py-3 text-[12.5px] font-medium text-danger">
                  {error}
                </p>
              )}
              <button type="submit" disabled={busy} className="pp-duo-btn is-primary mt-2 w-full">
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
          )}
        </div>
      </div>
    </div>
  );
}
