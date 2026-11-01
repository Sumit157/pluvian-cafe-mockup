import { SiteHeader } from './components/layout/SiteHeader/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter/SiteFooter';
import { HeroSection } from './components/sections/HeroSection/HeroSection';
import { StorySection } from './components/sections/StorySection/StorySection';
import { MenuSection } from './components/sections/MenuSection/MenuSection';
import { GallerySection } from './components/sections/GallerySection/GallerySection';
import { VisitSection } from './components/sections/VisitSection/VisitSection';
import { FAQSection } from './components/sections/FAQSection/FAQSection';

/**
 * The Pluvian — application shell.
 * Homepage sections in sitemap order (docs/05): hero, story,
 * menu, gallery, visit, FAQ.
 */
export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <HeroSection />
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
