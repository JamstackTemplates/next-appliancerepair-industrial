'use client';

import { useState } from 'react';
import { IconClose, IconMenu, ScrewHead } from './art/workshop-motifs';
import { SiteLink } from './site-link';

export interface NavItem {
  href: string;
  label: string;
}

export function MobileNav({
  items,
  phone,
  ctaLabel,
}: {
  items: readonly NavItem[];
  phone: string;
  ctaLabel: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
        aria-controls="mobile-console-lid"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        className="inline-flex h-10 w-10 items-center justify-center rounded-ui border border-steel-deep bg-panel text-ink"
      >
        {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
      </button>

      {open && (
        <div
          id="mobile-console-lid"
          className="hammertone-panel absolute top-full right-0 left-0 z-50 border-x-0 border-t-2 border-b-2 border-steel-deep px-4 py-5 shadow-lg"
        >
          <div className="wrap relative">
            <ScrewHead className="pointer-events-none absolute -top-2 left-0 h-3.5 w-3.5 opacity-75" angle={15} />
            <ScrewHead className="pointer-events-none absolute -top-2 right-0 h-3.5 w-3.5 opacity-75" angle={-35} />
            <nav aria-label="Mobile navigation" className="grid gap-1 pt-3">
              {items.map(item => (
                <SiteLink
                  key={item.href}
                  href={item.href}
                  markCurrent="page"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-plate-line py-3 font-mono text-sm font-bold tracking-wider uppercase no-underline hover:text-primary"
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-brass-ink">→</span>
                </SiteLink>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-3">
              {phone && (
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                  className="font-mono text-sm font-bold text-ink no-underline"
                >
                  Phone: {phone}
                </a>
              )}
              <SiteLink
                href="/contact/"
                onClick={() => setOpen(false)}
                className="button w-full"
              >
                {ctaLabel}
              </SiteLink>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
