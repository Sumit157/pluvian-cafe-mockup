import { SiteHeader } from './components/layout/SiteHeader/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter/SiteFooter';

/**
 * The Pluvian — application shell.
 * Sections (hero, story, menu, gallery, visit, FAQ) replace the
 * placeholder main content in Phases 3–8.
 */
export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="container section" aria-label="Introduction">
          <p className="eyebrow">Kothrud · Pune</p>
          <h1 className="display-1">The Pluvian</h1>
          <p className="lede">
            Global layout, navigation and footer are live. Page sections arrive in
            the coming phases.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
