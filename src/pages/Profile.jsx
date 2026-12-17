import { useState } from 'react';
import {
  Award,
  ChevronRight,
  CreditCard,
  GraduationCap,
  Languages,
  Target,
  UserCheck,
  Users,
  X
} from 'lucide-react';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import { useData } from '../dataContext';
import { Badge, Card, IconTile, PageHeader, ProgressBar, SectionHead } from '../components/ui';

export default function Profile() {
  const { data } = useData();
  const { progress, testHistory } = data;
  const [showId, setShowId] = useState(false);
  const { student } = data;
  const details = [
    { icon: Target, tone: 'primary', label: 'Primary Target Exam', value: student.targetExam },
    { icon: GraduationCap, tone: 'tertiary', label: 'Target Medical College', value: student.targetCollege },
    { icon: Languages, tone: 'secondary', label: 'Language Medium', value: student.language },
    { icon: Award, tone: 'success', label: 'SankalpPrep Scholarship Tier', value: student.scholarshipTier },
    { icon: Users, tone: 'primary', label: 'Active Cohort', value: student.cohort },
    { icon: UserCheck, tone: 'tertiary', label: 'Faculty Mentor Support', value: student.mentor }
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
          desc="Your account, target exam, scholarship and mentor details."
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
                <h2 className="mt-4 text-[24px] font-bold leading-tight text-ink">{student.name}</h2>
                <p className="mt-1 text-[13.5px] text-ink-2">{student.role}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge tone="primary">NEET &amp; JEE 2027</Badge>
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

        <AnimatedContent trigger="mount" distance={18} duration={0.6} delay={0.1} className="lg:col-span-8">
          <Card className="h-full p-6">
            <SectionHead
              title="Account details"
              desc="Managed by the SankalpPrep academic office"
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
              <Award size={15} className="text-success" />
              Scholarship verified. Full tuition waiver is active for the 2026–27 session.
            </div>
          </Card>
        </AnimatedContent>
      </div>

      {showId && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/45 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Student ID card"
          onClick={() => setShowId(false)}
        >
          <div
            className="pp-card relative w-full max-w-[400px] overflow-hidden p-0"
            onClick={e => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between px-6 py-5 text-white"
              style={{ background: 'linear-gradient(120deg, var(--primary), var(--tertiary))' }}
            >
              <div>
                <p className="font-display text-[19px] font-bold leading-none">SankalpPrep</p>
                <p className="mt-1 text-[11.5px] font-medium opacity-80">Student ID Card · 2026–27</p>
              </div>
              <button
                type="button"
                onClick={() => setShowId(false)}
                aria-label="Close ID card"
                className="pp-focus grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                <X size={17} />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary-soft font-display text-[19px] font-bold text-on-primary-soft">
                  {student.initials}
                </span>
                <div>
                  <p className="text-[18px] font-bold text-ink">{student.name}</p>
                  <p className="text-[12.5px] text-ink-2">{student.role}</p>
                </div>
              </div>
              <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line-2 pt-4 text-[13px]">
                <div>
                  <dt className="text-[11.5px] font-semibold text-ink-3">Roll number</dt>
                  <dd className="mt-0.5 font-semibold text-ink">{student.rollNo}</dd>
                </div>
                <div>
                  <dt className="text-[11.5px] font-semibold text-ink-3">Valid till</dt>
                  <dd className="mt-0.5 font-semibold text-ink">{student.validTill}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-[11.5px] font-semibold text-ink-3">Cohort</dt>
                  <dd className="mt-0.5 font-semibold text-ink">{student.cohort}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
