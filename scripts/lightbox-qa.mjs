/**
 * Gallery lightbox QA harness (docs/08: "click/tap opens accessible
 * lightbox with next/previous and close").
 *
 * Checks per viewport:
 *  - frame buttons open the dialog; inert/aria-hidden/visibility flip
 *  - focus moves to the close button; body scroll locks
 *  - ArrowLeft/ArrowRight navigate with wrap-around; the counter and
 *    image update together
 *  - Escape closes; focus returns to the triggering frame; scroll
 *    unlocks
 *  - backdrop click closes
 *  - touch swipe (mobile, emulated touch) steps the photo
 *  - controls never fall below the fold; caption fits above them
 *  - reduced-motion neutralises the open transition
 *  - hover/focus affordance on frames; zero overflow; no errors
 *
 * Usage: node scripts/lightbox-qa.mjs [baseUrl]
 */
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const baseUrl = process.argv[2] ?? 'http://localhost:4173';
const outDir = fileURLToPath(new URL('../screenshots/lightbox-qa/', import.meta.url));
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
let failures = 0;
const check = (ok, msg) => {
  console.log(`${ok ? '  PASS' : '  FAIL'} — ${msg}`);
  if (!ok) failures += 1;
};

const sel = '[aria-label="Photo viewer"]';
const counter = (page) =>
  page.evaluate(
    (s) =>
      document
        .querySelector(`${s} [aria-live]`)
        ?.textContent?.replace(/\s+/g, ' ')
        .trim(),
    sel,
  );

