import type { Metadata } from 'next';
import { AppliancePictogram } from '../../components/art/appliance-art';
import { IconCrossStamp, IndicatorLampRow, PerforatedBand } from '../../components/art/workshop-motifs';
import { BrandSheet } from '../../components/brand-sheet';
import { ClosingCta } from '../../components/closing-cta';
import { PageHead } from '../../components/page-head';
import { PartsCabinet } from '../../components/parts-cabinet';
import { notServiced } from '../../content/appliances';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Appliances & brands',
  description:
    'Check the eight household appliances we repair in-home across the Twin Cities and filter our 14 supported brands.',
  alternates: { canonical: absoluteUrl('/appliances/') },
};

export default function AppliancesPage() {
  return (
    <>
      <PageHead
        eyebrow="SERVICE COVERAGE · BENCH DIRECTORY"
        title="Appliances & brands"
        corner={
          <div className="rating-plate flex h-16 w-16 items-center justify-center rounded-ui">
            <AppliancePictogram id="front-load-washer" className="h-9 w-9 text-primary dark:text-brass-ink" />
          </div>
        }
      >
        <p>
          Open any drawer in the parts cabinet to see the faults we diagnose, or filter the brand
          inspection sheet below to check whether we service your exact machine.
        </p>
      </PageHead>

      <section className="wrap py-6 sm:py-10" aria-labelledby="cabinet-heading">
        <div className="mb-6">
          <IndicatorLampRow label="PARTS CABINET · EIGHT HOUSEHOLD APPLIANCES" litCount={2} />
          <h2 id="cabinet-heading" className="display-heading mt-2 text-[clamp(2.2rem,4.5vw,3.5rem)] text-ink">
            What we repair in your home
          </h2>
          <p className="mt-2 max-w-2xl text-base text-muted">
            Select a drawer to read the common faults we fix and the brands we cover for that
            appliance.
          </p>
        </div>

        <PartsCabinet />
      </section>

      <PerforatedBand id="brand-sheet">
        <div className="wrap">
          <div className="mb-6 max-w-2xl">
            <IndicatorLampRow label="BRAND × APPLIANCE MATRIX" litCount={3} />
            <h2 className="display-heading mt-2 text-[clamp(2.2rem,4.5vw,3.5rem)] text-ink">
              Brand inspection sheet
            </h2>
            <p className="mt-2 text-base text-muted">
              Every brand below is serviced in-home. Brands marked <strong>Limited</strong> require
              factory parts ordered in after diagnosis (allow 5–10 business days).
            </p>
          </div>

          <BrandSheet />
        </div>
      </PerforatedBand>

      <section className="wrap py-14" aria-labelledby="not-serviced-heading">
        <div className="mx-auto max-w-3xl">
          <div className="job-ticket">
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-steel-deep pb-4">
                <div>
                  <p className="stamp-label text-muted">BENCH EXCLUSIONS · STUB 04</p>
                  <h2 id="not-serviced-heading" className="display-heading mt-1 text-4xl text-ink">
                    Not on our bench
                  </h2>
                </div>
                <span className="rubber-stamp">Not serviced</span>
              </div>

              <ul className="mt-4 divide-y divide-ticket-rule">
                {notServiced.map(item => (
                  <li key={item.id} className="flex items-start gap-3.5 py-3.5">
                    <IconCrossStamp className="mt-0.5 h-5 w-5 shrink-0" />
                    <div>
                      <p className="font-semibold text-ink">{item.name}</p>
                      <p className="text-sm text-muted">{item.reason}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ClosingCta
        heading="Not sure if your model is covered?"
        note="Send us the brand and model number in a repair enquiry and we’ll confirm before arranging a visit."
        buttonLabel="Send a repair enquiry"
      />
    </>
  );
}
