import { useCallback, useRef, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { galleryItems, type GalleryItem } from '../../../data/gallery';
import { Lightbox } from '../../ui/Lightbox/Lightbox';
import styles from './GalleryGrid.module.css';

/**
 * Phase 6 — GalleryGrid (lightbox added, docs/12 Phase 4).
 *
 * Renders the gallery items as a set of `<figure>` elements. Desktop uses an
 * asymmetrical editorial mosaic (varied column spans + aspect ratios, per
 * docs/03); mobile collapses to a single swipe-friendly column.
 *
 * Each frame is a button (docs/08: "click/tap opens accessible lightbox
 * with next/previous and close") — keyboard-operable like any button,
 * with a visible focus ring and a decorative expand glyph so the
 * affordance is discoverable. Focus returns to the clicked frame when
 * the lightbox closes. Captions are the verified alt text (visible
 * content only) — nothing is fabricated. The decorative glyph is
 * aria-hidden; the button's accessible name comes from the img alt.
 *
 * Each `<img>` carries width/height (reserves layout, no CLS) and the
 * per-item focal point as object-position so fixed-ratio crops hold
 * the subject. The lightbox shows the uncropped original.
 */

function GalleryFigure({
  item,
  index,
  onOpen,
}: {
  item: GalleryItem;
  index: number;
  onOpen: (index: number, trigger: HTMLButtonElement) => void;
}) {
  return (
    <figure className={styles.item}>
      <button
        type="button"
        className={styles.frame}
        aria-haspopup="dialog"
        onClick={(event) => onOpen(index, event.currentTarget)}
      >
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
        <span className={styles.expand} aria-hidden="true">
          <Maximize2 size={16} strokeWidth={1.75} />
        </span>
      </button>
    </figure>
  );
}

export function GalleryGrid() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handleOpen = useCallback(
    (index: number, trigger: HTMLButtonElement) => {
      triggerRef.current = trigger;
      setActiveIndex(index);
    },
    [],
  );

  const handleClose = useCallback(() => {
    setActiveIndex(null);
    // Return focus to the frame that opened the viewer.
    triggerRef.current?.focus();
  }, []);

  return (
    <>
      <div className={styles.grid}>
        {galleryItems.map((item, index) => (
          <GalleryFigure
            key={item.id}
            item={item}
            index={index}
            onOpen={handleOpen}
          />
        ))}
      </div>
      <Lightbox
        items={galleryItems}
        activeIndex={activeIndex}
        onNavigate={setActiveIndex}
        onClose={handleClose}
      />
    </>
  );
}
