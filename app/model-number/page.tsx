import type { Metadata } from 'next';
import { RatingPlate } from '../../components/art/workshop-diagrams';
import {
  IconCamera,
  IconDialPin,
  IconWrenchScrewdriver,
  IndicatorLampRow,
  PerforatedBand,
  Rivet,
} from '../../components/art/workshop-motifs';
import { ClosingCta } from '../../components/closing-cta';
import { PageHead } from '../../components/page-head';
import { RatingPlateFinder } from '../../components/rating-plate-finder';
import { SiteLink } from '../../components/site-link';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Find your model number',
  description:
    'Turn our brass program dial to locate the silver rating plate on washers, dryers, fridges, dishwashers, ovens, cooktops and microwaves.',
  alternates: { canonical: absoluteUrl('/model-number/') },
};

export default function ModelNumberPage() {
  return (
    <>
      <PageHead
        eyebrow="RATING-PLATE FINDER · EIGHT APPLIANCES"
        title="Find your model number"
        corner={
          <div className="rating-plate px-3.5 py-2 font-mono text-xs font-bold text-ink">
            MOD. WM3900HWA/01
          </div>
        }
      >
        <p>
          Every major appliance carries a stamped metal or silver foil rating plate with its exact
          model and serial number. Turn the dial to your machine to see where to look.
        </p>
      </PageHead>

      <RatingPlateFinder />

      {/* Reading the plate: full-width annotated Rating Plate on perforated band */}
      <PerforatedBand>
        <div className="wrap">
          <IndicatorLampRow label="HOW TO READ THE RATING PLATE" litCount={2} />
          <h2 className="display-heading mt-2 text-[clamp(2.2rem,4.5vw,3.5rem)] text-ink">
            Model vs. serial vs. build date
          </h2>

          <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <RatingPlate
                title="FACTORY RATING PLATE · EXAMPLE"
                model="WM3900HWA/01"
                serial="904KWXY01482"
                volts="120V"
                hz="60Hz"
                amps="12A"
                mfd="2021-04"
                highlightModel
              />
            </div>

            <dl className="space-y-4 lg:col-span-6">
              <div className="hammertone-panel p-4">
                <dt className="font-mono text-xs font-bold tracking-wider text-brass-ink uppercase">
                  MOD. / M/N — Model number (most important)
                </dt>
                <dd className="mt-1.5 text-sm text-muted">
                  Letters and numbers separated by slashes or dashes. Include the trailing digits
                  after the slash (like <code className="font-mono text-ink">/01</code>)—they mark
                  the exact engineering revision and wiring harness.
                </dd>
              </div>
              <div className="hammertone-panel p-4">
                <dt className="font-mono text-xs font-bold tracking-wider text-ink uppercase">
                  SER. / S/N — Serial number
                </dt>
                <dd className="mt-1.5 text-sm text-muted">
                  Identifies the individual unit. Helps us confirm factory updates and parts changes
                  within the same model year.
                </dd>
              </div>
              <div className="hammertone-panel p-4">
                <dt className="font-mono text-xs font-bold tracking-wider text-ink uppercase">
                  MFD — Manufacturing date
                </dt>
                <dd className="mt-1.5 text-sm text-muted">
                  Shows the month and year your appliance was built, useful when deciding whether a
                  major repair is worthwhile.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </PerforatedBand>

      {/* Tips as three stamped tags in an offset row */}
      <section className="wrap py-14" aria-labelledby="tips-heading">
        <IndicatorLampRow label="BENCH TIPS" litCount={1} />
        <h2 id="tips-heading" className="display-heading mt-2 text-[clamp(2.2rem,4.5vw,3.4rem)] text-ink">
          Three quick tips before you write it down
        </h2>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <article className="rating-plate relative p-6">
            <Rivet className="absolute top-2.5 left-2.5 h-2 w-2" />
            <Rivet className="absolute top-2.5 right-2.5 h-2 w-2" />
            <IconCamera className="h-7 w-7 text-primary dark:text-brass-ink" />
            <h3 className="display-heading mt-3 text-3xl text-ink">Photograph it first</h3>
            <p className="mt-2 text-sm text-muted">
              Plates sit in awkward corners. Snap a sharp phone photo with the flash on, then zoom
              in to read O vs. 0 and I vs. 1 comfortably.
            </p>
          </article>

          <article className="rating-plate relative p-6 md:translate-y-4">
            <Rivet className="absolute top-2.5 left-2.5 h-2 w-2" />
            <Rivet className="absolute top-2.5 right-2.5 h-2 w-2" />
            <IconDialPin className="h-7 w-7 text-primary dark:text-brass-ink" />
            <h3 className="display-heading mt-3 text-3xl text-ink">Look for MOD or M/N</h3>
            <p className="mt-2 text-sm text-muted">
              Manufacturers abbreviate it as <code className="font-mono text-ink">MOD.</code>,{' '}
              <code className="font-mono text-ink">M/N</code>,{' '}
              <code className="font-mono text-ink">E-Nr</code> (Bosch) or{' '}
              <code className="font-mono text-ink">PNC</code> (Electrolux).
            </p>
          </article>

          <article className="rating-plate relative p-6">
            <Rivet className="absolute top-2.5 left-2.5 h-2 w-2" />
            <Rivet className="absolute top-2.5 right-2.5 h-2 w-2" />
            <IconWrenchScrewdriver className="h-7 w-7 text-primary dark:text-brass-ink" />
            <h3 className="display-heading mt-3 text-3xl text-ink">Ignore part stickers</h3>
            <p className="mt-2 text-sm text-muted">
              Barcode decals on drawers, hoses or glass doors are individual component part numbers,
              not the appliance model number.
            </p>
          </article>
        </div>
      </section>

      {/* Can't find it? inset console panel */}
      <section className="wrap pb-14">
        <div className="hammertone-panel p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="stamp-label text-brass-ink">MISSING OR WORN PLATE?</p>
              <h2 className="display-heading mt-1 text-4xl text-ink">Can’t find it?</h2>
              <p className="mt-2 text-base text-muted">
                Don’t let a faded sticker hold you up. Send the brand, the appliance type and a
                short description of what it looks like and what it’s doing, and we’ll work from
                that.
              </p>
            </div>
            <SiteLink href="/contact/" className="button shrink-0">
              Send a repair enquiry
            </SiteLink>
          </div>
        </div>
      </section>

      <ClosingCta
        heading="Got the model number written down?"
        note="Paste it into your repair enquiry along with the fault or display error code."
        buttonLabel="Send a repair enquiry"
      />
    </>
  );
}
