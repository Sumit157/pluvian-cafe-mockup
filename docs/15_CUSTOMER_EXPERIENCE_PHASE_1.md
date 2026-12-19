# Customer experience — phase 1

- Hero: original brand palette, larger real café photograph, shorter copy and current Pune opening status.
- Featured menu: four items selected from the existing menu and linked to the full menu.
- Experience: genuine existing reference images showing café seating, table settings and window-side ambience; no simulated café interior.
- Menu: global text search, category tabs, conservative dietary filters, maximum item-price filter (a dish qualifies when at least one of its options is within budget), count, reset and empty state.
- QR: generated locally with qrcode.react, 512 px PNG download and copyable link. Points to https://pluvian-cafe-mockup.vercel.app/#menu. No third-party QR service.
- Hours: 09:00 to 22:00 Friday–Wednesday, closed Thursday, supplied by user. Status refreshes every 15 seconds in Asia/Kolkata. No holiday schedule assumed.
- Updated browser titles, schema and canonical information for the supplied production URL; no unverified phone, address or booking information.
- Customer copy no longer references the internal implementation or menu transcription. Menu descriptions and prices remain unchanged.

## Run
```sh
npm ci
npm run build
npm run preview
# separate terminal: install Playwright's browser if necessary
npx playwright install chromium --only-shell
node scripts/phase1-qa.mjs
node scripts/launch-qa.mjs
```

Existing development image rights still need confirmation before public use. The new sections reuse only existing repository assets; no images were downloaded or generated. Dietary tags are sourced from the original menu and are not allergy guarantees. The published site URL needs redeployment after the code is merged.

## Scope exclusions
Reservations, customer testimonials, AI recommendations, admin dashboard, ordering and payments are deliberately deferred.
