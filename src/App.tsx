import { SiteHeader } from './components/layout/SiteHeader/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter/SiteFooter';
import { HeroSection } from './components/sections/HeroSection/HeroSection';
import { StorySection } from './components/sections/StorySection/StorySection';
import { MenuSection } from './components/sections/MenuSection/MenuSection';
import { GallerySection } from './components/sections/GallerySection/GallerySection';

/**
 * The Pluvian — application shell.
 * Sections (visit, FAQ) replace the placeholder
 * content in Phases 7–8.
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
      </main>
      <SiteFooter />
    </>
  );
}
