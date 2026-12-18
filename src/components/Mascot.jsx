// SankalpPrep mascot: "Sankalp" the little diya lamp. A warm study lamp with a pencil.
// Used on the sign-in page and in onboarding. Wears a Santa hat in the Christmas season.

import { isChristmasSeason } from '../lib/festive';

export default function Mascot({ size = 120, className = '', mood = 'happy', santa = isChristmasSeason() }) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} aria-hidden="true">
      <defs>
        <radialGradient id="ppMascotHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffb020" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#ffb020" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ppMascotFlame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd24a" />
          <stop offset="55%" stopColor="#ff9a1f" />
          <stop offset="100%" stopColor="#ff6a1a" />
        </linearGradient>
        <linearGradient id="ppMascotBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3f74ff" />
          <stop offset="100%" stopColor="#1c3aa8" />
        </linearGradient>
        <linearGradient id="ppMascotRim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8fb2ff" />
          <stop offset="100%" stopColor="#4d7bf0" />
        </linearGradient>
      </defs>

      {/* warm glow behind the flame */}
      <circle cx="100" cy="86" r="62" fill="url(#ppMascotHalo)" />

      {/* sparkles */}
      <path d="M50 54 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 z" fill="#ffb020" opacity="0.9" />
      <path d="M152 42 l2.4 5.6 5.6 2.4 -5.6 2.4 -2.4 5.6 -2.4 -5.6 -5.6 -2.4 5.6 -2.4 z" fill="#ffd24a" opacity="0.85" />
      <circle cx="64" cy="36" r="2.2" fill="#ffd24a" opacity="0.8" />
      <circle cx="140" cy="72" r="2" fill="#ffb020" opacity="0.8" />

      {/* feet */}
      <ellipse cx="76" cy="178" rx="15" ry="7.5" fill="#ff8c67" />
      <ellipse cx="124" cy="178" rx="15" ry="7.5" fill="#ff8c67" />

      {/* arms */}
      <path d="M44 140 Q28 136 23 124" fill="none" stroke="#2f5be0" strokeWidth="9" strokeLinecap="round" />
      <path d="M156 140 Q172 138 177 126" fill="none" stroke="#2f5be0" strokeWidth="9" strokeLinecap="round" />

      {/* pencil in the right hand */}
      <g transform="rotate(24 178 124)">
        <polygon points="172,78 178,60 184,78" fill="#f1d7b0" />
        <polygon points="175,70 178,60 181,70" fill="#162137" />
        <rect x="172" y="78" width="12" height="62" fill="#ffc93c" />
        <rect x="176" y="78" width="4" height="62" fill="#ffe08a" opacity="0.7" />
        <rect x="172" y="140" width="12" height="6" fill="#cbd5e1" />
        <rect x="172" y="146" width="12" height="10" rx="3" fill="#ff8c67" />
      </g>

      {/* bowl */}
      <path d="M36 122 C36 154 64 174 100 174 C136 174 164 154 164 122 Z" fill="url(#ppMascotBody)" />
      <ellipse cx="100" cy="122" rx="64" ry="15" fill="url(#ppMascotRim)" />
      <ellipse cx="100" cy="121" rx="52" ry="10" fill="#1b3aa8" opacity="0.55" />

      {/* wick + flame */}
      <rect x="97.5" y="108" width="5" height="12" rx="2.5" fill="#162137" />
      <path
        d="M100 46 C114 66 124 82 116 100 C112 110 106 114 100 114 C94 114 88 110 84 100 C76 82 86 66 100 46 Z"
        fill="url(#ppMascotFlame)"
      />
      <path
        d="M100 74 C108 84 112 94 107 104 C104.5 109 102 111 100 111 C98 111 95.5 109 93 104 C88 94 92 84 100 74 Z"
        fill="#ffe9a3"
      />

      {/* Santa hat (Christmas season) */}
      {santa && (
        <g>
          <path
            d="M72 50 C76 28 96 12 118 12 C128 12 136 18 140 26 C132 24 126 28 124 36 C122 42 126 47 130 50 Z"
            fill="#e03131"
          />
          <path d="M84 44 C88 30 100 20 114 17" fill="none" stroke="#ff7b7b" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          <rect x="66" y="46" width="68" height="15" rx="7.5" fill="#ffffff" />
          <rect x="66" y="54" width="68" height="7" rx="3.5" fill="#dbe5f7" opacity="0.8" />
          <circle cx="141" cy="27" r="8" fill="#ffffff" />
        </g>
      )}

      {/* face */}
      <circle cx="78" cy="146" r="13" fill="#ffffff" />
      <circle cx="122" cy="146" r="13" fill="#ffffff" />
      {mood === 'wink' ? (
        <>
          <circle cx="80" cy="147" r="6.5" fill="#162137" />
          <circle cx="82.5" cy="144" r="2.4" fill="#ffffff" />
          <path d="M112 146 q10 -8 20 0" fill="none" stroke="#162137" strokeWidth="4.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="80" cy="147" r="6.5" fill="#162137" />
          <circle cx="124" cy="147" r="6.5" fill="#162137" />
          <circle cx="82.5" cy="144" r="2.4" fill="#ffffff" />
          <circle cx="126.5" cy="144" r="2.4" fill="#ffffff" />
        </>
      )}
      <ellipse cx="60" cy="158" rx="8" ry="5" fill="#ff8c67" opacity="0.5" />
      <ellipse cx="140" cy="158" rx="8" ry="5" fill="#ff8c67" opacity="0.5" />
      <path d="M91 160 Q100 168 109 160" fill="none" stroke="#162137" strokeWidth="4" strokeLinecap="round" />

      {/* hands over the arms and pencil */}
      <circle cx="22" cy="122" r="7.5" fill="#8fb2ff" />
      <circle cx="178" cy="124" r="7.5" fill="#8fb2ff" />
    </svg>
  );
}
