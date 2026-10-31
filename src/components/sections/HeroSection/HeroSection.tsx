import { ArrowDownRight, MapPin } from 'lucide-react';

import { site } from '../../../data/site';
import { images } from '../../../data/images';
import styles from './HeroSection.module.css';

/**
 * Phase 3 — Hero.
 *
 * Editorial asymmetric layout: oversized serif headline on cream,
 * brand photograph in a tall frame on the right. Entrance motion is
 * CSS-only (restrained stagger, opacity + small translate) — GSAP is
 * reserved for Phase 9 scroll storytelling.
 *
 * Copy rules: "café & restaurant" and "Kothrud, Pune" are the only
 * verified claims (owner-supplied Google Maps listing). The supporting
 * statement references the printed menu's own section names, which are
 * verified; no invented claims, history or awards.
 */
export function HeroSection() {
  return (
    <section className={styles.hero} aria-label="Welcome to The Pluvian">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.reveal}`}>Café &amp; Restaurant · Kothrud, Pune</p>
          <h1 className={`display-1 ${styles.title} ${styles.reveal}`}>
            The Pluvian<span className={styles.titleMark} aria-hidden="true">.</span>
          </h1>
          <p className={`lede ${styles.lede} ${styles.reveal}`}>
            Breakfast, café plates, pizza, coffee and dolce in Kothrud, Pune —
            from the first cortado to the last spoonful of tres leches.
          </p>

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
          <figcaption className={styles.caption}>
            A morning table — from the owner&apos;s Google Maps gallery
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
