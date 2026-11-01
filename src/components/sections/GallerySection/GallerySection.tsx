import { GalleryGrid } from '../GalleryGrid/GalleryGrid';
import styles from './GallerySection.module.css';

/**
 * Phase 6 — Gallery.
 *
 * A paper band between the dark menu and the dark footer, so the surface
 * alternates (paper hero → cream story → dark menu → paper gallery → dark
 * footer). Presents real photography of the food and space — no invented
 * captions, dish names or claims; the photos speak for themselves.
 *
 * Mobile: the grid becomes a horizontally swipe-friendly rail with
 * scroll-snap (docs/03) — see GalleryGrid.module.css for the column
 * collapse; the scroll container is here so the snap lives with the section.
 */

export function GallerySection() {
  return (
    <section id="gallery" className={styles.gallery} aria-labelledby="gallery-heading">
      <div className="container">
        <header className={styles.header}>
          <p className="eyebrow">The gallery</p>
          <h2 id="gallery-heading" className={`display-2 ${styles.heading}`}>
            The food, the room, the light.
          </h2>
          <p className={styles.lede}>
            A few frames from around The Pluvian — plates coming out of the
            kitchen and quiet corners of the room, just as they are.
          </p>
        </header>

        <GalleryGrid />
      </div>
    </section>
  );
}
