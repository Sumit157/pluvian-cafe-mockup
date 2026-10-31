import styles from './Wordmark.module.css';

type WordmarkProps = {
  /** Use on dark surfaces (footer, dark sections). */
  inverse?: boolean;
  className?: string;
};

/**
 * Brand wordmark (public/the-pluvian-logo.svg), rendered via CSS mask so
 * it paints in `currentColor` — forest on light surfaces, cream when
 * `inverse`. A visually-hidden text label keeps it accessible wherever
 * it appears without a wrapping link (drawer, footer); inside the header
 * link the link itself already carries the accessible name.
 */
export function Wordmark({ inverse = false, className }: WordmarkProps) {
  const classes = [styles.wordmark, inverse ? styles.inverse : '', className ?? '']
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes}>
      <span className={styles.logo} aria-hidden="true" />
      <span className="visually-hidden">The Pluvian</span>
    </span>
  );
}
