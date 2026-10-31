/**
 * Phase 5 visual QA — geometry measurements (numbers, not eyeballing).
 * Usage: node scripts/qa.mjs [baseUrl]
 */
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';

const baseUrl = process.argv[2] ?? 'http://localhost:4173';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(baseUrl, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(1200);

const base = await page.evaluate(() => {
  const rect = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { top: +r.top.toFixed(1), right: +r.right.toFixed(1), bottom: +r.bottom.toFixed(1), left: +r.left.toFixed(1) };
  };
  return {
    viewport: { w: innerWidth, h: innerHeight },
    docScrollWidth: document.documentElement.scrollWidth,
    docClientWidth: document.documentElement.clientWidth,
    header: rect('header'),
    hero: rect('main section'),
    figure: rect('figure'),
    frame: rect('figure > div'),
    img: rect('figure img'),
    copy: rect('main section > div > div'),
    storyTop: document.querySelector('#story')?.getBoundingClientRect().top,
    menuTop: document.querySelector('#menu')?.getBoundingClientRect().top,
    scrollPadding: getComputedStyle(document.documentElement).scrollPaddingTop,
    heroGap: getComputedStyle(document.querySelector('main section > div > div')).gap,
  };
});
console.log('AT TOP:', JSON.stringify(base, null, 2));

for (const href of ['#story', '#menu']) {
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.click(`nav a[href="${href}"]`);
  await page.waitForTimeout(1200);
  const after = await page.evaluate((sel) => {
    const el = document.querySelector(sel);
    return {
      targetTop: +el.getBoundingClientRect().top.toFixed(1),
      headerBottom: +document.querySelector('header').getBoundingClientRect().bottom.toFixed(1),
      scrollY: +window.scrollY.toFixed(1),
    };
  }, href);
  console.log(`AFTER CLICK ${href}:`, JSON.stringify(after));
}

/* ── Mobile: same anchor through the drawer ─────────────────── */
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mobile.goto(baseUrl, { waitUntil: 'networkidle' });
await mobile.waitForTimeout(800);
await mobile.click('button[aria-controls="site-menu"]');
await mobile.waitForTimeout(500);
await mobile.click('[role="dialog"] nav a[href="#menu"]');
await mobile.waitForTimeout(1800);
const mobileAfter = await mobile.evaluate(() => ({
  targetTop: +document.querySelector('#menu').getBoundingClientRect().top.toFixed(1),
  headerBottom: +document.querySelector('header').getBoundingClientRect().bottom.toFixed(1),
  drawerOpen: !!document.querySelector('[role="dialog"]'),
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
}));
console.log('MOBILE #menu via drawer:', JSON.stringify(mobileAfter));
await mobile.close();

/* ── Pixel check: where does the photo actually end in the PNG?
   (DOM rects say what CSS believes; this reads real pixels.) ── */
const { readFile } = await import('node:fs/promises');
const png = await readFile(fileURLToPath(new URL('../screenshots/desktop-top.png', import.meta.url)));
const dataUrl = `data:image/png;base64,${png.toString('base64')}`;
const pixels = await page.evaluate(async (src) => {
  const img = new Image();
  img.src = src;
  await img.decode();
  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0);
  const row = 400; // through the middle of the photo
  const data = ctx.getImageData(0, row, canvas.width, 1).data;
  // paper background is #FBF8F1 — find last column that is NOT paper
  const isPaper = (i) =>
    Math.abs(data[i] - 251) < 6 && Math.abs(data[i + 1] - 248) < 6 && Math.abs(data[i + 2] - 241) < 6;
  let lastNonPaper = 0;
  let firstNonPaper = canvas.width;
  for (let x = 0; x < canvas.width; x++) {
    if (!isPaper(x * 4)) {
      lastNonPaper = Math.max(lastNonPaper, x);
      firstNonPaper = Math.min(firstNonPaper, x);
    }
  }
  return { width: canvas.width, firstNonPaper, lastNonPaper, rightGap: canvas.width - 1 - lastNonPaper };
}, dataUrl);
console.log('PIXELS @y=400:', JSON.stringify(pixels));

await browser.close();
