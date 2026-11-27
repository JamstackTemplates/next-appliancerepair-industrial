import type { ReactNode } from 'react';
import { IndicatorLampRow, RulerEdge, ScrewHead } from './art/workshop-motifs';

/**
 * Console panel PageHead for all inner pages:
 * indicator lamp row, huge Alumni display title, ruler edge, and an optional
 * corner motif (appliance pictogram, ticket corner or plate corner) breaking out of the panel.
 */
export function PageHead({
  eyebrow,
  title,
  children,
  id,
  corner,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  id?: string;
  corner?: ReactNode;
}) {
  return (
    <header className="wrap pt-8 pb-6 sm:pt-12 sm:pb-8">
      <div className="hammertone-panel relative px-5 pt-6 pb-7 sm:px-9 sm:pt-8 sm:pb-9">
        <ScrewHead className="pointer-events-none absolute top-3 left-3 h-3.5 w-3.5 opacity-80 print-hide-art" angle={20} />
        <ScrewHead className="pointer-events-none absolute top-3 right-3 h-3.5 w-3.5 opacity-80 print-hide-art" angle={-45} />

        {corner ? (
          <div className="pointer-events-none absolute -top-5 right-5 hidden sm:block print-hide-art" aria-hidden="true">
            {corner}
          </div>
        ) : null}

        <IndicatorLampRow label={eyebrow} litCount={2} />

        <h1
          id={id}
          className="display-heading mt-3 max-w-[16ch] text-[clamp(2.9rem,7vw,5.2rem)] text-ink"
        >
          {title}
        </h1>

        {children ? (
          <div className="mt-4 max-w-(--measure) text-base text-muted sm:text-lg">
            {children}
          </div>
        ) : null}

        <RulerEdge className="mt-6" />
      </div>
    </header>
  );
}
