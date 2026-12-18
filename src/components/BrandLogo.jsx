// SankalpPrep brand mark: a flat diya lamp on a solid ink tile.
// Two colours, no gradients, no glow.

export default function BrandLogo({ size = 40, className = '' }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} className={className} aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#16244d" />
      <path d="M11 27h26c0 7.2-5.8 13-13 13S11 34.2 11 27Z" fill="#ffffff" />
      <rect x="22.6" y="23.6" width="2.8" height="4" rx="1.4" fill="#16244d" />
      <path
        d="M24 7c4.6 5.4 7.4 9.8 6.2 14.2-.9 3.4-3.4 5.3-6.2 5.3s-5.3-1.9-6.2-5.3C16.6 16.8 19.4 12.4 24 7Z"
        fill="#ffb020"
      />
      <path
        d="M24 15.6c2 2.4 3 4.4 2.4 6.4-.4 1.5-1.4 2.4-2.4 2.4s-2-.9-2.4-2.4c-.6-2 .4-4 2.4-6.4Z"
        fill="#fff1cc"
      />
    </svg>
  );
}