// ── Desktop: full interaction cycle ───────────────────────────────
{
  console.log('\n── Desktop 1440x900: interaction ──');
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = [];
  p.on('pageerror', (e) => errs.push(String(e)));
  p.on('console', (m) => {
    if (m.type() === 'error') errs.push(m.text());
  });
  await p.goto(baseUrl, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() =>
    document.querySelector('#gallery').scrollIntoView({ behavior: 'instant' }),
  );
  await p.waitForTimeout(400);

  const triggers = await p.locator('[aria-haspopup="dialog"]').count();
  check(triggers === 10, `frame trigger buttons = ${triggers}`);

  await p.locator('[aria-haspopup="dialog"]').first().click();
  await p.waitForTimeout(400);
  const opened = await p.evaluate(
    (s) => {
      const d = document.querySelector(s);
      return {
        open: d.dataset.open,
        ariaHidden: d.getAttribute('aria-hidden'),
        inert: d.hasAttribute('inert'),
        visibility: getComputedStyle(d).visibility,
        focusText: document.activeElement?.textContent?.trim().slice(0, 30),
        bodyOverflow: document.body.style.overflow,
        caption: d.querySelector('figcaption')?.textContent?.slice(0, 30),
      };
    },
    sel,
  );
  check(opened.open === 'true', 'dialog opens (data-open)');
  check(opened.ariaHidden === 'false' && !opened.inert, 'aria-hidden=false + inert removed');
  check(opened.visibility === 'visible', 'visibility visible');
  check(opened.focusText === 'Close photo viewer', `focus on close button (${opened.focusText})`);
  check(opened.bodyOverflow === 'hidden', 'body scroll locked');
  check(!!opened.caption, `caption present (${opened.caption}…)`);
  check((await counter(p)) === 'Photo 1 / 10 of 10', `counter starts at 1 (${await counter(p)})`);

  await p.keyboard.press('ArrowRight');
  await p.waitForTimeout(250);
  check((await counter(p)) === 'Photo 2 / 10 of 10', `ArrowRight -> 2 (${await counter(p)})`);

  // Wrap-around: from photo 2, two lefts land on 10 (2 -> 1 -> 10).
  await p.keyboard.press('ArrowLeft');
  await p.keyboard.press('ArrowLeft');
  await p.waitForTimeout(250);
  check(
    (await counter(p)) === 'Photo 10 / 10 of 10',
    `wrap-around left -> 10 (${await counter(p)})`,
  );

  await p.screenshot({ path: `${outDir}desktop-open.png` });

  await p.keyboard.press('Escape');
  await p.waitForTimeout(400);
  const closed = await p.evaluate(
    (s) => {
      const d = document.querySelector(s);
      return {
        open: d.dataset.open,
        inert: d.hasAttribute('inert'),
        focusInGrid: !!document.activeElement?.closest('[aria-haspopup="dialog"]'),
        bodyOverflow: document.body.style.overflow,
      };
    },
    sel,
  );
  check(closed.open === 'false' && closed.inert, 'Escape closes (inert restored)');
  check(closed.focusInGrid, 'focus returns to triggering frame');
  check(closed.bodyOverflow === '', 'body scroll unlocked');

  await p.locator('[aria-haspopup="dialog"]').nth(2).click();
  await p.waitForTimeout(300);
  await p.mouse.click(60, 450); // backdrop, left of the photo
  await p.waitForTimeout(300);
  const backdropClosed = await p.evaluate((s) => document.querySelector(s).dataset.open, sel);
  check(backdropClosed === 'false', 'backdrop click closes');

  // Layout: controls above the fold, caption above controls.
  await p.locator('[aria-haspopup="dialog"]').nth(1).click();
  await p.waitForTimeout(300);
  const layout = await p.evaluate((s) => {
    const d = document.querySelector(s);
    const controls = d.querySelector('[class*="controls"]').getBoundingClientRect();
    const caption = d.querySelector('figcaption').getBoundingClientRect();
    const img = d.querySelector('img').getBoundingClientRect();
    const natural = d.querySelector('img');
    return {
      controlsVisible: controls.bottom <= window.innerHeight + 1 && controls.top >= 0,
      captionAboveControls: caption.bottom <= controls.top + 1,
      gapImageToCaption: Math.round(caption.top - img.bottom),
      boxRatio: img.width / img.height,
      naturalRatio: natural.naturalWidth / natural.naturalHeight,
    };
  }, sel);
  check(layout.controlsVisible, 'controls above the fold');
  check(layout.captionAboveControls, 'caption sits above controls');
  check(
    layout.gapImageToCaption >= 8 && layout.gapImageToCaption <= 24,
    `image→caption gap = ${layout.gapImageToCaption}px (tight unit)`,
  );
  check(
    Math.abs(layout.boxRatio - layout.naturalRatio) / layout.naturalRatio < 0.01,
    `aspect ratio preserved (Δ < 1%)`,
  );
  check(errs.length === 0, `no console/page errors${errs.length ? ' :: ' + JSON.stringify(errs.slice(0, 2)) : ''}`);
  await p.close();
}

// ── Responsive layout sweep ──────────────────────────────────────
console.log('\n── Layout sweep ──');
for (const [w, h, tag] of [
  [375, 812, 'mobile'],
  [768, 1024, 'tablet'],
  [1024, 700, 'short'],
  [1920, 1080, 'wide'],
]) {
  const p = await browser.newPage({ viewport: { width: w, height: h } });
  await p.goto(baseUrl, { waitUntil: 'networkidle' });
  await p.evaluate(() =>
    document.querySelector('#gallery').scrollIntoView({ behavior: 'instant' }),
  );
  await p.waitForTimeout(300);
  await p.locator('[aria-haspopup="dialog"]').nth(1).click();
  await p.waitForTimeout(400);
  const r = await p.evaluate((s) => {
    const d = document.querySelector(s);
    const controls = d.querySelector('[class*="controls"]').getBoundingClientRect();
    const caption = d.querySelector('figcaption').getBoundingClientRect();
    return {
      controlsVisible: controls.bottom <= window.innerHeight + 1 && controls.top >= 0,
      captionFits: caption.bottom <= controls.top + 1,
      pageOverflow:
        document.documentElement.scrollWidth - document.documentElement.clientWidth,
    };
  }, sel);
  check(
    r.controlsVisible && r.captionFits && r.pageOverflow === 0,
    `@${w}x${h}: controls=${r.controlsVisible} captionFits=${r.captionFits} overflow=${r.pageOverflow}`,
  );
  await p.screenshot({ path: `${outDir}${tag}-open.png` });
  await p.close();
}

