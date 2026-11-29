import type { Metadata } from 'next';
import { DiagnosisClockDiagram, ZoneRingsDiagram } from '../../components/art/workshop-diagrams';
import { IndicatorLampRow, PerforatedBand, Rivet } from '../../components/art/workshop-motifs';
import { ClosingCta } from '../../components/closing-cta';
import { PageHead } from '../../components/page-head';
import { businessName, serviceArea } from '../../content/business';
import { charges, feeNotes, formatDollars, workedExample, zones } from '../../content/fees';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Fees & service zones',
  description:
    'Open call-out fees for three service zones, what the first 30 minutes of diagnosis covers, labour rates and a worked repair example.',
  alternates: { canonical: absoluteUrl('/fees/') },
};

const FEE_QUESTIONS = [
  {
    q: 'Do you carry parts on the van?',
    a: 'We stock common belts, pumps, igniters, heating elements, thermistors and door switches for our 12 full-support brands. Specialist or brand-specific boards are ordered in.',
  },
  {
    q: 'What if you need to come back with an ordered part?',
    a: 'There is no second call-out fee when we return to fit ordered parts within 30 days of diagnosis. You only pay the quoted part price and fitting labour.',
  },
  {
    q: 'When and how do I pay?',
    a: `${feeNotes.payment} We do not take card payments online or charge a deposit to send an enquiry.`,
  },
  {
    q: 'What does your workmanship guarantee cover?',
    a: `${feeNotes.guarantee} If the same repair fails within 90 days, we return to put it right at no extra labour cost.`,
  },
] as const;

