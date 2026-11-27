import type { ReactNode } from 'react';

export function ScrewHead({ className = 'w-4 h-4', angle = 35 }: { className?: string; angle?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={className} fill="none">
      <circle cx="10" cy="10" r="8" fill="var(--plate)" stroke="var(--steel-deep)" strokeWidth="1.75" />
      <line
        x1="4.5"
        y1="10"
        x2="15.5"
        y2="10"
        stroke="var(--steel-deep)"
        strokeWidth="1.75"
        strokeLinecap="round"
        transform={`rotate(${angle} 10 10)`}
      />
    </svg>
  );
}

export function Rivet({ className = 'w-2.5 h-2.5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 12" className={className} fill="none">
      <circle cx="6" cy="6" r="4.2" fill="var(--steel)" stroke="var(--steel-deep)" strokeWidth="1.4" />
      <circle cx="4.8" cy="4.8" r="1.1" fill="var(--panel)" />
    </svg>
  );
}

export function IndicatorLampRow({
  label,
  litCount = 1,
  inverted = false,
  className = '',
}: {
  label: string;
  litCount?: 0 | 1 | 2 | 3;
  inverted?: boolean;
  className?: string;
}) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="inline-flex items-center gap-1.5" aria-hidden="true">
        {[0, 1, 2].map(i => (
          <span key={i} className="lamp-dot" data-lit={i < litCount ? 'true' : 'false'} />
        ))}
      </span>
      <span
        className={`stamp-label ${inverted ? 'text-steel-band-muted' : 'text-muted'}`}
      >
        {label}
      </span>
    </div>
  );
}

export function RulerEdge({ className = '' }: { className?: string }) {
  const ticks = Array.from({ length: 65 }, (_, i) => i);
  return (
    <div className={`w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg viewBox="0 0 640 16" className="h-4 w-full" preserveAspectRatio="none" fill="none">
        <line x1="0" y1="1.5" x2="640" y2="1.5" stroke="var(--steel-deep)" strokeWidth="1.75" />
        {ticks.map(i => {
          const x = i * 10;
          const height = i % 8 === 0 ? 14 : i % 4 === 0 ? 10 : 6;
          return (
            <line
              key={i}
              x1={x}
              y1="1.5"
              x2={x}
              y2={height}
              stroke="var(--steel-deep)"
              strokeWidth={i % 8 === 0 ? '1.6' : '1.1'}
              opacity={i % 4 === 0 ? '0.9' : '0.5'}
            />
          );
        })}
      </svg>
    </div>
  );
}

export function PerforatedBand({
  children,
  className = '',
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`perforated-band relative py-14 sm:py-18 ${className}`}>
      <ScrewHead className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 opacity-80 print-hide-art" angle={22} />
      <ScrewHead className="pointer-events-none absolute top-3.5 right-3.5 h-4 w-4 opacity-80 print-hide-art" angle={-40} />
      <ScrewHead className="pointer-events-none absolute bottom-3.5 left-3.5 h-4 w-4 opacity-80 print-hide-art" angle={68} />
      <ScrewHead className="pointer-events-none absolute bottom-3.5 right-3.5 h-4 w-4 opacity-80 print-hide-art" angle={12} />
      {children}
    </section>
  );
}

/* Small engineering line-drawing icons (1.75px stroke, round caps) */
export function IconWrenchScrewdriver({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a3.5 3.5 0 0 0 4.8 4.8l-7.9 7.9a1.8 1.8 0 0 1-2.5-2.5l7.9-7.9" />
      <path d="M5 5l4 4" />
      <path d="M15 15l4 4" />
      <path d="M3.5 6.5L6.5 3.5L9 6L6 9L3.5 6.5Z" />
    </svg>
  );
}

export function IconPhone({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5.5 4.5h3.2l1.6 4.1-2 1.6a12.4 12.4 0 0 0 5.5 5.5l1.6-2 4.1 1.6v3.2a1.8 1.8 0 0 1-1.9 1.8A15.4 15.4 0 0 1 3.7 6.4 1.8 1.8 0 0 1 5.5 4.5Z" />
    </svg>
  );
}

export function IconClock({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

export function IconCheckStamp({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M8.2 12.2l2.6 2.7 5.2-5.6" />
    </svg>
  );
}

export function IconLimitedStamp({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none">
      <circle cx="12" cy="12" r="8.5" stroke="var(--alert)" strokeWidth="1.9" />
      <path d="M12 3.5A8.5 8.5 0 0 1 12 20.5Z" fill="var(--alert)" />
    </svg>
  );
}

export function IconCrossStamp({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="var(--alert)" strokeWidth="1.9" strokeLinecap="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M8.8 8.8l6.4 6.4M15.2 8.8l-6.4 6.4" />
    </svg>
  );
}

export function IconDialPin({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l6 14-6-3.2L6 17l6-14Z" fill="var(--brass)" />
      <circle cx="12" cy="12" r="2" fill="var(--panel)" />
    </svg>
  );
}

export function IconCamera({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 20 19.5H4A1.5 1.5 0 0 1 2.5 18v-8A1.5 1.5 0 0 1 4 8.5Z" />
      <circle cx="12" cy="13.8" r="3.2" />
    </svg>
  );
}

export function IconMenu({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function IconClose({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
      <path d="M6 6l12 12M18 6l-12 12" />
    </svg>
  );
}
