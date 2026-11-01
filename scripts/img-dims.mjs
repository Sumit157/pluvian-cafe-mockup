// Print rendered (EXIF-rotation-aware) dimensions of the chosen gallery JPEGs.
import { readFileSync } from 'node:fs';

const files = process.argv.slice(2);

function jpegDimensions(buf) {
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    const length = buf.readUInt16BE(i + 2);
    // SOF0/1/2 (baseline/extended/progressive)
    if (marker >= 0xc0 && marker <= 0xc2) {
      const height = buf.readUInt16BE(i + 5);
      const width = buf.readUInt16BE(i + 7);
      return { width, height };
    }
    i += 2 + length;
  }
  return null;
}

function exifOrientation(buf) {
  // Find APP1/Exif segment and read orientation tag.
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) break;
    const marker = buf[i + 1];
    const length = buf.readUInt16BE(i + 2);
    if (marker === 0xe1 && buf.toString('ascii', i + 4, i + 10) === 'Exif\0\0') {
      const tiff = i + 10;
      const little = buf.toString('ascii', tiff, tiff + 2) === 'II';
      const g16 = (o) => little ? buf.readUInt16LE(o) : buf.readUInt16BE(o);
      const ifd = tiff + g16(tiff + 4);
      const count = g16(ifd);
      for (let e = 0; e < count; e++) {
        const entry = ifd + 2 + e * 12;
        if (g16(entry) === 0x0112) {
          const v = g16(entry + 8);
          return v || 1;
        }
      }
    }
    if (marker === 0xda) break;
    i += 2 + length;
  }
  return 1;
}

for (const f of files) {
  const buf = readFileSync(f);
  const { width, height } = jpegDimensions(buf);
  const orient = exifOrientation(buf);
  const swap = orient >= 5 && orient <= 8;
  console.log(`${f.split(/[\\/]/).pop()} ${swap ? height : width}x${swap ? width : height} (orient ${orient})`);
}
