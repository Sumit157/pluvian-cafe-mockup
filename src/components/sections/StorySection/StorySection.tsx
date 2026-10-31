import styles from './StorySection.module.css';

/**
 * Phase 4 — Brand story.
 *
 * NULL-PROTOCOL: no founder, founding date, awards or history are
 * verified, so none are claimed. The narrative is built only from
 * verified facts: the café + restaurant identity (owner-supplied
 * Google Maps listing) and the printed menu's own sections and
 * dishes (visually reviewed from the menu page scans, Phase 3).
 *
 * Every dish named below appears on the real menu:
 * Potato Croquettes, Crispy Thecha Prawns, Margherita, Mushroom &
 * Confit Garlic pizza, Saffron Tres Leches, Skillet Cookie.
 */

type Pillar = {
  index: string;
  title: string;
  body: string;
};

const pillars: Pillar[] = [
  {
    index: '01',
    title: 'Small plates, strong opinions',
    body: 'Potato croquettes and crispy thecha prawns set the tone — familiar snacks, turned up.',
  },
  {
    index: '02',
    title: 'Pizza, taken seriously',
    body: 'A dedicated page of healthier pizzas, from a straight-up Margherita to mushroom and confit garlic.',
  },
  {
    index: '03',
    title: 'Dolce, always',
    body: 'Saffron tres leches and a warm skillet cookie with ice cream close the loop.',
  },
];

/** Verified section names, transcribed from the printed menu (Phase 3 review). */
const menuSections = [
  'Coffee',
  'Breakfast',
  'Toasts & salads',
  'Sharing plates',
  'Hearty meals',
  'Pizza',
  'Wraps',
  'Dolce',
];

export function StorySection() {
  return (
    <section id="story" className={styles.story} aria-labelledby="story-heading">
      <div className={`container ${styles.inner}`}>
        {/* Decorative monogram — anchored to the centred content
            container (not the section/viewport edge) so it stays part
            of the composition on ultra-wide viewports and extreme
            zoom-out. z-index -1 keeps it behind the text. */}
        <span className={styles.monogram} aria-hidden="true">
          P.
        </span>
        <header className={styles.header}>
          <p className="eyebrow">The story</p>
          <h2 id="story-heading" className={`display-2 ${styles.heading}`}>
            A café and restaurant in Kothrud — with a menu that doesn&apos;t stay
            in one place.
          </h2>
        </header>

        <div className={styles.body}>
          <p>
            The Pluvian serves Pune&apos;s Kothrud neighbourhood from the first
            coffee of the morning onwards: a coffee bar, plates made for the
            middle of the table, and a kitchen that moves between comfort and
            curiosity without asking permission.
          </p>
          <p>
            The printed menu does the talking — and it travels widely. Cafe
            staples sit next to Pune-side twists, so the food itself is what we
            lead with.
          </p>
        </div>

        <ul className={styles.pillars}>
          {pillars.map((pillar) => (
            <li key={pillar.index} className={styles.pillar}>
              <span className={styles.pillarIndex}>{pillar.index}</span>
              <h3 className={styles.pillarTitle}>{pillar.title}</h3>
              <p className={styles.pillarBody}>{pillar.body}</p>
            </li>
          ))}
        </ul>

        <p className={styles.strip} aria-label="Menu sections">
          {menuSections.map((section, i) => (
            <span key={section} className={styles.stripItem}>
              {section}
              {i < menuSections.length - 1 && (
                <span className={styles.stripDot} aria-hidden="true">
                  ·
                </span>
              )}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
