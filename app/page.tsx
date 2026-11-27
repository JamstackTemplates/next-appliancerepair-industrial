import type { Metadata } from 'next';
import { ClosingCta } from '../components/closing-cta';
import {
  BenchDialSection,
  BrandsBand,
  CostsTicketSection,
  Hero,
  HoursAreaSection,
  ModelTeaserSection,
  StepsRailSection,
  type VisitStep,
} from '../components/home-sections';
import { business } from '../content/business';
import { lowestCallOut } from '../content/fees';
import { absoluteUrl } from '../lib/paths';
import { businessStructuredData, jsonLd } from '../lib/structured-data';

export const metadata: Metadata = {
  alternates: { canonical: absoluteUrl('/') },
};

const VISIT_STEPS: readonly VisitStep[] = [
  {
    numeral: '01',
    title: 'Send an enquiry',
    detail:
      'Tell us the appliance, brand, model number and what it is doing. Landlords with several units can list them together.',
  },
  {
    numeral: '02',
    title: 'We reply with a visit window',
    detail:
      'We confirm whether we cover your model and offer weekday or Saturday morning windows by email or phone.',
  },
  {
    numeral: '03',
    title: 'Diagnosis, up to 30 minutes',
    detail:
      'A technician tests the machine in your kitchen or laundry room. The first 30 minutes are included in your call-out fee.',
  },
  {
    numeral: '04',
    title: 'Written quote, then repair',
    detail:
      'You get a written parts-and-labour quote before any repair starts. Work proceeds only once you approve it.',
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }}
      />

      <Hero>
        <Hero.Status />
        <Hero.Heading>
          Washers, dryers, fridges and ovens fixed in your kitchen, not hauled to the curb.
        </Hero.Heading>
        <Hero.Lead>
          In-home repairs across the Twin Cities for 14 major brands. Call-out from ${lowestCallOut},
          with the first 30 minutes of diagnosis included.
        </Hero.Lead>
        <Hero.Actions
          primaryLabel="Send a repair enquiry"
          secondaryLabel="Find your model number"
        />
        <Hero.CallOutPlate />
      </Hero>

      <BenchDialSection
        eyebrow="EIGHT APPLIANCES · IN-HOME SERVICE"
        heading="What’s on our bench"
        lead="Hover or select an appliance around the dial to see the common faults we fix and which brands we service."
      />

      <BrandsBand
        eyebrow="14 MAJOR BRANDS · STAMPED STOCK"
        heading="Brands we open up"
        lead="We stock fast-moving parts on the vans for 12 domestic and Asian brands, and order in factory parts for Miele and Fisher & Paykel."
        linkLabel="See the full brand sheet"
      />

      <CostsTicketSection
        eyebrow="OPEN PRICING · BEFORE WE VISIT"
        heading="What a visit costs"
        linkLabel="Read full fees and worked example"
      />

      <ModelTeaserSection
        eyebrow="RATING PLATE · QUICK ENQUIRIES"
        heading="Have your model number ready"
        body="A single model number lets us check diagrams and van stock before we knock on your door. Turn our brass dial to see where the silver rating plate sits on your machine."
        buttonLabel="Find your model number"
      />

      <StepsRailSection
        eyebrow="WORKSHOP PROCESS · FOUR STEPS"
        heading="How a repair visit runs"
        steps={VISIT_STEPS}
      />

      <HoursAreaSection
        eyebrow="MINNEAPOLIS SHOP · TWIN CITIES RINGS"
        heading="Phone line and service area"
      />

      <ClosingCta
        heading="Tell us the brand, the model and what it’s doing."
        note={business.enquiries.introduction}
        buttonLabel="Send a repair enquiry"
      />
    </>
  );
}
