export const tones = {
  primary: {
    soft: 'bg-primary-soft text-on-primary-soft',
    solid: 'bg-primary text-on-primary',
    text: 'text-on-primary-soft',
    bar: 'bg-primary',
    hex: 'var(--primary)'
  },
  secondary: {
    soft: 'bg-secondary-soft text-on-secondary-soft',
    solid: 'bg-secondary text-[#421101]',
    text: 'text-on-secondary-soft',
    bar: 'bg-secondary',
    hex: 'var(--secondary)'
  },
  tertiary: {
    soft: 'bg-tertiary-soft text-on-tertiary-soft',
    solid: 'bg-tertiary text-white',
    text: 'text-on-tertiary-soft',
    bar: 'bg-tertiary',
    hex: 'var(--tertiary)'
  },
  success: {
    soft: 'bg-success-soft text-success',
    solid: 'bg-success text-white',
    text: 'text-success',
    bar: 'bg-success',
    hex: 'var(--success)'
  },
  warning: {
    soft: 'bg-warning-soft text-warning',
    solid: 'bg-warning text-white',
    text: 'text-warning',
    bar: 'bg-warning',
    hex: 'var(--warning)'
  },
  danger: {
    soft: 'bg-danger-soft text-danger',
    solid: 'bg-danger text-white',
    text: 'text-danger',
    bar: 'bg-danger',
    hex: 'var(--danger)'
  },
  neutral: {
    soft: 'bg-surface-2 text-ink-2',
    solid: 'bg-ink text-bg',
    text: 'text-ink-2',
    bar: 'bg-ink-3',
    hex: 'var(--ink-3)'
  }
};

export const difficultyTone = { Easy: 'success', Medium: 'warning', Hard: 'danger' };

export function tone(name) {
  return tones[name] || tones.neutral;
}

export function Card({ className = '', children, ...rest }) {
  return (
    <div className={`pp-card ${className}`} {...rest}>
      {children}
    </div>
  );
}

export function Badge({ tone: t = 'neutral', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-semibold leading-none ${tone(t).soft} ${className}`}
    >
      {children}
    </span>
  );
}

export function IconTile({ tone: t = 'primary', className = '', children }) {
  return (
    <span
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${tone(t).soft} ${className}`}
    >
      {children}
    </span>
  );
}

export function PageHeader({ eyebrow, title, desc, children }) {
  return (
    <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="pp-eyebrow mb-2">{eyebrow}</p>}
        <h1 className="text-[34px] font-bold leading-[1.05] text-ink">{title}</h1>
        {desc && <p className="mt-2 max-w-2xl text-[14.5px] text-ink-2">{desc}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-3">{children}</div>}
    </header>
  );
}

export function SectionHead({ title, desc, action, className = '' }) {
  return (
    <div className={`mb-4 flex flex-wrap items-end justify-between gap-3 ${className}`}>
      <div>
        <h2 className="text-[19px] font-bold text-ink">{title}</h2>
        {desc && <p className="mt-1 text-[13px] text-ink-2">{desc}</p>}
      </div>
      {action}
    </div>
  );
}

export function ProgressBar({ value, max = 100, tone: t = 'primary', className = '', height = 'h-2' }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className={`w-full overflow-hidden rounded-full bg-surface-2 ${height} ${className}`}>
      <div
        className={`${height} rounded-full ${tone(t).bar} transition-[width] duration-700`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
