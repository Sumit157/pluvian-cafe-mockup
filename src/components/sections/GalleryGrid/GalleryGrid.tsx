import { galleryItems, type GalleryItem } from '../../../data/gallery';
import styles from './GalleryGrid.module.css';

/**
 * Phase 6 — GalleryGrid.
 *
 * Renders the gallery items as a set of `<figure>` elements. Desktop uses an
 * asymmetrical editorial mosaic (varied column spans + aspect ratios, per
 * docs/03); mobile collapses to a single swipe-friendly column.
 *
 * The lightbox is a later-phase interaction (docs/12 Phase 4) — for now the
 * photos are presented plainly, no fabricated links or captions. Each `<img>`
 * carries width/height (reserves layout, no CLS) and the per-item focal point
 * as object-position so fixed-ratio crops hold the subject.
 */

function GalleryFigure({ item }: { item: GalleryItem }) {
  return (
    <figure className={styles.item}>
      <div className={styles.frame}>
        <img
          className={styles.img}
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: item.focalPoint }}
        />
      </div>
    </figure>
  );
}

export function GalleryGrid() {
  return (
    <div className={styles.grid}>
      {galleryItems.map((item) => (
        <GalleryFigure key={item.id} item={item} />
      ))}
    </div>
  );
}
