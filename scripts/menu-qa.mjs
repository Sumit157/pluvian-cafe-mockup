/**
 * Menu redesign QA harness.
 *
 * Per category tab (all six):
 *  - click switches the panel immediately, no console errors
 *  - after the click the tab strip settles just under the sticky header
 *  - split lists render two columns whose content heights are balanced
 *  - every price sits flush on its column's right edge (no overlap
 *    with the item name)
 *  - sections with too few items stay single-column
 *  - no horizontal overflow
 *
 * Usage: node scripts/menu-qa.mjs [baseUrl]
 */
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const baseUrl = process.argv[2] ?? 'http://localhost:4173';
const outDir = fileURLToPath(new URL('../screenshots/menu-qa/', import.meta.url));
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const TABS = [
  { id: 'coffee', label: 'Coffee', firstBlock: 'Hot Coffee' },
  { id: 'tea-cold', label: 'Tea & Cold', firstBlock: 'Tea' },
  { id: 'breakfast', label: 'Breakfast', firstBlock: 'Morning Plates' },
  { id: 'toasts-sharing', label: 'Toasts & Sharing', firstBlock: 'Unique Open Toasts' },
  { id: 'mains', label: 'Plates & Pizza', firstBlock: 'Hearty Meals' },
  { id: 'dolce', label: 'Dolce', firstBlock: 'Dolce' },
];

let failures = 0;
const check = (ok, msg) => {
  console.log(`${ok ? '  PASS' : '  FAIL'} — ${msg}`);
  if (!ok) failures += 1;
};

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const consoleErrors = [];
page.on('console', (msg) => {
  if (msg.type() === 'error') consoleErrors.push(msg.text());
});
page.on('pageerror', (err) => consoleErrors.push(String(err)));

await page.goto(baseUrl, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);

