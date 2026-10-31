import { ArrowUpRight, MapPin } from 'lucide-react';
import { navigation } from '../../../data/navigation';
import { site } from '../../../data/site';
import { Wordmark } from '../../ui/Wordmark/Wordmark';
import styles from './SiteFooter.module.css';

const locationLine = [site.location.area, site.location.city, site.location.state].join(', ');

/**
 * Site footer on the deep-forest surface.
 * Columns: brand · explore (nav) · visit (location + maps).
 * Address, phone, hours and socials render only when verified
 * (currently null — see data/site.ts).
 */
export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.columns}>
          <div className={styles.brandColumn}>
            <Wordmark inverse />
            <p className={styles.blurb}>
              A café and restaurant in {site.location.area}, {site.location.city}.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className={styles.columnHeading}>Explore</h2>
            <ul className={styles.linkList}>
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={styles.link}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={styles.columnHeading}>Visit</h2>
            <p className={styles.visitText}>
              <MapPin aria-hidden="true" size={16} strokeWidth={1.75} className={styles.icon} />
              {locationLine}
            </p>
            <a
              href={site.maps.placeUrl}
              className={styles.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps
              <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.75} />
            </a>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
