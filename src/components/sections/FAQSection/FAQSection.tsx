import { ChevronDown } from 'lucide-react';
import { faq } from '../../../data/faq';
import styles from './FAQSection.module.css';

/**
 * Phase 8 — FAQ.
 *
 * An accessible disclosure list (docs/08: "accessible disclosure/
 * accordion"). Built on native <details>/<summary>, which gives
 * correct keyboard behaviour (Enter/Space toggles, focus ring) and
 * screen-reader semantics out of the box — no ARIA re-implementation
 * to get wrong. The <details> element is a single-open group managed
 * per-item; opening one leaves the others free to also be open
 * (native behaviour, no surprise-closing).
 *
 * NULL-PROTOCOL: every answer is written only from verified facts
 * (see src/data/faq.ts for per-entry provenance). Hours, phone and
 * email are null in data/site.ts and are never stated — the hours
 * question exists precisely to say they are unverified and to point
 * at the one owner-managed source (the Maps listing). The chevron is
 * decorative; <summary> text carries the meaning.
 *
 * Motion: the answer panel animates open with a small fade-rise and
 * the chevron rotates — both neutralised under prefers-reduced-motion
 * by the global override.
 */

export function FAQSection() {
  return (
    <section id="faq" className={styles.faq} aria-labelledby="faq-heading">
      <div className={`container ${styles.inner}`}>
        <header className={styles.header}>
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-heading" className={`display-2 ${styles.heading}`}>
            Good to know.
          </h2>
          <p className={styles.lede}>
            The questions we can answer honestly today — and where to find the
            rest.
          </p>
        </header>

        <div className={styles.list}>
          {faq.map((entry) => (
            <details key={entry.id} className={styles.item}>
              <summary className={styles.summary}>
                <span className={styles.question}>{entry.question}</span>
                <ChevronDown
                  className={styles.chevron}
                  aria-hidden="true"
                  size={18}
                  strokeWidth={1.75}
                />
              </summary>
              <div className={styles.answerWrap}>
                <p className={styles.answer}>
                  {entry.answer}
                  {entry.link && (
                    <>
                      {' '}
                      <a
                        className={styles.link}
                        href={entry.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {entry.link.label}
                      </a>
                    </>
                  )}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
