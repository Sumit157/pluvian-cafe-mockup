# Design Language: Brioche & Beyond, Kothrud | Best Burgers in Pune

> Extracted from `https://briocheandbeyond.in` on October 31, 2026
> 623 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#ffc93c` | rgb(255, 201, 60) | hsl(43, 100%, 62%) | 23 |
| Secondary | `#e43130` | rgb(228, 49, 48) | hsl(0, 77%, 54%) | 16 |
| Accent | `#7a1512` | rgb(122, 21, 18) | hsl(2, 74%, 27%) | 4 |

### Tonal Ramps

Generated in OKLCH from each role colour, so the steps are perceptually even. The site's own colour keeps its position in the ladder.

| Role | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|------|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|
| primary | `#fff2ab` | `#ffe697` | **`#ffc93c`** | `#e7ba4c` | `#c99700` | `#ab7800` | `#926200` | `#784e00` | `#643e00` | `#523100` | `#301900` |
| secondary | `#ffd4c7` | `#ffc4b6` | `#ffad9f` | `#ff8b7e` | `#ff5e55` | **`#e43130`** | `#c7181e` | `#a7000d` | `#8d0002` | `#750000` | `#470000` |
| accent | `#ffe1d7` | `#ffd4c9` | `#ffc0b4` | `#ffa396` | `#e57e71` | `#c65e53` | `#aa4940` | `#8d372f` | **`#7a1512`** | `#621f1a` | `#3b0c09` |
| neutral | `#f7f5f3` | `#ebe9e8` | `#dbd9d7` | `#c2c0bd` | `#a29f9d` | `#84817f` | `#6e6c69` | `#585654` | `#484644` | `#3a3837` | **`#262422`** |

### Semantic Pairs

| Role | Background | Foreground | Contrast | Level |
|------|------------|------------|----------|-------|
| `surface.page` | `#fff7ee` | `#000000` | 19.79:1 | AAA |
| `surface.raised` | `#e43130` | `#000000` | 4.78:1 | AA |
| `action.primary` | `#ffc93c` | `#000000` | 13.67:1 | AAA |
| `action.secondary` | `#e43130` | `#000000` | 4.78:1 | AA |
| `action.accent` | `#7a1512` | `#fff7ee` | 10.18:1 | AAA |

### Dominance

Share of painted background area — what the page looks like, as opposed to what it declares most often.

- `#fff7ee` — 60%
- `#fbdec4` — 26%
- `#e43130` — 10%
- `#7a1512` — 2%
- `#262422` — 2%
- `#2b0e0c` — 1%

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 74 |
| `#262422` | hsl(30, 6%, 14%) | 1 |

### Background Colors

Used on large-area elements: `#fff7ee`, `#e43130`, `#b4211f`, `#fbdec4`, `#262422`, `#2b0e0c`, `#7a1512`

### Text Colors

Text color palette: `#000000`, `#2b0e0c`, `#fbdec4`, `#fff7ee`, `#ffc93c`, `#e43130`, `#6a3b34`, `#f6f1ea`

### Gradients

```css
background-image: linear-gradient(rgb(255, 228, 138), rgb(255, 201, 60));
```

```css
background-image: radial-gradient(circle at 18px 0px, rgb(180, 33, 31) 17.5px, rgba(0, 0, 0, 0) 18.5px);
```

```css
background-image: radial-gradient(rgba(255, 255, 255, 0.05) 1px, rgba(0, 0, 0, 0) 1.5px), radial-gradient(rgba(255, 255, 255, 0.03) 1px, rgba(0, 0, 0, 0) 1.5px);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#fbdec4` | text, border, background | 564 |
| `#2b0e0c` | text, border, background | 508 |
| `#000000` | text, border | 74 |
| `#6a3b34` | text, border | 62 |
| `#fff7ee` | background, text, border | 52 |
| `#ffc93c` | background, text, border | 23 |
| `#e43130` | background, text, border | 16 |
| `#7a1512` | border, background | 4 |
| `#1e8e3e` | background | 1 |
| `#b4211f` | background | 1 |
| `#262422` | background | 1 |
| `#b9844f` | border | 1 |

