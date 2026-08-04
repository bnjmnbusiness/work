import { Link, useLocation } from 'react-router-dom';
import { legalBySlug } from '@/data/site';
import { Reveal, useSeo } from '@/components/motion';

/* Rendert die wörtlich aus den alten Seiten übernommenen Rechtstexte.
   Inhalte unverändert — nur Links auf neue Routen umgeschrieben (im Extraktor). */
export function LegalPage() {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\//, '').replace(/\.html$/, '');
  const page = legalBySlug(slug);
  useSeo(page?.metaTitle, page?.metaDescription);

  if (!page) {
    return (
      <div className="wrap flex min-h-[70vh] flex-col items-center justify-center pt-24 text-center">
        <h1 className="font-display text-4xl">Seite nicht gefunden.</h1>
        <Link to="/" className="btn mt-8">Zur Startseite <span className="arw" aria-hidden="true" /></Link>
      </div>
    );
  }

  return (
    <section className="wrap max-w-[880px] pb-24 pt-32 md:pt-40">
      <Reveal>
        <div className="legal-body" dangerouslySetInnerHTML={{ __html: page.html }} />
      </Reveal>
    </section>
  );
}
