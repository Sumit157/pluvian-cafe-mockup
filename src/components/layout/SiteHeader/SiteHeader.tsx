import { useCallback, useEffect, useRef, useState } from 'react';
import { Menu } from 'lucide-react';
import { navigation } from '../../../data/navigation';
import { site } from '../../../data/site';
import { Wordmark } from '../../ui/Wordmark/Wordmark';
import { MobileNavigation } from '../MobileNavigation/MobileNavigation';
import styles from './SiteHeader.module.css';

const SCROLL_THRESHOLD = 16;

/**
 * Sticky site header.
 * Desktop (≥900px): wordmark, anchor navigation, Find-us CTA.
 * Below 900px: wordmark + hamburger opening the full-screen drawer.
 * Surface turns from transparent to solid paper after a small scroll.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = useCallback((restoreFocus = true) => {
    setMenuOpen(false);
    if (restoreFocus) menuButtonRef.current?.focus();
  }, []);

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <div className={`container ${styles.inner}`}>
          <a href="/" className={styles.brand} aria-label={`${site.name} — home`}>
            <Wordmark />
          </a>

          <nav className={styles.desktopNav} aria-label="Primary">
            <ul className={styles.navList}>
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={styles.navLink}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.actions}>
            <a
              href={site.maps.placeUrl}
              className={`btn btn--primary btn--sm ${styles.findUs}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Find us
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className={styles.menuButton}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu aria-hidden="true" size={22} strokeWidth={1.75} />
              <span className="visually-hidden">Open menu</span>
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation open={menuOpen} onClose={closeMenu} />
    </>
  );
}
