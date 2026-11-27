import type { ReactNode } from 'react';
import { ScrewHead } from './art/workshop-motifs';
import { SiteLink } from './site-link';

export function ClosingCta({
  heading,
  note,
  buttonLabel = 'Send a repair enquiry',
  href = '/contact/',
}: {
  heading: ReactNode;
  note?: ReactNode;
  buttonLabel?: string;
  href?: string;
}) {
  return (
    <section className="relative bg-primary text-on-primary">
      <ScrewHead className="pointer-events-none absolute top-1/2 left-3.5 hidden h-4 w-4 -translate-y-1/2 opacity-85 sm:block print-hide-art" angle={28} />
      <ScrewHead className="pointer-events-none absolute top-1/2 right-3.5 hidden h-4 w-4 -translate-y-1/2 opacity-85 sm:block print-hide-art" angle={-32} />
      <div className="wrap flex flex-col items-start justify-between gap-6 py-10 sm:flex-row sm:items-center sm:py-12">
        <div className="max-w-2xl">
          <h2 className="display-heading text-[clamp(2.1rem,4.5vw,3.4rem)] text-on-primary">
            {heading}
          </h2>
          {note ? <p className="mt-2 text-base text-on-primary/90">{note}</p> : null}
        </div>
        <SiteLink href={href} className="button button-inverted shrink-0">
          {buttonLabel}
        </SiteLink>
      </div>
    </section>
  );
}
