import { useEffect } from 'react';

/**
 * Locks body scrolling while `locked` is true (e.g. mobile menu open),
 * restoring the previous inline value on unlock/unmount.
 */
export function useBodyScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;

    const { body } = document;
    const previousOverflow = body.style.overflow;
    body.style.overflow = 'hidden';

    return () => {
      body.style.overflow = previousOverflow;
    };
  }, [locked]);
}
