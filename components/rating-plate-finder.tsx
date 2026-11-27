'use client';

import { useEffect, useRef, useState } from 'react';
import { appliances, type Appliance } from '../content/appliances';
import { ApplianceElevation, AppliancePictogram } from './art/appliance-art';
import { BrassDialFace, DETENT_ANGLES } from './art/brass-dial';
import { RatingPlate } from './art/workshop-diagrams';
import { IndicatorLampRow, ScrewHead } from './art/workshop-motifs';

function indexForHash(hash: string): number {
  const id = hash.replace(/^#/, '').trim();
  const idx = appliances.findIndex(item => item.id === id);
  return idx >= 0 ? idx : 0;
}

export function RatingPlateFinder() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const radioRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash) {
        setSelectedIndex(indexForHash(window.location.hash));
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const selected: Appliance = appliances[selectedIndex];
  const pointerAngle = DETENT_ANGLES[selectedIndex];

  function selectAppliance(idx: number, focusRadio = false) {
    const wrapped = (idx + appliances.length) % appliances.length;
    setSelectedIndex(wrapped);
    const nextId = appliances[wrapped].id;
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${nextId}`);
    }
    if (focusRadio) {
      radioRefs.current[wrapped]?.focus();
    }
  }

  function onRadioKeyDown(e: React.KeyboardEvent, idx: number) {
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        e.preventDefault();
        selectAppliance(idx + 1, true);
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        e.preventDefault();
        selectAppliance(idx - 1, true);
        break;
      case 'Home':
        e.preventDefault();
        selectAppliance(0, true);
        break;
      case 'End':
        e.preventDefault();
        selectAppliance(appliances.length - 1, true);
        break;
      default:
        break;
    }
  }

  return (
    <section aria-label="Interactive rating-plate finder" className="wrap py-8">
      <div className="hammertone-panel relative p-5 sm:p-8">
        <ScrewHead className="pointer-events-none absolute top-3 left-3 h-3.5 w-3.5 opacity-80 print-hide-art" angle={14} />
        <ScrewHead className="pointer-events-none absolute top-3 right-3 h-3.5 w-3.5 opacity-80 print-hide-art" angle={-42} />
        <ScrewHead className="pointer-events-none absolute bottom-3 left-3 h-3.5 w-3.5 opacity-80 print-hide-art" angle={60} />
        <ScrewHead className="pointer-events-none absolute bottom-3 right-3 h-3.5 w-3.5 opacity-80 print-hide-art" angle={-18} />

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-plate-line pb-4">
          <IndicatorLampRow label="PROGRAM SELECTOR · TURN DIAL TO YOUR APPLIANCE" litCount={3} />
          <p className="font-mono text-xs text-muted">
            Use click, tap or arrow keys · Detent 0{selectedIndex + 1} / 08
          </p>
        </div>

        {/* 3-column desktop layout: Dial (left), Elevation (center), Steps + Mini plate (right) */}
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Brass Program Dial + ARIA radiogroup detents */}
          <div className="lg:col-span-4">
            {/* Mobile cropped half-dial peeking across the top, full dial on lg+ */}
            <div className="relative mx-auto max-w-[270px] overflow-hidden max-lg:h-[155px] lg:max-w-[300px] lg:overflow-visible">
              <BrassDialFace
                pointerAngle={pointerAngle}
                activeIndex={selectedIndex}
                showBezelLabels
              />
            </div>

            <div
              role="radiogroup"
              aria-label="Select your appliance"
              className="mt-4 grid grid-cols-2 gap-2"
            >
              {appliances.map((item, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={item.id}
                    ref={el => {
                      radioRefs.current[idx] = el;
                    }}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => selectAppliance(idx)}
                    onKeyDown={e => onRadioKeyDown(e, idx)}
                    className={`flex items-center gap-2 rounded-ui border px-2.5 py-2 text-left font-mono text-xs font-bold transition-colors ${
                      isSelected
                        ? 'border-primary bg-primary text-on-primary shadow-xs'
                        : 'border-plate-line bg-paper text-ink hover:border-steel-deep hover:bg-plate'
                    }`}
                  >
                    <AppliancePictogram id={item.id} className="h-5 w-5 shrink-0" />
                    <span className="truncate">{item.shortName}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center: Selected Appliance Elevation with pulsing hotspot */}
          <div className="lg:col-span-4" id={selected.id}>
            <div className="rounded-ui border border-plate-line bg-paper p-4">
              <div className="mb-2 flex items-center justify-between font-mono text-xs text-muted">
                <span>ELEVATION 0{selectedIndex + 1}</span>
                <span className="uppercase">{selected.group}</span>
              </div>
              <ApplianceElevation appliance={selected} className="mx-auto w-full max-w-[260px]" />
            </div>
          </div>

          {/* Right: Location steps + sample format mini rating plate */}
          <div className="space-y-5 lg:col-span-4" aria-live="polite">
            <div>
              <p className="stamp-label text-brass-ink">
                0{selectedIndex + 1} · {selected.shortName}
              </p>
              <h2 className="display-heading mt-1 text-4xl text-ink">
                {selected.name}
              </h2>
              <p className="mt-3 text-base text-ink">{selected.plate.where}</p>
            </div>

            <ol className="space-y-2.5 border-t border-plate-line pt-4 text-sm text-muted">
              {selected.plate.steps.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-xs bg-steel-deep font-mono text-[0.7rem] font-bold text-on-primary">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <RatingPlate
              title={`SAMPLE ${selected.shortName.toUpperCase()} PLATE`}
              model={selected.plate.sampleModel}
              serial={selected.plate.sampleSerial}
              highlightModel
            />
          </div>
        </div>
      </div>

      {/* No-JS fallback: all remaining appliances rendered in full with anchor IDs and plain links */}
      <noscript>
        <div className="mt-8 space-y-6">
          <nav aria-label="Jump to appliance rating plate" className="hammertone-panel p-4">
            <p className="stamp-label text-muted">Jump to an appliance</p>
            <ul className="mt-2 flex flex-wrap gap-3 font-mono text-xs font-bold">
              {appliances.map(item => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-link">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {appliances.slice(1).map((item, offset) => (
            <figure key={item.id} id={item.id} className="hammertone-panel grid gap-6 p-6 md:grid-cols-12">
              <div className="md:col-span-4">
                <ApplianceElevation appliance={item} className="mx-auto w-full max-w-[230px]" />
              </div>
              <figcaption className="space-y-3 md:col-span-8">
                <p className="stamp-label text-brass-ink">0{offset + 2} · {item.shortName}</p>
                <h2 className="display-heading text-3xl text-ink">{item.name}</h2>
                <p className="text-base text-ink">{item.plate.where}</p>
                <ol className="list-decimal space-y-1.5 pl-5 text-sm text-muted">
                  {item.plate.steps.map(step => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </figcaption>
            </figure>
          ))}
        </div>
      </noscript>
    </section>
  );
}
