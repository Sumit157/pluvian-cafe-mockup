/**
 * Phase 5 visual QA — geometry measurements (numbers, not eyeballing).
 * Usage: node scripts/qa.mjs [baseUrl]
 */
import { chromium } from 'playwright';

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

await browser.close();
