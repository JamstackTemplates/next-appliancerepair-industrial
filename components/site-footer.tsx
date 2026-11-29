import { businessName, openingHours, phoneHref, publicEmail, publicPhone, serviceArea, wordmark, wordmarkSuffix } from '../content/business';
import { workshopAddress } from './workshop-details';
import { BrassDialLogo } from './art/brass-dial';
import { Rivet } from './art/workshop-motifs';
import { SiteLink } from './site-link';

export function SiteFooter() {
  return (
    <footer className="mt-16">
      {/* Workbench wood-grain edge */}
      <div className="workbench-edge h-5 w-full" aria-hidden="true" />

      <div className="steel-band py-12">
        <div className="wrap grid gap-8 lg:grid-cols-12">
          {/* Rating-plate business details */}
          <div className="lg:col-span-5">
            <div className="relative border border-plate-line/60 bg-steel-band-panel p-5">
              <Rivet className="absolute top-2 left-2 h-2 w-2" />
              <Rivet className="absolute top-2 right-2 h-2 w-2" />
              <Rivet className="absolute bottom-2 left-2 h-2 w-2" />
              <Rivet className="absolute bottom-2 right-2 h-2 w-2" />
              <div className="flex items-center gap-3">
                <BrassDialLogo className="h-9 w-9 shrink-0" />
                <div>
                  <p className="font-script text-2xl leading-none text-steel-band-ink">
                    {wordmark}
                  </p>
                  {(wordmarkSuffix || serviceArea) && (
                    <p className="font-mono text-[0.68rem] tracking-[0.16em] text-steel-band-muted uppercase">
                      {[wordmarkSuffix, serviceArea].filter(Boolean).join(' · ')}
                    </p>
                  )}
                </div>
              </div>
              <dl className="mt-4 space-y-1.5 font-mono text-xs text-steel-band-ink">
                <div className="flex flex-wrap gap-2">
                  <dt className="text-steel-band-muted">EMAIL</dt>
                  <dd>
                    <a
                      href={`mailto:${publicEmail}`}
                      className="text-brass-hi underline hover:text-steel-band-ink"
                    >
                      {publicEmail}
                    </a>
                  </dd>
                </div>
                {publicPhone && (
                  <div className="flex flex-wrap gap-2">
                    <dt className="text-steel-band-muted">PHONE</dt>
                    <dd>
                      <a href={phoneHref} className="text-steel-band-ink no-underline hover:underline">
                        {publicPhone}
                      </a>
                    </dd>
                  </div>
                )}
                {openingHours.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    <dt className="text-steel-band-muted">HOURS</dt>
                    <dd><SiteLink href="/contact/#hours" className="text-brass-hi underline">See opening hours</SiteLink></dd>
                  </div>
                )}
                {workshopAddress && (
                  <div className="flex flex-wrap gap-2">
                    <dt className="text-steel-band-muted">SHOP</dt>
                    <dd>{workshopAddress}</dd>
                  </div>
                )}
              </dl>
            </div>
          </div>

          {/* Navigation links */}
          <div className="lg:col-span-3">
            <p className="stamp-label text-steel-band-muted">Workshop directory</p>
            <ul className="mt-3 space-y-2 font-mono text-sm">
              <li>
                <SiteLink href="/" className="text-steel-band-ink hover:text-brass-hi">
                  Home
                </SiteLink>
              </li>
              <li>
                <SiteLink href="/appliances/" className="text-steel-band-ink hover:text-brass-hi">
                  Appliances &amp; brands
                </SiteLink>
              </li>
              <li>
                <SiteLink href="/fees/" className="text-steel-band-ink hover:text-brass-hi">
                  Call-out fees &amp; zones
                </SiteLink>
              </li>
              <li>
                <SiteLink href="/model-number/" className="text-steel-band-ink hover:text-brass-hi">
                  Find your model number
                </SiteLink>
              </li>
              <li>
                <SiteLink href="/contact/" className="text-steel-band-ink hover:text-brass-hi">
                  Send a repair enquiry
                </SiteLink>
              </li>
            </ul>
          </div>

          {/* Riveted model-number callout plate */}
          <div className="lg:col-span-4">
            <SiteLink
              href="/model-number/"
              className="rating-plate brand-plate block p-5 no-underline hover:no-underline"
            >
              <Rivet className="absolute top-2.5 left-2.5 h-2.5 w-2.5" />
              <Rivet className="absolute top-2.5 right-2.5 h-2.5 w-2.5" />
              <Rivet className="absolute bottom-2.5 left-2.5 h-2.5 w-2.5" />
              <Rivet className="absolute bottom-2.5 right-2.5 h-2.5 w-2.5" />
              <p className="stamp-label text-muted">RATING PLATE FINDER</p>
              <p className="display-heading mt-1.5 text-3xl text-ink">
                Model number? Find it here
              </p>
              <p className="mt-2 text-sm text-muted">
                Turn the brass dial to your appliance and see exactly where the silver plate hides.
              </p>
              <span className="mt-3 inline-block font-mono text-xs font-bold tracking-wider text-primary uppercase dark:text-brass-ink">
                Open the finder →
              </span>
            </SiteLink>
          </div>
        </div>

        <div className="wrap mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-plate-line/30 pt-6 font-mono text-xs text-steel-band-muted">
          <p>{businessName} · Sample site for the Jamstacks gallery</p>
          <span title="Made with love by jamstacks.net">
            with <span role="img" aria-label="love">❤️</span>{' '}
            <a
              className="text-steel-band-ink no-underline hover:text-brass-hi hover:underline"
              href="https://jamstacks.net"
            >
              jamstacks.net
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
