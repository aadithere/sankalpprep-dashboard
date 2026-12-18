import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  Brain,
  Camera,
  Check,
  ChevronRight,
  CreditCard,
  GraduationCap,
  KeyRound,
  Languages,
  LogOut,
  RotateCcw,
  Sparkles,
  Target,
  Trash2,
  UserCheck,
  Users,
  X
} from 'lucide-react';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import IdCardFace, { CARD_THEMES } from '../components/IdCard';
import { useData } from '../dataContext';
import { usePrefs } from '../prefs';
import { useAuth } from '../auth';
import { hasKey } from '../lib/ai';
import { Badge, Card, IconTile, PageHeader, ProgressBar, SectionHead } from '../components/ui';

const SWATCH = {
  lavender: '#cdb1f5',
  ocean: '#8bc4fb',
  sunset: '#ffb894',
  mint: '#8fe3c2',
  midnight: '#55618f'
};

function AiSettings() {
  const { prefs, setAi, resetOnboarding } = usePrefs();
  const navigate = useNavigate();
  const [provider, setProvider] = useState(prefs.ai.provider || 'openrouter');
  const [key, setKey] = useState(prefs.ai.key || '');
  const [model, setModel] = useState(prefs.ai.model || '');
  const [baseUrl, setBaseUrl] = useState(prefs.ai.baseUrl || '');
  const [saved, setSaved] = useState(false);

  const save = () => {
    setAi({ provider, key: key.trim(), model: model.trim(), baseUrl: baseUrl.trim() });
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  const field =
    'pp-focus h-11 w-full rounded-2xl border border-line bg-surface-2 px-4 text-[13.5px] text-ink placeholder:text-ink-3';
  const modelPlaceholder =
    provider === 'gemini'
      ? 'gemini-2.0-flash'
      : provider === 'openrouter'
        ? 'meta-llama/llama-3.3-70b-instruct:free'
        : 'gpt-4o-mini';

  return (
    <Card className="p-6">
      <SectionHead
        title="AI settings"
        desc="Sankalp AI runs on your key. It stays in this browser only."
        action={
          <Badge tone={hasKey(prefs.ai) ? 'success' : 'warning'}>
            <KeyRound size={12} /> {hasKey(prefs.ai) ? 'Key saved' : 'No key yet'}
          </Badge>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-semibold text-ink-2">Provider</span>
          <select value={provider} onChange={e => setProvider(e.target.value)} className={`${field} pp-select`}>
            <option value="openrouter">OpenRouter (open-source models)</option>
            <option value="openai">OpenAI-compatible</option>
            <option value="gemini">Google Gemini</option>
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-semibold text-ink-2">Model</span>
          <input value={model} onChange={e => setModel(e.target.value)} placeholder={modelPlaceholder} className={field} />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-[12px] font-semibold text-ink-2">API key</span>
          <input
            type="password"
            value={key}
            onChange={e => setKey(e.target.value)}
            placeholder="Paste your API key here"
            autoComplete="off"
            className={field}
          />
        </label>
        {provider !== 'gemini' && (
          <label className="block sm:col-span-2">
            <span className="mb-1.5 block text-[12px] font-semibold text-ink-2">Base URL (optional)</span>
            <input
              value={baseUrl}
              onChange={e => setBaseUrl(e.target.value)}
              placeholder={provider === 'openrouter' ? 'https://openrouter.ai/api/v1' : 'https://api.openai.com/v1'}
              className={field}
            />
          </label>
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={save}
          className="pp-focus inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[13px] font-bold text-on-primary transition-transform hover:-translate-y-0.5"
        >
          {saved ? <Check size={15} /> : <Sparkles size={15} />} {saved ? 'Saved' : 'Save AI settings'}
        </button>
        <button
          type="button"
          onClick={() => {
            resetOnboarding();
            navigate('/welcome');
          }}
          className="pp-focus inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-[13px] font-semibold text-ink-2 transition-colors hover:border-primary hover:text-primary"
        >
          <RotateCcw size={14} /> Redo onboarding
        </button>
      </div>
      <p className="mt-4 text-[12px] leading-relaxed text-ink-3">
        OpenRouter gives free open-source models. Without a key, Sankalp AI uses the built-in plan,
        question bank and repeat list.
      </p>
    </Card>
  );
}

export default function Profile() {
  const { data } = useData();
  const { prefs, setPhoto, setCardTheme } = usePrefs();
  const { user, guest, signOut, exitGuest } = useAuth();
  const { progress, testHistory } = data;
  const [showId, setShowId] = useState(false);
  const [modalFlipped, setModalFlipped] = useState(false);
  const [inlineFlipped, setInlineFlipped] = useState(false);
  const [photoError, setPhotoError] = useState('');
  const fileRef = useRef(null);
  const { student } = data;
  const studentName = prefs.name ? prefs.name : student.name;
  const initials =
    studentName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(p => p[0])
      .join('')
      .toUpperCase() || student.initials;
  const displayStudent = { ...student, name: studentName, initials };
  const details = {
    rollNo: student.rollNo,
    validTill: student.validTill,
    track: prefs.track || student.targetExam,
    session: prefs.session || '2026-27',
    subjects: prefs.subjects || [],
    xp: prefs.xp || 0,
    email: user?.email || ''
  };

  const onPhoto = file => {
    setPhotoError('');
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setPhotoError('Please pick an image file.');
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      setPhotoError('Image is too large. Pick one under 12 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 640;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        let dataUrl = canvas.toDataURL('image/webp', 0.86);
        if (!dataUrl.startsWith('data:image/webp')) dataUrl = canvas.toDataURL('image/jpeg', 0.86);
        setPhoto(dataUrl);
      };
      img.onerror = () => setPhotoError('Could not read that image. Try another one.');
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const doSignOut = async () => {
    if (guest) exitGuest();
    else await signOut();
    window.location.assign('/login');
  };

  const accountDetails = [
    { icon: Target, tone: 'primary', label: 'Primary Target Exam', value: prefs.track || student.targetExam },
    {
      icon: GraduationCap,
      tone: 'tertiary',
      label: prefs.trackId === 'cbse10' ? 'Board Session' : 'Target College',
      value: prefs.trackId === 'cbse10' ? prefs.session || '2026-27' : student.targetCollege
    },
    { icon: Languages, tone: 'secondary', label: 'Language Medium', value: student.language },
    { icon: Award, tone: 'success', label: 'SankalpPrep Scholarship Tier', value: student.scholarshipTier },
    { icon: Users, tone: 'primary', label: 'Active Cohort', value: student.cohort },
    { icon: Brain, tone: 'tertiary', label: 'AI Mentor Support', value: 'Sankalp AI · Available 24×7' }
  ];
  const snapshot = [
    { label: 'Syllabus coverage', value: 74, tone: 'primary' },
    { label: 'Mock average', value: 75, tone: 'tertiary' },
    { label: 'Active days (12 weeks)', value: 78, tone: 'success' }
  ];

  return (
    <div>
      <AnimatedContent trigger="mount" distance={16} duration={0.55}>
        <PageHeader
          eyebrow="Student profile"
          title="Profile"
          desc="Your account, target exam, scholarship and student ID card."
        />
      </AnimatedContent>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-4">
          <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.06}>
            <Card className="overflow-hidden">
              <div
                className="relative h-24"
                style={{ background: 'linear-gradient(120deg, var(--primary), var(--tertiary))' }}
              >
                <span className="absolute -right-6 -top-10 h-32 w-32 rounded-full bg-white/15" />
                <span className="absolute right-16 top-4 h-14 w-14 rounded-full border border-white/25" />
              </div>
              <div className="px-6 pb-6">
                <div className="-mt-9 flex h-[76px] w-[76px] items-center justify-center rounded-[24px] border-4 border-surface bg-primary-soft font-display text-[26px] font-extrabold text-on-primary-soft shadow-sm">
                  {student.initials}
                </div>
                <h2 className="mt-4 text-[24px] font-bold leading-tight text-ink">{studentName}</h2>
                <p className="mt-1 text-[13.5px] text-ink-2">{user?.email || student.role}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge tone="primary">{prefs.track || 'NEET & JEE 2027'}</Badge>
                  <Badge tone="secondary">Scholar</Badge>
                  <Badge tone="success">{Number(prefs.xp || 0)} XP</Badge>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="pp-focus inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                  >
                    <Camera size={15} /> Change photo
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setModalFlipped(false);
                      setShowId(true);
                    }}
                    className="pp-focus inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                  >
                    <CreditCard size={15} /> View ID card
                  </button>
                </div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  aria-label="Upload ID card photo"
                  onChange={e => {
                    onPhoto(e.target.files?.[0]);
                    e.target.value = '';
                  }}
                />
                {photoError && <p className="mt-2 text-[12px] font-medium text-danger">{photoError}</p>}
                <div className="mt-6 grid grid-cols-3 gap-3 border-t border-line-2 pt-5 text-center">
                  <div>
                    <p className="pp-display-num text-[22px] font-bold text-ink">18</p>
                    <p className="mt-1 text-[11.5px] font-medium text-ink-3">Day streak</p>
                  </div>
                  <div className="border-x border-line-2">
                    <p className="pp-display-num text-[22px] font-bold text-ink">74%</p>
                    <p className="mt-1 text-[11.5px] font-medium text-ink-3">Syllabus</p>
                  </div>
                  <div>
                    <p className="pp-display-num text-[22px] font-bold text-ink">#{progress.stats[1].value}</p>
                    <p className="mt-1 text-[11.5px] font-medium text-ink-3">Cohort rank</p>
                  </div>
                </div>
              </div>
            </Card>
          </AnimatedContent>

          <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.12}>
            <Card className="p-6">
              <SectionHead title="Preparation snapshot" desc={`${testHistory.tests.length} tests recorded this season`} />
              <div className="flex flex-col gap-4">
                {snapshot.map(s => (
                  <div key={s.label}>
                    <div className="mb-1.5 flex items-center justify-between text-[13px]">
                      <span className="font-semibold text-ink">{s.label}</span>
                      <span className="font-bold text-ink-2">{s.value}%</span>
                    </div>
                    <ProgressBar value={s.value} tone={s.tone} />
                  </div>
                ))}
              </div>
            </Card>
          </AnimatedContent>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-8">
          {/* Inline flippable ID card */}
          <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.08}>
            <Card className="p-6">
              <SectionHead
                title="Student ID card"
                desc="Tap the card to flip it. The back side shows all your details."
                action={
                  <Badge tone="primary">
                    <CreditCard size={12} /> {inlineFlipped ? 'Back side' : 'Front side'}
                  </Badge>
                }
              />
              <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
                <div className="shrink-0">
                  <IdCardFace
                    student={displayStudent}
                    photo={prefs.photo}
                    theme={prefs.cardTheme || 'lavender'}
                    flipped={inlineFlipped}
                    onFlip={() => setInlineFlipped(f => !f)}
                    details={details}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-bold text-ink-2">Card colour</p>
                  <div className="mt-2 flex flex-wrap gap-2.5">
                    {CARD_THEMES.map(t => (
                      <button
                        key={t.id}
                        type="button"
                        aria-label={`${t.label} card colour`}
                        aria-pressed={(prefs.cardTheme || 'lavender') === t.id}
                        title={t.label}
                        onClick={() => setCardTheme(t.id)}
                        className={`pp-theme-swatch ${(prefs.cardTheme || 'lavender') === t.id ? 'is-active' : ''}`}
                        style={{ background: SWATCH[t.id] }}
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-[12.5px] leading-relaxed text-ink-2">
                    Upload your own photo with <span className="font-semibold text-ink">Change photo</span>. It
                    is saved to your account and shown on the card.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="pp-focus inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-[12.5px] font-bold text-on-primary transition-transform hover:-translate-y-0.5"
                    >
                      <Camera size={14} /> Upload photo
                    </button>
                    {prefs.photo && (
                      <button
                        type="button"
                        onClick={() => setPhoto('')}
                        className="pp-focus inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-[12.5px] font-semibold text-ink-2 transition-colors hover:border-danger hover:text-danger"
                      >
                        <Trash2 size={14} /> Remove photo
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setInlineFlipped(f => !f)}
                      className="pp-focus inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-[12.5px] font-semibold text-ink-2 transition-colors hover:border-primary hover:text-primary"
                    >
                      <RotateCcw size={14} /> Flip card
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          </AnimatedContent>

          <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.1}>
            <Card className="p-6">
              <SectionHead
                title="Account details"
                desc="Managed by Sankalp AI · no staff needed"
                action={<Badge tone="success">Active</Badge>}
              />
              <ul className="divide-y divide-line-2">
                {accountDetails.map(d => (
                  <li key={d.label} className="flex items-center gap-4 py-4">
                    <IconTile tone={d.tone} className="!h-11 !w-11">
                      <d.icon size={19} />
                    </IconTile>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12px] font-semibold text-ink-3">{d.label}</p>
                      <p className="mt-0.5 text-[14.5px] font-semibold leading-snug text-ink">{d.value}</p>
                    </div>
                    <ChevronRight size={17} className="shrink-0 text-ink-3" />
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl bg-surface-2 px-4 py-3 text-[12.5px] text-ink-2">
                <UserCheck size={15} className="text-success" />
                Scholarship verified. Full tuition waiver is active for the 2026–27 session.
              </div>
            </Card>
          </AnimatedContent>

          <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.14}>
            <AiSettings />
          </AnimatedContent>

          <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.16}>
            <Card className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div>
                <p className="text-[13.5px] font-bold text-ink">
                  {user ? `Signed in as ${user.email}` : guest ? 'Browsing as guest' : 'Local mode'}
                </p>
                <p className="mt-0.5 text-[12px] text-ink-3">
                  {user ? 'Your plan, XP and card are saved to your Supabase account.' : 'Sign in to save your plan, XP and card.'}
                </p>
              </div>
              <button
                type="button"
                onClick={doSignOut}
                className="pp-focus inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-[12.5px] font-semibold text-ink-2 transition-colors hover:border-danger hover:text-danger"
              >
                <LogOut size={14} /> {user ? 'Sign out' : 'Go to login'}
              </button>
            </Card>
          </AnimatedContent>
        </div>
      </div>

      {showId && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-[#0b0918]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Student ID card"
          onClick={() => setShowId(false)}
        >
          <div className="flex min-h-full items-start justify-center px-4 py-10" onClick={e => e.stopPropagation()}>
            <div className="relative flex flex-col items-center">
              <button
                type="button"
                onClick={() => setShowId(false)}
                aria-label="Close ID card"
                className="pp-focus absolute -top-12 right-0 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                <X size={18} />
              </button>
              <IdCardFace
                student={displayStudent}
                photo={prefs.photo}
                theme={prefs.cardTheme || 'lavender'}
                flipped={modalFlipped}
                onFlip={() => setModalFlipped(f => !f)}
                details={details}
              />
              <p className="mt-5 text-center text-[12px] text-white/65">
                Tap the card to flip · Roll {student.rollNo} · Valid till {student.validTill}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
