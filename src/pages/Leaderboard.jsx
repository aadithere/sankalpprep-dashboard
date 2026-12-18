import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Flame, Sparkles, Trophy } from 'lucide-react';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import { usePrefs } from '../prefs';
import { useAuth } from '../auth';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Badge, Card, PageHeader, SectionHead } from '../components/ui';

const FALLBACK_PEERS = [
  { name: 'Aarav Mehta', xp: 2480, track: 'Class 10 Boards' },
  { name: 'Ishita Rao', xp: 2140, track: 'Class 10 Boards' },
  { name: 'Kabir Singh', xp: 1890, track: 'Class 10 Boards' },
  { name: 'Ananya Iyer', xp: 1710, track: 'Class 10 Boards' },
  { name: 'Rohan Das', xp: 1460, track: 'Class 10 Boards' },
  { name: 'Meera Joshi', xp: 1230, track: 'Class 10 Boards' },
  { name: 'Vivaan Shah', xp: 1080, track: 'Class 10 Boards' },
  { name: 'Sara Khan', xp: 950, track: 'Class 10 Boards' },
  { name: 'Arjun Nair', xp: 780, track: 'Class 10 Boards' },
  { name: 'Diya Patel', xp: 640, track: 'Class 10 Boards' },
  { name: 'Aditya Verma', xp: 510, track: 'Class 10 Boards' },
  { name: 'Nisha Gupta', xp: 380, track: 'Class 10 Boards' }
];

const medals = ['#d9a520', '#8f98a8', '#c07a4b'];

export default function Leaderboard() {
  const navigate = useNavigate();
  const { prefs } = usePrefs();
  const { user } = useAuth();
  const [peers, setPeers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      let demo = FALLBACK_PEERS;
      let real = [];
      if (isSupabaseConfigured && supabase) {
        try {
          const [d, p] = await Promise.all([
            supabase.from('demo_peers').select('name, xp, track').order('xp', { ascending: false }).limit(50),
            supabase.from('profiles').select('id, name, xp, track').order('xp', { ascending: false }).limit(50)
          ]);
          if (d.data?.length) demo = d.data;
          if (p.data?.length) real = p.data;
        } catch {
          /* fall back to the default list */
        }
      }
      if (!alive) return;

      const you = user
        ? null // the signed-in user row comes from profiles
        : { name: prefs.name || 'You', xp: Number(prefs.xp) || 0, track: prefs.track || 'Class 10 Boards', isMe: true };

      const rows = [
        ...demo.map(r => ({ ...r, isMe: false })),
        ...real.map(r => ({
          name: r.name || 'Student',
          xp: Number(r.xp) || 0,
          track: r.track || 'Class 10 Boards',
          isMe: !!user && r.id === user.id
        }))
      ];
      // If the signed-in user has no profile row yet, add their local XP.
      if (user && !rows.some(r => r.isMe)) {
        rows.push({
          name: prefs.name || (user.email ? user.email.split('@')[0] : 'You'),
          xp: Number(prefs.xp) || 0,
          track: prefs.track || 'Class 10 Boards',
          isMe: true
        });
      }
      if (you) rows.push(you);

      const sorted = rows
        .sort((a, b) => b.xp - a.xp)
        .map((r, i) => ({ ...r, rank: i + 1 }));
      setPeers(sorted);
      setLoading(false);
    })();
    return () => {
      alive = false;
    };
  }, [user, prefs.xp, prefs.name, prefs.track]);

  const me = useMemo(() => peers.find(p => p.isMe), [peers]);
  const top3 = peers.slice(0, 3);

  return (
    <div>
      <AnimatedContent trigger="mount" distance={16} duration={0.55}>
        <PageHeader
          eyebrow="XP leaderboard"
          title="Leaderboard"
          desc="Earn XP from onboarding, daily plan tasks and repeat-question quizzes. Climb the list."
        >
          <Badge tone="warning">
            <Flame size={13} /> {Number(prefs.xp || 0)} XP
          </Badge>
        </PageHeader>
      </AnimatedContent>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-8">
          <Card className="p-6">
            <SectionHead
              title="Top learners"
              desc="Your rank updates as you earn XP."
              action={me ? <Badge tone="primary">You are #{me.rank}</Badge> : null}
            />
            {loading ? (
              <div className="flex flex-col gap-3">
                {[0, 1, 2, 3, 4].map(i => (
                  <div key={i} className="pp-skeleton h-12 w-full" />
                ))}
              </div>
            ) : (
              <>
                <div className="grid gap-3 sm:grid-cols-3">
                  {top3.map((p, i) => (
                    <div
                      key={`${p.name}-${p.rank}`}
                      className={`rounded-2xl border p-4 text-center ${
                        p.isMe ? 'border-primary bg-primary-soft' : 'border-line-2 bg-surface-2/60'
                      }`}
                    >
                      <div
                        className="mx-auto grid h-11 w-11 place-items-center rounded-full font-display text-[17px] font-extrabold text-white"
                        style={{ background: medals[i] }}
                      >
                        {p.rank}
                      </div>
                      <p className="mt-3 truncate text-[13.5px] font-bold text-ink">{p.name}</p>
                      <p className="mt-0.5 text-[11.5px] text-ink-3">{p.track}</p>
                      <p className="mt-2 font-display text-[18px] font-bold text-ink">{Number(p.xp).toLocaleString('en-IN')} XP</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 overflow-hidden rounded-2xl border border-line-2">
                  {peers.map(p => (
                    <div key={`${p.name}-${p.rank}`} className={`pp-leader-row ${p.isMe ? 'is-you' : ''}`}>
                      <span className="pp-leader-rank">{p.rank}</span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13.5px] font-bold text-ink">
                          {p.name}
                          {p.isMe && <span className="ml-2 text-[11px] font-bold text-on-primary-soft">You</span>}
                        </p>
                        <p className="text-[11.5px] text-ink-3">{p.track}</p>
                      </div>
                      <span className="font-display text-[15px] font-bold tabular-nums text-ink">
                        {Number(p.xp).toLocaleString('en-IN')} XP
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </Card>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-4">
          <Card className="p-6">
            <SectionHead title="How to earn XP" desc="Simple ways to move up." />
            <ul className="flex flex-col gap-3.5 text-[13px] leading-relaxed text-ink-2">
              <li className="flex gap-2.5">
                <Check size={15} className="mt-0.5 shrink-0 text-success" /> Finish onboarding: +50 XP
              </li>
              <li className="flex gap-2.5">
                <Check size={15} className="mt-0.5 shrink-0 text-success" /> Tick a daily plan task: +15 to +30 XP
              </li>
              <li className="flex gap-2.5">
                <Check size={15} className="mt-0.5 shrink-0 text-success" /> Correct quiz answer: +10 XP
              </li>
              <li className="flex gap-2.5">
                <Check size={15} className="mt-0.5 shrink-0 text-success" /> Quiz 70% or more: +15 XP bonus
              </li>
            </ul>
            <button
              type="button"
              onClick={() => navigate('/quiz')}
              className="pp-duo-btn is-primary mt-6 min-h-[46px] w-full"
            >
              <Sparkles size={16} /> Take a quiz
            </button>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-warning-soft text-warning">
                <Trophy size={18} />
              </span>
              <div>
                <p className="text-[14px] font-bold text-ink">Your total</p>
                <p className="text-[12px] text-ink-3">{me ? `Rank #${me.rank}` : 'Keep going'}</p>
              </div>
              <p className="ml-auto font-display text-[26px] font-extrabold text-ink">
                {Number(prefs.xp || 0).toLocaleString('en-IN')}
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
