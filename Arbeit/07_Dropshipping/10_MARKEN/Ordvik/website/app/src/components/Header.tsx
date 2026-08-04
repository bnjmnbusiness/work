import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '@/state/cart';
import { anzahl } from '@/lib/cart';
import { available } from '@/data/site';

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 21v-5c0-5.2 4-9 9-9s9 3.8 9 9v5" strokeWidth="2.6" />
        <rect x="8" y="21" width="48" height="35" rx="5" strokeWidth="3.2" />
        <path d="M24 21v35M40 21v35" strokeWidth="2.4" opacity=".45" />
      </g>
    </svg>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const { items, setOpen, pulse } = useCart();
  const n = anzahl(items);
  const loc = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenu(false); }, [loc.pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1], delay: 0.15 }}
        className={`fixed inset-x-0 top-0 z-[120] transition-all duration-500 ${
          scrolled
            ? 'border-b border-[var(--line)] bg-[rgba(242,237,228,0.82)] shadow-[0_12px_40px_-24px_rgba(28,26,23,0.35)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="wrap flex h-[72px] items-center justify-between">
          <Link to="/" className="flex items-center gap-3 no-underline" aria-label="Ordvik – Startseite">
            <BrandMark className={`h-9 w-9 transition-colors duration-500 ${scrolled ? 'text-[var(--ink)]' : 'text-current'}`} />
            <span className="font-display text-[1.45rem] leading-none tracking-tight">Ordvik</span>
          </Link>

          <nav className="hidden items-center gap-8 text-[0.92rem] font-medium md:flex">
            <NavLink to="/#shop" onClick={(e) => { if (loc.pathname === '/') { e.preventDefault(); document.querySelector('#shop')?.scrollIntoView({ behavior: 'smooth' }); } }} className="opacity-80 transition-opacity hover:opacity-100">
              Shop
            </NavLink>
            {available.slice(0, 3).map((p) => (
              <NavLink key={p.slug} to={`/${p.slug}`} className="opacity-80 transition-opacity hover:opacity-100">
                {p.cartName}
              </NavLink>
            ))}
            <NavLink to="/#story" onClick={(e) => { if (loc.pathname === '/') { e.preventDefault(); document.querySelector('#story')?.scrollIntoView({ behavior: 'smooth' }); } }} className="opacity-80 transition-opacity hover:opacity-100">
              Über uns
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Warenkorb öffnen"
              className="group relative flex items-center gap-2.5 rounded-full bg-[var(--ink)] py-2.5 pl-4 pr-3.5 text-[0.88rem] font-medium text-[var(--paper)] transition-all duration-300 hover:bg-[var(--camel-deep)]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]" aria-hidden="true">
                <path d="M6 8h12l-1 12H7L6 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
              <span className="hidden sm:inline">Warenkorb</span>
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={n}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                  className={`grid h-6 min-w-6 place-items-center rounded-full px-1 text-[0.78rem] font-bold ${
                    n === 0 ? 'bg-[rgba(255,255,255,0.16)] text-[var(--paper)]/70' : 'bg-[var(--paper)] text-[var(--ink)]'
                  }`}
                >
                  {n}
                </motion.span>
              </AnimatePresence>
              {/* kurzer „Hüpf"-Impuls nach Hinzufügen */}
              <motion.span
                key={pulse}
                className="pointer-events-none absolute inset-0 rounded-full border-2 border-[var(--paper)]"
                initial={pulse ? { opacity: 0.7, scale: 0.9 } : false}
                animate={{ opacity: 0, scale: 1.35 }}
                transition={{ duration: 0.6 }}
              />
            </button>

            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] bg-[rgba(255,255,255,0.4)] backdrop-blur md:hidden"
              aria-label={menu ? 'Menü schließen' : 'Menü öffnen'}
              onClick={() => setMenu((m) => !m)}
            >
              <div className="relative h-3.5 w-5">
                <motion.span animate={menu ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }} className="absolute left-0 top-0 h-[2px] w-full bg-current" />
                <motion.span animate={{ opacity: menu ? 0 : 1 }} className="absolute left-0 top-[6px] h-[2px] w-full bg-current" />
                <motion.span animate={menu ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }} className="absolute bottom-0 left-0 h-[2px] w-full bg-current" />
              </div>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobiles Menü */}
      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-x-3 top-[84px] z-[119] rounded-2xl border border-[var(--line)] bg-[rgba(242,237,228,0.96)] p-4 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col">
              <Link to="/#shop" className="rounded-xl px-4 py-3.5 font-medium hover:bg-white/50" onClick={() => setMenu(false)}>Shop</Link>
              {available.map((p) => (
                <Link key={p.slug} to={`/${p.slug}`} className="flex items-center justify-between rounded-xl px-4 py-3.5 font-medium hover:bg-white/50" onClick={() => setMenu(false)}>
                  {p.cartName}
                  <span className="text-sm text-[var(--ink-soft)]">{p.priceText}</span>
                </Link>
              ))}
              <Link to="/#story" className="rounded-xl px-4 py-3.5 font-medium hover:bg-white/50" onClick={() => setMenu(false)}>Über uns</Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
