export type ApplianceGroup = 'laundry' | 'cold' | 'kitchen';

export interface RatingPlateGuide {
  /** Short summary of where the rating plate is mounted. */
  where: string;
  /** Step-by-step instructions to locate and read the plate. */
  steps: readonly string[];
  /** Hotspot coordinate on the appliance elevation SVG (percentages 0-100). */
  hotspot: { x: number; y: number };
  /** Example model number format shown on the mini sample plate. */
  sampleModel: string;
  /** Example serial number shown on the mini sample plate. */
  sampleSerial: string;
}

export interface Appliance {
  /** Stable URL-safe identifier used for anchors, dial detents and brand references. */
  id: string;
  /** Full appliance display name. */
  name: string;
  /** Short label engraved on the brass program dial bezel (max 10 characters). */
  shortName: string;
  /** Functional workshop category. */
  group: ApplianceGroup;
  /** Common faults we diagnose and repair (3-5 items). */
  commonFaults: readonly string[];
  /** Rating-plate location details for the interactive finder. */
  plate: RatingPlateGuide;
}

export interface NotServicedItem {
  /** Stable URL-safe identifier. */
  id: string;
  /** Appliance or equipment category we do not repair. */
  name: string;
  /** Short plain reason. */
  reason: string;
}

export const appliances: readonly Appliance[] = [
  {
    id: 'front-load-washer',
    name: 'Front-load washer',
    shortName: 'Front load',
    group: 'laundry',
    commonFaults: [
      'Won’t drain or spin',
      'Door won’t unlock',
      'Leaking from the door gasket',
      'Loud bearing noise on spin',
    ],
    plate: {
      where:
        'Inside the door opening, on the frame around the porthole. Some brands put it behind the detergent drawer or the bottom kick-plate filter door.',
      steps: [
        'Swing the porthole door wide open and inspect the metal frame at 12 o’clock and 3 o’clock.',
        'If the frame is bare, pull the detergent drawer fully out and check the recessed lip behind it.',
        'Still missing? Flip open the small drain-filter access door at the lower front corner.',
      ],
      hotspot: { x: 64, y: 45 },
      sampleModel: 'WM3900HWA/01',
      sampleSerial: '904KWXY01482',
    },
  },
  {
    id: 'top-load-washer',
    name: 'Top-load washer',
    shortName: 'Top load',
    group: 'laundry',
    commonFaults: [
      'Won’t agitate',
      'Lid lock fault',
      'Off-balance banging',
      'Slow fill or won’t drain',
    ],
    plate: {
      where:
        'Under the lid, along the back or side rim of the tub opening. Older models have it on the back of the control console.',
      steps: [
        'Raise the top lid and look along the painted lip beneath the rear hinges.',
        'Check the underside of the lid itself—several domestic models rivet or stick the tag there.',
        'On older mechanical-dial machines, check the rear face of the upper control console.',
      ],
      hotspot: { x: 52, y: 31 },
      sampleModel: 'WTW5000DW2',
      sampleSerial: 'C64218830',
    },
  },
  {
    id: 'dryer',
    name: 'Dryer',
    shortName: 'Dryer',
    group: 'laundry',
    commonFaults: [
      'No heat',
      'Drum won’t turn',
      'Squealing belt or rollers',
      'Takes two cycles to dry',
    ],
    plate: {
      where:
        'Inside the door opening, on the frame or the door edge. Stacked units have it behind the lint-filter slot.',
      steps: [
        'Open the dryer door and scan the inner cabinet frame around the drum opening.',
        'Check the hinged edge of the door itself if the cabinet face is clear.',
        'On stacked laundry centres, pull the lint screen out and shine a torch inside the slot lip.',
      ],
      hotspot: { x: 35, y: 54 },
      sampleModel: 'MEDC465HW0',
      sampleSerial: 'M81904412',
    },
  },
  {
    id: 'refrigerator',
    name: 'Refrigerator',
    shortName: 'Fridge',
    group: 'cold',
    commonFaults: [
      'Not cooling',
      'Ice maker stopped',
      'Water on the floor',
      'Frost on the back wall',
    ],
    plate: {
      where:
        'Inside the fresh-food side, high on a side wall or the ceiling near the light. French-door models have it behind the crisper drawers.',
      steps: [
        'Open the fresh-food door and look high on the left or right interior liner.',
        'Check the ceiling panel beside the light housing if the side walls are clear.',
        'On French-door units, slide the bottom crisper drawer out and inspect the lower right wall.',
      ],
      hotspot: { x: 26, y: 32 },
      sampleModel: 'GNE27JYMFS',
      sampleSerial: 'HZ712490',
    },
  },
  {
    id: 'dishwasher',
    name: 'Dishwasher',
    shortName: 'Dishwasher',
    group: 'kitchen',
    commonFaults: [
      'Not draining',
      'Dishes still dirty',
      'Leaking at the door',
      'Won’t start',
    ],
    plate: {
      where:
        'On the edge of the inner door, top or side. Open the door partway and look along the rim.',
      steps: [
        'Unlatch the door and tilt it open about 45 degrees.',
        'Run your eye along the left and right stainless edges of the inner door.',
        'If it’s a European model, check the laser-etched text right along the top lip of the door.',
      ],
      hotspot: { x: 74, y: 36 },
      sampleModel: 'SHPM78Z55N/01',
      sampleSerial: 'FD010400829',
    },
  },
  {
    id: 'range-oven',
    name: 'Range & wall oven',
    shortName: 'Oven',
    group: 'kitchen',
    commonFaults: [
      'Oven won’t heat',
      'Temperature runs hot or cold',
      'Igniter clicks but no flame',
      'Error code on the display',
    ],
    plate: {
      where:
        'Behind the storage or warming drawer on the frame. On wall ovens, on the frame when the oven door is open.',
      steps: [
        'Pull the bottom storage or broiler drawer all the way open and look along the left or right front leg frame.',
        'On built-in wall ovens, open the oven door and inspect the vertical metal trim strip.',
        'Some slide-in ranges tuck a swing-out metal tag under the front edge of the cooktop.',
      ],
      hotspot: { x: 28, y: 80 },
      sampleModel: 'WFG525S0HS1',
      sampleSerial: 'R92205184',
    },
  },
  {
    id: 'cooktop',
    name: 'Cooktop',
    shortName: 'Cooktop',
    group: 'kitchen',
    commonFaults: [
      'Burner won’t light',
      'Element stuck on high',
      'Glass top cracked',
      'Control knob or switch unresponsive',
    ],
    plate: {
      where:
        'On the underside of the cooktop, readable from the cabinet below. Many installers also leave a plate copy taped inside the cabinet door.',
      steps: [
        'Open the cabinet doors directly beneath the cooktop.',
        'Check the inside of the cabinet door first—installers often tape a duplicate sticker there.',
        'Otherwise look straight up at the metal burner box with a phone camera to capture the plate.',
      ],
      hotspot: { x: 50, y: 66 },
      sampleModel: 'NGMP655UC/02',
      sampleSerial: '890410337',
    },
  },
  {
    id: 'otr-microwave',
    name: 'Over-the-range microwave',
    shortName: 'Microwave',
    group: 'kitchen',
    commonFaults: [
      'Runs but won’t heat',
      'Turntable not turning',
      'Vent fan or light out',
      'Door switch trips breaker',
    ],
    plate: {
      where:
        'Inside the door frame, or behind the vent grille at the top front.',
      steps: [
        'Open the microwave door and check the left side of the front cavity frame.',
        'Look on the inner top lip of the door opening if the left side is blank.',
        'On some units, the plate sits just behind the upper charcoal-vent grille.',
      ],
      hotspot: { x: 24, y: 50 },
      sampleModel: 'JVM6175SK4SS',
      sampleSerial: 'ML904812B',
    },
  },
];

export type ApplianceId = (typeof appliances)[number]['id'];

export const notServiced: readonly NotServicedItem[] = [
  {
    id: 'commercial-laundry',
    name: 'Commercial and coin-op laundry',
    reason: 'We work in homes only.',
  },
  {
    id: 'small-appliances',
    name: 'Countertop small appliances',
    reason: 'Usually cheaper to replace.',
  },
  {
    id: 'hvac-water-heaters',
    name: 'Furnaces, AC and water heaters',
    reason: 'Call a licensed HVAC or plumbing contractor.',
  },
  {
    id: 'specialist-cold',
    name: 'Standalone ice machines and wine coolers',
    reason: 'Specialist refrigeration.',
  },
];
