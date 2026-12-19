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
  await page.getByText('https://pluvian-cafe-mockup.vercel.app/#menu', {exact:true}).waitFor();
  assert.equal(await page.getByRole('link',{name:'Open menu'}).getAttribute('href'), '#menu');
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({width,height:844});
    const canvas = await page.locator('canvas').boundingBox();
    assert.ok(canvas && Math.abs(canvas.width-canvas.height) < 1 && canvas.width >= 145, `QR square at ${width}: ${JSON.stringify(canvas)}`);
    const pixels = await page.locator('canvas').evaluate(c => [c.width, c.height]);
    assert.equal(pixels[0], pixels[1], 'QR bitmap is square');
  }
  await page.getByRole('link',{name:'Open menu'}).click();
  assert.equal(new URL(page.url()).hash, '#menu');
  assert.equal(new URL(page.url()).origin, new URL(base).origin);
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
    await page.goto(new URL('#menu', base).href);
    await page.reload();
    await page.locator('h1').waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.clock.runFor(200);
    const menuTop = await page.locator('#menu').evaluate(el => el.getBoundingClientRect().top);
    const headerBottom = await page.locator('header').first().evaluate(el => el.getBoundingClientRect().bottom);
    assert.ok(Math.abs(menuTop-headerBottom) < 12, `Deep link aligns below header at ${width}: ${menuTop}, ${headerBottom}`);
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
  console.log('PASS: open/closed boundaries, Thursday closure, search, filters, tabs, square QR display, same-page link, deep-link alignment, QR download, responsive widths, no page errors.');
} finally { await browser.close(); }
