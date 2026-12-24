import { ArrowUpRight } from 'lucide-react';
import styles from './StorySection.module.css';

export function StorySection() {
  return (
    <section id="story" className={styles.story} aria-labelledby="story-heading">
      <div className={`container ${styles.inner}`}>
        <div className={styles.photos}>
          <figure><img src="/images/pluvian/reference/pluvian-maps-31.jpg" alt="A wooden table, rattan chairs and warm café lighting, with mushroom toast and The Pluvian menu" loading="lazy" decoding="async" width={1536} height={2048}/></figure>
          <figure><img src="/images/pluvian/reference/pluvian-maps-36.jpg" alt="A pizza beside a window with plants and lattice screens" loading="lazy" decoding="async" width={1536} height={2048}/></figure>
        </div>
        <div className={styles.copy}>
          <p className="eyebrow">The Pluvian experience</p>
          <h2 id="story-heading" className="display-2">Stay for one more coffee.</h2>
          <p>Find a moment for yourself in Kothrud. Settle in with a cappuccino, catch up over sharing plates or linger over pizza and something sweet.</p>
          <p>From breakfast to dolce, there's always another reason to pull up a chair.</p>
          <a href="#gallery" className={styles.link}>Take a look around <ArrowUpRight size={17} aria-hidden="true"/></a>
        </div>
      </div>
    </section>
  );
}
