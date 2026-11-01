import type { SiteImage } from './images';

/**
 * Phase 6 — Gallery data.
 *
 * Every entry follows the gallery item model in
 * docs/06_INFORMATION_ARCHITECTURE_AND_CONTENT.md:
 *   local image path · alt text · photographer/owner credit ·
 *   permission/licence status · crop focal point · intended section.
 *
 * RIGHTS (null-protocol): all photos are downloaded from The Pluvian's
 * owner-managed Google Maps listing for development and layout only.
 * Republication rights are NOT confirmed — credit is therefore `null`
 * and `permission` carries the "development only" status on every row.
 * Before launch each must be replaced with an owner-supplied asset or
 * have written permission recorded (see public/images/pluvian/README.md).
 *
 * Alt text describes only what is visibly present in the frame — it is
 * never inferred from the file name or URL. Each file below was visually
 * reviewed and its subject confirmed against the rendered image.
 */

export type GalleryItem = {
  id: string;
  /** Path relative to /public. */
  src: string;
  /** Alt text — visible content only. */
  alt: string;
  /** Rendered dimensions (EXIF rotation applied). Used for width/height attrs. */
  width: number;
  height: number;
  /** Photographer/owner credit — null while unconfirmed. */
  credit: string | null;
  /** Permission/licence status. */
  permission: string;
  /**
   * Crop focal point (object-position) — where to hold the subject when a
   * fixed aspect ratio crops the source.
   */
  focalPoint: string;
  /** Intended section — all of these live in the gallery. */
  section: 'gallery';
};

/** Rights note surfaced on every development-only photo. */
export const RIGHTS_NOTE =
  'Development-only photography from The Pluvian’s Google Maps listing — rights unconfirmed, pending owner permission or replacement.';

const dev = 'development only — rights unconfirmed';

export const galleryItems: GalleryItem[] = [
  {
    id: 'gallery-cappuccino',
    src: '/images/pluvian/reference/pluvian-maps-20.jpg',
    alt: 'A cappuccino with leaf-pattern latte art in a pale blue cup, a hand resting beside it on a wooden table.',
    width: 1080,
    height: 1920,
    credit: null,
    permission: dev,
    focalPoint: 'center 45%',
    section: 'gallery',
  },
  {
    id: 'gallery-caramel-pour',
    src: '/images/pluvian/reference/pluvian-maps-23.jpg',
    alt: 'Caramel sauce pouring over a scoop of vanilla ice cream set on a small tart, on a green plate.',
    width: 2048,
    height: 2048,
    credit: null,
    permission: dev,
    focalPoint: 'center 55%',
    section: 'gallery',
  },
  {
    id: 'gallery-mushroom-pizza-lift',
    src: '/images/pluvian/reference/pluvian-maps-30.jpg',
    alt: 'A hand lifting a slice of mushroom pizza from a green plate, with strings of melted cheese stretching behind it, on a leafy balcony.',
    width: 2048,
    height: 2048,
    credit: null,
    permission: dev,
    focalPoint: 'center 45%',
    section: 'gallery',
  },
  {
    id: 'gallery-fries-spread',
    src: '/images/pluvian/reference/pluvian-maps-18.jpg',
    alt: 'A wooden bowl of masala fries with small bowls of ketchup and mayonnaise, beside a frosted cold coffee on a checkered cloth.',
    width: 1536,
    height: 2048,
    credit: null,
    permission: dev,
    focalPoint: 'center 50%',
    section: 'gallery',
  },
  {
    id: 'gallery-margherita',
    src: '/images/pluvian/reference/pluvian-maps-35.jpg',
    alt: 'A round pizza topped with tomato sauce, melted cheese and fresh basil leaves, sliced on a wooden table.',
    width: 1536,
    height: 2048,
    credit: null,
    permission: dev,
    focalPoint: 'center 45%',
    section: 'gallery',
  },
  {
    id: 'gallery-window-table',
    src: '/images/pluvian/reference/pluvian-maps-36.jpg',
    alt: 'A vegetable pizza on a wooden table beside a window, with a lattice screen and plants looking out onto the street.',
    width: 1536,
    height: 2048,
    credit: null,
    permission: dev,
    focalPoint: 'center 55%',
    section: 'gallery',
  },
  {
    id: 'gallery-skillet-cookie',
    src: '/images/pluvian/reference/pluvian-maps-27.jpg',
    alt: 'A warm chocolate-chip cookie served in a small skillet, topped with a scoop of ice cream and a chocolate drizzle.',
    width: 1152,
    height: 2048,
    credit: null,
    permission: dev,
    focalPoint: 'center 50%',
    section: 'gallery',
  },
  {
    id: 'gallery-cheesecake',
    src: '/images/pluvian/reference/pluvian-maps-17.jpg',
    alt: 'A slice of cheesecake dusted with biscuit crumbs on a green plate, on a wooden table in dappled sunlight.',
    width: 1536,
    height: 2048,
    credit: null,
    permission: dev,
    focalPoint: 'center 55%',
    section: 'gallery',
  },
  {
    id: 'gallery-pasta',
    src: '/images/pluvian/reference/pluvian-maps-24.jpg',
    alt: 'A wooden bowl of creamy pasta topped with shredded cheese and herbs, with two slices of garlic bread, on a light cloth.',
    width: 2048,
    height: 2048,
    credit: null,
    permission: dev,
    focalPoint: 'center 50%',
    section: 'gallery',
  },
  {
    id: 'gallery-corn-salsa',
    src: '/images/pluvian/reference/pluvian-maps-37.jpg',
    alt: 'A wooden bowl of sweet-corn salsa with triangular tortilla chips, styled on a cream cloth beside a small plant.',
    width: 2048,
    height: 2048,
    credit: null,
    permission: dev,
    focalPoint: 'center 55%',
    section: 'gallery',
  },
];

// Referenced so the imported type stays used even if the model grows.
export type GallerySourceImage = SiteImage;
