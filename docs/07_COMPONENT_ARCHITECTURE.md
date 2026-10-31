# Component architecture

## Suggested React structure
```text
src/
  app/
    App.tsx
  components/
    SiteHeader/
    MobileNavigation/
    PrimaryButton/
    SectionEyebrow/
    Marquee/
    ImageFrame/
    MenuCategoryCard/
    GalleryGrid/
    Accordion/
    SiteFooter/
  sections/
    HeroSection/
    StorySection/
    SignatureSection/
    MenuSection/
    GallerySection/
    VisitSection/
    FAQSection/
  data/
    menu.ts
    gallery.ts
    pluvianImages.ts
  hooks/
    useReducedMotion.ts
  animations/
    hero.ts
    signature.ts
    gallery.ts
  styles/
    tokens.css
    globals.css
```

## Component rules
- Components should be reusable, but don't abstract one-off editorial sections prematurely.
- Data-driven menu cards and gallery items.
- Keep animation code separate from content/layout.
- Every image must have explicit alt text and a known licence status.
- Navigation and accordions must work without pointer-only interactions.
- Use `next/image` if using Next.js; otherwise use responsive `srcset`/`sizes` or a compatible image pipeline.
