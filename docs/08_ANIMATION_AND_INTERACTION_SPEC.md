# Animation and interaction specification

## Reusable motion tokens
- 200ms: hover/focus.
- 300ms: buttons, nav, small reveals.
- 600ms: major section reveal.
- Easing: `cubic-bezier(.2,.8,.2,1)`.

## Interactions to adapt from the reference
1. Header transition on scroll: transparent/quiet at top, solid paper surface after hero.
2. Hero reveal: headline and image enter with restrained stagger.
3. Marquee: slow, continuous phrase strip between major sections; pause on hover and disable/reduce for reduced-motion users.
4. Signature feature: pinned/scroll-linked story showing verified ingredients, preparation or layers. Do not invent a recipe.
5. Menu card hover: image scale 1.02–1.04 and text/arrow transition.
6. Gallery: click/tap opens accessible lightbox with next/previous and close.
7. FAQ: accessible disclosure/accordion.

## GSAP guidance
- Use `gsap.context()` and clean up on component unmount.
- Scope selectors to component roots.
- Use ScrollTrigger only where scroll adds meaning.
- Avoid pinning on small screens if it causes awkward scroll traps.
- Use `gsap.matchMedia()` for responsive variants.
- Check `prefers-reduced-motion` before creating timelines.
- Avoid smooth-scroll libraries until native scroll and accessibility are validated.

## Performance
- Lazy-load below-the-fold images.
- Do not animate layout-heavy properties when transform/opacity will work.
- Keep hero image priority high.
- Avoid multiple simultaneous pinned sections.
