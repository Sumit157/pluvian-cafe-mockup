import { site } from './site';

/**
 * Phase 8 — FAQ data.
 *
 * docs/06 requires each entry to carry: question · approved answer ·
 * source/owner confirmation. No owner-approved answers were supplied
 * with the handoff, so every answer below is written ONLY from facts
 * already verified elsewhere on the site:
 *   - business type (café + restaurant) and location (Kothrud, Pune,
 *     Maharashtra, India) — owner-supplied Google Maps listing;
 *   - menu categories, dietary icons and prices — the printed menu
 *     transcribed verbatim in data/menu.ts (Phase 5).
 * Questions we cannot answer from verified facts (hours, phone,
 * email, bookings, delivery, parking, Wi-Fi…) are answered by
 * pointing at the one owner-managed source that exists — the Maps
 * listing — or are not asked at all. Nothing is invented.
 *
 * `source` records the provenance of each answer; it is not rendered.
 * Owner sign-off on the wording is still pending (flagged in the
 * Phase 8 completion report).
 */

export type FaqEntry = {
  id: string;
  question: string;
  answer: string;
  /**
   * Optional verified link appended to the answer (currently only the
   * owner-supplied Maps place link). Rendered inline after the answer.
   */
  link?: { label: string; href: string };
  /** Provenance of the answer — internal record, never rendered. */
  source: string;
};

export const faq: FaqEntry[] = [
  {
    id: 'location',
    question: 'Where can I find The Pluvian?',
    answer: `The Pluvian is in ${site.location.area}, ${site.location.city}, ${site.location.state}, ${site.location.country}. For the trip itself, the café’s own Google Maps listing carries directions from wherever you are — kept current at the source.`,
    link: { label: 'Open in Google Maps', href: site.maps.placeUrl },
    source:
      'Location from the owner-supplied Google Maps listing (verified, data/site.ts). Maps link is the owner-supplied share link.',
  },
  {
    id: 'food',
    question: 'What kind of place is it?',
    answer:
      'A café and restaurant. The printed menu runs from Coffee and Tea & Cold through Breakfast, Toasts & Sharing, Plates & Pizza and Dolce — the whole thing, with prices, is in the Menu section above.',
    source:
      'Café + restaurant identity from the owner-supplied Maps listing; category names transcribed verbatim from the printed menu (data/menu.ts).',
  },
  {
    id: 'dietary',
    question: 'Do you have vegetarian or vegan options?',
    answer:
      'The printed menu carries dietary icons of its own — veg, vegan, dairy and more, exactly as printed. Look for the markers beside each item in the Menu section above.',
    source:
      'Dietary legend transcribed from the printed menu scans (data/menu.ts). The answer describes the printed markers only — it makes no suitability claim of its own.',
  },
  {
    id: 'hours',
    question: 'What are your opening hours, and how do I contact you?',
    answer:
      'Hours, phone and email aren’t verified with the owners yet, so this site doesn’t show them. The café’s own Google Maps listing is managed at the source and is the best place to check current details before you travel.',
    link: { label: 'Open in Google Maps', href: site.maps.placeUrl },
    source:
      'Null-protocol: hours/phone/email are null in data/site.ts; the Maps listing is the only owner-managed source that exists.',
  },
];
