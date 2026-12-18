import portrait from '../assets/idcard-portrait.png';

// Lavender "MUN-style" student ID card, rebuilt in code to match the reference photo:
// wavy purple contour pattern, white left panel with two-line logo, big condensed
// white name, cut-out student photo, and diagonal ribbon bands crossing the body.

const BANDS = [
  { tone: 'light', text: 'SANKALP PREP • AI SCHOLAR • CLASS 10 • ' },
  { tone: 'mid', text: 'CBSE FOUNDATION • AI SUBJECT 417 • SANKALP PREP • ' },
  { tone: 'light', text: 'SANKALP PREP • ROLL NO • ' },
  { tone: 'deep', text: 'AI TOPPER BATCH • SANKALP PREP • 2026-27 • ' }
];

export default function IdCard({ student = {} }) {
  const fullName = student.name || 'Rahul Sharma';
  const parts = fullName.trim().split(/\s+/);
  const first = (parts[0] || 'Rahul').toUpperCase();
  const roll = student.rollNo || 'SP-2027-04182';

  return (
    <div className="pp-idcard-stage">
      <div className="pp-idcard-lanyard" aria-hidden="true">
        <svg viewBox="0 0 220 150" width="176" height="120">
          <defs>
            <linearGradient id="ppStrap" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3b63e8" />
              <stop offset="1" stopColor="#2442b8" />
            </linearGradient>
            <linearGradient id="ppMetal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f4f6fa" />
              <stop offset="0.5" stopColor="#9aa2b1" />
              <stop offset="1" stopColor="#e6e9ef" />
            </linearGradient>
          </defs>
          {/* woven blue strap in a V */}
          <path d="M40 -6 L104 92 L116 92 L180 -6" fill="none" stroke="url(#ppStrap)" strokeWidth="15" />
          <path
            d="M40 -6 L104 92 L116 92 L180 -6"
            fill="none"
            stroke="#7d9bff"
            strokeWidth="15"
            strokeDasharray="2 5"
            opacity="0.55"
          />
          {/* metal crimp + clip */}
          <rect x="99" y="82" width="22" height="24" rx="4" fill="url(#ppMetal)" stroke="#6c7484" strokeWidth="1" />
          <path d="M110 106 v10" stroke="#c9ced8" strokeWidth="5" strokeLinecap="round" />
          <path
            d="M110 116 c-10 0 -14 8 -14 15 c0 7 6 12 14 12 c8 0 14 -5 14 -12 c0 -7 -4 -15 -14 -15 z"
            fill="none"
            stroke="url(#ppMetal)"
            strokeWidth="4.5"
          />
        </svg>
      </div>

      <div className="pp-idcard" role="img" aria-label={`Student ID card of ${fullName}`}>
        <div className="pp-idcard-base" />

        <svg className="pp-idcard-pattern" viewBox="0 0 360 495" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <pattern id="ppIdWave" width="58" height="58" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)">
              <rect width="58" height="58" fill="#cdb1f5" />
              <path d="M-10 6 C 4 0, 14 14, 28 8 S 52 0, 68 8" fill="none" stroke="#22123a" strokeWidth="8.5" />
              <path d="M-10 25 C 4 19, 14 33, 28 27 S 52 19, 68 27" fill="none" stroke="#22123a" strokeWidth="8.5" />
              <path d="M-10 44 C 4 38, 14 52, 28 46 S 52 38, 68 46" fill="none" stroke="#22123a" strokeWidth="8.5" />
            </pattern>
            <radialGradient id="ppIdGlow" cx="82%" cy="92%" r="72%">
              <stop offset="0" stopColor="#a77df2" stopOpacity="0.9" />
              <stop offset="0.55" stopColor="#c7a8f7" stopOpacity="0.35" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0.15" />
            </radialGradient>
          </defs>
          <rect width="360" height="495" fill="url(#ppIdWave)" />
          <rect width="360" height="495" fill="url(#ppIdGlow)" />
        </svg>

        <div className="pp-idcard-logo" aria-hidden="true">
          <span>SANKALP</span>
          <span>PREP</span>
        </div>

        <div className="pp-idcard-name" aria-hidden="true">
          {first}
        </div>

        <img className="pp-idcard-person" src={portrait} alt="" draggable="false" />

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

      <span className="sr-only">
        {fullName}, {student.role || 'Student'}, roll number {roll}, valid till {student.validTill || '31 March 2027'}
      </span>
    </div>
  );
}
