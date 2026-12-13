import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { AmenitiesPage } from '../pages/AmenitiesPage';
import { HomePage } from '../pages/HomePage';
import { PhotosPage } from '../pages/PhotosPage';
import { StayPage } from '../pages/StayPage';
import { VisitPage } from '../pages/VisitPage';
import { pageSlugFromPath, pathFor } from '../lib/paths';

const knownSlugs = new Set(['', 'stay', 'resort', 'photos', 'visit']);

export function App() {
  const activeSlug = pageSlugFromPath(window.location.pathname);

  let page = <HomePage />;
  if (activeSlug === 'stay') page = <StayPage />;
  if (activeSlug === 'resort') page = <AmenitiesPage />;
  if (activeSlug === 'photos') page = <PhotosPage />;
  if (activeSlug === 'visit') page = <VisitPage />;
  if (!knownSlugs.has(activeSlug)) page = <NotFoundPage />;

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header activeSlug={activeSlug} />
      <main id="main-content" key={activeSlug}>{page}</main>
      <Footer />
    </>
  );
}

function NotFoundPage() {
  return (
    <section className="not-found page-container">
      <p className="eyebrow"><span className="eyebrow-dot" />PAGE NOT FOUND</p>
      <h1>That route isn’t on the map.</h1>
      <p>Use the navigation to return to the proposed visitor guide.</p>
      <a className="button button--dark" href={pathFor('')}>Back to overview</a>
    </section>
  );
}
