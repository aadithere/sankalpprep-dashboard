import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  Brain,
  Check,
  ChevronRight,
  CreditCard,
  GraduationCap,
  KeyRound,
  Languages,
  RotateCcw,
  Sparkles,
  Target,
  UserCheck,
  Users,
  X
} from 'lucide-react';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import IdCard from '../components/IdCard';
import { useData } from '../dataContext';
import { usePrefs } from '../prefs';
import { hasKey } from '../lib/ai';
import { Badge, Card, IconTile, PageHeader, ProgressBar, SectionHead } from '../components/ui';

function AiSettings() {
  const { prefs, setAi, resetOnboarding } = usePrefs();
  const navigate = useNavigate();
  const [provider, setProvider] = useState(prefs.ai.provider || 'openai');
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
          <select
            value={provider}
            onChange={e => setProvider(e.target.value)}
            className={`${field} pp-select`}
          >
            <option value="openai">OpenAI-compatible</option>
            <option value="gemini">Google Gemini</option>
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-semibold text-ink-2">Model</span>
          <input
            value={model}
            onChange={e => setModel(e.target.value)}
            placeholder={provider === 'gemini' ? 'gemini-2.0-flash' : 'gpt-4o-mini'}
            className={field}
          />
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
        {provider === 'openai' && (
          <label className="block sm:col-span-2">
            <span className="mb-1.5 block text-[12px] font-semibold text-ink-2">Base URL (optional)</span>
            <input
              value={baseUrl}
              onChange={e => setBaseUrl(e.target.value)}
              placeholder="https://api.openai.com/v1"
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
        Without a key, Sankalp AI uses the built-in smart plan and repeat-topic list. With a key, it
        writes your plan, answers doubts and analyses papers live.
      </p>
    </Card>
  );
}

export default function Profile() {
  const { data } = useData();
  const { prefs } = usePrefs();
  const { progress, testHistory } = data;
  const [showId, setShowId] = useState(false);
  const { student } = data;
  const studentName = prefs.name ? prefs.name : student.name;
  const displayStudent = { ...student, name: studentName };

  const details = [
    { icon: Target, tone: 'primary', label: 'Primary Target Exam', value: prefs.track || student.targetExam },
    { icon: GraduationCap, tone: 'tertiary', label: 'Target Medical College', value: student.targetCollege },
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
          desc="Your account, target exam, scholarship and ID card."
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
                <p className="mt-1 text-[13.5px] text-ink-2">{student.role}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge tone="primary">{prefs.track || 'NEET & JEE 2027'}</Badge>
                  <Badge tone="secondary">Scholar</Badge>
                </div>
                <button
                  type="button"
                  onClick={() => setShowId(true)}
                  className="pp-focus mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                >
                  <CreditCard size={16} /> View ID card
                </button>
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
          <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.1}>
            <Card className="p-6">
              <SectionHead
                title="Account details"
                desc="Managed by Sankalp AI · no staff needed"
                action={<Badge tone="success">Active</Badge>}
              />
              <ul className="divide-y divide-line-2">
                {details.map(d => (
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
              <IdCard student={displayStudent} />
              <p className="mt-5 text-center text-[12px] text-white/65">
                Student ID card · {student.rollNo} · Valid till {student.validTill}
              </p>
              {!prefs.ai.key && (
                <p className="mt-1 text-center text-[11.5px] text-white/40">
                  {prefs.track ? `${prefs.track} · ` : ''}100% AI powered
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
