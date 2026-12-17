import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const format = (n, decimals) =>
  Number(n.toFixed(decimals)).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });

export default function CountUp({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  duration = 1.5,
  delay = 0,
  className = ''
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      el.textContent = prefix + format(value, decimals) + suffix;
      return undefined;
    }
    const state = { v: 0 };
    const tween = gsap.to(state, {
      v: value,
      duration,
      delay,
      ease: 'power3.out',
      onUpdate: () => {
        el.textContent = prefix + format(state.v, decimals) + suffix;
      }
    });
    return () => tween.kill();
  }, [value, prefix, suffix, decimals, duration, delay]);

  return (
    <span ref={ref} className={className}>
      {prefix}0{suffix}
    </span>
  );
}
