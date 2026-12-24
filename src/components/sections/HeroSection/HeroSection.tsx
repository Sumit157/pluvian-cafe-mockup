import { ArrowDownRight, MapPin } from 'lucide-react';

import { OpeningHours } from '../../ui/OpeningHours/OpeningHours';
import { site } from '../../../data/site';
import { images } from '../../../data/images';
import styles from './HeroSection.module.css';

/** Homepage introduction, menu access and live opening status. */
export function HeroSection() {
  return (
    <section className={styles.hero} aria-label="Welcome to The Pluvian">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.reveal}`}>Café &amp; Restaurant · Kothrud, Pune</p>
          <h1 className={`display-1 ${styles.title} ${styles.reveal}`}>
            The Pluvian<span className={styles.titleMark} aria-hidden="true">.</span>
          </h1>
          <p className={styles.tagline}>A little pause in your day.</p>
          <p className={`lede ${styles.lede} ${styles.reveal}`}>
            Slow mornings, good coffee and plates worth sharing. Make yourself at home at The Pluvian.
          </p>

          <OpeningHours compact />
          <div className={`${styles.actions} ${styles.reveal}`}>
            <a className="btn btn--primary" href="#menu">
              Explore the menu
              <ArrowDownRight aria-hidden="true" size={16} strokeWidth={2} />
            </a>
            <a
              className="btn btn--secondary"
              href={site.maps.placeUrl}
              target="_blank"
              rel="noreferrer noopener"
            >
              <MapPin aria-hidden="true" size={16} strokeWidth={2} />
              Find us
            </a>
          </div>
        </div>

        <figure className={styles.figure}>
          <div className={styles.frame}>
            <img
              className={styles.image}
              src={images.hero.src}
              alt={images.hero.alt}
              width={images.hero.width}
              height={images.hero.height}
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
