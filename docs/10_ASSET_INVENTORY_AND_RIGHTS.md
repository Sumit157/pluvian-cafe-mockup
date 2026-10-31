# Asset inventory and rights

## User-supplied source set
- 37 Google Maps share links are in `assets/pluvian-google-maps/image-manifest.json`.
- Link 01 is a place listing reference.
- Links 02–37 resolved to remote Google-hosted image URLs during web redirect inspection.
- `src/data/pluvianImages.ts` exposes the remote references for temporary review.

## Binary status
No image binaries were downloaded into this ZIP. The direct image URLs are not local assets. Some are low-resolution Maps thumbnails. The browser tool could resolve redirects, but the execution environment could not download external files.

## Production asset workflow
1. Open each source and visually classify it (interior, exterior, food, beverage, people, signage).
2. Confirm owner/photographer permission and Google Maps content usage rights.
3. Obtain original or highest-resolution files from the café/photographer.
4. Save local copies under `public/images/pluvian/`.
5. Convert to AVIF/WebP and retain a source master.
6. Write meaningful alt text.
7. Record credit/licence/permission in `assets/ASSET_CREDITS.csv`.
8. Update the gallery data to local paths.

## Naming convention
`pluvian-{category}-{subject}-{sequence}.{avif|webp}`
Example: `pluvian-interior-main-room-01.webp`

## Important
Do not hotlink Google Maps thumbnails as the long-term production image CDN. URLs can change, may be restricted, and are not a substitute for permission to republish.
