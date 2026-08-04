import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart, useScrollLock } from '@/state/cart';
import { PRODUKTE, bildFuer, euro, rabatt, summe, zurKasse } from '@/lib/cart';

export function CartDrawer() {
  const { items, open, setOpen, setQty, remove } = useCart();
  const [busy, setBusy] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const focusBefore = useRef<Element | null>(null);

  useScrollLock(open);

  // Fokus-Führung wie im Original: beim Öffnen aufs Schließkreuz, zurück beim Schließen
  useEffect(() => {
    if (open) {
      focusBefore.current = document.activeElement;
      const t = setTimeout(() => closeRef.current?.focus(), 90);
      return () => clearTimeout(t);
    }
    if (focusBefore.current instanceof HTMLElement) focusBefore.current.focus();
    focusBefore.current = null;
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  const r = rabatt(items);
  const total = summe(items);

  const checkout = () => {
    if (!items.length) return;
    setBusy(true);
    zurKasse(items);
    // bfcache-Rücksprung setzt busy nicht zurück — der pageshow-Handler im Provider zeichnet neu
    setTimeout(() => setBusy(false), 4000);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[150]">
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-[rgba(28,26,23,0.5)] backdrop-blur-[3px]"
            onClick={() => setOpen(false)}
          />
          <motion.aside
            role="dialog" aria-label="Warenkorb" aria-modal="true"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 34 }}
            className="absolute right-0 top-0 flex h-full w-[min(430px,100%)] flex-col bg-[var(--paper)] shadow-2xl"
          >
            <header className="flex items-center justify-between border-b border-[var(--line)] px-6 py-5">
              <strong className="font-display text-xl">Dein Warenkorb</strong>
              <button
                ref={closeRef}
                type="button"
                aria-label="Warenkorb schließen"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full text-2xl leading-none transition-colors hover:bg-[var(--paper-2)]"
              >
                &times;
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="pt-4">
                  <p className="font-display text-2xl">Noch nichts drin.</p>
                  <p className="mt-2 text-[var(--ink-soft)]">
                    Was du hineinlegst, bleibt gespeichert — auch wenn du die Seite später wieder öffnest.
                  </p>
                  <ul className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                    {Object.entries(PRODUKTE).map(([v, p]) => (
                      <li key={v}>
                        <Link to={p.url} onClick={() => setOpen(false)} className="flex items-center justify-between py-3.5 font-medium no-underline transition-colors hover:text-[var(--camel-deep)]">
                          {p.name}
                          <span className="text-[var(--ink-soft)]">{euro(p.preis)}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <motion.ul initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.05 } } }} className="flex flex-col gap-5">
                  <AnimatePresence initial={false}>
                    {items.map((it, idx) => {
                      const p = PRODUKTE[it.v];
                      const bild = bildFuer(it.v, it.c);
                      return (
                        <motion.li
                          key={`${it.v}-${it.c}`}
                          layout
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 60, transition: { duration: 0.25 } }}
                          transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
                          className="flex gap-4"
                        >
                          <picture>
                            <source srcSet={bild.replace(/\.jpe?g$/i, '.webp')} type="image/webp" />
                            <img src={bild} alt="" className="h-[86px] w-[86px] rounded-xl border border-[var(--line)] object-cover" />
                          </picture>
                          <div className="min-w-0 flex-1">
                            <Link to={p.url} onClick={() => setOpen(false)} className="font-semibold no-underline hover:text-[var(--camel-deep)]">{p.name}</Link>
                            {it.c && <div className="text-sm text-[var(--ink-soft)]">Farbe: {it.c}</div>}
                            <div className="mt-1 text-[0.95rem] font-semibold">
                              {it.q > 1 ? (
                                <>
                                  {euro(p.preis * it.q)}{' '}
                                  <em className="text-sm font-normal not-italic text-[var(--ink-soft)]">{it.q} × {euro(p.preis)}</em>
                                </>
                              ) : euro(p.preis)}
                            </div>
                            <button
                              type="button"
                              onClick={() => remove(idx)}
                              aria-label={`${p.name} entfernen`}
                              className="mt-1 text-[0.82rem] text-[var(--ink-soft)] underline underline-offset-2 hover:text-[var(--camel-deep)]"
                            >
                              Entfernen
                            </button>
                          </div>
                          <div className="flex h-fit items-center rounded-full border border-[var(--line)] bg-white/50">
                            <button type="button" aria-label="Menge verringern" onClick={() => setQty(idx, -1)} className="grid h-9 w-9 place-items-center text-lg hover:text-[var(--camel-deep)]">−</button>
                            <span className="min-w-5 text-center text-sm font-semibold">{it.q}</span>
                            <button type="button" aria-label="Menge erhöhen" onClick={() => setQty(idx, 1)} className="grid h-9 w-9 place-items-center text-lg hover:text-[var(--camel-deep)]">+</button>
                          </div>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </motion.ul>
              )}
            </div>

            <footer className="border-t border-[var(--line)] bg-[var(--paper-2)]/60 px-6 py-5">
              {items.length === 0 ? (
                <button type="button" className="btn w-full" onClick={() => setOpen(false)}>Weiter einkaufen</button>
              ) : (
                <>
                  <div className="flex justify-between text-[0.95rem]">
                    <span>Zwischensumme</span><strong>{euro(total)}</strong>
                  </div>
                  <AnimatePresence>
                    {r && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="flex justify-between pt-1.5 text-[0.95rem] text-[var(--camel-deep)]">
                          <span>{r.text}</span><strong>−&nbsp;{euro(r.betrag)}</strong>
                        </div>
                        <div className="flex justify-between pt-1.5 text-lg font-bold">
                          <span>Gesamt</span><strong>{euro(total - r.betrag)}</strong>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <p className="mt-3 text-[0.8rem] leading-relaxed text-[var(--ink-soft)]">
                    Endpreis · kostenloser Versand · Lieferung in 10–15 Werktagen · 14 Tage Widerruf
                  </p>
                  <button type="button" className="btn mt-3 w-full" onClick={checkout} disabled={busy}>
                    {busy ? 'Kasse wird geöffnet …' : <>Zur Kasse <span className="arw" aria-hidden="true" /></>}
                  </button>
                  <div className="mt-3 flex flex-wrap justify-center gap-2 text-[0.72rem] font-semibold uppercase tracking-wide text-[var(--ink-soft)]">
                    <span>PayPal</span>·<span>Klarna</span>·<span>Visa</span>·<span>Mastercard</span>·<span>Apple&nbsp;Pay</span>
                  </div>
                  <p className="mt-3 text-[0.76rem] leading-relaxed text-[var(--ink-soft)]">
                    {r ? 'Der Rabatt wird an der Kasse automatisch abgezogen. ' : ''}
                    Adresse und Bezahlung laufen über die gesicherte Ordvik-Kasse auf{' '}
                    <b>ordvik-store.myshopify.com</b> — auf Deutsch, verschlüsselt, dieselben Preise.
                  </p>
                  <button type="button" onClick={() => setOpen(false)} className="mx-auto mt-2 block text-[0.85rem] text-[var(--ink-soft)] underline underline-offset-2 hover:text-[var(--camel-deep)]">
                    Weiter einkaufen
                  </button>
                </>
              )}
            </footer>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
