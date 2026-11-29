import type { ReactNode } from 'react';
import { appliances } from '../content/appliances';
import { brands } from '../content/brands';
import { openingHours, phoneHref, publicPhone, serviceArea } from '../content/business';
import { charges, feeNotes, lowestCallOut, zones } from '../content/fees';
import { ApplianceElevation, AppliancePictogram } from './art/appliance-art';
import { HeroWorkshop } from './art/hero-workshop';
import { BrassDialFace } from './art/brass-dial';
import { RatingPlate, ZoneRingsDiagram } from './art/workshop-diagrams';
import {
  IconLimitedStamp,
  IndicatorLampRow,
  PerforatedBand,
  Rivet,
  ScrewHead,
} from './art/workshop-motifs';
import { OpenBadge } from './open-badge';
import { SiteLink } from './site-link';
import { workshopAddress, WorkshopHours } from './workshop-details';

/* ============================================================================
 * 1. HERO: Asymmetric split (1440px) & compact first screen (390px)
 * ========================================================================== */
function HeroRoot({ children }: { children: ReactNode }) {
  return (
    <section className="hammertone-panel relative overflow-hidden border-x-0 border-t-0 border-b-2 border-steel-deep">
      <ScrewHead className="pointer-events-none absolute top-4 left-4 h-4 w-4 opacity-75 print-hide-art" angle={20} />
      <ScrewHead className="pointer-events-none absolute bottom-4 left-4 h-4 w-4 opacity-75 print-hide-art" angle={-35} />

      <div className="wrap grid items-center gap-4 py-4 sm:gap-6 sm:py-10 lg:grid-cols-12 lg:gap-8 lg:py-14">
        {/* Rendered bench teardown: light/dark pair, cropped to a short band on mobile */}
        <div className="print-hide-art relative -mx-4 lg:order-2 lg:col-span-6 lg:mx-0 lg:-mr-12">
          <HeroWorkshop className="aspect-[4/3] w-full max-lg:aspect-auto max-lg:h-[215px] sm:max-lg:h-[340px]" />
        </div>

        {/* Left 6 columns: headline, supporting line, actions, "$79" plate, phone badge */}
        <div className="relative z-10 lg:order-1 lg:col-span-6 lg:pr-6">
          {children}
        </div>
      </div>
    </section>
  );
}

function HeroStatus() {
  const hasPhoneHours = Boolean(publicPhone && openingHours.length);

  return (
    <div className="mb-2 flex flex-wrap items-center gap-2 sm:mb-3 sm:gap-3">
      <IndicatorLampRow label={serviceArea ? 'IN-HOME WORKSHOP · ' + serviceArea : 'IN-HOME WORKSHOP'} litCount={2} className={hasPhoneHours ? 'hidden sm:inline-flex' : ''} />
      {hasPhoneHours && (
        <>
          <span className="hidden text-plate-line sm:inline" aria-hidden="true">|</span>
          <OpenBadge hours={openingHours} className="text-ink" />
        </>
      )}
    </div>
  );
}

function HeroHeading({ children }: { children: ReactNode }) {
  return (
    <h1 className="display-heading text-[clamp(2.2rem,6.3vw,5.1rem)] wrap-anywhere text-ink">
      {children}
    </h1>
  );
}

function HeroLead({ children }: { children: ReactNode }) {
  return <p className="mt-2.5 max-w-xl text-sm whitespace-pre-line text-muted sm:mt-4 sm:text-lg">{children}</p>;
}

function HeroActions({
  primaryLabel,
  secondaryLabel,
}: {
  primaryLabel: string;
  secondaryLabel: string;
}) {
  return (
    <div className="mt-4 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
      <SiteLink href="/contact/" className="button w-full sm:w-auto">
        {primaryLabel}
      </SiteLink>
      <SiteLink href="/model-number/" className="button button-quiet hidden w-full sm:inline-flex sm:w-auto">
        {secondaryLabel}
      </SiteLink>
    </div>
  );
}