export default function FeesPage() {
  const labourCharge = charges.find(c => c.id === 'labour')!;
  const coveredZones = zones.filter(zone => zone.areas.length > 0);

  return (
    <>
      <PageHead
        eyebrow="CALL-OUT FEES · LABOUR & PARTS"
        title="Fees & service zones"
        corner={
          <div className="job-ticket w-28 rotate-3 px-3 py-2 text-center">
            <span className="font-mono text-[0.62rem] font-bold text-alert uppercase">GUIDE PRICES</span>
          </div>
        }
      >
        <p>{feeNotes.guideNotice}</p>
      </PageHead>

      {/* Full centered Job Ticket */}
      <section className="wrap py-8" aria-labelledby="job-ticket-heading">
        <div className="mx-auto max-w-3xl">
          <div className="job-ticket">
            <div className="p-6 sm:p-9">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-steel-deep pb-4">
                <div>
                  <p className="font-mono text-xs font-bold tracking-[0.14em] text-muted uppercase">
                    {businessName} · Call-out schedule
                  </p>
                  <h2 id="job-ticket-heading" className="display-heading mt-1 text-4xl text-ink sm:text-5xl">
                    Call-out fees by zone
                  </h2>
                </div>
                <span className="rubber-stamp">Guide prices</span>
              </div>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full border-collapse font-mono text-sm">
                  <thead>
                    <tr className="border-b border-steel-deep text-left text-xs text-muted uppercase">
                      <th scope="col" className="py-2.5 pr-4">Zone</th>
                      {coveredZones.length > 0 && <th scope="col" className="py-2.5 pr-4">Coverage</th>}
                      <th scope="col" className="py-2.5 text-right">Call-out</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ticket-rule">
                    {zones.map(zone => (
                      <tr key={zone.id}>
                        <th scope="row" className="py-3.5 pr-4 text-left font-bold text-ink">
                          {zone.name}
                        </th>
                        {coveredZones.length > 0 && (
                          <td className="py-3.5 pr-4 font-sans text-sm text-muted">
                            {zone.areas.join(', ') || 'Ask about coverage'}
                          </td>
                        )}
                        <td className="py-3.5 text-right text-lg font-bold text-primary dark:text-brass-ink">
                          ${zone.callOut}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-5 border-t-2 border-steel-deep pt-4 text-sm text-muted">
                <p>
                  <strong className="text-ink">Included in every call-out:</strong>{' '}
                  {feeNotes.callOutCovers}
                </p>
                {coveredZones.length > 0 && <p className="mt-1.5">{feeNotes.outsideZone3}</p>}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zone Rings (left 7 cols) + Area lists (right 5 cols) */}
      <PerforatedBand>
        <div className="wrap grid items-center gap-10 lg:grid-cols-12">
          <div className="hammertone-panel p-5 sm:p-7 lg:col-span-7">
            <IndicatorLampRow label="CALL-OUT ZONES" litCount={2} />
            <ZoneRingsDiagram className="mx-auto mt-4 w-full max-w-lg" />
          </div>

          <div className="space-y-4 lg:col-span-5">
            {coveredZones.length ? (
              <>
                <h2 className="display-heading text-[clamp(2.2rem,4.5vw,3.4rem)] text-ink">
                  Areas in each ring
                </h2>
                {coveredZones.map(zone => (
                  <div key={zone.id} className="hammertone-panel p-4">
                    <div className="flex items-baseline justify-between gap-2 border-b border-plate-line pb-2">
                      <h3 className="font-mono text-xs font-bold tracking-wider text-ink uppercase">
                        {zone.name}
                      </h3>
                      <span className="font-mono text-sm font-bold text-primary dark:text-brass-ink">
                        ${zone.callOut}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-muted">{zone.areas.join(' · ')}</p>
                  </div>
                ))}
              </>
            ) : (
              <>
                <h2 className="display-heading text-[clamp(2.2rem,4.5vw,3.4rem)] text-ink">
                  Check your service zone
                </h2>
                {serviceArea && <p className="text-sm text-muted">In-home repairs across {serviceArea}.</p>}
                <p className="text-sm text-muted">{feeNotes.outsideZone3}</p>
              </>
            )}
          </div>
        </div>
      </PerforatedBand>

      {/* What the call-out covers: Diagnosis clock diagram */}
      <section className="wrap py-14" aria-labelledby="covers-heading">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-5">
            <DiagnosisClockDiagram labourRate={labourCharge.amount ?? 36} />
          </div>
          <div className="lg:col-span-7">
            <IndicatorLampRow label="FIRST 30 MINUTES INCLUDED" litCount={2} />
            <h2 id="covers-heading" className="display-heading mt-2 text-[clamp(2.2rem,4.5vw,3.5rem)] text-ink">
              What the call-out covers
            </h2>
            <p className="mt-3 text-base text-muted sm:text-lg">{feeNotes.callOutCovers}</p>
            <p className="mt-3 text-base text-muted">
              Many straightforward faults—cleared drain traps, reset thermal fuses, re-seated belts—are
              solved inside that first half-hour. If your appliance needs further labour or parts, we
              hand you a written quote first and only proceed once you approve it.
            </p>
          </div>
        </div>
      </section>

      {/* Other charges as hanging price tags on a hook rail */}
      <section className="steel-band py-14" aria-labelledby="charges-heading">
        <div className="wrap">
          <IndicatorLampRow label="WORKSHOP HOOK RAIL · OTHER CHARGES" litCount={1} inverted />
          <h2 id="charges-heading" className="display-heading mt-2 text-[clamp(2.2rem,4.5vw,3.5rem)] text-steel-band-ink">
            Labour, Saturdays &amp; parts
          </h2>

          <div className="relative mt-8 pt-5">
            {/* Horizontal steel hook rail */}
            <div className="pointer-events-none absolute top-2 right-0 left-0 h-1.5 rounded-full bg-brass" aria-hidden="true" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {charges.map(charge => (
                <div key={charge.id} className="rating-plate relative pt-7 pb-5 px-5">
                  {/* Hanging eyelet */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-3 left-1/2 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border-2 border-ink bg-paper"
                  >
                    <span className="h-2 w-2 rounded-full bg-steel-deep" />
                  </span>
                  <Rivet className="absolute bottom-2 left-2 h-2 w-2" />
                  <Rivet className="absolute right-2 bottom-2 h-2 w-2" />
                  <p className="stamp-label text-muted">{charge.label}</p>
                  <p className="display-heading mt-2 text-5xl text-primary dark:text-brass-ink">
                    {formatDollars(charge.amount)}
                  </p>
                  <p className="font-mono text-xs font-bold text-ink uppercase">{charge.unit}</p>
                  <p className="mt-3 border-t border-plate-line pt-3 text-sm text-muted">
                    {charge.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Worked example on a filled-in carbon docket */}
      <section className="wrap py-14" aria-labelledby="example-heading">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <IndicatorLampRow label="WORKED EXAMPLE · COMPUTED FROM FEES" litCount={2} />
            <h2 id="example-heading" className="display-heading mt-2 text-[clamp(2.2rem,4.5vw,3.5rem)] text-ink">
              How a real ticket adds up
            </h2>
            <p className="mt-3 text-base text-muted">
              Here is how a typical {workedExample.title.toLowerCase()} in {workedExample.zoneName}{' '}
              breaks down using the rates on this page.
            </p>
            <p className="mt-3 font-mono text-xs text-muted">{feeNotes.guarantee}</p>
          </div>

          <div className="lg:col-span-7">
            <div className="job-ticket">
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-steel-deep pb-3">
                  <div>
                    <p className="font-mono text-xs text-muted uppercase">{workedExample.appliance}</p>
                    <h3 className="display-heading mt-0.5 text-3xl text-ink">{workedExample.title}</h3>
                  </div>
                  <span className="rubber-stamp">Example only</span>
                </div>

                <dl className="mt-4 divide-y divide-ticket-rule font-mono text-sm">
                  {workedExample.lines.map(line => (
                    <div key={line.label} className="flex items-baseline justify-between gap-4 py-3">
                      <div>
                        <dt className="font-bold text-ink">{line.label}</dt>
                        <dd className="font-sans text-xs text-muted">{line.detail}</dd>
                      </div>
                      <dd className="font-bold text-ink">${line.amount}</dd>
                    </div>
                  ))}
                  <div className="flex items-baseline justify-between gap-4 pt-4">
                    <dt className="display-heading text-3xl text-ink">Example total</dt>
                    <dd className="display-heading text-4xl text-primary dark:text-brass-ink">
                      ${workedExample.total}
                    </dd>
                  </div>
                </dl>

                <p className="mt-4 border-t border-ticket-rule pt-3 font-mono text-xs text-muted">
                  {workedExample.disclaimer}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Questions as console switches (<details>) */}
      <PerforatedBand>
        <div className="wrap max-w-3xl">
          <IndicatorLampRow label="COMMON QUESTIONS" litCount={1} />
          <h2 className="display-heading mt-2 text-[clamp(2.2rem,4.5vw,3.4rem)] text-ink">
            Parts, return visits &amp; payment
          </h2>

          <div className="mt-6 space-y-3">
            {FEE_QUESTIONS.map(item => (
              <details key={item.q} className="hammertone-panel group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <span className="inline-flex h-6 w-12 shrink-0 items-center rounded-full border border-steel-deep bg-paper p-0.5 transition-colors group-open:bg-primary">
                    <span className="h-4 w-4 rounded-full bg-brass transition-transform group-open:translate-x-6" />
                  </span>
                </summary>
                <p className="mt-3 border-t border-plate-line pt-3 text-sm text-muted">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </PerforatedBand>

      <ClosingCta
        heading="Ready to check a visit window?"
        note="Tell us your neighborhood, brand and model number. We reply with an open window—nothing is arranged until you confirm."
        buttonLabel="Send a repair enquiry"
      />
    </>
  );
}
