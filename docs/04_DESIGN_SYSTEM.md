# The Pluvian — design system

## Adaptation strategy
The reference's structural system is useful, but its colour and type identity belong to Brioche & Beyond. This project keeps the measured layout/motion principles and introduces a provisional Pluvian palette.

## Provisional tokens
See `src/styles/tokens.css` for CSS custom properties.

| Role | Token | Value |
|---|---|---|
| Primary dark | Forest | `#263B35` |
| Deep surface | Forest deep | `#1C2D28` |
| Main surface | Cream | `#F4EFE5` |
| Page surface | Paper | `#FBF8F1` |
| Accent | Sage | `#8C9A82` |
| Secondary accent | Cocoa | `#6B5142` |
| Warm accent | Clay | `#B77D5A` |
| Text | Ink | `#242521` |

These are proposals, not colours sampled from The Pluvian's official brand assets. Adjust after reviewing approved logo and original photographs.

## Typography
- Display: Playfair Display (provisional).
- Body/UI: DM Sans (provisional).
- Use a fluid scale with `clamp()`, unlike the fixed breakpoint sizes detected in the source.
- Keep display headings short, high contrast and editorial.
- Body text should remain comfortably readable at 16–18px.

## Layout
- Max content width: 1180px, inherited from reference.
- Base page gutter: 16px minimum, fluid up to 32px.
- Major section spacing: fluid 72–115px.
- Editorial grid: 12-column implementation grid; common split 6/6 or 7/5.
- Image ratios: use 4:5 portrait, 3:2 landscape and 1:1 only where the actual photo supports the crop.

## Shape
- Buttons: pill or softly rounded rectangle; use one primary and one secondary style.
- Cards: use square/14px/24px radius selectively. Do not turn every section into a card.
- Images: generally square corners or subtle 8–14px radius. Let photography lead.

## Motion
- Fast: 200ms.
- Standard: 300ms.
- Slow/reveal: 600ms.
- Easing: `cubic-bezier(.2,.8,.2,1)`.
- Use GSAP ScrollTrigger for hero reveal, marquee and signature feature.
- Respect `prefers-reduced-motion`.

## Accessibility
- WCAG AA contrast minimum.
- Keyboard-visible focus ring.
- Buttons and links must have distinct affordances.
- Text over images requires a tested overlay.
- Avoid using colour alone to convey state.
