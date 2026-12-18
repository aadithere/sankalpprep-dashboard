'use client';

import { useEffect, useRef } from 'react';

const EASINGS = {
  linear: t => t,
  'ease-in': t => t * t,
  'ease-out': t => 1 - Math.pow(1 - t, 3),
  'ease-in-out': t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const ClickSpark = ({
  sparkColor = '#fff',
  sparkSize = 12,
  sparkRadius = 26,
  sparkCount = 8,
  sparkWidth = 2,
  duration = 500,
  easing = 'ease-out',
  className = '',
  style,
  children
}) => {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!root || !canvas || !ctx) return undefined;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const colors = (Array.isArray(sparkColor) ? sparkColor : [sparkColor]).filter(Boolean);
    const palette = colors.length ? colors : ['#ffffff'];
    const ease = EASINGS[easing] ?? EASINGS['ease-out'];
    const bursts = [];
    let raf = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = root.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(root);

    const frame = now => {
      raf = 0;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (let i = bursts.length - 1; i >= 0; i--) {
        const burst = bursts[i];
        const elapsed = now - burst.start;
        const life = reduced ? 320 : duration;
        if (elapsed >= life) {
          bursts.splice(i, 1);
          continue;
        }
        const p = elapsed / life;
        const e = reduced ? 0.55 : ease(clamp(p, 0, 1));
        const fade = 1 - p;
        for (const spark of burst.sparks) {
          const distance = sparkRadius * spark.reach * e;
          const length = sparkSize * spark.scale * (reduced ? 0.5 : Math.pow(1 - p, 1.6));
          const x1 = burst.x + Math.cos(spark.angle) * distance;
          const y1 = burst.y + Math.sin(spark.angle) * distance;
          const x2 = burst.x + Math.cos(spark.angle) * (distance + Math.max(0.01, length));
          const y2 = burst.y + Math.sin(spark.angle) * (distance + Math.max(0.01, length));
          ctx.globalAlpha = fade;
          ctx.strokeStyle = spark.color;
          ctx.lineWidth = sparkWidth * spark.scale;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      if (bursts.length) raf = requestAnimationFrame(frame);
    };

    const spawn = (clientX, clientY) => {
      const rect = root.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const offset = Math.floor(Math.random() * palette.length);
      const sparks = Array.from({ length: sparkCount }, (_, i) => ({
        angle: (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.4,
        reach: 1 + (Math.random() - 0.5) * 0.5,
        scale: 1 + (Math.random() - 0.5) * 0.6,
        color: palette[(i + offset) % palette.length]
      }));
      bursts.push({ x, y, start: performance.now(), sparks });
      if (bursts.length > 12) bursts.shift();
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const onPointerDown = event => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      spawn(event.clientX, event.clientY);
    };
    const onClick = event => {
      if ('pointerType' in event && event.pointerType === 'mouse') return;
      if (event.detail === 0) {
        const target = event.target instanceof Element ? event.target : root;
        const rect = target.getBoundingClientRect();
        spawn(rect.left + rect.width / 2, rect.top + rect.height / 2);
        return;
      }
      spawn(event.clientX, event.clientY);
    };

    root.addEventListener('pointerdown', onPointerDown);
    root.addEventListener('click', onClick);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      root.removeEventListener('pointerdown', onPointerDown);
      root.removeEventListener('click', onClick);
    };
  }, [sparkColor, sparkSize, sparkRadius, sparkCount, sparkWidth, duration, easing]);

  return (
    <div ref={rootRef} className={className} style={{ position: 'relative', isolation: 'isolate', ...style }}>
      {children}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 20,
          pointerEvents: 'none'
        }}
      />
    </div>
  );
};

export default ClickSpark;
