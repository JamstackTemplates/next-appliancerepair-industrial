import type { Metadata } from 'next';
import { RatingPlate } from '../../components/art/workshop-diagrams';
import { IconPhone } from '../../components/art/workshop-motifs';
import { CopyEmail } from '../../components/copy-email';
import { GoogleMap } from '../../components/google-map';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { PageHead } from '../../components/page-head';
import { SiteLink } from '../../components/site-link';
import { workshopAddress, WorkshopHours } from '../../components/workshop-details';
import { businessName, enquiryIntroduction, mapAddress, openingHours, phoneHref, publicEmail, publicPhone, serviceArea } from '../../content/business';
import { mapDirectionsUrl, mapSearchUrl } from '../../lib/maps';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    `Send a repair enquiry to ${businessName}. Find out what to include in your message and how to get in touch.`,
  alternates: { canonical: absoluteUrl('/contact/') },
};

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);

  return (
    <>
      <PageHead
        eyebrow={serviceArea ? 'REPAIR ENQUIRY · ' + serviceArea : 'REPAIR ENQUIRY'}
        title="Send a repair enquiry"
        corner={
          <div className="job-ticket w-32 -rotate-2 px-3 py-2 text-center">
            <span className="font-mono text-[0.62rem] font-bold text-primary uppercase dark:text-brass-ink">
              ENQUIRY ONLY
            </span>
          </div>
        }
      >
        <p>{enquiryIntroduction}</p>
      </PageHead>

      <div className="wrap grid items-start gap-10 pb-14 lg:grid-cols-12">
        {/* Left column: Job Ticket frame holding visible email + hosted form or email fallback */}
        <section aria-label="Repair enquiry form" className="lg:col-span-7">
          <div className="job-ticket">
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-steel-deep pb-4">
                <div>
                  <p className="font-mono text-xs font-bold tracking-[0.14em] text-muted uppercase">
                    WORKSHOP DESK · REPAIR ENQUIRY
                  </p>
                  <h2 className="display-heading mt-0.5 text-3xl text-ink sm:text-4xl">
                    Write to the workshop
                  </h2>
                </div>
                <span className="rubber-stamp">Enquiry</span>
              </div>

              {/* Public email always visible above the form */}
              <div className="mt-5 rounded-ui border border-plate-line bg-paper p-4">
                <p className="stamp-label text-muted">Direct email</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-3">
                  <a
                    className="font-mono text-sm font-bold text-link wrap-anywhere"
                    href={`mailto:${publicEmail}`}
                  >
                    {publicEmail}
                  </a>
                  <CopyEmail email={publicEmail} />
                </div>
              </div>

              <div className="mt-6">
                {hosted ? (
                  <JamstacksSupportForm
                    siteId={site.jamstacksSite}
                    embedUrl={site.jamstacksEmbedUrl}
                    email={publicEmail}
                  />
                ) : (
                  <div className="rounded-ui border border-plate-line bg-panel p-5">
                    <h3 className="display-heading text-2xl text-ink">Email us directly</h3>
                    <p className="mt-2 text-sm text-muted">
                      Send your repair enquiry to{' '}
                      <a className="text-link" href={`mailto:${publicEmail}`}>
                        {publicEmail}
                      </a>
                      {publicPhone && (
                        <> or call <a className="text-link" href={phoneHref}>{publicPhone}</a></>
                      )}.
                    </p>
                  </div>
                )}
              </div>

              <p className="mt-5 border-t border-ticket-rule pt-4 font-mono text-xs text-muted">
                {enquiryIntroduction}
              </p>
            </div>
          </div>
        </section>

        {/* Right column: Rating Plate checklist + phone & hours + workshop landmark & map */}
        <aside aria-label="What to include and workshop details" className="space-y-6 lg:col-span-5">
          <RatingPlate title="PUT THESE IN YOUR MESSAGE">
            <ol className="space-y-2.5 text-sm text-ink">
              <li className="flex gap-2.5">
                <span className="font-mono text-xs font-bold text-brass-ink">01</span>
                <span>Appliance type and brand</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-xs font-bold text-brass-ink">02</span>
                <span>
                  Model number and serial number (
                  <SiteLink href="/model-number/" className="text-link">
                    find your model number
                  </SiteLink>
                  )
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-xs font-bold text-brass-ink">03</span>
                <span>What it’s doing, plus any error code on the display</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-xs font-bold text-brass-ink">04</span>
                <span>Neighborhood or postal code</span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono text-xs font-bold text-brass-ink">05</span>
                <span>Days and times that suit</span>
              </li>
            </ol>
          </RatingPlate>

          {(publicPhone || openingHours.length > 0) && (
            <div id="hours" className="hammertone-panel scroll-mt-24 p-5 sm:p-6">
              <p className="stamp-label text-muted">
                {publicPhone
                  ? openingHours.length ? 'Phone line & hours' : 'Phone line'
                  : 'Opening hours'}
              </p>
              {publicPhone && (
                <div className="mt-2 flex items-center gap-2.5">
                  <IconPhone className="h-5 w-5 text-primary dark:text-brass-ink" />
                  <a href={phoneHref} className="font-mono text-lg font-bold text-ink no-underline hover:underline">
                    {publicPhone}
                  </a>
                </div>
              )}
              <WorkshopHours compact />
            </div>
          )}

          {mapAddress && (
            <div className="hammertone-panel p-5 sm:p-6">
              <p className="stamp-label text-muted">WORKSHOP LOCATION</p>
              <div className="mt-1.5 text-sm text-ink">{workshopAddress}</div>
              <div className="mt-3 flex flex-wrap gap-4 font-mono text-xs">
                <a
                  href={mapSearchUrl(mapAddress)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  Open in Google Maps
                </a>
                <a
                  href={mapDirectionsUrl(mapAddress)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  Directions
                </a>
              </div>
              <GoogleMap
                address={mapAddress}
                title={businessName + " workshop location"}
                className="mt-4 overflow-hidden rounded-ui"
              />
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
