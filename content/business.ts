import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours } from '../lib/hours.ts';

export const businessName = config.name;
export const businessDescription = config.description;
export const headline: string = "Washers, dryers, fridges and ovens fixed in your kitchen, not hauled to the curb.";
export const introduction = "We repair 14 major appliance brands in your home. The first 30 minutes of diagnosis are included in the call-out fee.";
export const publicEmail = "workshop@brassdialrepair.com";
export const publicPhone: string = "(612) 555-0148";
export const serviceArea: string = "Twin Cities";
export const mapAddress: string = "Stone Arch Bridge, Minneapolis, MN, US";
export const openingSchedule: string = "Mo-Fr 07:30–17:30; Sa 08:00–12:00";
export const openingHours = parseOpeningHours(openingSchedule);

export const phoneHref = publicPhone ? 'tel:' + publicPhone.replace(/[^0-9+]/g, '') : '';
export const wordmark = businessName.replace(/ appliance repair$/i, '') || businessName;
export const wordmarkSuffix = businessName.slice(wordmark.length).trim();

export const enquiryIntroduction = publicPhone
  ? 'We reply with a visit window. Your visit is only arranged once we’ve confirmed it by email or phone.'
  : 'We reply with a visit window. Your visit is only arranged once we’ve confirmed it by email.';
