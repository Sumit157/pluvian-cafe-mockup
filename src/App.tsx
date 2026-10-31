/**
 * TEMPORARY — Phase 1 design-foundation preview.
 * Exercises the token system (colour, type, buttons, grid) so the
 * foundation can be reviewed in the browser. This page is replaced
 * by the real site shell in Phase 2.
 */
import styles from './App.module.css';

const swatches = [
  { name: 'Forest', token: 'var(--color-forest)', light: false },
  { name: 'Deep Forest', token: 'var(--color-forest-deep)', light: false },
  { name: 'Cream', token: 'var(--color-cream)', light: true },
  { name: 'Paper', token: 'var(--color-paper)', light: true },
  { name: 'Sage', token: 'var(--color-sage)', light: false },
  { name: 'Moss', token: 'var(--color-moss)', light: false },
  { name: 'Cocoa', token: 'var(--color-cocoa)', light: false },
  { name: 'Terracotta', token: 'var(--color-clay)', light: false },
  { name: 'Ink', token: 'var(--color-ink)', light: false },
] as const;

export default function App() {
  return (
    <main id="main" className={styles.preview}>
      <div className="container">
        <p className="eyebrow">Phase 1 · Design foundation</p>
        <h1 className="display-1">The Pluvian</h1>
        <p className={styles.note}>
          Temporary preview page — replaced by the site shell in Phase 2.
        </p>

        <section className={styles.block} aria-labelledby="colors-heading">
          <h2 id="colors-heading" className="display-3">
            Colour system
          </h2>
          <ul className={styles.swatches}>
            {swatches.map((swatch) => (
              <li key={swatch.name} className={styles.swatch}>
                <span
                  className={styles.swatchChip}
                  style={{
                    backgroundColor: swatch.token,
                    color: swatch.light ? 'var(--color-ink)' : 'var(--color-cream)',
                  }}
                />
                <span className={styles.swatchName}>{swatch.name}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.block} aria-labelledby="type-heading">
          <h2 id="type-heading" className="display-3">
            Typography
          </h2>
          <p className="display-1">Editorial serif display</p>
          <p className="display-2">Playfair Display headlines</p>
          <p className="display-3">Section-level headings</p>
          <p className="lede">
            A warm, calm and unhurried café in Kothrud, Pune — body copy set in
            DM Sans for quiet readability across every screen size.
          </p>
        </section>

        <section className={styles.block} aria-labelledby="buttons-heading">
          <h2 id="buttons-heading" className="display-3">
            Buttons
          </h2>
          <div className={styles.buttonRow}>
            <button type="button" className="btn btn--primary">
              Primary action
            </button>
            <button type="button" className="btn btn--secondary">
              Secondary action
            </button>
          </div>
          <div className={`${styles.buttonRow} ${styles.inverseSurface}`}>
            <button type="button" className="btn btn--primary-inverse">
              Primary inverse
            </button>
            <button type="button" className="btn btn--secondary-inverse">
              Secondary inverse
            </button>
          </div>
        </section>

        <section className={styles.block} aria-labelledby="grid-heading">
          <h2 id="grid-heading" className="display-3">
            Editorial grid (7 / 5 split)
          </h2>
          <div className="grid-12">
            <div className={`span-7 ${styles.gridCell}`}>
              Seven columns — main narrative column
            </div>
            <div className={`span-5 ${styles.gridCell}`}>
              Five columns — supporting image or detail
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
