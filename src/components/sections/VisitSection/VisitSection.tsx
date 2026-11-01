import { ArrowUpRight, MapPin } from 'lucide-react';
import { site } from '../../../data/site';
import styles from './VisitSection.module.css';

/**
 * Phase 7 — Visit.
 *
 * NULL-PROTOCOL: street address, phone, email, general opening hours
 * and socials are all unverified (null in data/site.ts) and are
 * therefore not rendered anywhere in this section. What IS verified
 * comes from the owner-supplied Google Maps listing: the café +
 * restaurant identity and the Kothrud, Pune location — plus the
 * listing's own place link, which carries live directions at the
 * source. Printed service windows live with the menu sections that
 * print them; this section never restates them as opening hours.
 */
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
            The Pluvian is a café and restaurant in Kothrud, Pune. For the trip,
            the place&rsquo;s own Google Maps listing carries directions from
            wherever you are — kept current at the source.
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
