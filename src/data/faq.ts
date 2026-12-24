import { site } from './site';

/** Visitor FAQ; weekly hours confirmed by the user, contact fields still pending. */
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
    answer: `You’ll find us in ${site.location.area}, ${site.location.city}. Get directions using the link below.`,
    link: { label: 'Open in Google Maps', href: site.maps.placeUrl },
    source:
      'Location from the owner-supplied Google Maps listing (verified, data/site.ts). Maps link is the owner-supplied share link.',
  },
  {
    id: 'food',
    question: 'What kind of place is it?',
    answer:
      'A café and restaurant for breakfast, coffee, sharing plates, pizza and desserts. Explore our full menu for dishes and prices.',
    source:
      'Café + restaurant identity from the owner-supplied Maps listing; category names transcribed verbatim from the printed menu (data/menu.ts).',
  },
  {
    id: 'dietary',
    question: 'Do you have vegetarian or vegan options?',
    answer:
      'Yes. Use the dietary filters in our menu to explore vegetarian and vegan options. Please speak to our team about allergies and individual dietary needs.',
    source:
      'Dietary legend transcribed from the printed menu scans (data/menu.ts). The answer describes the printed markers only — it makes no suitability claim of its own.',
  },
  {
    id: 'hours',
    question: 'When are you open?',
    answer:
      'We’re open from 9 AM to 10 PM, Friday to Wednesday, and closed on Thursdays. Holiday hours may vary.',
    link: { label: 'Open in Google Maps', href: site.maps.placeUrl },
    source:
      'Weekly hours supplied by the project owner/user and configured in data/site.ts.',
  },
];
