import { chromium } from 'playwright';
const browser = await chromium.launch();

// 1. prefers-reduced-motion respected
const rm = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
await rm.goto('http://localhost:4173', { waitUntil: 'networkidle' });
await rm.waitForTimeout(400);
const rmCheck = await rm.evaluate(() => {
  const el = document.querySelector('main section h1');
  const cs = getComputedStyle(el);
  return { animationName: cs.animationName, transitionDuration: cs.transitionDuration, opacity: cs.opacity };
});
console.log('REDUCED MOTION h1:', JSON.stringify(rmCheck));
await rm.close();

// 2. Keyboard: skip link → tab to nav → open drawer with Enter → Escape closes → focus restored
const kb = await browser.newPage({ viewport: { width: 375, height: 700 } });
await kb.goto('http://localhost:4173', { waitUntil: 'networkidle' });
await kb.waitForTimeout(600);
await kb.keyboard.press('Tab');
const firstFocus = await kb.evaluate(() => document.activeElement?.textContent?.trim());
await kb.click('body', { position: { x: 5, y: 400 } }); // defocus
await kb.focus('button[aria-controls="site-menu"]');
await kb.keyboard.press('Enter');
await kb.waitForTimeout(500);
const drawerOpen = await kb.evaluate(() => document.querySelector('[role="dialog"]')?.getAttribute('data-open'));
// Tab through drawer links
const tabbed = [];
for (let i = 0; i < 4; i++) {
  await kb.keyboard.press('Tab');
  tabbed.push(await kb.evaluate(() => document.activeElement?.textContent?.trim()));
}
await kb.keyboard.press('Escape');
await kb.waitForTimeout(400);
const focusAfterEsc = await kb.evaluate(() => document.activeElement?.getAttribute('aria-controls') ?? document.activeElement?.tagName);
console.log('KEYBOARD: firstTab=', firstFocus, '| drawerOpen=', drawerOpen, '| tabbed=', JSON.stringify(tabbed), '| focusAfterEsc=', focusAfterEsc);
await kb.close();

await browser.close();