function HeroCallOutPlate() {
  return (
    <div className="mt-3.5 inline-block w-full max-w-md sm:mt-6">
      <div className="rating-plate relative flex items-center justify-between gap-4 px-4 py-2.5 sm:px-5 sm:py-3.5">
        <Rivet className="absolute top-1.5 left-1.5 h-2 w-2" />
        <Rivet className="absolute top-1.5 right-1.5 h-2 w-2" />
        <Rivet className="absolute bottom-1.5 left-1.5 h-2 w-2" />
        <Rivet className="absolute bottom-1.5 right-1.5 h-2 w-2" />
        <div>
          <p className="font-mono text-[0.68rem] font-bold tracking-[0.14em] text-muted uppercase">
            IN-HOME CALL-OUT
          </p>
          <p className="font-mono text-xs text-ink">
            First 30 min diagnosis included
          </p>
        </div>
        <p className="display-heading text-4xl text-primary sm:text-5xl dark:text-brass-ink">
          FROM ${lowestCallOut}
        </p>
      </div>
    </div>
  );
}

export const Hero = Object.assign(HeroRoot, {
  Status: HeroStatus,
  Heading: HeroHeading,
  Lead: HeroLead,
  Actions: HeroActions,
  CallOutPlate: HeroCallOutPlate,
});

/* ============================================================================
 * 2. WHAT'S ON OUR BENCH: Perforated band + centered Brass Program Dial hub
 * ========================================================================== */
const RADIAL_POSITIONS = [
  'lg:left-[14%] lg:top-[12%]',
  'lg:left-[2%] lg:top-[44%]',
  'lg:left-[14%] lg:top-[76%]',
  'lg:left-1/2 lg:top-[2%] lg:-translate-x-1/2',
  'lg:right-[14%] lg:top-[12%]',
  'lg:right-[2%] lg:top-[44%]',
  'lg:right-[14%] lg:top-[76%]',
  'lg:left-1/2 lg:bottom-[0%] lg:-translate-x-1/2',
] as const;

