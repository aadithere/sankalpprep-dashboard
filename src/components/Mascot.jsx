// Sankalp AI mascot: a friendly owl-bot used in onboarding and AI cards.

export default function Mascot({ size = 120, className = '', mood = 'happy' }) {
  return (
    <svg viewBox="0 0 160 160" width={size} height={size} className={className} aria-hidden="true">
      <defs>
        <linearGradient id="ppMascotBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4b82ff" />
          <stop offset="1" stopColor="#2453e0" />
        </linearGradient>
      </defs>
      {/* feet */}
      <ellipse cx="62" cy="148" rx="12" ry="6" fill="#ff8c67" />
      <ellipse cx="98" cy="148" rx="12" ry="6" fill="#ff8c67" />
      {/* ear tufts */}
      <path d="M34 48 L28 18 L56 34 Z" fill="#2453e0" />
      <path d="M126 48 L132 18 L104 34 Z" fill="#2453e0" />
      {/* body */}
      <ellipse cx="80" cy="92" rx="56" ry="58" fill="url(#ppMascotBody)" />
      {/* belly */}
      <ellipse cx="80" cy="112" rx="34" ry="32" fill="#eaf1ff" opacity="0.95" />
      {/* eyes */}
      <circle cx="60" cy="78" r="20" fill="#ffffff" />
      <circle cx="100" cy="78" r="20" fill="#ffffff" />
      {mood === 'wink' ? (
        <path d="M90 78 q10 -8 20 0" fill="none" stroke="#162137" strokeWidth="5" strokeLinecap="round" />
      ) : (
        <>
          <circle cx="63" cy="80" r="9.5" fill="#162137" />
          <circle cx="97" cy="80" r="9.5" fill="#162137" />
          <circle cx="66" cy="76" r="3.2" fill="#ffffff" />
          <circle cx="100" cy="76" r="3.2" fill="#ffffff" />
        </>
      )}
      {/* beak */}
      <path d="M72 94 L80 104 L88 94 Z" fill="#ff8c67" />
      {/* chest spark */}
      <path
        d="M80 116 l4.5 9 9 4.5 -9 4.5 -4.5 9 -4.5 -9 -9 -4.5 9 -4.5 z"
        fill="#2966ff"
        opacity="0.85"
      />
      {/* antenna spark */}
      <path d="M80 34 v-10" stroke="#ff8c67" strokeWidth="4" strokeLinecap="round" />
      <circle cx="80" cy="20" r="6" fill="#ff8c67" />
    </svg>
  );
}