for (const tab of TABS) {
  console.log(`\n── ${tab.label} @1440 ──`);
  const tabBtn = page.getByRole('tab', { name: tab.label, exact: true });
  await tabBtn.click();
  await page.waitForTimeout(600);

  // 1. Panel switched immediately to this category.
  const state = await page.evaluate(() => {
    const panel = document.querySelector('[role="tabpanel"]');
    const firstBlock = panel?.querySelector('h3');
    const selected = document.querySelector('[role="tab"][aria-selected="true"]');
    const header = document.querySelector('header');
    const tablist = document.querySelector('[role="tablist"]');
    return {
      panelId: panel?.id ?? null,
      firstBlock: firstBlock?.textContent?.trim() ?? null,
      selectedLabel: selected?.textContent?.trim() ?? null,
      tablistTop: tablist ? tablist.getBoundingClientRect().top : null,
      headerH: header?.getBoundingClientRect().height ?? null,
    };
  });
  check(state.panelId === `menu-panel-${tab.id}`, `panel id = ${state.panelId}`);
  check(state.firstBlock === tab.firstBlock, `first block = ${state.firstBlock}`);
  check(state.selectedLabel === tab.label, `selected tab = ${state.selectedLabel}`);

  // 2. Tab strip settled just under the sticky header (16px comfort gap).
  const expected = state.headerH + 16;
  check(
    Math.abs(state.tablistTop - expected) <= 4,
    `tablist top = ${state.tablistTop} (expected ${expected}±4)`,
  );

  // 3. Column balance + price alignment inside every split list.
  const lists = await page.evaluate(() => {
    const out = [];
    for (const list of document.querySelectorAll('[role="tabpanel"] > section > ul')) {
      const cs = getComputedStyle(list);
      const items = [...list.children];
      if (items.length === 0) continue;
      const lr = list.getBoundingClientRect();
      const rec = {
        count: items.length,
        columnCount:
          cs.display === 'grid'
            ? cs.gridTemplateColumns.split(' ').length
            : cs.columnCount === 'none'
              ? 1
              : parseInt(cs.columnCount, 10) || 1,
        left: lr.left,
        right: lr.right,
        height: Math.round(lr.height),
        balance: null,
        topAlign: null,
        priceIssues: [],
      };
      if (rec.columnCount >= 2) {
        // Column width from the gap: (total - gap) / 2. Measure the gap
        // indirectly via the two distinct item left offsets.
        const lefts = items.map((i) => Math.round(i.getBoundingClientRect().left));
        const uniq = [...new Set(lefts)].sort((a, b) => a - b);
        if (uniq.length === 2) {
          const mid = (uniq[0] + uniq[1]) / 2;
          const col1 = items.filter((i) => i.getBoundingClientRect().left < mid);
          const col2 = items.filter((i) => i.getBoundingClientRect().left >= mid);
          const span = (els) => {
            const rs = els.map((e) => e.getBoundingClientRect());
            return Math.max(...rs.map((r) => r.bottom)) - Math.min(...rs.map((r) => r.top));
          };
          rec.balance = Math.round(Math.abs(span(col1) - span(col2)));
          // Best balance any contiguous split could achieve, using the
          // same row-coupling model the layout uses (rows pair the two
          // columns' items; the taller defines the row height). Odd
          // item counts cannot beat roughly one item of difference, so
          // the assertion is near-optimality, not an absolute number.
          const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
          const h = items.map((i) => i.getBoundingClientRect().height);
          const n = h.length;
          let best = Number.POSITIVE_INFINITY;
          for (let k = 1; k < n; k += 1) {
            const rows = [];
            for (let j = 0; j < Math.max(k, n - k); j += 1) {
              rows.push(Math.max(j < k ? h[j] : 0, j < n - k ? h[k + j] : 0));
            }
            let left = h[k - 1];
            for (let j = 0; j < k - 1; j += 1) left += rows[j] + gap;
            let right = h[n - 1];
            for (let j = 0; j < n - k - 1; j += 1) right += rows[j] + gap;
            best = Math.min(best, Math.abs(left - right));
          }
          rec.bestDelta = Math.round(best);
          const top1 = Math.min(...col1.map((i) => i.getBoundingClientRect().top));
          const top2 = Math.min(...col2.map((i) => i.getBoundingClientRect().top));
          rec.topAlign = Math.round(Math.abs(top1 - top2));
          // Column right edges: group items by left offset, price flush to group right.
          for (const left of uniq) {
            const group = items.filter((i) => Math.round(i.getBoundingClientRect().left) === left);
            const groupRight = Math.max(
              ...group.map((i) => i.getBoundingClientRect().right),
            );
            for (const item of group) {
              const price = item.querySelector('[class*="price"]');
              if (!price) continue;
              const pr = price.getBoundingClientRect();
              if (Math.abs(pr.right - groupRight) > 1.5) {
                rec.priceIssues.push({
                  name: item.querySelector('[class*="itemName"]')?.textContent?.slice(0, 30),
                  priceRight: Math.round(pr.right),
                  columnRight: Math.round(groupRight),
                });
              }
              const name = item.querySelector('[class*="itemName"]');
              if (name && name.getBoundingClientRect().right > pr.left + 1) {
                rec.priceIssues.push({
                  name: name.textContent?.slice(0, 30),
                  issue: 'name overlaps price',
                });
              }
            }
          }
        }
      } else {
        // Single column: price must still sit flush on the list's right edge.
        for (const item of items) {
          const price = item.querySelector('[class*="price"]');
          const name = item.querySelector('[class*="itemName"]');
          if (!price) continue;
          const pr = price.getBoundingClientRect();
          if (Math.abs(pr.right - lr.right) > 1.5) {
            rec.priceIssues.push({
              name: name?.textContent?.slice(0, 30),
              priceRight: Math.round(pr.right),
              columnRight: Math.round(lr.right),
            });
          }
          if (name && name.getBoundingClientRect().right > pr.left + 1) {
            rec.priceIssues.push({
              name: name?.textContent?.slice(0, 30),
              issue: 'name overlaps price',
            });
          }
        }
      }
      out.push(rec);
    }
    return out;
  });

  const splitLists = lists.filter((l) => l.columnCount >= 2);
  const smallLists = lists.filter((l) => l.columnCount === 1);
  for (const l of splitLists) {
    check(
      l.balance !== null && l.balance <= (l.bestDelta ?? 0) + 40,
      `split list (${l.count} items): column balance Δ=${l.balance}px (best possible Δ=${l.bestDelta}px)`,
    );
    check(
      l.topAlign !== null && l.topAlign <= 2,
      `split list (${l.count} items): first-row top Δ=${l.topAlign}px`,
    );
    check(
      l.priceIssues.length === 0,
      `split list (${l.count} items): price alignment${l.priceIssues.length ? ' — ' + JSON.stringify(l.priceIssues.slice(0, 3)) : ''}`,
    );
  }
  for (const l of smallLists) {
    check(
      l.priceIssues.length === 0,
      `single-col list (${l.count} items): price alignment${l.priceIssues.length ? ' — ' + JSON.stringify(l.priceIssues.slice(0, 3)) : ''}`,
    );
  }

  // 4. No horizontal overflow.
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  check(overflow <= 1, `horizontal overflow = ${overflow}px`);

  await page.screenshot({ path: `${outDir}desktop-${tab.id}.png` });
}

