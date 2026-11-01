import { chromium } from 'playwright';

// Measures, per section: section top edge -> first content top (top gap),
// last content bottom -> section bottom edge (bottom gap), section height.
const browser = await chromium.launch();
const widths = [375, 430, 768, 1024, 1440, 1920];

for (const w of widths) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } });
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 600));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 300));
  });

  const data = await page.evaluate(() => {
    const sections = [
      ['hero', 'section:first-of-type'],
      ['story', '#story'],
      ['menu', '#menu'],
      ['gallery', '#gallery'],
      ['footer', '#root > footer'],
    ];
    const out = {};
    for (const [name, sel] of sections) {
      const s = document.querySelector(sel);
      if (!s) { out[name] = null; continue; }
      const sb = s.getBoundingClientRect();
      // direct-ish content nodes: heading/first content inside container
      const kids = [...s.querySelectorAll('h1, h2, h3, p, ul, figure, div, nav')];
      let topMost = null, botMost = null;
      for (const k of kids) {
        const r = k.getBoundingClientRect();
        if (r.height === 0) continue;
        const cs = getComputedStyle(k);
        if (cs.position === 'absolute' || cs.visibility === 'hidden') continue;
        if (!topMost || r.top < topMost.top) topMost = r;
        if (!botMost || r.bottom > botMost.bottom) botMost = r;
      }
      out[name] = {
        topGap: topMost ? +(topMost.top - sb.top).toFixed(0) : null,
        bottomGap: botMost ? +(sb.bottom - botMost.bottom).toFixed(0) : null,
        height: Math.round(sb.height),
        padTop: getComputedStyle(s).paddingTop,
        padBottom: getComputedStyle(s).paddingBottom,
      };
    }
    return out;
  });

  console.log(`--- ${w}px ---`);
  for (const [k, v] of Object.entries(data)) {
    if (!v) { console.log(`  ${k}: ABSENT`); continue; }
    console.log(`  ${k}: topGap=${v.topGap} bottomGap=${v.bottomGap} h=${v.height} pad=${v.padTop}/${v.padBottom}`);
  }
  await page.close();
}
await browser.close();
