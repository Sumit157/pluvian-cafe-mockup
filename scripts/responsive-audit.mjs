/**
 * Responsive + browser-zoom audit harness.
 *
 * Browser zoom (Ctrl +/-) at level Z on a W×H window renders the page
 * into a CSS viewport of W/Z × H/Z — so instead of zooming the browser
 * we render the equivalent CSS viewport widths directly (no JS zoom
 * detection, per the brief). Each zoom entry maps a real window size.
 *
 * Checks per viewport:
 *  - horizontal overflow (scrollWidth vs clientWidth)
 *  - any element extending past the viewport's right edge
 *  - desktop nav vs brand/actions overlap at header level
 *  - menu section column count (two columns when space allows)
 *  - heading overflow / clipping
 *
 * Usage: node scripts/responsive-audit.mjs [baseUrl]
 */
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const baseUrl = process.argv[2] ?? 'http://localhost:4173';
const outDir = fileURLToPath(new URL('../screenshots/audit/', import.meta.url));
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();

/** Pure viewport-width matrix (device sizes from the brief). */
const widths = [320, 375, 430, 600, 768, 899, 900, 1024, 1280, 1440, 1920];

/** Window size → zoom level → equivalent CSS viewport width. */
const zoomLevels = [
  { zoom: 100, window: { width: 1440, height: 900 } },
  { zoom: 80, window: { width: 1440, height: 900 } },
  { zoom: 67, window: { width: 1440, height: 900 } },
  { zoom: 50, window: { width: 1440, height: 900 } },
  { zoom: 33, window: { width: 1440, height: 900 } },
  { zoom: 90, window: { width: 1440, height: 900 } },
  { zoom: 110, window: { width: 1440, height: 900 } },
  { zoom: 125, window: { width: 1440, height: 900 } },
  { zoom: 150, window: { width: 1440, height: 900 } },
  { zoom: 175, window: { width: 1440, height: 900 } },
  { zoom: 200, window: { width: 1440, height: 900 } },
  { zoom: 200, window: { width: 390, height: 844 } }, // mobile at 200%
];

const auditPage = () => {
  const vw = document.documentElement.clientWidth;
  const offenders = [];
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) continue;
    // Ignore elements inside the (closed) drawer.
    if (el.closest('[data-inert="true"]')) continue;
    // Ignore elements inside a clipping/scrolling ancestor — the
    // decorative story monogram (overflow: clip) and the menu tab row
    // (overflow-x: auto) are intentional and cause no page scroll.
    let clipped = false;
    for (let p = el.parentElement; p; p = p.parentElement) {
      const o = getComputedStyle(p).overflowX;
      if (o === 'hidden' || o === 'clip' || o === 'auto' || o === 'scroll') { clipped = true; break; }
    }
    if (clipped) continue;
    if (r.right > vw + 1 || r.left < -1) {
      offenders.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.className || '').toString().slice(0, 60),
        left: +r.left.toFixed(1),
        right: +r.right.toFixed(1),
      });
    }
  }
  const rect = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { top: +r.top.toFixed(1), right: +r.right.toFixed(1), bottom: +r.bottom.toFixed(1), left: +r.left.toFixed(1) };
  };
  // Menu item columns: the widest column count rendered by any menu
  // item list (grid split lists report their template columns; multicol
  // reports column-count; flex lists fall back to a single column).
  const lists = document.querySelectorAll('[class*="list"]');
  let menuCols = 1;
  for (const list of lists) {
    const cs = getComputedStyle(list);
    const cols =
      cs.display === 'grid'
        ? cs.gridTemplateColumns.split(' ').length
        : cs.columnCount === 'none'
          ? 1
          : parseInt(cs.columnCount, 10) || 1;
    if (cols > menuCols) menuCols = cols;
  }
  // Desktop nav overlap: brand right vs first nav link left (desktop
  // nav only — hidden nav reports zero rects, which would be noise).
  const brand = rect('header a');
  const firstNavLink = rect('header nav a');
  const desktopNavVisible = (() => {
    const nav = document.querySelector('header nav');
    return nav ? getComputedStyle(nav).display !== 'none' : false;
  })();
  const navOverlap =
    brand && firstNavLink && desktopNavVisible
      ? +(brand.right - firstNavLink.left).toFixed(1)
      : null;
  const hamburgerVisible = (() => {
    const btn = document.querySelector('button[aria-controls="site-menu"]');
    return btn ? getComputedStyle(btn).display !== 'none' : false;
  })();
  // Heading overflow: any heading wider than its container's content box.
  const headingIssues = [];
  for (const h of document.querySelectorAll('h1, h2, h3')) {
    const r = h.getBoundingClientRect();
    if (r.right > vw + 1 || r.left < -1) {
      headingIssues.push({ tag: h.tagName, text: h.textContent.slice(0, 40), left: +r.left.toFixed(1), right: +r.right.toFixed(1) });
    }
  }
  // Container anchoring: hero photo + story monogram must stay
  // aligned with the centred content container, not the viewport.
  const containerEl = document.querySelector('main .container');
  const cont = containerEl ? containerEl.getBoundingClientRect() : null;
  const frameEl = document.querySelector('figure > div');
  const monoEl = document.querySelector('[class*="monogram"]');
  const align = cont
    ? {
        containerRight: +cont.right.toFixed(1),
        containerLeft: +cont.left.toFixed(1),
        frameRight: frameEl ? +frameEl.getBoundingClientRect().right.toFixed(1) : null,
        // how far the photo may exceed the container's right edge
        frameOverhang: frameEl ? +(frameEl.getBoundingClientRect().right - cont.right).toFixed(1) : null,
        monoRight: monoEl ? +monoEl.getBoundingClientRect().right.toFixed(1) : null,
        monoOverhang: monoEl ? +(monoEl.getBoundingClientRect().right - cont.right).toFixed(1) : null,
        // distance from each element to the viewport's right edge
        frameToViewportEdge: frameEl ? +(vw - frameEl.getBoundingClientRect().right).toFixed(1) : null,
        monoToViewportEdge: monoEl ? +(vw - monoEl.getBoundingClientRect().right).toFixed(1) : null,
      }
    : null;
  return {
    vw,
    scrollWidth: document.documentElement.scrollWidth,
    horizontalOverflow: document.documentElement.scrollWidth > vw + 1,
    offenders: offenders.slice(0, 12),
    menuCols,
    navOverlap,
    desktopNavVisible,
    hamburgerVisible,
    headingIssues,
    align,
  };
};

