import { ErrorConsoleArt } from '../components/art/workshop-diagrams';
import { IndicatorLampRow, ScrewHead } from '../components/art/workshop-motifs';
import { SiteLink } from '../components/site-link';

export default function NotFound() {
  return (
    <section className="wrap py-12 sm:py-16">
      <div className="hammertone-panel relative grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
        <ScrewHead className="pointer-events-none absolute top-3.5 left-3.5 h-3.5 w-3.5 opacity-80" angle={18} />
        <ScrewHead className="pointer-events-none absolute top-3.5 right-3.5 h-3.5 w-3.5 opacity-80" angle={-36} />
        <ScrewHead className="pointer-events-none absolute bottom-3.5 left-3.5 h-3.5 w-3.5 opacity-80" angle={55} />
        <ScrewHead className="pointer-events-none absolute bottom-3.5 right-3.5 h-3.5 w-3.5 opacity-80" angle={-12} />

        <div className="flex justify-center lg:col-span-5">
          <ErrorConsoleArt />
        </div>

        <div className="lg:col-span-7">
          <IndicatorLampRow label="FAULT READOUT · ERROR F4-04" litCount={3} />
          <h1 className="display-heading mt-3 text-[clamp(3rem,7vw,5.4rem)] text-ink">
            Error F4-04: Page not found
          </h1>
          <p className="mt-4 max-w-lg text-lg text-muted">
            That page has gone the way of the other sock. Try one of the console switches below to
            get back to the bench.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <SiteLink href="/" className="button">
              Back to home
            </SiteLink>
            <SiteLink href="/model-number/" className="button button-quiet">
              Find your model number
            </SiteLink>
            <SiteLink href="/contact/" className="button button-quiet">
              Send a repair enquiry
            </SiteLink>
          </div>
        </div>
      </div>
    </section>
  );
}