## Typography

### Font Families

- **Poppins** — used for all (83 elements)
- **Bricolage Grotesque** — used for all (46 elements)
- **Gochi Hand** — used for all (10 elements)

### Type System

- **Scale ratio** — 1.125 (major second), anchored at 13.76px · 100% of sizes sit on the ladder
- **Measure** — ~54 characters per line (comfortable)
- **Fluid type** — none; sizes are fixed per breakpoint

### Named Scale

| Role | Size | Weight | Line Height | Tracking |
|------|------|--------|-------------|----------|
| `h1` | 94.72px / 5.92rem | 800 | 96.6144px | -2.368px |
| `h2` | 69.12px / 4.32rem | 800 | 70.5024px | -1.728px |
| `title-1` | 46.4px / 2.9rem | 800 | 47.328px | -1.16px |
| `title-2` | 41.6px / 2.6rem | 400 | 41.6px | normal |
| `title-3` | 30.4px / 1.9rem | 700 | 33.44px | normal |
| `title-4` | 29.0304px / 1.8144rem | 400 | 29.0304px | 2.90304px |
| `title-5` | 24px / 1.5rem | 400 | 28.8px | normal |
| `h3` | 21.6px / 1.35rem | 400 | 33.48px | normal |
| `title-6` | 19.2px / 1.2rem | 700 | 31.68px | -0.192px |
| `body` | 17.2px / 1.075rem | 400 | 28.38px | normal |
| `body-sm` | 16.8px / 1.05rem | 600 | 16.8px | -0.168px |
| `micro` | 16px / 1rem | 400 | normal | normal |
| `sm-3` | 15.2px / 0.95rem | 500 | 25.08px | normal |
| `sm-4` | 14.72px / 0.92rem | 500 | 14.72px | normal |
| `sm-5` | 14.4px / 0.9rem | 600 | 14.4px | normal |

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 94.72px | 5.92rem | 800 | 96.6144px | -2.368px | h1, em |
| 69.12px | 4.32rem | 800 | 70.5024px | -1.728px | h2 |
| 46.4px | 2.9rem | 800 | 47.328px | -1.16px | h2 |
| 41.6px | 2.6rem | 400 | 41.6px | normal | b |
| 30.4px | 1.9rem | 700 | 33.44px | normal | b, span |
| 29.0304px | 1.8144rem | 400 | 29.0304px | 2.90304px | small |
| 24px | 1.5rem | 400 | 28.8px | normal | p |
| 21.6px | 1.35rem | 400 | 33.48px | normal | p, h3, li, a |
| 19.2px | 1.2rem | 700 | 31.68px | -0.192px | b, summary |
| 17.2px | 1.075rem | 400 | 28.38px | normal | body, a, header, div |
| 16.8px | 1.05rem | 600 | 16.8px | -0.168px | p |
| 16px | 1rem | 400 | normal | normal | html, head, meta, script |
| 15.2px | 0.95rem | 500 | 25.08px | normal | a, span |
| 14.72px | 0.92rem | 500 | 14.72px | normal | a, svg, path, circle |
| 14.4px | 0.9rem | 600 | 14.4px | normal | button |

### Heading Scale

```css
h1 { font-size: 94.72px; font-weight: 800; line-height: 96.6144px; }
h2 { font-size: 69.12px; font-weight: 800; line-height: 70.5024px; }
h2 { font-size: 46.4px; font-weight: 800; line-height: 47.328px; }
h3 { font-size: 21.6px; font-weight: 400; line-height: 33.48px; }
h2 { font-size: 13.76px; font-weight: 600; line-height: 22.704px; }
```

### Body Text

```css
body { font-size: 17.2px; font-weight: 400; line-height: 28.38px; }
```

### Font Weights in Use

