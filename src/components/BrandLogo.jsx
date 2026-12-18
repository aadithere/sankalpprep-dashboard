// SankalpPrep brand mark: a lit diya lamp on a rounded blue tile.
// Matches the "Sankalp" mascot used on the sign-in page.

export default function BrandLogo({ size = 40, className = '' }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} className={className} aria-hidden="true">
      <defs>
        <linearGradient id="spLogoBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4a7dff" />
          <stop offset="55%" stopColor="#2455e6" />
          <stop offset="100%" stopColor="#122d8c" />
        </linearGradient>
        <linearGradient id="spLogoBowl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#a9c2ff" />
        </linearGradient>
        <linearGradient id="spLogoFlame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe27a" />
          <stop offset="55%" stopColor="#ffa51f" />
          <stop offset="100%" stopColor="#ff6a1a" />
        </linearGradient>
      </defs>

      <rect width="48" height="48" rx="14" fill="url(#spLogoBg)" />
      <path
        d="M0 14 C0 6.3 6.3 0 14 0 H34 C41.7 0 48 6.3 48 14 V18 C34 24 14 24 0 18 Z"
        fill="#ffffff"
        opacity="0.1"
      />

      {/* warm glow behind the flame */}
      <circle cx="24" cy="19" r="15" fill="#ffb020" opacity="0.26" />

      {/* sparkles */}
      <path d="M10.5 8.5 l1.3 3 3 1.3 -3 1.3 -1.3 3 -1.3 -3 -3 -1.3 3 -1.3 z" fill="#ffd76a" opacity="0.95" />
      <circle cx="38.5" cy="11" r="1.3" fill="#ffd76a" opacity="0.85" />
      <circle cx="37" cy="21" r="1" fill="#ffffff" opacity="0.7" />

      {/* bowl */}
      <path d="M11 26.5 C11 35.4 17.2 41 24 41 C30.8 41 37 35.4 37 26.5 Z" fill="url(#spLogoBowl)" />
      <ellipse cx="24" cy="26.5" rx="13" ry="3.6" fill="#eef4ff" />
      <ellipse cx="24" cy="26.6" rx="10.4" ry="2.4" fill="#1b3aa8" opacity="0.35" />

      {/* wick + flame */}
      <rect x="22.7" y="22.8" width="2.6" height="5.2" rx="1.3" fill="#162137" />
      <path
        d="M24 5.5 C28.2 11.6 31 16.4 28.8 21 C27.7 23.3 25.9 24.4 24 24.4 C22.1 24.4 20.3 23.3 19.2 21 C17 16.4 19.8 11.6 24 5.5 Z"
        fill="url(#spLogoFlame)"
      />
      <path
        d="M24 13.5 C26.1 16.5 27.2 19.3 25.9 21.9 C25.2 23.2 24.5 23.8 24 23.8 C23.5 23.8 22.8 23.2 22.1 21.9 C20.8 19.3 21.9 16.5 24 13.5 Z"
        fill="#fff4c9"
      />
    </svg>
  );
}
