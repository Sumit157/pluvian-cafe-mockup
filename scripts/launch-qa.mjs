/**
 * Launch-phase QA harness (docs/11 Technical SEO; docs/12 Phase 5).
 *
 * Verifies the head/meta state of index.html (static + as served):
 *  - lang, title, meta description, theme-color, favicon
 *  - Open Graph + Twitter text tags present
 *  - Canonical and og:url match confirmed domain; og:image remains absent pending photo approval
 *  - JSON-LD Restaurant schema parses, carries only verified facts,
 *    and stays in sync with src/data/site.ts (drift guard)
 *  - Null-protocol: no telephone / email / priceRange / streetAddress / servesCuisine in the schema; confirmed opening hours and menu URL are present
 *  - robots.txt allows crawling; no Sitemap line until the domain
 *    is confirmed
 *  - Served page exposes the same tags; zero console/page errors
 *
 * Usage: node scripts/launch-qa.mjs [baseUrl]
 */
import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const baseUrl = process.argv[2] ?? 'http://localhost:4173';
const root = fileURLToPath(new URL('../', import.meta.url));

let failures = 0;
const check = (ok, msg) => {
  console.log(`${ok ? '  PASS' : '  FAIL'} — ${msg}`);
  if (!ok) failures += 1;
};

const html = await readFile(`${root}index.html`, 'utf8');
const siteTs = await readFile(`${root}src/data/site.ts`, 'utf8');

// ── Static head checks (index.html) ───────────────────────────────
console.log('\n── index.html head ──');
check(html.includes('lang="en-IN"'), 'html lang="en-IN"');
check(/<title>.+<\/title>/.test(html), 'unique <title> present');
check(/<meta\s+name="description"/.test(html), 'meta description present');
check(
  html.includes('<meta name="theme-color" content="#FBF8F1" />'),
  'theme-color matches Paper #FBF8F1',
);
check(html.includes('rel="icon"'), 'favicon link present');

// ── Open Graph / Twitter (text-only until domain + approved image) ─
console.log('\n── Open Graph / Twitter ──');
for (const tag of [
  'property="og:type" content="website"',
  'property="og:site_name" content="The Pluvian"',
  'property="og:locale" content="en_IN"',
  'property="og:title"',
  'property="og:description"',
  'name="twitter:card" content="summary"',
  'name="twitter:title"',
  'name="twitter:description"',
]) {
  check(html.includes(tag), `<meta ${tag}>`);
}
// Domain supplied by user; hero rights still awaiting approval.
check(html.includes('rel="canonical" href="https://pluvian-cafe-mockup.vercel.app/"'), 'canonical matches confirmed URL');
check(html.includes('property="og:url" content="https://pluvian-cafe-mockup.vercel.app/"'), 'og:url matches confirmed URL');
check(!html.includes('property="og:image"'), 'no og:image yet (hero rights unconfirmed)');

