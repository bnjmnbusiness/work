import { Link } from 'react-router-dom';
import { BrandMark } from './Header';
import { Reveal } from './motion';

const TRUST = [
  'Kostenloser Versand in Deutschland',
  '14 Tage Widerrufsrecht',
  'Lieferung in 10–15 Werktagen',
  'Bezahlung über Shopify · PayPal, Klarna, Karte',
];

export function Footer() {
  return (
    <footer className="border-t border-[rgba(242,237,228,0.1)] bg-[var(--char)] text-[var(--paper)]">
      <div className="wrap py-16 md:py-20">
        <Reveal>
          <div className="grid gap-12 md:grid-cols-[1.3fr_2fr]">
            <div>
              <Link to="/" className="flex items-center gap-3 no-underline">
                <BrandMark className="h-9 w-9 text-[var(--paper)]" />
                <span className="font-display text-2xl">Ordvik</span>
              </Link>
              <p className="mt-4 max-w-[34ch] text-[rgba(242,237,228,0.6)]">
                Ordnung reist mit. Organizer und Taschen fürs Gepäck.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              <nav className="flex flex-col gap-3 text-[0.92rem]">
                <Link className="text-[rgba(242,237,228,0.72)] no-underline transition-colors hover:text-[var(--camel)]" to="/#shop">Shop</Link>
                <Link className="text-[rgba(242,237,228,0.72)] no-underline transition-colors hover:text-[var(--camel)]" to="/reise-spender">Reise-Spender</Link>
                <Link className="text-[rgba(242,237,228,0.72)] no-underline transition-colors hover:text-[var(--camel)]" to="/#story">Über uns</Link>
              </nav>
              <nav className="flex flex-col gap-3 text-[0.92rem]">
                <Link className="text-[rgba(242,237,228,0.72)] no-underline transition-colors hover:text-[var(--camel)]" to="/impressum">Impressum</Link>
                <Link className="text-[rgba(242,237,228,0.72)] no-underline transition-colors hover:text-[var(--camel)]" to="/datenschutz">Datenschutz</Link>
                <Link className="text-[rgba(242,237,228,0.72)] no-underline transition-colors hover:text-[var(--camel)]" to="/agb">AGB</Link>
              </nav>
              <nav className="flex flex-col gap-3 text-[0.92rem]">
                <Link className="text-[rgba(242,237,228,0.72)] no-underline transition-colors hover:text-[var(--camel)]" to="/widerruf">Widerruf &amp; Rückgabe</Link>
                <Link className="text-[rgba(242,237,228,0.72)] no-underline transition-colors hover:text-[var(--camel)]" to="/versand">Versand</Link>
                <Link className="text-[rgba(242,237,228,0.72)] no-underline transition-colors hover:text-[var(--camel)]" to="/kontakt">Kontakt</Link>
              </nav>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-[rgba(242,237,228,0.1)] pt-8 text-[0.85rem] text-[rgba(242,237,228,0.72)]">
            {TRUST.map((t) => (
              <span key={t} className="inline-flex items-center">
                <span className="chk" style={{ background: 'var(--camel)' }} aria-hidden="true" /> {t}
              </span>
            ))}
          </div>
          <div className="mt-5 text-[0.9rem] text-[rgba(242,237,228,0.72)]">
            Fragen? Schreib uns:{' '}
            <a href="mailto:support@ordvik.de" className="text-[var(--paper)] underline underline-offset-2 hover:text-[var(--camel)]">support@ordvik.de</a>
            {' · '}
            <a href="tel:+4915906809155" className="text-[var(--paper)] underline underline-offset-2 hover:text-[var(--camel)]">+49 1590 6809155</a>
            <span className="ml-2 text-[0.8rem] text-[rgba(242,237,228,0.5)]">Antwort in 24–48 Stunden, Mo–Fr</span>
          </div>
          <div className="mt-8 border-t border-[rgba(242,237,228,0.1)] pt-6 text-[0.78rem] leading-relaxed text-[rgba(242,237,228,0.45)]">
            © 2026 Ordvik · Benjamin Nino Zänker, Berlin · Gemäß § 19 UStG wird keine Umsatzsteuer erhoben und ausgewiesen. Preise sind Endpreise.
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
