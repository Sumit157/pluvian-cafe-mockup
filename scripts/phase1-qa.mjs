import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const base = process.argv[2] ?? 'http://127.0.0.1:4173';
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH, args: ['--no-sandbox'] } : {});
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, acceptDownloads: true, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.clock.install({ time: new Date('2026-12-19T05:00:00Z') });
  await page.goto(base);
  await page.getByText('Open now · Closes 10 PM').first().waitFor();
  await page.clock.setFixedTime(new Date('2026-12-17T05:00:00Z'));
  await page.reload();
  await page.getByText('Closed today').first().waitFor();
  await page.clock.setFixedTime(new Date('2026-12-19T16:30:00Z'));
  await page.reload();
  await page.getByText('Closed for today').first().waitFor();
  await page.clock.setFixedTime(new Date('2026-12-19T00:00:00Z'));
  await page.reload();
  await page.getByText('Closed · Opens 9 AM').first().waitFor();
  await page.getByRole('searchbox').fill('margherita');
  await page.getByText('1 item found', { exact: true }).waitFor();
  await page.getByRole('searchbox').fill('no such dish');
  await page.getByText('No dishes found').waitFor();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await page.getByLabel('Dietary preference').selectOption('veg');
  await page.getByLabel('Price (per item)').selectOption('300');
  assert.equal(await page.getByRole('tabpanel').getByText('Chicken', {exact:true}).count(),0);
  await page.getByRole('button', {name:'Reset filters'}).click();
  await page.getByRole('tab',{name:'Dolce'}).click();
  await page.getByText('Saffron Tres Leches', {exact:true}).last().waitFor();
  await page.getByText('Scan or share our menu').click();
  await page.locator('canvas').waitFor();
  assert.equal(await page.getByRole('link',{name:'https://pluvian-cafe-mockup.vercel.app/#menu'}).getAttribute('href'), 'https://pluvian-cafe-mockup.vercel.app/#menu');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button',{name:'Download QR'}).click();
  const download = await downloadPromise;
  assert.equal(download.suggestedFilename(),'the-pluvian-menu-qr.png');
  if (process.env.QR_OUTPUT) await download.saveAs(process.env.QR_OUTPUT);
  await page.getByText('Scan or share our menu').click();
  await page.evaluate(async () => {
    document.querySelectorAll('img').forEach(img => { img.loading = 'eager'; });
    await Promise.all(Array.from(document.images, img => img.decode().catch(() => {})));
    window.scrollTo(0,0);
  });
  await page.clock.runFor(1000);
  if (process.env.SCREENSHOT_DIR) await page.screenshot({path:process.env.SCREENSHOT_DIR+'/desktop.png', fullPage:true});
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({width,height:844});
    await page.reload();
    await page.locator('h1').waitFor();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1), `Overflow at ${width}`);
    if (width === 390 && process.env.SCREENSHOT_DIR) {
      await page.evaluate(async () => {
        document.querySelectorAll('img').forEach(img => { img.loading = 'eager'; });
        await Promise.all(Array.from(document.images, img => img.decode().catch(() => {})));
      });
      await page.clock.runFor(1000);
      await page.screenshot({path:process.env.SCREENSHOT_DIR+'/mobile.png', fullPage:true});
    }
  }
  assert.deepEqual(errors, []);
  console.log('PASS: open/closed boundaries, Thursday closure, search, filters, tabs, QR download, responsive widths, no page errors.');
} finally { await browser.close(); }
