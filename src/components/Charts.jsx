import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

function useElementWidth() {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const update = () => setWidth(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width];
}

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/* Catmull-Rom → cubic bezier smooth path */
function smoothPath(pts) {
  if (pts.length < 2) return '';
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`;
  }
  return d;
}

export function LineChart({ data, height = 270, yMin, yMax, unit = '' }) {
  const [wrapRef, width] = useElementWidth();
  const pathRef = useRef(null);
  const areaRef = useRef(null);
  const dotsRef = useRef([]);
  const [hover, setHover] = useState(null);

  const w = Math.max(width, 320);
  const pad = { top: 20, right: 16, bottom: 30, left: 40 };
  const innerW = w - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  // Fit the axis to the score range, unless fixed limits are given.
  const lo = Math.min(...data.map(d => d.score));
  const hi = Math.max(...data.map(d => d.score));
  const spread = hi - lo || 10;
  const minTick = yMin ?? Math.max(0, Math.floor((lo - spread) / 10) * 10);
  const maxTick = yMax ?? Math.ceil((hi + spread) / 10) * 10;
  const ticks = [0, 1, 2, 3, 4].map(i => Math.round(minTick + ((maxTick - minTick) * i) / 4));
  const x = i => pad.left + (innerW * i) / Math.max(1, data.length - 1);
  const y = v => pad.top + innerH - ((v - minTick) / (maxTick - minTick)) * innerH;
  const pts = data.map((d, i) => ({ x: x(i), y: y(d.score), ...d }));
  const line = smoothPath(pts);
  const area = `${line} L ${pts[pts.length - 1].x} ${pad.top + innerH} L ${pts[0].x} ${pad.top + innerH} Z`;

  useIsoLayoutEffect(() => {
    const path = pathRef.current;
    if (!path) return undefined;
    const ctx = gsap.context(() => {
      if (reduceMotion()) return;
      const len = path.getTotalLength();
      gsap.fromTo(
        path,
        { strokeDasharray: len, strokeDashoffset: len },
        { strokeDashoffset: 0, duration: 1.5, ease: 'power2.out' }
      );
      if (areaRef.current) {
        gsap.fromTo(areaRef.current, { opacity: 0 }, { opacity: 1, duration: 1.1, delay: 0.35, ease: 'power2.out' });
      }
      gsap.fromTo(
        dotsRef.current.filter(Boolean),
        { scale: 0, opacity: 0, transformOrigin: 'center' },
        { scale: 1, opacity: 1, duration: 0.45, stagger: 0.06, delay: 0.5, ease: 'back.out(2)' }
      );
    });
    return () => ctx.revert();
  }, [line, width]);

  const onMove = e => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * w;
    let best = 0;
    let bestDist = Infinity;
    pts.forEach((p, i) => {
      const d = Math.abs(p.x - px);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setHover(best);
  };

  const active = hover !== null ? pts[hover] : null;

  return (
    <div ref={wrapRef} className="relative w-full" style={{ height }}>
      {width > 0 && (
        <svg
          width={w}
          height={height}
          viewBox={`0 0 ${w} ${height}`}
          className="block touch-none select-none"
          onMouseMove={onMove}
          onMouseLeave={() => setHover(null)}
          role="img"
          aria-label="Mock test score progression"
        >
          <defs>
            <linearGradient id="pp-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.26" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
            </linearGradient>
          </defs>

          {ticks.map(t => (
            <g key={t}>
              <line
                x1={pad.left}
                x2={w - pad.right}
                y1={y(t)}
                y2={y(t)}
                stroke="var(--line-2)"
                strokeWidth="1"
                strokeDasharray={t === yMin ? '0' : '4 5'}
              />
              <text x={pad.left - 10} y={y(t) + 4} textAnchor="end" fontSize="11" fill="var(--ink-3)">
                {t}
              </text>
            </g>
          ))}

          {data.map((d, i) => (
            <text key={d.label} x={x(i)} y={height - 8} textAnchor="middle" fontSize="11" fill="var(--ink-3)">
              {d.label.replace('Mock ', 'M')}
            </text>
          ))}

          <path ref={areaRef} d={area} fill="url(#pp-area)" />
          <path
            ref={pathRef}
            d={line}
            fill="none"
            stroke="var(--primary)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {hover !== null && active && (
            <line
              x1={active.x}
              x2={active.x}
              y1={pad.top}
              y2={pad.top + innerH}
              stroke="var(--primary)"
              strokeOpacity="0.35"
              strokeDasharray="3 4"
            />
          )}

          {pts.map((p, i) => (
            <g key={p.label}>
              <circle
                ref={el => (dotsRef.current[i] = el)}
                cx={p.x}
                cy={p.y}
                r={hover === i ? 5.5 : 3.6}
                fill="var(--surface)"
                stroke="var(--primary)"
                strokeWidth="2.4"
              />
            </g>
          ))}
        </svg>
      )}

      {active && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 rounded-xl border border-line bg-surface px-3 py-2 text-left shadow-lg"
          style={{ left: `${(active.x / w) * 100}%`, top: Math.max(0, active.y - 58) }}
        >
          <p className="text-[10.5px] font-semibold text-ink-3">{active.label}</p>
          <p className="pp-display-num mt-0.5 text-[17px] font-bold text-ink">
            {active.score}
            <span className="text-[12px] font-semibold text-ink-3">/{yMax}{unit}</span>
          </p>
        </div>
      )}
    </div>
  );
}

export function BarChart({ data, height = 250 }) {
  const barsRef = useRef([]);

  useIsoLayoutEffect(() => {
    const bars = barsRef.current.filter(Boolean);
    if (!bars.length || reduceMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bars,
        { height: '0%' },
        {
          height: i => `${(data[i].score / data[i].max) * 100}%`,
          duration: 1.1,
          stagger: 0.12,
          ease: 'power3.out'
        }
      );
    });
    return () => ctx.revert();
  }, [data]);

  return (
    <div className="w-full">
      <div className="flex gap-3">
        <div
          className="flex shrink-0 flex-col justify-between pb-0 text-right text-[11px] text-ink-3"
          style={{ height }}
        >
          {[100, 75, 50, 25, 0].map(t => (
            <span key={t} className="-translate-y-1/2 first:translate-y-0 last:translate-y-0">
              {t}%
            </span>
          ))}
        </div>
        <div className="relative flex-1">
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
            {[0, 1, 2, 3, 4].map(i => (
              <div key={i} className="h-px w-full bg-line-2" />
            ))}
          </div>
          <div className="relative flex items-end justify-around gap-6 px-4" style={{ height }}>
            {data.map((d, i) => {
              const pct = Math.round((d.score / d.max) * 100);
              return (
                <div key={d.label} className="flex h-full w-full max-w-[110px] flex-col items-center justify-end">
                  <div className="flex h-full w-full flex-col items-center justify-end">
                    <p className="pp-display-num mb-2 text-[18px] font-bold text-ink">
                      {d.score}
                      <span className="text-[12px] font-semibold text-ink-3">/{d.max}</span>
                    </p>
                    <div
                      ref={el => (barsRef.current[i] = el)}
                      className="w-full rounded-t-xl"
                      style={{
                        height: reduceMotion() ? `${pct}%` : '0%',
                        background: 'var(--primary)'
                      }}
                    >
                      <span className="sr-only">{pct}%</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="mt-3 flex gap-3">
        <div className="w-8 shrink-0" />
        <div className="flex flex-1 justify-around gap-6 px-4">
          {data.map((d, i) => (
            <div key={d.label} className="flex w-full max-w-[110px] items-center justify-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: 'var(--primary)' }}
              />
              <span className="text-[13px] font-semibold text-ink-2">{d.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const HEAT = [0, 18, 38, 62, 88];

export function Heatmap({ activity, weekDays }) {
  const gridRef = useRef(null);

  useIsoLayoutEffect(() => {
    const cells = gridRef.current?.querySelectorAll('[data-cell]');
    if (!cells?.length || reduceMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cells,
        { scale: 0.4, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, stagger: { each: 0.008, from: 'start' }, ease: 'back.out(1.8)' }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <div>
      <div className="flex gap-2.5">
        <div className="grid grid-rows-[repeat(7,15px)] gap-1.5 pt-px">
          {weekDays.map((d, i) => (
            <span key={d} className="flex h-[15px] items-center text-[10.5px] font-medium text-ink-3">
              {i % 2 === 0 ? d : ''}
            </span>
          ))}
        </div>
        <div ref={gridRef} className="grid grid-flow-col grid-rows-[repeat(7,15px)] gap-1.5">
          {activity.map((week, wi) =>
            week.map((level, di) => (
              <span
                key={`${wi}-${di}`}
                data-cell
                title={`Week ${wi + 1} · ${weekDays[di]} — ${level === 0 ? 'Rest day' : `${level * 1.5} h studied`}`}
                className="h-[15px] w-[15px] rounded-[4px]"
                style={{
                  background: `color-mix(in srgb, var(--primary) ${HEAT[level]}%, var(--surface-2))`
                }}
              />
            ))
          )}
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-[11.5px] text-ink-3">
        <span>Less</span>
        {HEAT.map(h => (
          <span
            key={h}
            className="h-[11px] w-[11px] rounded-[3px]"
            style={{ background: `color-mix(in srgb, var(--primary) ${h}%, var(--surface-2))` }}
          />
        ))}
        <span>More</span>
        <span className="ml-auto font-medium text-ink-2">Last 12 weeks · 78% active days</span>
      </div>
    </div>
  );
}

export function ProgressRing({ value, size = 148, stroke = 12, label, sublabel }) {
  const circleRef = useRef(null);
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;

  useIsoLayoutEffect(() => {
    const el = circleRef.current;
    if (!el) return undefined;
    if (reduceMotion()) {
      el.style.strokeDashoffset = `${c * (1 - value / 100)}`;
      return undefined;
    }
    const tween = gsap.fromTo(
      el,
      { strokeDashoffset: c },
      { strokeDashoffset: c * (1 - value / 100), duration: 1.4, ease: 'power3.out' }
    );
    return () => tween.kill();
  }, [value, c]);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--surface-2)" strokeWidth={stroke} />
        <circle
          ref={circleRef}
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--primary)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="pp-display-num text-[26px] font-bold text-ink">{label ?? `${value}%`}</span>
        {sublabel && <span className="mt-1 text-[11px] font-medium text-ink-3">{sublabel}</span>}
      </div>
    </div>
  );
}
