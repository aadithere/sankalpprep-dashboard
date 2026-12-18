import { useId } from 'react';
import portrait from '../assets/idcard-portrait.png';

// Lavender MUN-style student ID card rebuilt in code. It flips to a back side with
// full details, takes an uploaded photo, and supports colour themes.

export const CARD_THEMES = [
  { id: 'lavender', label: 'Lavender' },
  { id: 'ocean', label: 'Ocean' },
  { id: 'sunset', label: 'Sunset' },
  { id: 'mint', label: 'Mint' },
  { id: 'midnight', label: 'Midnight' }
];

const BANDS = [
  { tone: 'light', text: 'SANKALP PREP • AI SCHOLAR • CLASS 10 • ' },
  { tone: 'mid', text: 'CBSE FOUNDATION • AI SUBJECT 417 • SANKALP PREP • ' },
  { tone: 'light', text: 'SANKALP PREP • ROLL NO • ' },
  { tone: 'deep', text: 'AI TOPPER BATCH • SANKALP PREP • 2026-27 • ' }
];

export function IdCardFace({
  student = {},
  photo,
  theme = 'lavender',
  flipped = false,
  onFlip,
  showLanyard = true,
  details = {}
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const fullName = student.name || 'Rahul Sharma';
  const parts = fullName.trim().split(/\s+/);
  const first = (parts[0] || 'Rahul').toUpperCase();
  const roll = details.rollNo || student.rollNo || 'SP-2027-04182';
  const validTill = details.validTill || student.validTill || '31 March 2027';
  const track = details.track || student.targetExam || 'Class 10 Boards';
  const session = details.session || '2026-27';
  const subjects = details.subjects || [];
  const xp = details.xp ?? 0;
  const email = details.email || '';

  const flipProps = onFlip
    ? {
        role: 'button',
        tabIndex: 0,
        'aria-pressed': flipped,
        'aria-label': flipped ? 'Show front of ID card' : 'Show back of ID card with all details',
        onClick: onFlip,
        onKeyDown: e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onFlip();
          }
        }
      }
    : {};

  return (
    <div className={`pp-idcard-stage ${onFlip ? 'is-flippable' : ''}`}>
      {showLanyard && (
        <div className="pp-idcard-lanyard" aria-hidden="true">
          <svg viewBox="0 0 220 150" width="176" height="120">
            <defs>
              <linearGradient id={`${uid}Strap`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#3b63e8" />
                <stop offset="1" stopColor="#2442b8" />
              </linearGradient>
              <linearGradient id={`${uid}Metal`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f4f6fa" />
                <stop offset="0.5" stopColor="#9aa2b1" />
                <stop offset="1" stopColor="#e6e9ef" />
              </linearGradient>
            </defs>
            <path d="M40 -6 L104 92 L116 92 L180 -6" fill="none" stroke={`url(#${uid}Strap)`} strokeWidth="15" />
            <path
              d="M40 -6 L104 92 L116 92 L180 -6"
              fill="none"
              stroke="#7d9bff"
              strokeWidth="15"
              strokeDasharray="2 5"
              opacity="0.55"
            />
            <rect x="99" y="82" width="22" height="24" rx="4" fill={`url(#${uid}Metal)`} stroke="#6c7484" strokeWidth="1" />
            <path d="M110 106 v10" stroke="#c9ced8" strokeWidth="5" strokeLinecap="round" />
            <path
              d="M110 116 c-10 0 -14 8 -14 15 c0 7 6 12 14 12 c8 0 14 -5 14 -12 c0 -7 -4 -15 -14 -15 z"
              fill="none"
              stroke={`url(#${uid}Metal)`}
              strokeWidth="4.5"
            />
          </svg>
        </div>
      )}

      <div className={`pp-idcard-flip ${flipped ? 'is-flipped' : ''}`} {...flipProps}>
        <div className="pp-idcard-inner">
          {/* ---------- FRONT ---------- */}
          <div className={`pp-idcard pp-idcard-theme-${theme} is-front`} role="img" aria-label={`Student ID card of ${fullName}`}>
            <div className="pp-idcard-base" />

            <svg className="pp-idcard-pattern" viewBox="0 0 360 495" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <pattern id={`${uid}Wave`} width="58" height="58" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)">
                  <rect width="58" height="58" className="pp-pat-bg" />
                  <path d="M-10 6 C 4 0, 14 14, 28 8 S 52 0, 68 8" className="pp-pat-ink" fill="none" strokeWidth="8.5" />
                  <path d="M-10 25 C 4 19, 14 33, 28 27 S 52 19, 68 27" className="pp-pat-ink" fill="none" strokeWidth="8.5" />
                  <path d="M-10 44 C 4 38, 14 52, 28 46 S 52 38, 68 46" className="pp-pat-ink" fill="none" strokeWidth="8.5" />
                </pattern>
                <radialGradient id={`${uid}Glow`} cx="82%" cy="92%" r="72%">
                  <stop offset="0" className="pp-pat-glow-a" stopOpacity="0.9" />
                  <stop offset="0.55" className="pp-pat-glow-b" stopOpacity="0.35" />
                  <stop offset="1" stopColor="#ffffff" stopOpacity="0.15" />
                </radialGradient>
              </defs>
              <rect width="360" height="495" fill={`url(#${uid}Wave)`} />
              <rect width="360" height="495" fill={`url(#${uid}Glow)`} />
            </svg>

            <div className="pp-idcard-logo" aria-hidden="true">
              <span>SANKALP</span>
              <span>PREP</span>
            </div>

            <div className="pp-idcard-name" aria-hidden="true">
              {first}
            </div>

            <img
              className={`pp-idcard-person ${photo ? 'is-custom' : ''}`}
              src={photo || portrait}
              alt=""
              draggable="false"
            />

            <div className="pp-idcard-ribbons" aria-hidden="true">
              {BANDS.map((b, i) => (
                <div key={i} className={`pp-idcard-ribbon is-${b.tone}`}>
                  <span>
                    {b.text}
                    {b.text}
                    {b.text}
                  </span>
                </div>
              ))}
            </div>

            <div className="pp-idcard-hole" aria-hidden="true" />
            <div className="pp-idcard-shine" aria-hidden="true" />
          </div>

          {/* ---------- BACK ---------- */}
          <div className={`pp-idcard pp-idcard-theme-${theme} is-back`} aria-hidden={!flipped}>
            <div className="pp-idcard-back-pattern" aria-hidden="true" />
            <div className="pp-idcard-back-head">
              <div className="pp-idcard-back-brand">
                <span className="pp-idcard-back-mark">S</span>
                <div>
                  <p className="pp-idcard-back-title">SankalpPrep</p>
                  <p className="pp-idcard-back-sub">Student ID · {session}</p>
                </div>
              </div>
              <div className="pp-idcard-hole pp-idcard-hole-back" aria-hidden="true" />
            </div>

            <div className="pp-idcard-back-body">
              <p className="pp-idcard-back-name">{fullName}</p>
              <p className="pp-idcard-back-role">{track}</p>

              <dl className="pp-idcard-back-grid">
                <div>
                  <dt>Roll number</dt>
                  <dd>{roll}</dd>
                </div>
                <div>
                  <dt>Session</dt>
                  <dd>{session}</dd>
                </div>
                <div>
                  <dt>Valid till</dt>
                  <dd>{validTill}</dd>
                </div>
                <div>
                  <dt>XP earned</dt>
                  <dd>{Number(xp).toLocaleString('en-IN')} XP</dd>
                </div>
                {email && (
                  <div className="is-wide">
                    <dt>Email</dt>
                    <dd>{email}</dd>
                  </div>
                )}
                <div className="is-wide">
                  <dt>Subjects</dt>
                  <dd>{subjects.length ? subjects.join(' · ') : 'All Class 10 subjects'}</dd>
                </div>
              </dl>

              <div className="pp-idcard-back-foot">
                <p>AI mentor: Sankalp AI · 24×7</p>
                <p>If found, return to the student. Tap the card to flip back.</p>
              </div>
            </div>
            <div className="pp-idcard-shine" aria-hidden="true" />
          </div>
        </div>
      </div>

      <span className="sr-only">
        {fullName}, {track}, roll number {roll}, valid till {validTill}
      </span>
    </div>
  );
}

export default IdCardFace;