`400` (512x), `600` (46x), `800` (30x), `700` (20x), `500` (15x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-2 | 2px | 0.125rem |
| spacing-32 | 32px | 2rem |
| spacing-40 | 40px | 2.5rem |
| spacing-44 | 44px | 2.75rem |
| spacing-48 | 48px | 3rem |
| spacing-56 | 56px | 3.5rem |
| spacing-64 | 64px | 4rem |
| spacing-77 | 77px | 4.8125rem |
| spacing-80 | 80px | 5rem |
| spacing-90 | 90px | 5.625rem |
| spacing-115 | 115px | 7.1875rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 4px | 1 |
| md | 8px | 1 |
| lg | 14px | 7 |
| xl | 18px | 8 |
| xl | 24px | 2 |
| full | 28px | 1 |
| full | 50px | 1 |
| full | 999px | 19 |

## Elevation

4 levels from 12 raw shadows · colored tint

**xs** — blur 0px, y 5px, used 3× · tinted (hue 4°)
```css
box-shadow: rgb(43, 14, 12) 0px 5px 0px 0px;
```

**sm** — blur 0px, y 8px, used 1× · tinted (hue 2°)
```css
box-shadow: rgb(122, 21, 18) 0px 8px 0px 0px;
```

**md** — blur 34px, y 0px, used 1× · 2 layers · tinted (hue 43°)
```css
box-shadow: rgba(255, 201, 60, 0.18) 0px 0px 0px 6px, rgba(255, 201, 60, 0.45) 0px 0px 34px 0px;
```

**lg** — blur 60px, y 30px, used 1× · tinted (hue 2°)
```css
box-shadow: rgba(60, 6, 4, 0.45) 0px 30px 60px 0px;
```

## Inset Shadows

```css
box-shadow: rgba(255, 255, 255, 0.55) 0px 0px 0px 4px inset, rgba(255, 201, 60, 0.75) 0px 0px 40px 0px, rgba(60, 6, 4, 0.35) 0px 12px 24px 0px;
```

```css
box-shadow: rgb(138, 90, 46) 0px 0px 0px 3px inset, rgba(43, 14, 12, 0.3) 0px 22px 40px 0px;
```

## CSS Custom Properties

### Radii

```css
--radius: 18px;
```

### Other

```css
--red: #E43130;
--red-deep: #B4211F;
--red-ink: #7A1512;
--peach: #FBDEC4;
--paper: #FFF7EE;
--ink: #2B0E0C;
--ink-soft: #6A3B34;
--sun: #FFC93C;
--chalk: #262422;
--veg: #1E8E3E;
--line: rgba(43,14,12,.14);
--display: "Bricolage Grotesque","Bricolage Fallback","Arial Black",system-ui,sans-serif;
--body: "Poppins","Poppins Fallback",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
--hand: "Gochi Hand","Poppins","Comic Sans MS",cursive;
--s-1: clamp(.8rem,.78rem + .1vw,.88rem);
--s0: clamp(1rem,.97rem + .15vw,1.075rem);
--s1: clamp(1.15rem,1.08rem + .35vw,1.35rem);
--s2: clamp(1.4rem,1.2rem + .9vw,1.9rem);
--s3: clamp(1.8rem,1.4rem + 1.9vw,2.9rem);
--s4: clamp(2.3rem,1.6rem + 3.4vw,4.4rem);
--s5: clamp(2.7rem,1.6rem + 5.4vw,6.2rem);
--wrap: 1180px;
--head-h: 68px;
--ease-out: cubic-bezier(.2,.8,.2,1);
```

### Semantic

```css
--red: #E43130;
--red-deep: #B4211F;
--red-ink: #7A1512;
```

## Breakpoints

| Name | Value | Type |
|------|-------|------|
| sm | 480px | max-width |
| sm | 520px | max-width |
| 560px | 560px | max-width |
| md | 760px | max-width |
| 860px | 860px | max-width |
| 900px | 900px | max-width |
| lg | 960px | max-width |
| lg | 1000px | max-width |

## Transitions & Animations

**Easing functions:** `cubic-bezier(0.2, 0.8, 0.2, 1)`

**Durations:** `0.3s`, `0.2s`, `0.25s`, `0.4s`, `0.35s`, `0.6s`

### Common Transitions

```css
transition: all;
transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.2s;
transition: transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.25s cubic-bezier(0.2, 0.8, 0.2, 1), background 0.2s;
transition: opacity 0.3s, background 0.3s;
transition: max-height 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
transition: opacity 0.35s, transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
```

### Keyframe Animations

**marquee**
```css
@keyframes marquee {
  100% { transform: translateX(-50%); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (10 instances)

```css
.buttons {
  background-color: rgb(255, 201, 60);
  color: rgb(43, 14, 12);
  font-size: 17.2px;
  font-weight: 600;
  padding-top: 12px;
  padding-right: 22px;
  border-radius: 999px;
}
```

### Cards (5 instances)

```css
.cards {
  background-color: rgb(255, 201, 60);
  border-radius: 999px;
  box-shadow: rgba(255, 201, 60, 0.18) 0px 0px 0px 6px, rgba(255, 201, 60, 0.45) 0px 0px 34px 0px;
  padding-top: 7px;
  padding-right: 16px;
}
```

### Links (32 instances)

```css
.links {
  color: rgb(251, 222, 196);
  font-size: 17.2px;
  font-weight: 400;
}
```

### Navigation (2 instances)

```css
.navigation {
  color: rgb(251, 222, 196);
  padding-top: 10px;
  padding-bottom: 10px;
  padding-left: 10px;
  padding-right: 10px;
  position: static;
}
```

### Footer (1 instances)

```css
.footer {
  background-color: rgb(122, 21, 18);
  color: rgb(251, 222, 196);
  padding-top: 80px;
  padding-bottom: 28px;
  font-size: 17.2px;
}
```

### Badges (3 instances)

```css
.badges {
  background-color: rgb(255, 201, 60);
  color: rgb(43, 14, 12);
  font-size: 15.2px;
  font-weight: 700;
  padding-top: 4px;
  padding-right: 12px;
  border-radius: 999px;
}
```

### Accordions (14 instances)

```css
.accordions {
  background-color: rgb(255, 247, 238);
  color: rgb(43, 14, 12);
  font-size: 17.2px;
  padding-top: 0px;
  padding-right: 0px;
  border-color: rgb(43, 14, 12);
}
```

### ProgressBars (1 instances)

```css
.progressBars {
  background-color: rgba(43, 14, 12, 0.12);
  color: rgb(43, 14, 12);
  border-radius: 6px;
  font-size: 17.2px;
}
```

### Switches (1 instances)

```css
.switches {
  border-radius: 0px;
  border-color: rgb(251, 222, 196);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 6 instances, 2 variants

**Variant 1** (4 instances)

```css
  background: rgb(255, 201, 60);
  color: rgb(43, 14, 12);
  padding: 9px 18px 9px 18px;
  border-radius: 999px;
  border: 2px solid rgb(43, 14, 12) rgb(43, 14, 12) rgba(0, 0, 0, 0);
  font-size: 14.72px;
  font-weight: 500;
```

**Variant 2** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(251, 222, 196);
  padding: 12px 22px 12px 22px;
  border-radius: 999px;
  border: 2px solid rgb(251, 222, 196);
  font-size: 17.2px;
  font-weight: 600;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(251, 222, 196);
  color: rgb(251, 222, 196);
  padding: 32px 32px 32px 32px;
  border-radius: 28px;
  border: 2px solid rgb(122, 21, 18);
  font-size: 17.2px;
  font-weight: 400;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgb(228, 49, 48);
  color: rgb(255, 247, 238);
  padding: 12px 22px 12px 22px;
  border-radius: 999px;
  border: 2px solid rgba(0, 0, 0, 0);
  font-size: 17.2px;
  font-weight: 600;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(255, 247, 238);
  color: rgb(43, 14, 12);
  padding: 7px 16px 7px 16px;
  border-radius: 999px;
  border: 2px solid rgb(43, 14, 12);
  font-size: 14.4px;
  font-weight: 600;
```

## Layout System

**42 grid containers** and **33 flex containers** detected.

### The System

- **Content column** — 1180px wide, 16px gutters (1% edge density)
  - Width ladder: 542px · 585px · 648px · 756px · 860px · 1180px
- **Column system** — 2 columns (canonical page grid)
- **Section rhythm** — 115px vertical padding (ladder: 28px · 56px · 77px · 90px · 115px)
- **Gap scale** — 2px · 4px · 6px · 8px · 10px · 18px · 24px · 48px
- **Fluid layout** — 12 clamp/viewport declarations

```css
.nav { gap: clamp(14px, 2vw, 28px); }
.hero .wrap { gap: clamp(28px, 5vw, 72px); }
.build-sticky .wrap { gap: clamp(24px, 4vw, 64px); }
.build-stage { width: min(78vw, 360px); }
.dish-grid { gap: clamp(16px, 2vw, 24px); }
.split { gap: clamp(28px, 5vw, 72px); }
```

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1180px | 16px |
| 100% | 0px |
| 760px | 0px |
| 860px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 1-column | 23x |
| 2-column | 15x |
| 3-column | 2x |
| 12-column | 1x |
| 4-column | 1x |

### Grid Templates

```css
grid-template-columns: 585.359px 498.641px;
gap: 64px;
grid-template-columns: 81px 81px 81px 81px 81px 81px 81px 81px 81px 81px 81px 81px;
gap: 16px;
grid-template-columns: 605px 495px;
gap: 48px;
grid-template-columns: 493.562px 603.25px;
gap: 51.2px;
grid-template-columns: 366.656px 366.672px 366.656px;
gap: 24px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 27x |
| row/wrap | 6x |

**Gap values:** `2px 12px`, `4px`, `6px`, `8px`, `10px`, `10px 26px`, `12px`, `14px`, `16px`, `18px`, `18px 28px`, `20px`, `22px`, `24px`, `25.6px`, `32px`, `48px`, `51.2px`, `64px`

## Accessibility (WCAG 2.1)

**Overall Score: 94%** — 17 passing, 1 failing color pairs

### Failing Color Pairs

| Foreground | Background | Ratio | Level | Used On |
|------------|------------|-------|-------|---------|
| `#fff7ee` | `#e43130` | 4.14:1 | FAIL | a (1x) |

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#2b0e0c` | `#ffc93c` | 11.68:1 | AAA |
| `#2b0e0c` | `#fff7ee` | 16.9:1 | AAA |
| `#fff7ee` | `#2b0e0c` | 16.9:1 | AAA |

## Design System Score

**Overall: 89/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 80/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 78/100 |
| Border Radius Consistency | 80/100 |
| Accessibility | 94/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 1 WCAG contrast failures
- 51% of CSS is unused — consider purging
- 611 duplicate CSS declarations

## Gradients

**4 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | — | 2 | brand |
| radial | circle at 18px 0px | 2 | brand |
| radial | — | 2 | brand |
| radial | — | 2 | brand |

```css
background: linear-gradient(rgb(255, 228, 138), rgb(255, 201, 60));
background: radial-gradient(circle at 18px 0px, rgb(180, 33, 31) 17.5px, rgba(0, 0, 0, 0) 18.5px);
background: radial-gradient(rgba(255, 255, 255, 0.05) 1px, rgba(0, 0, 0, 0) 1.5px);
background: radial-gradient(rgba(255, 255, 255, 0.03) 1px, rgba(0, 0, 0, 0) 1.5px);
```

## Z-Index Map

**4 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| dropdown | 100,100 | a.s.k.i.p |
| sticky | 50,50 | header.s.i.t.e.-.h.e.a.d |
| base | 1,2 | span.d.o.o.d.l.e, span.d.o.o.d.l.e, span.d.o.o.d.l.e |

## SVG Icons

**6 unique SVG icons** detected. Dominant style: **outlined**.

| Size Class | Count |
|------------|-------|
| sm | 3 |
| xl | 3 |

**Icon colors:** `currentColor`, `#FFF5EA`, `#4A0F0C`, `rgb(0, 0, 0)`, `#F7922E`, `#FFC27A`, `#F2453A`, `#6E9E37`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Bricolage Grotesque | self-hosted | 700 800 | normal |
| Poppins | self-hosted | 400, 500, 600, 700 | normal |
| Gochi Hand | self-hosted | 400 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 8 | objectFit: cover, borderRadius: 0px, shape: square |
| thumbnail | 3 | objectFit: fill, borderRadius: 0px, shape: square |
| gallery | 3 | objectFit: cover, borderRadius: 0px, shape: square |
| hero | 1 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 3:4 (4x), 4:3 (4x), 1:1 (3x), 2.61:1 (2x), 1.17:1 (1x), 16:9 (1x)

## Motion Language

**Feel:** responsive · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `600ms` | 600 |

### Easing Families

- **ease-out** (22 uses) — `cubic-bezier(0.2, 0.8, 0.2, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `marquee` | slide-x | transform | 1 |

## Component Anatomy

### button — 9 instances

**Slots:** label, icon
**Variants:** ghost

| variant | count | sample label |
|---|---|---|
| default | 8 | Get directions |
| ghost | 1 | Get directions |

## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Sentence case (balanced)

### Top CTA Verbs

- **see** (4)
- **get** (3)
- **all** (1)
- **copy** (1)

### Button Copy Patterns

- "get directions" (3×)
- "see the menu" (2×)
- "see all 15 burgers" (1×)
- "all about boom boom shrimp" (1×)
- "see every dish and price" (1×)
- "copy address" (1×)

### Sample Headings

> Pune’s big brioche burger joint.
> Six layers. One very big bite.
> What to order on your first visit
> Brioche burgers
> Loaded hot dogs
> Pune’s big brioche burger joint.
> Six layers. One very big bite.
> What to order on your first visit
> Brioche burgers
> Loaded hot dogs

## Page Intent

**Type:** `landing` (confidence 0.51)
**Description:** Big brioche burgers from ₹159, Nashville hot chicken, wings and Boom Boom Shrimp at Brioche & Beyond, Kothrud, Pune. Open Tuesday to Sunday, 11 am to 11 pm.

Alternates: pricing (0.6), blog-post (0.35)

## Section Roles

Reading order (top→bottom): nav → nav → content → hero → hero → content → hero → content → hero → content → hero → content → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | content | Pune’s big brioche burger joint. | 0.3 |
| 3 | hero | Pune’s big brioche burger joint. | 0.85 |
| 4 | hero | Six layers. One very big bite. | 0.4 |
| 5 | content | What to order on your first visit | 0.3 |
| 6 | hero | Boom Boom Shrimp, for the prawn people. | 0.4 |
| 7 | content | WRITTEN ON THE BOARD BY OUR DOOR
Happiness comes from good burger. | 0.3 |
| 8 | hero | Steel trays, red paper, serious crunch. | 0.4 |
| 9 | content | A red diner in Gujarat Colony, Kothrud. | 0.3 |
| 10 | hero | Come hungry. | 0.4 |
| 11 | content | Questions people ask us | 0.3 |
| 12 | footer | FIND US | 0.95 |

## Material Language

**Label:** `material-you` (confidence 0.45)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.518 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 999px |
| backdrop-filter in use | no |
| Gradients | 4 |

## Imagery Style

**Label:** `photography` (confidence 0.367)
**Counts:** total 15, svg 6, icon 2, screenshot-like 0, photo-like 9
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Poppins` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration
