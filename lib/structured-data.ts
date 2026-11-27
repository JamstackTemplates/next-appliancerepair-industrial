import { appliances } from '../content/appliances.ts';
import { business } from '../content/business.ts';
import { zones } from '../content/fees.ts';
import { absoluteUrl } from './paths.ts';

/** HomeAndConstructionBusiness schema derived from typed content; omits street address by design. */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const areaServed = zones.flatMap(zone =>
    zone.areas.map(area => ({
      '@type': 'Place',
      name: `${area}, MN`,
    })),
  );

  const openingHoursSpecification = business.hours
    .filter(entry => entry.opens && entry.closes)
    .map(entry => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: entry.day,
      opens: entry.opens,
      closes: entry.closes,
    }));

  const hasOfferCatalog = {
    '@type': 'OfferCatalog',
    name: 'In-home appliance repairs',
    itemListElement: appliances.map(appliance => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: `${appliance.name} repair`,
        description: appliance.commonFaults.join(', '),
      },
    })),
  };

  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: business.name,
    description: business.introduction,
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url } : {}),
    areaServed,
    openingHoursSpecification,
    hasOfferCatalog,
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
