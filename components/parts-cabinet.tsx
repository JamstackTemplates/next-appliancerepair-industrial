'use client';

import { useEffect } from 'react';
import { appliances } from '../content/appliances';
import { brandsForAppliance } from '../content/brands';
import { AppliancePictogram } from './art/appliance-art';
import { ScrewHead } from './art/workshop-motifs';
import { SiteLink } from './site-link';

/**
 * Steel parts cabinet of 8 labelled <details> drawers (4x2 desktop, 1 column mobile).
 * Each drawer has an id anchor matching the appliance ID; hash links open that drawer automatically.
 */
export function PartsCabinet() {
  useEffect(() => {
    const openFromHash = () => {
      const id = window.location.hash.replace(/^#/, '').trim();
      if (!id) return;
      const el = document.getElementById(id);
      if (el instanceof HTMLDetailsElement) {
        el.open = true;
      }
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);

  return (
    <div className="relative rounded-ui border-2 border-steel-deep bg-steel-deep/15 p-3 sm:p-5">
      <ScrewHead className="pointer-events-none absolute top-2 left-2 h-3.5 w-3.5 opacity-80 print-hide-art" angle={30} />
      <ScrewHead className="pointer-events-none absolute top-2 right-2 h-3.5 w-3.5 opacity-80 print-hide-art" angle={-25} />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {appliances.map((appliance, index) => {
          const servicedBrands = brandsForAppliance(appliance.id);
          return (
            <details
              key={appliance.id}
              id={appliance.id}
              open={index === 0}
              className="group hammertone-panel rounded-xs border-2 border-steel-deep bg-panel open:ring-2 open:ring-brass"
            >
              <summary className="flex cursor-pointer list-none flex-col gap-3 p-4 select-none [&::-webkit-details-marker]:hidden">
                {/* Drawer index & group tag */}
                <div className="flex items-center justify-between font-mono text-[0.7rem] text-muted">
                  <span>DRAWER 0{index + 1}</span>
                  <span className="uppercase">{appliance.group}</span>
                </div>

                {/* Card-holder label with pictogram + name */}
                <div className="flex items-center gap-3 rounded-xs border border-plate-line bg-paper px-3 py-2.5">
                  <AppliancePictogram id={appliance.id} className="h-7 w-7 shrink-0 text-primary dark:text-brass-ink" />
                  <span className="font-display text-2xl font-extrabold tracking-wide text-ink uppercase">
                    {appliance.name}
                  </span>
                </div>

                {/* Brass drawer pull handle */}
                <div className="flex items-center justify-between pt-1">
                  <span className="font-mono text-[0.7rem] font-bold text-brass-ink">
                    {servicedBrands.length} brands
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-block h-2.5 w-14 rounded-full border border-ink bg-brass shadow-xs transition-transform group-open:scale-x-105"
                  />
                  <span className="font-mono text-[0.7rem] font-bold text-muted group-open:hidden">
                    OPEN +
                  </span>
                  <span className="hidden font-mono text-[0.7rem] font-bold text-primary group-open:inline dark:text-brass-ink">
                    CLOSE −
                  </span>
                </div>
              </summary>

              <div className="border-t border-plate-line bg-paper/75 px-4 pt-3 pb-4 text-sm">
                <p className="stamp-label text-muted">Common faults we fix</p>
                <ul className="mt-2 space-y-1 text-ink">
                  {appliance.commonFaults.map(fault => (
                    <li key={fault} className="flex items-start gap-2">
                      <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                      <span>{fault}</span>
                    </li>
                  ))}
                </ul>

                <p className="stamp-label mt-4 text-muted">Brands serviced</p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {servicedBrands.map(b => b.name).join(' · ')}
                </p>

                <div className="mt-4 border-t border-plate-line pt-3">
                  <SiteLink
                    href={`/model-number/#${appliance.id}`}
                    className="font-mono text-xs font-bold text-primary underline dark:text-brass-ink"
                  >
                    Find the {appliance.shortName.toLowerCase()} model plate →
                  </SiteLink>
                </div>
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
