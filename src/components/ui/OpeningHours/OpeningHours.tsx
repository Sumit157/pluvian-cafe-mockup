import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { days, formatHour, getOpeningStatus } from '../../../data/hours';
import { site } from '../../../data/site';
import styles from './OpeningHours.module.css';

export function OpeningHours({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState(() => getOpeningStatus());
  useEffect(() => {
    const timer = window.setInterval(() => setStatus(getOpeningStatus()), 15000);
    return () => window.clearInterval(timer);
  }, []);
  if (!site.openingHours) return null;
  return <div className={styles.hours}>
    {!compact && <h3>Opening hours</h3>}
    <p className={styles.status} data-open={status.open} role="status"><Clock size={15} aria-hidden="true"/>{status.label}</p>
    {!compact && <>
      <dl className={styles.schedule}>
        {[1,2,3,4,5,6,0].map(day => {
          const hours = site.openingHours?.[day];
          return <div key={day} className={day === status.day ? styles.today : undefined}><dt>{days[day]}{day === status.day && <span className="visually-hidden"> (today)</span>}</dt><dd>{hours ? `${formatHour(hours.opens)} – ${formatHour(hours.closes)}` : 'Closed'}</dd></div>;
        })}
      </dl>
      <p className={styles.note}>Local time in Pune. Holiday hours may vary.</p>
    </>}
  </div>;
}
