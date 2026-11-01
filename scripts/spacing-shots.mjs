import { chromium } from 'playwright';

// Section-boundary screenshots: scrolls each section's top edge just
// under the sticky header so the incoming seam + content start are visible.
const browser = await chromium.launch();
const out = 'C:/Users/diksh/AppData/Local/Temp/opencode/spacing-shots';
const widths = [375, 1440];

for (const w of widths) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } });
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 700));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 300));
  });
  for (const id of ['hero', 'story', 'menu', 'gallery']) {
    await page.evaluate((sel) => {
      const el = sel === 'hero'
        ? document.querySelector('section')
        : document.querySelector(`#${sel}`);
      const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) * 16 || 72;
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - headerH);
    }, id);
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${out}/${w}-${id}-top.png` });
  }
  await page.close();
}
await browser.close();
console.log('done');
