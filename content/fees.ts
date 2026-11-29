export interface ServiceZone {
  /** Stable URL-safe identifier. */
  id: string;
  /** Zone label shown on job tickets and zone rings. */
  name: string;
  /** Call-out fee in whole US dollars. */
  callOut: number;
  /** Neighborhoods and suburbs in this ring; must be unique across all zones. */
  areas: readonly string[];
}

export interface ChargeItem {
  /** Stable URL-safe identifier. */
  id: string;
  /** Short display label. */
  label: string;
  /** Whole US dollar amount, or null when quoted per job. */
  amount: number | null;
  /** Billing unit (e.g. 'per 15 minutes', 'per visit', 'Quoted'). */
  unit: string;
  /** Plain-English explanation. */
  note: string;
}

export interface WorkedExampleLine {
  label: string;
  detail: string;
  amount: number;
}

export interface WorkedExample {
  title: string;
  appliance: string;
  zoneName: string;
  lines: readonly WorkedExampleLine[];
  total: number;
  disclaimer: string;
}

export const zones: readonly ServiceZone[] = [
  {
    id: 'zone-1',
    name: 'Zone 1: River ring',
    callOut: 79,
    areas: [
      'Downtown Minneapolis',
      'North Loop',
      'Northeast',
      'Marcy-Holmes',
      'Uptown',
      'Longfellow',
      'Powderhorn',
    ],
  },
  {
    id: 'zone-2',
    name: 'Zone 2: City ring',
    callOut: 99,
    areas: [
      'St. Paul',
      'St. Louis Park',
      'Edina',
      'Richfield',
      'Roseville',
      'Columbia Heights',
      'Golden Valley',
    ],
  },
  {
    id: 'zone-3',
    name: 'Zone 3: Metro ring',
    callOut: 129,
    areas: [
      'Bloomington',
      'Eden Prairie',
      'Maple Grove',
      'Plymouth',
      'Woodbury',
      'Blaine',
      'Eagan',
    ],
  },
];

export const charges: readonly ChargeItem[] = [
  {
    id: 'labour',
    label: 'Additional labour',
    amount: 36,
    unit: 'per 15 minutes',
    note: 'After the first 30 minutes. Only once you approve the quote.',
  },
  {
    id: 'saturday',
    label: 'Saturday visit',
    amount: 40,
    unit: 'per visit',
    note: 'Saturday morning visit surcharge.',
  },
  {
    id: 'return-visit',
    label: 'Return visit for parts',
    amount: 0,
    unit: 'per visit',
    note: 'No second call-out when we come back to fit ordered parts within 30 days.',
  },
  {
    id: 'parts',
    label: 'Replacement parts',
    amount: null,
    unit: 'Quoted',
    note: 'Priced on the written quote before any work.',
  },
];

export const feeNotes = {
  outsideZone3: 'Send an enquiry with your town and we’ll tell you if we can reach you.',
  callOutCovers: 'Travel to the home, plus up to 30 minutes of diagnosis and a written quote.',
  guideNotice:
    'Fees are guide prices for a sample business. Repairs start only after you approve a written quote on the visit.',
  guarantee: '90-day workmanship guarantee on repairs we complete.',
  payment: 'Card or check on completion, at the visit.',
} as const;

export const lowestCallOut = Math.min(...zones.map(z => z.callOut));

/** Compute the worked example directly from zones and charges so totals never drift from data. */
export function buildWorkedExample(
  zoneList: readonly ServiceZone[] = zones,
  chargeList: readonly ChargeItem[] = charges,
): WorkedExample {
  const zone = zoneList.find(z => z.id === 'zone-2');
  if (!zone) throw new Error('fees: workedExample requires zone-2');
  const labour = chargeList.find(c => c.id === 'labour');
  if (!labour || labour.amount === null) throw new Error('fees: workedExample requires numeric labour charge');

  const extraIncrements = 2; // 30 extra minutes = 2 x 15-minute increments
  const labourCost = extraIncrements * labour.amount;
  const partPrice = 28; // Example drive belt price

  const lines: WorkedExampleLine[] = [
    {
      label: `${zone.name} call-out`,
      detail: 'Travel + first 30 minutes diagnosis',
      amount: zone.callOut,
    },
    {
      label: '30 extra minutes labour',
      detail: `${extraIncrements} × $${labour.amount} (${labour.unit})`,
      amount: labourCost,
    },
    {
      label: 'Drive belt (example part)',
      detail: 'Quoted on the visit before fitting',
      amount: partPrice,
    },
  ];

  const total = lines.reduce((sum, line) => sum + line.amount, 0);

  return {
    title: 'Dryer with a squealing belt',
    appliance: zone.areas[0] ? `Dryer · ${zone.areas[0]} (Zone 2)` : 'Dryer · Zone 2',
    zoneName: zone.name,
    lines,
    total,
    disclaimer: 'Example only. Your quote is written on the visit.',
  };
}

export const workedExample = buildWorkedExample();

export function formatDollars(amount: number | null, fallback = 'Quoted'): string {
  if (amount === null) return fallback;
  return `$${amount}`;
}