async function run(label, viewport, { shot = false } = {}) {
  const page = await browser.newPage({ viewport });
  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(900);
  const top = await page.evaluate(auditPage);
  // Scroll to menu to audit it in place.
  await page.evaluate(() => document.querySelector('#menu')?.scrollIntoView());
  await page.waitForTimeout(700);
  const menu = await page.evaluate(auditPage);
  // Open the drawer and audit it too.
  await page.evaluate(() => window.scrollTo(0, 0));
  const hamburger = page.locator('button[aria-controls="site-menu"]');
  let drawer = null;
  if (await hamburger.isVisible()) {
    await hamburger.click();
    await page.waitForTimeout(500);
    drawer = await page.evaluate(auditPage);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);
  }
  if (shot) {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${outDir}${label}-top.png` });
    await page.evaluate(() => document.querySelector('#menu')?.scrollIntoView());
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${outDir}${label}-menu.png` });
  }
  const fmt = (r) => (r ? `${r.vw}px overflow=${r.horizontalOverflow} cols=${r.menuCols} navOverlap=${r.navOverlap} nav=${r.desktopNavVisible} burger=${r.hamburgerVisible} offenders=${r.offenders.length} headingIssues=${r.headingIssues.length}${r.align ? ` align[container=${r.align.containerLeft}..${r.align.containerRight} frameOverhang=${r.align.frameOverhang} frameGap=${r.align.frameToViewportEdge} monoOverhang=${r.align.monoOverhang} monoGap=${r.align.monoToViewportEdge}]` : ''}${r.offenders.length ? ' :: ' + JSON.stringify(r.offenders.slice(0, 3)) : ''}${r.headingIssues.length ? ' HEAD:' + JSON.stringify(r.headingIssues.slice(0, 2)) : ''}` : 'n/a');
  console.log(`[${label}] TOP   ${fmt(top)}`);
  console.log(`[${label}] MENU  ${fmt(menu)}`);
  if (drawer) console.log(`[${label}] DRAWER ${fmt(drawer)}`);
  await page.close();
}

console.log('── Viewport width matrix ──');
for (const w of widths) {
  await run(`w${w}`, { width: w, height: 900 }, { shot: [320, 375, 768, 900, 1024, 1920].includes(w) });
}

console.log('── Browser zoom equivalents (window/Z) ──');
for (const { zoom, window: win } of zoomLevels) {
  const vp = { width: Math.round(win.width / (zoom / 100)), height: Math.round(win.height / (zoom / 100)) };
  await run(`z${zoom}-win${win.width}`, vp, { shot: [100, 80, 67, 50, 33, 200].includes(zoom) });
}

await browser.close();
console.log(`Screenshots → ${outDir}`);
