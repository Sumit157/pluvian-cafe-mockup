# Pluvian images — development assets

## Status: DEVELOPMENT ONLY — rights not confirmed

Every file in `reference/` was downloaded from The Pluvian's owner-managed
Google Maps listing (source manifest: `assets/pluvian-google-maps/image-manifest.json`)
at full resolution (`=s2048`) so the site can be designed and laid out with
real photography instead of placeholders.

**Republication rights for these images have not been confirmed.** They are
treated as unverified per the project's null-protocol: nothing here may ship
to production without either:

1. written permission from the owners for each image used, or
2. replacement with an owner-supplied (or licensed) asset.

Until then these files must be excluded from any production build/deploy
pipeline.

## Classification (visual review, 2026-10)

| Files | Content |
| --- | --- |
| `pluvian-maps-02.jpg` … `pluvian-maps-13.jpg` | The 12 pages of the printed menu (drinks, breakfast, toasts, sharing plates, meals, pizza, wraps, dolce). Source for verified menu data in Phase 5 — do not ship the page scans. |
| `pluvian-maps-14.jpg` … `pluvian-maps-31.jpg` | Food and drink photographs (wraps, garlic bread, cheesecake, fries, avocado toasts, lattes, pasta, skillet cookies, breakfast plate, steaks, pizzas) plus one storefront shot (31). |
| `pluvian-maps-32.jpg` | Brand shot — round wooden table with mushroom toast, cappuccino, flowers and the green "The Pluvian" menu folder. Currently used as the hero image. |
| `pluvian-maps-33.jpg` … `pluvian-maps-37.jpg` | More food photographs (croquettes, skillet cookie, pizzas, corn salsa). |

## Usage in code

Images are referenced through the registry in `src/data/images.ts` so a
single file swap or rights decision updates every usage.