// ── JSON-LD structured data ───────────────────────────────────────
console.log('\n── JSON-LD (Restaurant) ──');
const ldMatch = html.match(
  /<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/,
);
check(!!ldMatch, 'JSON-LD script block present');
let schema = null;
try {
  schema = JSON.parse(ldMatch?.[1] ?? '');
} catch {
  /* handled below */
}
check(!!schema, 'JSON-LD parses as valid JSON');
if (schema) {
  check(schema['@context'] === 'https://schema.org', '@context = schema.org');
  check(schema['@type'] === 'Restaurant', '@type = Restaurant (docs/11)');
  check(schema.name === 'The Pluvian', `name = ${schema.name}`);
  check(
    schema.address?.['@type'] === 'PostalAddress',
    'address is a PostalAddress',
  );
  check(
    schema.address?.addressLocality === 'Pune' &&
      schema.address?.addressRegion === 'Maharashtra' &&
      schema.address?.addressCountry === 'IN',
    'address = Pune / Maharashtra / IN',
  );
  check(
    typeof schema.hasMap === 'string' && schema.hasMap.startsWith('https://'),
    `hasMap = ${schema.hasMap}`,
  );
  check(
    typeof schema.description === 'string' && schema.description.length > 0,
    'description present',
  );

  // Null-protocol: unverified fields must not appear anywhere.
  const serialized = JSON.stringify(schema);
  for (const forbidden of [
    'telephone',
    'email',
    'priceRange',
    'streetAddress',
    'servesCuisine',
    'aggregateRating',
    'sameAs',
  ]) {
    check(
      !serialized.includes(forbidden),
      `no unverified field "${forbidden}" in schema`,
    );
  }

  // Drift guard: every schema value must trace back to site.ts.
  console.log('\n── Drift guard vs src/data/site.ts ──');
  check(siteTs.includes(`name: '${schema.name}'`), 'name matches site.ts');
  check(
    siteTs.includes(`city: '${schema.address.addressLocality}'`),
    'addressLocality matches site.ts city',
  );
  check(
    siteTs.includes(`state: '${schema.address.addressRegion}'`),
    'addressRegion matches site.ts state',
  );
  check(
    siteTs.includes("country: 'India'") &&
      schema.address.addressCountry === 'IN',
    'addressCountry IN maps to site.ts India (ISO 3166-1 alpha-2)',
  );
  check(siteTs.includes(`placeUrl: '${schema.hasMap}'`), 'hasMap matches site.ts');
  check(siteTs.includes(`websiteUrl: '${schema.url}'`), 'website URL matches site.ts');
  check(schema.menu === schema.url + '#menu', 'menu URL matches confirmed domain');
  check(schema.openingHoursSpecification?.opens === '09:00' && schema.openingHoursSpecification?.closes === '22:00' && !schema.openingHoursSpecification?.dayOfWeek.includes('Thursday'), 'opening hours 9 AM–10 PM, excluding Thursday');
}

// ── robots.txt ────────────────────────────────────────────────────
console.log('\n── robots.txt ──');
const robots = await readFile(`${root}public/robots.txt`, 'utf8');
check(/User-agent: \*/.test(robots), 'User-agent: * present');
check(/^Allow: \/$/m.test(robots), 'Allow: / present');
check(
  !/^Sitemap:/m.test(robots),
  'no Sitemap line yet (needs confirmed domain)',
);

// ── Served page ───────────────────────────────────────────────────
console.log('\n── Served page ──');
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH, args: ['--no-sandbox'] } : {});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errs = [];
page.on('pageerror', (e) => errs.push(String(e)));
page.on('console', (m) => {
  if (m.type() === 'error') errs.push(m.text());
});
await page.goto(baseUrl, { waitUntil: 'networkidle' });
const served = await page.evaluate(() => {
  const ld = document.querySelector('script[type="application/ld+json"]');
  return {
    lang: document.documentElement.lang,
    title: document.title,
    description:
      document.querySelector('meta[name="description"]')?.content ?? null,
    themeColor:
      document.querySelector('meta[name="theme-color"]')?.content ?? null,
    ogLocale:
      document.querySelector('meta[property="og:locale"]')?.content ?? null,
    twitterCard:
      document.querySelector('meta[name="twitter:card"]')?.content ?? null,
    ldValid: (() => {
      try {
        JSON.parse(ld?.textContent ?? '');
        return true;
      } catch {
        return false;
      }
    })(),
    ldType: (() => {
      try {
        return JSON.parse(ld?.textContent ?? '')['@type'];
      } catch {
        return null;
      }
    })(),
  };
});
check(served.lang === 'en-IN', `served lang = ${served.lang}`);
check(served.title.includes('The Pluvian'), `served title = ${served.title}`);
check(
  served.description?.includes('Kothrud, Pune'),
  'served description mentions Kothrud, Pune',
);
check(served.themeColor === '#FBF8F1', 'served theme-color #FBF8F1');
check(served.ogLocale === 'en_IN', 'served og:locale en_IN');
check(served.twitterCard === 'summary', 'served twitter:card summary');
check(served.ldValid && served.ldType === 'Restaurant', 'served JSON-LD valid + Restaurant');
check(errs.length === 0, `no console/page errors${errs.length ? ' :: ' + JSON.stringify(errs.slice(0, 2)) : ''}`);
await browser.close();

console.log(`\n${failures === 0 ? 'ALL CHECKS PASSED' : `${failures} CHECK(S) FAILED`}`);
process.exit(failures === 0 ? 0 : 1);
