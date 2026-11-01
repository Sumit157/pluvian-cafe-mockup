import { useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useBodyScrollLock } from '../../../hooks/useBodyScrollLock';
import { useFocusTrap } from '../../../hooks/useFocusTrap';
import type { GalleryItem } from '../../../data/gallery';
import styles from './Lightbox.module.css';

/**
 * Gallery lightbox (docs/08: "click/tap opens accessible lightbox with
 * next/previous and close"; docs/12 Phase 4).
 *
 * Follows the site's established dialog pattern (see
 * MobileNavigation): always mounted so the open/close transition can
 * animate, `inert` + `aria-hidden` + visibility hide it when closed,
 * focus trap + Escape via useFocusTrap, body scroll lock via
 * useBodyScrollLock, focus moved to the close button on open.
 *
 * Navigation wraps around; Left/Right arrow keys mirror the buttons;
 * on touch, a horizontal swipe steps the same way. The visible
 * caption repeats the image's alt text (visible content only — no
 * invented captions) and is aria-hidden so screen readers hear the
 * description once, from the image itself. A polite live region
 * announces photo position while navigating.
 */

type LightboxProps = {
  items: GalleryItem[];
  /** Index of the open photo, or null when closed. */
  activeIndex: number | null;
  onNavigate: (index: number) => void;
  /** Close and return focus to the figure button that opened it. */
  onClose: () => void;
};

export function Lightbox({
  items,
  activeIndex,
  onNavigate,
  onClose,
}: LightboxProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const wasOpen = useRef(false);
  /** Keeps the last photo mounted through the closing fade. */
  const lastItemRef = useRef<GalleryItem | null>(null);

  const open = activeIndex !== null;
  const count = items.length;

  useBodyScrollLock(open);
  useFocusTrap(open, panelRef, onClose);

  // Move focus to the close button when the dialog opens.
  useEffect(() => {
    if (!open) {
      wasOpen.current = false;
      return;
    }
    if (wasOpen.current) return;
    wasOpen.current = true;
    const frame = window.requestAnimationFrame(() =>
      closeButtonRef.current?.focus(),
    );
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  /** Wrap-around step; deltas are ±1. */
  const step = useCallback(
    (delta: number) => {
      if (activeIndex === null || count === 0) return;
      onNavigate((activeIndex + delta + count) % count);
    },
    [activeIndex, count, onNavigate],
  );

  // Arrow keys mirror the prev/next buttons (Escape closes — the
  // focus trap handles that).
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        step(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        step(1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, step]);

  // Preload the neighbours so next/previous lands instantly.
  useEffect(() => {
    if (activeIndex === null || count === 0) return;
    const neighbours = [
      items[(activeIndex + 1) % count],
      items[(activeIndex - 1 + count) % count],
    ];
    for (const neighbour of neighbours) {
      if (!neighbour) continue;
      const img = new Image();
      img.src = neighbour.src;
    }
  }, [activeIndex, items, count]);

  if (activeIndex !== null && items[activeIndex]) {
    lastItemRef.current = items[activeIndex];
  }
  const item = activeIndex !== null ? items[activeIndex] : lastItemRef.current;

  return (
    <div
      ref={panelRef}
      className={styles.backdrop}
      data-open={open}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      aria-hidden={!open}
      inert={!open}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onTouchStart={(event) => {
        touchStartX.current = event.changedTouches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (touchStartX.current === null) return;
        const clientX = event.changedTouches[0]?.clientX;
        if (clientX === undefined) return;
        const dx = clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
      }}
    >
      {item && (
        <>
          <div className={styles.topBar}>
            <p className={styles.counter} aria-live="polite">
              <span className="visually-hidden">Photo </span>
              {(activeIndex ?? 0) + 1}
              <span aria-hidden="true"> / {count}</span>
              <span className="visually-hidden"> of {count}</span>
            </p>
            <button
              ref={closeButtonRef}
              type="button"
              className={styles.closeButton}
              onClick={onClose}
            >
              <X aria-hidden="true" size={22} strokeWidth={1.75} />
              <span className="visually-hidden">Close photo viewer</span>
            </button>
          </div>

          <div
            className={styles.stage}
            onClick={(event) => {
              if (event.target === event.currentTarget) onClose();
            }}
          >
            <figure className={styles.panel}>
              <img
                className={styles.image}
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                decoding="async"
              />
              {/* Same string as the image's alt — aria-hidden so the
                  description is announced once, not twice. */}
              <figcaption className={styles.caption} aria-hidden="true">
                {item.alt}
              </figcaption>
            </figure>
          </div>

          <div className={styles.controls}>
            <button
              type="button"
              className={styles.navButton}
              onClick={() => step(-1)}
            >
              <ChevronLeft aria-hidden="true" size={20} strokeWidth={1.75} />
              <span className="visually-hidden">Previous photo</span>
            </button>
            <button
              type="button"
              className={styles.navButton}
              onClick={() => step(1)}
            >
              <ChevronRight aria-hidden="true" size={20} strokeWidth={1.75} />
              <span className="visually-hidden">Next photo</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
