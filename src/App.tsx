import { SiteHeader } from './components/layout/SiteHeader/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter/SiteFooter';
import { HeroSection } from './components/sections/HeroSection/HeroSection';
import { StorySection } from './components/sections/StorySection/StorySection';
import { MenuSection } from './components/sections/MenuSection/MenuSection';

/**
 * The Pluvian — application shell.
 * Sections (gallery, visit, FAQ) replace the
 * placeholder content in Phases 6–8.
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
      </main>
      <SiteFooter />
    </>
  );
}
