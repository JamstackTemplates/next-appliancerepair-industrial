import { appliances, type ApplianceId } from './appliances.ts';

export type BrandSupport = 'full' | 'limited';

export interface Brand {
  /** Stable URL-safe identifier. */
  id: string;
  /** Typeset brand name (no brand logos or trademarked artwork). */
  name: string;
  /** Appliance IDs serviced for this brand; every entry must exist in content/appliances.ts. */
  appliances: readonly ApplianceId[];
  /** Service tier: 'full' for standard parts stock, 'limited' for ordered-in parts. */
  support: BrandSupport;
  /** Required when support is 'limited'; explains lead time or parts constraints. */
  note?: string;
}

const ALL_APPLIANCES: readonly ApplianceId[] = appliances.map(a => a.id);

export const brands: readonly Brand[] = [
  {
    id: 'whirlpool',
    name: 'Whirlpool',
    appliances: ALL_APPLIANCES,
    support: 'full',
  },
  {
    id: 'maytag',
    name: 'Maytag',
    appliances: [
      'front-load-washer',
      'top-load-washer',
      'dryer',
      'refrigerator',
      'dishwasher',
      'range-oven',
    ],
    support: 'full',
  },
  {
    id: 'kitchenaid',
    name: 'KitchenAid',
    appliances: ['refrigerator', 'dishwasher', 'range-oven', 'cooktop', 'otr-microwave'],
    support: 'full',
  },
  {
    id: 'ge',
    name: 'GE Appliances',
    appliances: ALL_APPLIANCES,
    support: 'full',
  },
  {
    id: 'frigidaire',
    name: 'Frigidaire',
    appliances: ALL_APPLIANCES,
    support: 'full',
  },
  {
    id: 'electrolux',
    name: 'Electrolux',
    appliances: ['front-load-washer', 'dryer', 'refrigerator', 'dishwasher', 'range-oven'],
    support: 'full',
  },
  {
    id: 'lg',
    name: 'LG',
    appliances: [
      'front-load-washer',
      'top-load-washer',
      'dryer',
      'refrigerator',
      'dishwasher',
      'range-oven',
      'otr-microwave',
    ],
    support: 'full',
  },
  {
    id: 'samsung',
    name: 'Samsung',
    appliances: [
      'front-load-washer',
      'top-load-washer',
      'dryer',
      'refrigerator',
      'dishwasher',
      'range-oven',
      'otr-microwave',
    ],
    support: 'full',
  },
  {
    id: 'bosch',
    name: 'Bosch',
    appliances: ['front-load-washer', 'dishwasher', 'range-oven', 'cooktop'],
    support: 'full',
  },
  {
    id: 'speed-queen',
    name: 'Speed Queen',
    appliances: ['front-load-washer', 'top-load-washer', 'dryer'],
    support: 'full',
  },
  {
    id: 'amana',
    name: 'Amana',
    appliances: ['top-load-washer', 'dryer', 'refrigerator', 'range-oven'],
    support: 'full',
  },
  {
    id: 'jennair',
    name: 'JennAir',
    appliances: ['refrigerator', 'range-oven', 'cooktop'],
    support: 'full',
  },
  {
    id: 'miele',
    name: 'Miele',
    appliances: ['front-load-washer', 'dryer', 'dishwasher'],
    support: 'limited',
    note: 'Parts ordered in; allow 5–10 business days between diagnosis and repair',
  },
  {
    id: 'fisher-paykel',
    name: 'Fisher & Paykel',
    appliances: ['refrigerator', 'dishwasher'],
    support: 'limited',
    note: 'Parts ordered in; allow 5–10 business days between diagnosis and repair',
  },
];

/** Return all brands that service a specific appliance ID, or all brands when omitted. */
export function brandsForAppliance(applianceId: string | null): readonly Brand[] {
  if (!applianceId) return brands;
  return brands.filter(brand => brand.appliances.includes(applianceId));
}
