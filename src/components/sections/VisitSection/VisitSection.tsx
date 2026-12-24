import { ArrowUpRight, MapPin } from 'lucide-react';
import { OpeningHours } from '../../ui/OpeningHours/OpeningHours';
import { site } from '../../../data/site';
import styles from './VisitSection.module.css';

/** Directions and user-confirmed weekly opening hours. */
export function VisitSection() {
  return (
    <section id="visit" className={styles.visit} aria-labelledby="visit-heading">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className="eyebrow">Visit</p>
          <h2 id="visit-heading" className={`display-2 ${styles.heading}`}>
            Find us in Kothrud, Pune.
          </h2>
          <p className={styles.lede}>
            Come by for coffee, a leisurely meal or a sweet finish. Find us in Kothrud and plan your visit with our opening hours.
          </p>
          <div className={styles.actions}>
            <a
              className="btn btn--primary"
              href={site.maps.placeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin aria-hidden="true" size={16} strokeWidth={2} />
              Get directions
            </a>
          </div>
        </div>

        <aside className={styles.card} aria-label="Location">
          <MapPin aria-hidden="true" size={20} strokeWidth={1.75} className={styles.pin} />
          <p className={styles.cardEyebrow}>Café &amp; restaurant</p>
          <p className={styles.cardName}>{site.name}</p>
          <hr className={styles.rule} />
          <p className={styles.cardArea}>{site.location.area}</p>
          <p className={styles.cardCity}>
            {site.location.city}, {site.location.state}, {site.location.country}
          </p>
          <hr className={styles.rule} />
          <OpeningHours />
          <a
            className={styles.mapsLink}
            href={site.maps.placeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in Google Maps
            <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.75} />
          </a>
        </aside>
      </div>
    </section>
  );
}
