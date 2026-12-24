import { ArrowUpRight } from 'lucide-react';
import { menuGroups } from '../../../data/menu';
import styles from './FeaturedSection.module.css';

const picks = [
  { id: 'margherita', photo: 35, alt: 'Margherita pizza with fresh basil' },
  { id: 'cappuccino-cafe-latte', photo: 20, alt: 'Cappuccino with leaf-shaped latte art' },
  { id: 'skillet-cookie', photo: 27, alt: 'Warm skillet cookie topped with vanilla ice cream' },
  { id: 'cheesecake', photo: 16, alt: 'Cheesecake on a green plate' },
];
const dishes = menuGroups.flatMap(group => group.sections.flatMap(section => section.items));
export function FeaturedSection() {
  return (
    <section className={styles.featured} aria-labelledby="featured-heading">
      <div className="container">
        <header className={styles.header}>
          <div>
            <p className="eyebrow">From our menu</p>
            <h2 id="featured-heading" className="display-2">Something to look forward to.</h2>
          </div>
          <a className={styles.link} href="#menu">Explore the full menu <ArrowUpRight size={17} aria-hidden="true" /></a>
        </header>
        <div className={styles.grid}>
          {picks.map(pick => {
            const item = dishes.find(dish => dish.id === pick.id);
            if (!item) return null;
            return <article key={pick.id} className={styles.card}>
              <img loading="lazy" decoding="async" src={`/images/pluvian/reference/pluvian-maps-${pick.photo}.jpg`} alt={pick.alt} />
              <div className={styles.cardBody}><h3>{item.name}</h3><span>₹{item.prices[0].value}</span></div>
              {item.description && <p>{item.description}</p>}
            </article>;
          })}
        </div>
      </div>
    </section>
  );
}
