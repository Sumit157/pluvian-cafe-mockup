/**
 * Phase 5 visual QA — screenshots the built site at desktop and mobile
 * widths, at the top of the page and after clicking the #story / #menu
 * nav anchors, so alignment issues can be inspected as pixels.
 *
 * Usage: node scripts/shot.mjs [baseUrl]   (default http://localhost:4173)
 * Output: screenshots/*.png
 */
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const baseUrl = process.argv[2] ?? 'http://localhost:4173';
const outDir = fileURLToPath(new URL('../screenshots/', import.meta.url));
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();

async function shoot(name, viewport, actions) {
  const page = await browser.newPage({ viewport });
  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1200); // entrance animations settle
  if (actions) await actions(page);
  await page.screenshot({ path: `${outDir}${name}.png` });
  await page.close();
  console.log(`shot: ${name}`);
}

const desktop = { width: 1440, height: 900 };
const mobile = { width: 390, height: 844 };

await shoot('desktop-top', desktop);
await shoot('desktop-1280', { width: 1280, height: 800 });
await shoot('desktop-story', desktop, async (page) => {
  await page.click('nav a[href="#story"]');
  await page.waitForTimeout(1800);
});
await shoot('desktop-menu', desktop, async (page) => {
  await page.click('nav a[href="#menu"]');
  await page.waitForTimeout(1800);
});
await shoot('desktop-menu-tab4', desktop, async (page) => {
  await page.click('nav a[href="#menu"]');
  await page.waitForTimeout(600);
  await page.getByRole('tab', { name: 'Plates & Pizza' }).click();
  await page.waitForTimeout(400);
});
await shoot('mobile-top', mobile);

await browser.close();
