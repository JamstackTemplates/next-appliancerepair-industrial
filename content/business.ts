import type { OpeningHours } from '../lib/hours.ts';

export interface Business {
  /** Public display name; also update site.config.json's name when renaming. */
  name: string;
  /** Wordmark script label on the header badge. */
  wordmark: string;
  /** Secondary stamp next to the wordmark. */
  stamp: string;
  /** Short headline for the home page. */
  tagline: string;
  /** Plain-text introduction used by fallback metadata and structured data. */
  introduction: string;
  /** Public contact address, never a private notification destination. */
  email: string;
  /** Public phone number shown in header, footer and Contact. */
  phone: string;
  /** Public workshop landmark (no street address). */
  landmark: string;
  /** Map search/embed query for the workshop landmark. */
  mapQuery: string;
  /** Accessible iframe title for the embedded map. */
  mapTitle: string;
  /** Weekly phone-line, parts-counter and visit-window hours (same-day intervals only). */
  hours: readonly OpeningHours[];
  /** Contact copy; the hosted form supports name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** No booking, payment or delivery promises. */
    introduction: string;
    /** Suggestions for the message, not additional form inputs. */
    usefulToInclude: string[];
  };
}

export const business: Business = {
  name: 'Brass Dial Appliance Repair',
  wordmark: 'Brass Dial',
  stamp: 'Appliance Repair',
  tagline: 'Washers, dryers, fridges and ovens fixed in your kitchen, not hauled to the curb.',
  introduction:
    'In-home washer, dryer, fridge, dishwasher and oven repair across the Twin Cities. See the brands we fix, our call-out fees and where to find your model number.',
  email: 'workshop@brassdialrepair.com',
  phone: '(612) 555-0148',
  landmark: 'Two blocks from the Stone Arch Bridge, Minneapolis, MN',
  mapQuery: 'Stone Arch Bridge, Minneapolis, MN',
  mapTitle: 'Brass Dial workshop near the Stone Arch Bridge',
  hours: [
    { day: 'Monday', opens: '07:30', closes: '17:30' },
    { day: 'Tuesday', opens: '07:30', closes: '17:30' },
    { day: 'Wednesday', opens: '07:30', closes: '17:30' },
    { day: 'Thursday', opens: '07:30', closes: '17:30' },
    { day: 'Friday', opens: '07:30', closes: '17:30' },
    { day: 'Saturday', opens: '08:00', closes: '12:00' },
    { day: 'Sunday' },
  ],
  enquiries: {
    title: 'Send a repair enquiry',
    introduction:
      'We reply with a visit window. Your visit is only arranged once we’ve confirmed it by email or phone.',
    usefulToInclude: [
      'Appliance type and brand',
      'Model number and serial number (see our model number finder)',
      'What it’s doing, plus any error code on the display',
      'Neighborhood or ZIP code',
      'Weekdays or Saturday mornings that suit',
    ],
  },
};
