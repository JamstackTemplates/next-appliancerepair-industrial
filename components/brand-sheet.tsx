'use client';

import { useEffect, useState } from 'react';
import { appliances } from '../content/appliances';
import { brands, brandsForAppliance } from '../content/brands';
import { AppliancePictogram } from './art/appliance-art';
import { IconCheckStamp, IconLimitedStamp, Rivet } from './art/workshop-motifs';

/**
 * Stamped "inspection sheet" brand-by-appliance table.
 * Progressive filter chips appear after hydration; without JS the full table shows and chips stay hidden.
 */
export function BrandSheet() {
  const [hydrated, setHydrated] = useState(false);
  const [selectedAppliance, setSelectedAppliance] = useState<string | null>(null);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const filteredBrands = brandsForAppliance(selectedAppliance);
  const activeAppliance = appliances.find(a => a.id === selectedAppliance) ?? null;

  const liveSummary = activeAppliance
    ? `${filteredBrands.length} brands service ${activeAppliance.name.toLowerCase()}s`
    : `Showing all ${brands.length} brands`;

  return (
    <div>
      {/* Progressive dial-labelled push-button filter chips (client-only so no-JS has no inert buttons) */}
      {hydrated && (
        <div className="mb-5 space-y-3 no-print">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter brands by appliance">
            <button
              type="button"
              onClick={() => setSelectedAppliance(null)}
              aria-pressed={selectedAppliance === null}
              className={`inline-flex items-center gap-2 rounded-ui border px-3 py-1.5 font-mono text-xs font-bold uppercase transition-colors ${
                selectedAppliance === null
                  ? 'border-primary bg-primary text-on-primary'
                  : 'border-plate-line bg-panel text-ink hover:border-steel-deep'
              }`}
            >
              All ({brands.length})
            </button>

            {appliances.map(appliance => {
              const active = selectedAppliance === appliance.id;
              return (
                <button
                  key={appliance.id}
                  type="button"
                  onClick={() => setSelectedAppliance(active ? null : appliance.id)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-ui border px-3 py-1.5 font-mono text-xs font-bold transition-colors ${
                    active
                      ? 'border-primary bg-primary text-on-primary'
                      : 'border-plate-line bg-panel text-ink hover:border-steel-deep'
                  }`}
                >
                  <AppliancePictogram id={appliance.id} className="h-4 w-4 shrink-0" />
                  <span>{appliance.shortName}</span>
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs font-bold text-muted" role="status" aria-live="polite">
            {liveSummary}
          </p>
        </div>
      )}

      {/* Stamped inspection sheet plate */}
      <div className="rating-plate relative overflow-hidden p-0">
        <Rivet className="pointer-events-none absolute top-2 left-2 z-10 h-2.5 w-2.5 print-hide-art" />
        <Rivet className="pointer-events-none absolute top-2 right-2 z-10 h-2.5 w-2.5 print-hide-art" />

        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-steel-deep bg-plate px-5 py-3.5">
          <span className="font-mono text-xs font-bold tracking-[0.14em] text-ink uppercase">
            BENCH INSPECTION SHEET · BRAND × APPLIANCE MATRIX
          </span>
          <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-ink">
            <span className="inline-flex items-center gap-1.5">
              <IconCheckStamp className="h-4 w-4 text-primary dark:text-brass-ink" />
              <span>Full stock</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <IconLimitedStamp className="h-4 w-4" />
              <span>Limited (parts ordered in)</span>
            </span>
          </div>
        </div>

        <div className="overflow-x-auto bg-panel">
          <table className="w-full min-w-[700px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-steel-deep bg-paper">
                <th
                  scope="col"
                  className="sticky left-0 z-10 border-r border-plate-line bg-paper px-4 py-3 font-mono text-xs font-bold tracking-wider text-ink uppercase"
                >
                  Brand
                </th>
                {appliances.map(appliance => (
                  <th
                    key={appliance.id}
                    scope="col"
                    className={`px-2 py-3 text-center font-mono text-[0.68rem] font-bold uppercase ${
                      selectedAppliance === appliance.id ? 'bg-brass/20 text-ink' : 'text-muted'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-1">
                      <AppliancePictogram id={appliance.id} className="h-5 w-5 text-ink" />
                      <span>{appliance.shortName}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredBrands.map(brand => (
                <tr
                  key={brand.id}
                  className="border-b border-plate-line last:border-b-0 hover:bg-paper/60"
                >
                  <th
                    scope="row"
                    className="sticky left-0 z-10 border-r border-plate-line bg-panel px-4 py-3 font-semibold text-ink"
                  >
                    <div className="flex flex-col">
                      <span className="flex items-center gap-2">
                        <span>{brand.name}</span>
                        {brand.support === 'limited' && (
                          <span className="rounded-xs border border-alert px-1.5 py-0.5 font-mono text-[0.62rem] font-bold text-alert uppercase">
                            Limited
                          </span>
                        )}
                      </span>
                      {brand.note && (
                        <span className="mt-0.5 text-xs font-normal text-muted">
                          {brand.note}
                        </span>
                      )}
                    </div>
                  </th>
                  {appliances.map(appliance => {
                    const serviced = brand.appliances.includes(appliance.id);
                    const highlightCol = selectedAppliance === appliance.id;
                    return (
                      <td
                        key={appliance.id}
                        className={`px-2 py-3 text-center ${highlightCol ? 'bg-brass/12' : ''}`}
                      >
                        {serviced ? (
                          brand.support === 'limited' ? (
                            <span
                              className="inline-flex items-center justify-center"
                              title={`${brand.name} ${appliance.name}: limited support`}
                            >
                              <IconLimitedStamp className="h-5 w-5" />
                              <span className="sr-only">Limited support</span>
                            </span>
                          ) : (
                            <span
                              className="inline-flex items-center justify-center text-primary dark:text-brass-ink"
                              title={`${brand.name} ${appliance.name}: serviced`}
                            >
                              <IconCheckStamp className="h-5 w-5" />
                              <span className="sr-only">Serviced</span>
                            </span>
                          )
                        ) : (
                          <span className="font-mono text-xs text-steel" aria-label="Not serviced">
                            —
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
