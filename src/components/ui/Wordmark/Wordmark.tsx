import styles from './Wordmark.module.css';

type WordmarkProps = {
  /** Use on dark surfaces (footer, dark sections). */
  inverse?: boolean;
  className?: string;
};

/**
 * Text wordmark with a raindrop mark — placeholder for the final brand
 * logo. Renders in the display serif so it reads as the brand, not UI.
 */
export function Wordmark({ inverse = false, className }: WordmarkProps) {
  const classes = [styles.wordmark, inverse ? styles.inverse : '', className ?? '']
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes}>
      <svg className={styles.mark} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <path
          d="M16 3.5c5 6 8 10 8 13.7a8 8 0 0 1-16 0C8 13.5 11 9.5 16 3.5Z"
          fill="currentColor"
        />
      </svg>
      <span className={styles.text}>The Pluvian</span>
    </span>
  );
}
