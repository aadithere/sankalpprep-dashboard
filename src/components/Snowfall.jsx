import { useEffect, useRef, useState } from 'react';
import { isChristmasSeason } from '../lib/festive';

// Light snowfall overlay for the Christmas season. It never blocks clicks.
export default function Snowfall() {
  const canvasRef = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!isChristmasSeason()) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    setShow(true);
    return undefined;
  }, []);

  useEffect(() => {
    if (!show) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let flakes = [];
    let raf = 0;
    let last = 0;

    const makeFlake = (startTop = false) => {
      const r = 1.1 + Math.random() * 2.3;
      return {
        x: Math.random() * width,
        y: startTop ? -10 - Math.random() * height * 0.3 : Math.random() * height,
        r,
        vy: 16 + Math.random() * 38 + r * 4,
        drift: 8 + Math.random() * 22,
        phase: Math.random() * Math.PI * 2,
        freq: 0.4 + Math.random() * 0.9,
        alpha: 0.45 + Math.random() * 0.45
      };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(26, Math.min(72, Math.round(width / 26)));
      flakes = Array.from({ length: count }, () => makeFlake(false));
    };

    const draw = time => {
      if (!last) last = time;
      const dt = Math.min((time - last) / 1000, 0.05);
      last = time;
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.y += f.vy * dt;
        f.phase += f.freq * dt;
        if (f.y - f.r > height + 8) {
          Object.assign(f, makeFlake(true));
        }
        const x = f.x + Math.sin(f.phase) * f.drift;
        // soft blue halo so flakes show on light pages too
        ctx.beginPath();
        ctx.arc(x, f.y, f.r + 1.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(140, 175, 255, ${(f.alpha * 0.32).toFixed(3)})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha.toFixed(3)})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [show]);

  if (!show) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
      style={{ pointerEvents: 'none' }}
    />
  );
}
