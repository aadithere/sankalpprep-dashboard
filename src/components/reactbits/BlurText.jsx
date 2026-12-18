'use client';

import { useEffect, useRef, useState } from 'react';

import './BlurText.css';

const BlurText = ({
  text = '',
  delay = 120,
  className = '',
  animateBy = 'words',
  direction = 'top',
  threshold = 0.1,
  blur = 10,
  distance = 24,
  duration = 0.6,
  trigger = 'view'
}) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(trigger === 'load');

  useEffect(() => {
    if (trigger === 'load') {
      setShown(true);
      return undefined;
    }
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [trigger, threshold]);

  const parts = animateBy === 'chars' ? Array.from(text) : text.split(' ');

  return (
    <span
      ref={ref}
      className={`blur-text blur-text--${direction}${shown ? ' is-in' : ''}${className ? ` ${className}` : ''}`}
      style={{
        '--bt-blur': `${blur}px`,
        '--bt-distance': `${distance}px`,
        '--bt-duration': `${duration}s`,
        '--bt-delay': `${delay}ms`
      }}
      aria-label={text}
    >
      {parts.map((part, i) => (
        <span
          key={`${part}-${i}`}
          className="blur-text__piece"
          style={{ transitionDelay: `${i * delay}ms` }}
          aria-hidden="true"
        >
          {part}
          {animateBy === 'words' && i < parts.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  );
};

export default BlurText;