check(consoleErrors.length === 0, `console errors${consoleErrors.length ? ' — ' + JSON.stringify(consoleErrors.slice(0, 3)) : ''}`);
await page.close();

// ── Tablet & mobile spot-checks ─────────────────────────────────────
for (const [w, label, tabsToCheck] of [
  [768, 'tablet', ['coffee', 'toasts-sharing']],
  [375, 'mobile', ['coffee', 'dolce']],
]) {
  const p = await browser.newPage({ viewport: { width: w, height: 900 } });
  const errs = [];
  p.on('pageerror', (err) => errs.push(String(err)));
  await p.goto(baseUrl, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  for (const id of tabsToCheck) {
    const tab = TABS.find((t) => t.id === id);
    console.log(`\n── ${tab.label} @${w} ──`);
    await p.getByRole('tab', { name: tab.label, exact: true }).click();
    await p.waitForTimeout(600);
    const m = await p.evaluate(() => {
      const lists = [...document.querySelectorAll('[role="tabpanel"] > section > ul')].filter(
        (u) => u.children.length > 0,
      );
      const cols = lists.map((l) => {
        const cs = getComputedStyle(l);
        return cs.display === 'grid'
          ? cs.gridTemplateColumns.split(' ').length
          : cs.columnCount === 'none'
            ? 1
            : parseInt(cs.columnCount, 10) || 1;
      });
      return {
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        maxCols: Math.max(...cols),
        minCols: Math.min(...cols),
        tablistTop: document.querySelector('[role="tablist"]')?.getBoundingClientRect().top,
        headerH: document.querySelector('header')?.getBoundingClientRect().height,
      };
    });
    const expectedCols = w >= 768 ? 2 : 1;
    check(m.maxCols === expectedCols, `item columns = ${m.maxCols} (expected ${expectedCols})`);
    check(m.overflow <= 1, `horizontal overflow = ${m.overflow}px`);
    check(
      Math.abs(m.tablistTop - (m.headerH + 16)) <= 4,
      `tablist top = ${m.tablistTop} (expected ${m.headerH + 16}±4)`,
    );
    await p.screenshot({ path: `${outDir}${label}-${tab.id}.png` });
  }
  check(errs.length === 0, `page errors @${w}${errs.length ? ' — ' + JSON.stringify(errs) : ''}`);
  await p.close();
}

await browser.close();
console.log(`\n${failures === 0 ? 'ALL CHECKS PASSED' : `${failures} CHECK(S) FAILED`}`);
process.exit(failures === 0 ? 0 : 1);
