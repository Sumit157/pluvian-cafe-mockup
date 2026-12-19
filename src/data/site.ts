/**
 * Verified business facts for The Pluvian.
 *
 * NULL-PROTOCOL: any field that has not been verified with the owners
 * stays `null` and components must omit it from the UI entirely.
 * Never fill a null field with assumed or invented information.
 * Verified so far: business type (café + restaurant) and area
 * (Kothrud, Pune) — from the owner-supplied Google Maps listing.
 */

export type BusinessProfile = {
  name: string;
  location: {
    area: string;
    city: string;
    state: string;
    country: string;
  };
  /** Full street address — awaiting owner verification. */
  address: string | null;
  phone: string | null;
  email: string | null;
  openingHours: Record<number, { opens: string; closes: string } | null> | null;
  websiteUrl: string;
  socials: {
    instagram: string | null;
    facebook: string | null;
  };
  maps: {
    /** Owner-supplied Google Maps place link (share link 01 from the manifest). */
    placeUrl: string;
  };
};

export const site: BusinessProfile = {
  name: 'The Pluvian',
  location: {
    area: 'Kothrud',
    city: 'Pune',
    state: 'Maharashtra',
    country: 'India',
  },
  address: null,
  phone: null,
  email: null,
  // Owner/user-confirmed weekly hours; weekdays use Sun=0 … Sat=6.
  openingHours: {
    0: { opens: '09:00', closes: '22:00' },
    1: { opens: '09:00', closes: '22:00' },
    2: { opens: '09:00', closes: '22:00' },
    3: { opens: '09:00', closes: '22:00' },
    4: null,
    5: { opens: '09:00', closes: '22:00' },
    6: { opens: '09:00', closes: '22:00' },
  },
  websiteUrl: 'https://pluvian-cafe-mockup.vercel.app/',
  socials: {
    instagram: null,
    facebook: null,
  },
  maps: {
    placeUrl: 'https://maps.app.goo.gl/9cTwhUUK7sf2EhNE9',
  },
};