// ── Touch swipe (mobile, emulated touch) ─────────────────────────
{
  console.log('\n── Touch swipe ──');
  const ctx = await browser.newContext({
    viewport: { width: 375, height: 812 },
    hasTouch: true,
    isMobile: true,
  });
  const p = await ctx.newPage();
  await p.goto(baseUrl, { waitUntil: 'networkidle' });
  await p.evaluate(() =>
    document.querySelector('#gallery').scrollIntoView({ behavior: 'instant' }),
  );
  await p.waitForTimeout(300);
  await p.locator('[aria-haspopup="dialog"]').first().click();
  await p.waitForTimeout(300);
  const before = await counter(p);
  await p.evaluate(() => {
    const el = document.elementFromPoint(300, 400);
    const touch = (x) =>
      new Touch({ identifier: 1, target: el, clientX: x, clientY: 400 });
    const mk = (type, x) =>
      new TouchEvent(type, {
        bubbles: true,
        cancelable: true,
        touches: type === 'touchend' ? [] : [touch(x)],
        changedTouches: [touch(x)],
      });
    el.dispatchEvent(mk('touchstart', 300));
    el.dispatchEvent(mk('touchend', 100));
  });
  await p.waitForTimeout(300);
  const after = await counter(p);
  check(before !== after, `swipe left steps photo: ${before} -> ${after}`);
  await ctx.close();
}

// ── Reduced motion ───────────────────────────────────────────────
{
  console.log('\n── Reduced motion ──');
  const p = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  });
  await p.goto(baseUrl, { waitUntil: 'networkidle' });
  await p.evaluate(() =>
    document.querySelector('#gallery').scrollIntoView({ behavior: 'instant' }),
  );
  await p.locator('[aria-haspopup="dialog"]').first().click();
  await p.waitForTimeout(150);
  const r = await p.evaluate(
    (s) => {
      const cs = getComputedStyle(document.querySelector(s));
      return { duration: cs.transitionDuration, opacity: cs.opacity };
    },
    sel,
  );
  check(
    parseFloat(r.duration) <= 0.001 && r.opacity === '1',
    `open transition neutralised (${r.duration}s, opacity ${r.opacity})`,
  );
  await p.close();
}

// ── Frame affordance ─────────────────────────────────────────────
{
  console.log('\n── Frame affordance ──');
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(baseUrl, { waitUntil: 'networkidle' });
  await p.evaluate(() =>
    document.querySelector('#gallery').scrollIntoView({ behavior: 'instant' }),
  );
  await p.waitForTimeout(300);
  await p.locator('[aria-haspopup="dialog"]').first().hover();
  await p.waitForTimeout(500); // glyph transition is 200ms — settle past it
  const hover = await p.evaluate(
    () => getComputedStyle(document.querySelector('[class*="expand"]')).opacity,
  );
  await p.evaluate(() => document.querySelector('[aria-haspopup="dialog"]').focus());
  await p.waitForTimeout(250);
  const focus = await p.evaluate(() => {
    const f = document.querySelector('[aria-haspopup="dialog"]');
    return {
      focusVisible: f.matches(':focus-visible'),
      outline: getComputedStyle(f).outlineWidth,
      expand: getComputedStyle(f.querySelector('[class*="expand"]')).opacity,
    };
  });
  check(hover === '1', `expand glyph shows on hover (${hover})`);
  check(
    focus.focusVisible && focus.outline !== '0px' && focus.expand === '1',
    `keyboard focus ring + glyph (${JSON.stringify(focus)})`,
  );
  await p.close();
}

await browser.close();
console.log(`\n${failures === 0 ? 'ALL CHECKS PASSED' : `${failures} CHECK(S) FAILED`}`);
process.exit(failures === 0 ? 0 : 1);
