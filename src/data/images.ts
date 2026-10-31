/**
 * Image registry.
 *
 * Every photo below was downloaded from The Pluvian's owner-managed
 * Google Maps listing (see assets/pluvian-google-maps/image-manifest.json)
 * for development and layout purposes only. Republication rights are
 * NOT confirmed — see public/images/pluvian/README.md. Before launch,
 * every entry must either be replaced with an owner-supplied asset or
 * have written permission recorded.
 *
 * Alt text describes only what is visibly present in the frame.
 */

export type SiteImage = {
  /** Path relative to /public. */
  src: string;
  alt: string;
  /** Rendered orientation (EXIF rotation applied). Used for width/height attrs. */
  width: number;
  height: number;
};

export const images = {
  /** Brand shot: wooden table, mushroom toast, cappuccino, flowers, green menu folder. */
  hero: {
    src: '/images/pluvian/reference/pluvian-maps-32.jpg',
    alt: "A round wooden table set with a plate of mushroom toast, a frothy cappuccino, a small vase of flowers, and a dark green menu folder lettered 'The Pluvian'.",
    width: 1152,
    height: 2048,
  },
} as const satisfies Record<string, SiteImage>;
