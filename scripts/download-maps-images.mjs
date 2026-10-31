/**
 * Downloads the resolved Google Maps image references listed in
 * assets/pluvian-google-maps/image-manifest.json into
 * public/images/pluvian/reference/.
 *
 * Development-only assets: hotlinked Maps thumbnails, no confirmed
 * republication rights. See public/images/pluvian/README.md.
 *
 * Size strategy: request =s2048 (googleusercontent full-size param),
 * falling back to the original manifest URL when the upgrade fails.
 *
 * Usage: node scripts/download-maps-images.mjs
 */
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const manifestPath = path.join(root, 'assets', 'pluvian-google-maps', 'image-manifest.json');
const outDir = path.join(root, 'public', 'images', 'pluvian', 'reference');

const TIMEOUT_MS = 30_000;

async function fetchBuffer(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { accept: 'image/avif,image/webp,image/jpeg,*/*' },
    });
    if (!response.ok) return { ok: false, status: response.status };
    const buffer = Buffer.from(await response.arrayBuffer());
    return { ok: true, buffer, contentType: response.headers.get('content-type') ?? '' };
  } finally {
    clearTimeout(timer);
  }
}

const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
await mkdir(outDir, { recursive: true });

const results = [];

for (const entry of manifest) {
  if (!entry.direct_image_url) {
    results.push({ id: entry.id, outcome: 'no-url' });
    continue;
  }

  const seq = entry.id.slice(-2);
  const fileName = `pluvian-maps-${seq}.jpg`;
  const filePath = path.join(outDir, fileName);

  if (existsSync(filePath)) {
    results.push({ id: entry.id, outcome: 'exists', file: fileName });
    continue;
  }

  const upgradedUrl = entry.direct_image_url.replace(/=w[0-9].*$/, '=s2048');
  let attempt = await fetchBuffer(upgradedUrl);
  let source = 's2048';

  if (!attempt.ok || !attempt.buffer?.length) {
    attempt = await fetchBuffer(entry.direct_image_url);
    source = 'original';
  }

  if (attempt.ok && attempt.buffer.length > 0) {
    await writeFile(filePath, attempt.buffer);
    results.push({
      id: entry.id,
      outcome: 'downloaded',
      file: fileName,
      kb: Math.round(attempt.buffer.length / 1024),
      source,
    });
  } else {
    results.push({ id: entry.id, outcome: 'failed', status: attempt.status ?? 'unknown' });
  }
}

const summary = results.reduce((acc, r) => {
  acc[r.outcome] = (acc[r.outcome] ?? 0) + 1;
  return acc;
}, {});

console.log(JSON.stringify({ summary, results }, null, 2));
