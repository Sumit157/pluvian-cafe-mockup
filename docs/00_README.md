# The Pluvian — design and implementation handoff

This handoff translates the DesignLang extraction of **Brioche & Beyond** into a distinct website direction for **The Pluvian**.

## What is included
- `reference/designlang-extract/`: original DesignLang archive, preserved unchanged.
- `assets/pluvian-google-maps/`: user-provided Maps links and resolved remote image references.
- `src/styles/tokens.css`: proposed Pluvian design tokens adapted from the extracted system.
- `src/data/pluvianImages.ts`: typed registry for the 37 user-provided Maps links.
- `docs/`: research, UX, information architecture, build plan, implementation rules and QA.

## Important asset status
The 37 Maps links were resolved into place/photo references where possible. The actual image files were **not downloaded** because this execution environment could not fetch external binaries. The direct `googleusercontent.com` URLs are remote references only. Do not claim these are local assets. For production, obtain permission and use approved originals stored locally.

## How to use
1. Read `docs/01_CURRENT_STATE.md`.
2. Read `docs/02_REFERENCE_ANALYSIS.md` and `docs/03_UI_UX_SPECIFICATION.md`.
3. Import `src/styles/tokens.css`.
4. Use `src/data/pluvianImages.ts` only as a temporary reference registry.
5. Replace remote Maps thumbnails with approved local images and update alt text.
6. Implement in the actual application repository. The user's source repository was not included in this task, so this pack is a design and implementation handoff, not a claim that an existing deployed site has been modified.
