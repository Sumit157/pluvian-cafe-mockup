import { chromium } from 'playwright';
const tag = process.argv[2] ?? 'before';
const browser = await chromium.launch();
for (const [w, h] of [[1280, 800], [1440, 900], [1920, 1080], [375, 812], [430, 932]]) {
  const p = await browser.newPage({ viewport: { width: w, height: h } });
  await p.goto('http://localhost:4173', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(1100);
  await p.screenshot({ path: `screenshots/audit/hero-${tag}-${w}.png` });
  await p.close();
  console.log(`hero-${tag}-${w}`);
}
await browser.close();
