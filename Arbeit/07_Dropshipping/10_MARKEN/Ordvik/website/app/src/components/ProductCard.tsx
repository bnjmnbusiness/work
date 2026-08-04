import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { imgUrl, webpUrl, type CrossItem } from '@/data/site';

/* Produktkarte — Hover: Bild zoomt, Karte hebt sich, Pfeil gleitet.
   Alle fünf Produkte gleichwertig (REGELN.md Nr. 7): keine Sonder-Badges. */
export function ProductCard({ card, aspect = 'aspect-square' }: { card: CrossItem & { tag?: string | null }; aspect?: string }) {
  return (
    <motion.div whileHover="hover" initial="rest" animate="rest" className="h-full">
      <Link
        to={`/${card.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[rgba(255,255,255,0.45)] no-underline transition-all duration-500 hover:-translate-y-1.5 hover:border-[var(--paper-3)] hover:bg-white hover:shadow-[0_32px_60px_-32px_rgba(28,26,23,0.4)]"
      >
        <div className={`relative ${aspect} overflow-hidden bg-[var(--paper-2)]`}>
          {card.tag && (
            <span className={`absolute left-4 top-4 z-10 rounded-full px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] ${
              card.soon ? 'bg-[rgba(28,26,23,0.7)] text-[var(--paper)] backdrop-blur' : 'bg-[var(--camel-deep)] text-white'
            }`}>
              {card.tag}
            </span>
          )}
          {card.img ? (
            <motion.picture
              variants={{ rest: { scale: 1 }, hover: { scale: 1.07 } }}
              transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
              className="block h-full w-full"
            >
              <source srcSet={webpUrl(card.img)} type="image/webp" />
              <img src={imgUrl(card.img)} alt={card.alt || card.h3} loading="lazy" width={1200} height={1200} className="h-full w-full object-cover" />
            </motion.picture>
          ) : (
            <div className="grid h-full w-full place-items-center text-[0.8rem] uppercase tracking-[0.2em] text-[var(--ink-soft)]">
              <span className="rounded-full border border-[var(--line)] px-4 py-2">Produktfoto folgt</span>
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-[1.3rem] leading-tight">{card.h3}</h3>
          <p className="mt-1.5 text-[0.88rem] text-[var(--ink-soft)]">{card.sub}</p>
          <div className="mt-auto flex items-center justify-between pt-4">
            <span className="text-[1.05rem] font-bold">{card.price}</span>
            <span className="inline-flex items-center gap-2 text-[0.86rem] font-semibold text-[var(--camel-deep)]">
              {card.soon ? 'Vorschau' : 'Ansehen'} <span className="arw" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
