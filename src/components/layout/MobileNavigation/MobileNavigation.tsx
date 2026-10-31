import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { navigation } from '../../../data/navigation';
import { site } from '../../../data/site';
import { useBodyScrollLock } from '../../../hooks/useBodyScrollLock';
import { useFocusTrap } from '../../../hooks/useFocusTrap';
import { Wordmark } from '../../ui/Wordmark/Wordmark';
import styles from './MobileNavigation.module.css';

type MobileNavigationProps = {
  open: boolean;
  /** Close the drawer; `restoreFocus` re-focuses the menu trigger. */
  onClose: (restoreFocus?: boolean) => void;
};

/**
 * Full-screen navigation drawer for tablet/mobile.
 * Accessible: dialog semantics, focus trap, Escape closes, body scroll
 * lock, focus returned to the trigger. Always mounted so the open/close
 * transition can animate; `inert` + visibility hide it when closed.
 */
export function MobileNavigation({ open, onClose }: MobileNavigationProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useBodyScrollLock(open);
  useFocusTrap(open, panelRef, () => onClose());

  // Move focus into the drawer once it opens.
  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  return (
    <div
      id="site-menu"
      ref={panelRef}
      className={styles.drawer}
      data-open={open}
      aria-hidden={!open}
      inert={!open}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
    >
      <div className={styles.topBar}>
        <Wordmark />
        <button
          ref={closeButtonRef}
          type="button"
          className={styles.closeButton}
          onClick={() => onClose()}
        >
          <X aria-hidden="true" size={22} strokeWidth={1.75} />
          <span className="visually-hidden">Close menu</span>
        </button>
      </div>

      <nav aria-label="Mobile">
        <ul className={styles.links}>
          {navigation.map((item) => (
            <li key={item.href} className={styles.linkItem}>
              <a
                href={item.href}
                className={styles.link}
                onClick={() => onClose(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.footer}>
        <a
          href={site.maps.placeUrl}
          className="btn btn--primary"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => onClose(false)}
        >
          Find us in Google Maps
        </a>
        <p className={styles.locationNote}>
          {site.location.area} · {site.location.city}
        </p>
      </div>
    </div>
  );
}
