import { Link } from 'react-router-dom';
import { Reveal, useSeo } from '@/components/motion';
import { available } from '@/data/site';

export function NotFound() {
  useSeo('Seite nicht gefunden | Ordvik', null);
  return (
    <div className="wrap flex min-h-[100svh] flex-col items-center justify-center py-32 text-center">
      <Reveal>
        <span className="eyebrow">Fehler 404</span>
        <h1 className="mt-3 font-display text-[clamp(2.4rem,6vw,4.5rem)]">
          Hier ist nur <span className="serif-i text-[var(--camel-deep)]">Leere.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-[46ch] text-[var(--ink-soft)]">
          Diese Seite gibt es nicht — aber dein Gepäck lässt sich trotzdem sortieren.
        </p>
        <Link to="/" className="btn mt-9">Zurück zum Shop <span className="arw" aria-hidden="true" /></Link>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {available.map((p) => (
            <Link
              key={p.slug}
              to={`/${p.slug}`}
              className="rounded-full border border-[var(--line)] px-4 py-2 text-[0.88rem] font-medium no-underline transition-colors hover:border-[var(--camel-deep)] hover:text-[var(--camel-deep)]"
            >
              {p.cartName}
            </Link>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
