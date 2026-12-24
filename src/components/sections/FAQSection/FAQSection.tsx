import { ChevronDown } from 'lucide-react';
import { faq } from '../../../data/faq';
import styles from './FAQSection.module.css';

/** Native accessible disclosures for visitor questions. */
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
            Everything you need to plan your visit.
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