export function BenchDialSection({
  eyebrow,
  heading,
  lead,
}: {
  eyebrow: string;
  heading: ReactNode;
  lead: ReactNode;
}) {
  return (
    <PerforatedBand>
      <div className="wrap">
        <div className="max-w-2xl">
          <IndicatorLampRow label={eyebrow} litCount={1} />
          <h2 className="display-heading mt-2 text-[clamp(2.4rem,5vw,4rem)] text-ink">
            {heading}
          </h2>
          <p className="mt-3 text-base text-muted">{lead}</p>
        </div>

        {/* Desktop radial brass dial hub; mobile half-dial + horizontal detent strip */}
        <div className="home-dial-hub relative mt-10 lg:min-h-[470px]">
          {/* Center Brass Dial */}
          <div className="mx-auto max-w-[260px] overflow-hidden max-lg:h-[145px] lg:absolute lg:top-1/2 lg:left-1/2 lg:h-auto lg:w-[290px] lg:max-w-none lg:-translate-x-1/2 lg:-translate-y-1/2 lg:overflow-visible">
            <BrassDialFace pointerClassName="home-dial-pointer" showBezelLabels />
          </div>

          {/* 8 Appliance Detent Links */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:mt-0 lg:block">
            {appliances.map((appliance, idx) => (
              <SiteLink
                key={appliance.id}
                href={`/appliances/#${appliance.id}`}
                data-detent={idx}
                className={`group flex items-center gap-2.5 rounded-ui border-1.5 border-steel-deep bg-panel px-3 py-2.5 font-mono text-xs font-bold text-ink no-underline shadow-xs transition-all hover:-translate-y-0.5 hover:border-primary hover:bg-plate lg:absolute lg:w-48 ${RADIAL_POSITIONS[idx]}`}
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xs border border-plate-line bg-paper text-primary transition-colors group-hover:bg-primary group-hover:text-on-primary dark:text-brass-ink">
                  <AppliancePictogram id={appliance.id} className="h-5 w-5" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[0.65rem] text-muted">0{idx + 1}</span>
                  <span>{appliance.shortName}</span>
                </span>
              </SiteLink>
            ))}
          </div>
        </div>
      </div>
    </PerforatedBand>
  );
}

/* ============================================================================
 * 3. BRANDS WE OPEN UP: Full-bleed dark steel band + 14 riveted nameplates
 * ========================================================================== */
export function BrandsBand({
  eyebrow,
  heading,
  lead,
  linkLabel,
}: {
  eyebrow: string;
  heading: ReactNode;
  lead: ReactNode;
  linkLabel: string;
}) {
  const firstRow = brands.slice(0, 7);
  const secondRow = brands.slice(7);

  return (
    <section className="steel-band py-14 sm:py-18">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <IndicatorLampRow label={eyebrow} litCount={2} inverted />
            <h2 className="display-heading mt-2 text-[clamp(2.4rem,5vw,4rem)] text-steel-band-ink">
              {heading}
            </h2>
            <p className="mt-2 text-base text-steel-band-muted">{lead}</p>
          </div>
          <SiteLink
            href="/appliances/#brand-sheet"
            className="font-mono text-xs font-bold tracking-wider text-brass-hi uppercase underline hover:text-steel-band-ink"
          >
            {linkLabel} →
          </SiteLink>
        </div>

        {/* Two staggered rows of stamped aluminium nameplates */}
        <div className="mt-8 space-y-3">
          {[firstRow, secondRow].map((row, rowIdx) => (
            <div
              key={rowIdx}
              className={`grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7 ${
                rowIdx === 1 ? 'lg:pl-6' : 'lg:pr-6'
              }`}
            >
              {row.map(brand => (
                <SiteLink
                  key={brand.id}
                  href="/appliances/#brand-sheet"
                  className="rating-plate brand-plate relative flex min-h-18 flex-col items-center justify-center px-3 py-3 text-center no-underline hover:no-underline"
                >
                  <Rivet className="absolute top-1.5 left-1.5 h-2 w-2" />
                  <Rivet className="absolute top-1.5 right-1.5 h-2 w-2" />
                  <Rivet className="absolute bottom-1.5 left-1.5 h-2 w-2" />
                  <Rivet className="absolute bottom-1.5 right-1.5 h-2 w-2" />
                  <span className="font-display text-2xl font-extrabold tracking-wide text-ink uppercase">
                    {brand.name}
                  </span>
                  {brand.support === 'limited' && (
                    <span
                      className="mt-1 inline-flex items-center gap-1 font-mono text-[0.62rem] font-bold text-alert uppercase"
                      title={brand.note}
                    >
                      <IconLimitedStamp className="h-3.5 w-3.5" />
                      <span>Limited</span>
                    </span>
                  )}
                </SiteLink>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * 4. WHAT A VISIT COSTS: Tilted Job Ticket (left 5 cols) + oversized "30" (right 7)
 * ========================================================================== */
export function CostsTicketSection({
  eyebrow,
  heading,
  linkLabel,
}: {
  eyebrow: string;
  heading: ReactNode;
  linkLabel: string;
}) {
  const labour = charges.find(c => c.id === 'labour')!;

  return (
    <section className="wrap py-14 sm:py-18">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        {/* Left 5 columns: Tilted carbon-copy Job Ticket */}
        <div className="lg:col-span-5">
          <div className="job-ticket -rotate-1 transition-transform duration-200 hover:rotate-0 sm:-rotate-2">
            <div className="p-6">
              <div className="flex items-start justify-between gap-2 border-b-2 border-steel-deep pb-3">
                <div>
                  <p className="font-mono text-[0.68rem] font-bold tracking-[0.14em] text-muted uppercase">
                    JOB TICKET · NO. 0419
                  </p>
                  <p className="display-heading mt-0.5 text-3xl text-ink">
                    Call-out zones
                  </p>
                </div>
                <span className="rubber-stamp">Guide prices</span>
              </div>

              <dl className="mt-4 divide-y divide-ticket-rule font-mono text-sm">
                {zones.map(zone => (
                  <div key={zone.id} className="flex items-baseline justify-between gap-4 py-3">
                    <div>
                      <dt className="font-bold text-ink">{zone.name}</dt>
                      {zone.areas.length > 0 && (
                        <dd className="mt-0.5 font-sans text-xs text-muted">
                          {zone.areas.slice(0, 3).join(', ')}{zone.areas.length > 3 && ' + more'}
                        </dd>
                      )}
                    </div>
                    <dd className="text-lg font-bold text-primary dark:text-brass-ink">
                      ${zone.callOut}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 border-t border-ticket-rule pt-3 font-mono text-[0.72rem] text-muted">
                {feeNotes.payment}
              </p>
            </div>
          </div>
        </div>

        {/* Right 7 columns: Oversized Alumni "30" + diagnosis & labour lines */}
        <div className="lg:col-span-7 lg:pl-6">
          <IndicatorLampRow label={eyebrow} litCount={2} />
          <h2 className="display-heading mt-2 text-[clamp(2.4rem,5vw,4rem)] text-ink">
            {heading}
          </h2>

          <div className="mt-5 flex items-baseline gap-4 border-y border-plate-line py-4">
            <span className="display-heading text-[clamp(4.5rem,9vw,6.8rem)] leading-none text-brass-ink">
              30
            </span>
            <div>
              <p className="display-heading text-3xl text-ink">
                minutes of diagnosis included
              </p>
              <p className="mt-1 text-base text-muted">{feeNotes.callOutCovers}</p>
            </div>
          </div>

          <p className="mt-4 text-base text-muted">
            Additional labour beyond 30 minutes is{' '}
            <strong className="font-mono text-ink">
              ${labour.amount} {labour.unit}
            </strong>
            , only once you approve the written quote. {feeNotes.guarantee}
          </p>

          <div className="mt-6">
            <SiteLink href="/fees/" className="button button-quiet">
              {linkLabel} →
            </SiteLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * 5. HAVE YOUR MODEL NUMBER READY: Fridge elevation + 3x Rating Plate overlap
 * ========================================================================== */
export function ModelTeaserSection({
  eyebrow,
  heading,
  body,
  buttonLabel,
}: {
  eyebrow: string;
  heading: ReactNode;
  body: ReactNode;
  buttonLabel: string;
}) {
  const fridge = appliances.find(a => a.id === 'refrigerator')!;

  return (
    <PerforatedBand>
      <div className="wrap grid items-center gap-10 lg:grid-cols-12">
        {/* Left 6 columns: Refrigerator elevation with overlapping magnified Rating Plate */}
        <div className="relative lg:col-span-6">
          <div className="hammertone-panel p-5 sm:p-6">
            <ApplianceElevation appliance={fridge} className="mx-auto w-full max-w-[270px]" />
          </div>
          <div className="relative z-10 -mt-12 ml-auto w-full max-w-xs sm:-mt-20 sm:mr-2">
            <RatingPlate
              title="SAMPLE FRIDGE RATING PLATE"
              model={fridge.plate.sampleModel}
              serial={fridge.plate.sampleSerial}
              highlightModel
            />
          </div>
        </div>

        {/* Right 6 columns: Copy + CTA */}
        <div className="lg:col-span-6 lg:pl-4">
          <IndicatorLampRow label={eyebrow} litCount={3} />
          <h2 className="display-heading mt-2 text-[clamp(2.4rem,5vw,4rem)] text-ink">
            {heading}
          </h2>
          <p className="mt-4 max-w-lg text-base text-muted sm:text-lg">{body}</p>
          <div className="mt-6">
            <SiteLink href="/model-number/" className="button">
              {buttonLabel}
            </SiteLink>
          </div>
        </div>
      </div>
    </PerforatedBand>
  );
}

/* ============================================================================
 * 6. HOW A REPAIR VISIT RUNS: Four oversized stencil numerals on conveyor rail
 * ========================================================================== */
export interface VisitStep {
  numeral: string;
  title: string;
  detail: string;
}

export function StepsRailSection({
  eyebrow,
  heading,
  steps,
}: {
  eyebrow: string;
  heading: ReactNode;
  steps: readonly VisitStep[];
}) {
  return (
    <section className="wrap py-14 sm:py-18">
      <IndicatorLampRow label={eyebrow} litCount={1} />
      <h2 className="display-heading mt-2 text-[clamp(2.4rem,5vw,4rem)] text-ink">
        {heading}
      </h2>

      {/* Conveyor rail with roller circles: vertical rail at mobile, horizontal rail on lg */}
      <ol className="relative mt-10 grid gap-6 lg:grid-cols-4 lg:gap-5">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-4 bottom-4 left-5 w-1 bg-steel-deep/35 lg:top-7 lg:right-6 lg:bottom-auto lg:left-6 lg:h-1 lg:w-auto"
        />

        {steps.map(step => (
          <li key={step.numeral} className="relative pl-14 lg:pt-14 lg:pl-0">
            {/* Roller circle on the rail */}
            <span
              aria-hidden="true"
              className="absolute top-3 left-2.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-ink bg-brass lg:top-4 lg:left-6"
            >
              <span className="h-2 w-2 rounded-full bg-panel" />
            </span>

            <div className="hammertone-panel h-full p-5">
              <span className="display-heading block text-6xl leading-none text-brass-ink">
                {step.numeral}
              </span>
              <h3 className="display-heading mt-2 text-2xl text-ink">{step.title}</h3>
              <p className="mt-2 text-sm text-muted">{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ============================================================================
 * 7. PHONE LINE AND SERVICE AREA: Two-panel console (hours + Zone Rings)
 * ========================================================================== */
export function HoursAreaSection({
  eyebrow,
  heading,
}: {
  eyebrow: string;
  heading: ReactNode;
}) {
  const hasWorkshopDetails = Boolean(publicPhone || openingHours.length || workshopAddress);

  return (
    <section className="wrap pb-16">
      <IndicatorLampRow label={eyebrow} litCount={2} />
      <h2 className="display-heading mt-2 text-[clamp(2.4rem,5vw,4rem)] text-ink">
        {heading}
      </h2>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {hasWorkshopDetails && (
          <div className="hammertone-panel relative p-6 sm:p-8 lg:col-span-6">
            <ScrewHead className="pointer-events-none absolute top-3 right-3 h-3.5 w-3.5 opacity-75 print-hide-art" angle={-25} />
            {openingHours.length > 0 && (
              <p className="stamp-label text-muted">{publicPhone ? 'Phone line & hours' : 'Opening hours'}</p>
            )}
            <WorkshopHours />

            {(workshopAddress || publicPhone) && (
              <div className="mt-5 border-t border-plate-line pt-4 text-sm text-muted">
                {workshopAddress && (
                  <>
                    <p className="font-mono text-xs font-bold text-ink uppercase">Workshop location</p>
                    <div className="mt-1">{workshopAddress}</div>
                  </>
                )}
                {publicPhone && (
                  <p className="mt-2 font-mono text-xs">
                    Phone: <a href={phoneHref} className="text-link">{publicPhone}</a>
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* Right panel: Zone Rings diagram */}
        <div className={`hammertone-panel relative flex flex-col justify-between p-6 sm:p-8 ${hasWorkshopDetails ? 'lg:col-span-6' : 'lg:col-span-12'}`}>
          <ScrewHead className="pointer-events-none absolute top-3 right-3 h-3.5 w-3.5 opacity-75 print-hide-art" angle={44} />
          <div>
            <p className="stamp-label text-muted">SERVICE AREA RINGS</p>
            {serviceArea && <p className="mt-1 text-sm text-muted">In-home repairs across {serviceArea}.</p>}
          </div>
          <div className="my-4">
            <ZoneRingsDiagram className="mx-auto w-full max-w-md" />
          </div>
          <div className="flex items-center justify-between border-t border-plate-line pt-3 text-sm">
            <span className="text-muted">Send your postal code to check coverage.</span>
            <SiteLink href="/fees/" className="font-mono text-xs font-bold text-link uppercase">
              Fees &amp; zones →
            </SiteLink>
          </div>
        </div>
      </div>
    </section>
  );
}
