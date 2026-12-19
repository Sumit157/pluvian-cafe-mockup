import { useEffect } from 'react';
import { SiteHeader } from './components/layout/SiteHeader/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter/SiteFooter';
import { HeroSection } from './components/sections/HeroSection/HeroSection';
import { FeaturedSection } from './components/sections/FeaturedSection/FeaturedSection';
import { StorySection } from './components/sections/StorySection/StorySection';
import { MenuSection } from './components/sections/MenuSection/MenuSection';
import { GallerySection } from './components/sections/GallerySection/GallerySection';
import { VisitSection } from './components/sections/VisitSection/VisitSection';
import { FAQSection } from './components/sections/FAQSection/FAQSection';

/**
 * The Pluvian — application shell.
 * Homepage sections: hero, featured dishes, experience,
 * menu, gallery, visit, FAQ.
 */
export default function App() {
  // Vite serves an empty root before React renders. On a fresh QR/shared
  // URL, the browser may look for #menu before the element exists.
  useEffect(() => {
    const hash = window.location.hash;
    if (hash !== '#menu') return;
    let cancelled = false;
    let frame = 0;
    // The initial scroll is immediate; settle after the locally hosted fonts
    // load to account for text wrapping and section height changes.
    const scroll = () => {
      if (!cancelled && window.location.hash === hash) {
        document.getElementById('menu')?.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    };
    scroll();
    void document.fonts.ready.then(() => {
      if (!cancelled) frame = requestAnimationFrame(scroll);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <HeroSection />
        <FeaturedSection />
        <StorySection />
        <MenuSection />
        <GallerySection />
        <VisitSection />
        <FAQSection />
      </main>
      <SiteFooter />
    </>
  );
}
