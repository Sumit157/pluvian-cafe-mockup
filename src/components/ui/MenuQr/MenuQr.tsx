import { useRef, useState } from 'react';
import { Download, Link2, QrCode } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import { site } from '../../../data/site';
import styles from './MenuQr.module.css';

export function MenuQr() {
  const url = new URL('#menu', site.websiteUrl).href;
  const qr = useRef<HTMLCanvasElement>(null);
  const [message, setMessage] = useState('');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setMessage('Menu link copied.');
    } catch {
      setMessage('Select and copy the share URL below.');
    }
  };
  const download = () => {
    if (!qr.current) return;
    const link = document.createElement('a');
    link.href = qr.current.toDataURL('image/png');
    link.download = 'the-pluvian-menu-qr.png';
    link.click();
  };
  return <details className={styles.details}>
    <summary><QrCode size={18} aria-hidden="true"/> Scan or share our menu</summary>
    <div className={styles.content}>
      <div className={styles.qr}><QRCodeCanvas ref={qr} value={url} size={512} style={{ width: '100%', height: '100%' }} marginSize={4} level="M" title="QR code for The Pluvian digital menu" /></div>
      <div className={styles.copy}>
        <h3>Our menu, on your phone.</h3>
        <p>Scan the QR code to open the digital menu or share the link with friends.</p>
        <p className={styles.url}>Share URL: <span>{url}</span></p>
        <div className={styles.actions}>
          <a href="#menu" className={styles.button}>Open menu</a>
          <button className={styles.button} type="button" onClick={download}><Download size={16} aria-hidden="true"/> Download QR</button>
          <button className={styles.button} type="button" onClick={copy}><Link2 size={16} aria-hidden="true"/> Copy link</button>
        </div>
        <p role="status" className={styles.feedback}>{message}</p>
      </div>
    </div>
  </details>;
}
