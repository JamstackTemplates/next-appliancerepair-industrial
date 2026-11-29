import { appliances } from '../content/appliances.ts';
import { businessDescription, businessName, mapAddress, openingHours, publicEmail, publicPhone, serviceArea } from '../content/business.ts';
import { mapSearchUrl } from './maps.ts';
import { absoluteUrl } from './paths.ts';

/** HomeAndConstructionBusiness schema using the public workshop map pin. */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const openingHoursSpecification = openingHours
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
    name: businessName,
    description: businessDescription,
    email: publicEmail,
    ...(publicPhone ? { telephone: publicPhone } : {}),
    ...(mapAddress ? { hasMap: mapSearchUrl(mapAddress) } : {}),
    ...(url ? { url } : {}),
    ...(serviceArea ? { areaServed: { '@type': 'Place', name: serviceArea } } : {}),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
    hasOfferCatalog,
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
