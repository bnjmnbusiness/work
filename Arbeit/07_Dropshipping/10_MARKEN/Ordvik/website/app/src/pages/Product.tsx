import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { bySlug, imgUrl, webpUrl, type Product } from '@/data/site';
import { useCart } from '@/state/cart';
import { Magnetic, Reveal, Stagger, StaggerItem, useSeo } from '@/components/motion';
import { ProductCard } from '@/components/ProductCard';

const EASE = [0.19, 1, 0.22, 1] as const;

/* ---------- Galerie mit weichem Bildwechsel ---------- */
function Gallery({ product, activeSrc, setActiveSrc }: { product: Product; activeSrc: string; setActiveSrc: (s: string) => void }) {
  if (product.galleryPlaceholder) {
    return (
      <div className="grid aspect-square place-items-center rounded-2xl border border-dashed border-[var(--paper-3)] bg-[var(--paper-2)] text-[0.85rem] uppercase tracking-[0.22em] text-[var(--ink-soft)]">
        Produktfoto folgt
      </div>
    );
  }
  return (
    <div>
      <div className="group relative aspect-square overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--paper-2)]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.picture
            key={activeSrc}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="block h-full w-full"
          >
            <source srcSet={webpUrl(activeSrc)} type="image/webp" />
            <motion.img
              src={imgUrl(activeSrc)}
              alt={product.gallery.find((g) => g.src === activeSrc)?.alt || product.h1.replace(/<[^>]+>/g, '')}
              className="h-full w-full object-cover"
              whileHover={{ scale: 1.06 }}
              transition={{ duration: 0.9, ease: EASE }}
              fetchPriority="high"
            />
          </motion.picture>
        </AnimatePresence>
      </div>
      {product.gallery.length > 1 && (
        <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
          {product.gallery.map((g) => (
            <button
              key={g.src}
              type="button"
              onClick={() => setActiveSrc(g.src)}
              aria-label={g.alt}
              className={`relative aspect-square w-[72px] flex-none overflow-hidden rounded-xl border transition-all duration-300 ${
                activeSrc === g.src ? 'border-[var(--camel-deep)] ring-2 ring-[var(--camel-deep)]/30' : 'border-[var(--line)] opacity-70 hover:opacity-100'
              }`}
            >
              <picture>
                <source srcSet={webpUrl(g.src)} type="image/webp" />
                <img src={imgUrl(g.src)} alt="" loading="lazy" className="h-full w-full object-cover" />
              </picture>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- Mengenstaffeln ---------- */
function Tiers({ product, qty, setQty }: { product: Product; qty: number; setQty: (q: number) => void }) {
  if (!product.tiers.length) return null;
  return (
    <div className="mt-5">
      <div className="mb-2.5 text-[0.78rem] font-bold uppercase tracking-[0.18em] text-[var(--ink-soft)]">Menge</div>
      <div className="grid gap-2.5">
        {product.tiers.map((t) => {
          const on = qty === t.q;
          return (
            <button
              key={t.q}
              type="button"
              onClick={() => setQty(t.q)}
              aria-pressed={on}
              className={`relative flex items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${
                on
                  ? 'border-[var(--camel-deep)] bg-[rgba(166,118,63,0.07)] shadow-[0_10px_30px_-18px_rgba(135,90,43,0.5)]'
                  : 'border-[var(--line)] bg-[rgba(255,255,255,0.4)] hover:border-[var(--paper-3)] hover:bg-white/70'
              }`}
            >
              {on && (
                <motion.span
                  layoutId={`tier-ring-${product.slug}`}
                  className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-[var(--camel-deep)]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className={`grid h-5 w-5 flex-none place-items-center rounded-full border-2 transition-colors ${on ? 'border-[var(--camel-deep)]' : 'border-[var(--paper-3)]'}`}>
                {on && <motion.span layoutId={undefined} className="h-2.5 w-2.5 rounded-full bg-[var(--camel-deep)]" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2 font-semibold">
                  {t.h}
                  {t.badge && (
                    <span className="rounded-full bg-[var(--camel-deep)] px-2.5 py-0.5 text-[0.7rem] font-bold text-white">{t.badge}</span>
                  )}
                </span>
                <span className="mt-0.5 block text-[0.82rem] text-[var(--ink-soft)]">{t.s}</span>
              </span>
              <span className="flex-none text-right">
                <span className="block font-bold">{t.now}</span>
                {t.was && <span className="block text-[0.78rem] text-[var(--ink-soft)]" dangerouslySetInnerHTML={{ __html: t.was }} />}
                <span className="block text-[0.75rem] text-[var(--ink-soft)]">{t.unit}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Kaufbereich ---------- */
function BuyBox({ product }: { product: Product }) {
  const { add } = useCart();
  const [farbe, setFarbe] = useState('');
  const [qty, setQty] = useState(product.tiers[0]?.q ?? 1);
  const needsColor = product.colors.length > 0;
  const ready = !needsColor || !!farbe;
  const tier = product.tiers.find((t) => t.q === qty) || product.tiers[0];

  /* Farbe mit eigenem Bild → Hauptbild wechselt (Verhalten wie hauptbildSetzen) */
  const [activeSrc, setActiveSrc] = useState(product.gallery[0]?.src || '');
  const pickColor = (name: string, img: string | null) => {
    setFarbe(name);
    if (img) setActiveSrc(img);
  };

  const buy = () => {
    if (!ready || !product.variantId) return;
    add(product.variantId, farbe, qty);
  };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal y={40}>
        <Gallery product={product} activeSrc={activeSrc} setActiveSrc={setActiveSrc} />
      </Reveal>

      <Reveal delay={0.12} y={40}>
        {product.eyebrow && <span className="eyebrow">{product.eyebrow}</span>}
        <h1 className="mt-3 font-display text-[clamp(2rem,4.4vw,3.4rem)] [&_.serif-i]:text-[var(--camel-deep)]" dangerouslySetInnerHTML={{ __html: product.h1 }} />
        {product.lead && <p className="mt-4 max-w-[52ch] leading-relaxed text-[var(--ink-soft)]">{product.lead}</p>}

        <div className="mt-6">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={tier ? tier.now : product.priceText}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="font-display text-[2rem] leading-none"
            >
              {tier && qty > 1 ? (
                <>
                  {tier.now}
                  {tier.was && (
                    <s className="ml-3 align-middle text-[1.1rem] font-normal text-[var(--ink-soft)] opacity-70">
                      {tier.was.replace('statt ', '')}
                    </s>
                  )}
                </>
              ) : (
                product.priceText
              )}
            </motion.div>
          </AnimatePresence>
          {product.priceSmall && <small className="mt-2 block text-[0.8rem] text-[var(--ink-soft)]">{product.priceSmall}</small>}
        </div>

        {needsColor && (
          <div className="mt-6">
            <div className="mb-2.5 text-[0.78rem] font-bold uppercase tracking-[0.18em] text-[var(--ink-soft)]">Farbe</div>
            <div className="flex flex-wrap gap-2.5" role="group" aria-label="Farbe wählen">
              {product.colors.map((c) => {
                const on = farbe === c.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    data-val={c.name}
                    onClick={() => pickColor(c.name, c.img)}
                    aria-pressed={on}
                    className={`relative flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-[0.9rem] font-medium transition-all duration-300 ${
                      on ? 'border-[var(--camel-deep)] bg-white shadow-sm' : 'border-[var(--line)] bg-[rgba(255,255,255,0.4)] hover:bg-white'
                    }`}
                  >
                    {on && (
                      <motion.span
                        layoutId={`sw-ring-${product.slug}`}
                        className="pointer-events-none absolute inset-0 rounded-full border-2 border-[var(--camel-deep)]"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="h-[18px] w-[18px] rounded-full border border-black/10" style={{ background: c.sw }} />
                    {c.name}
                  </button>
                );
              })}
            </div>
            {product.colornote && <p className="mt-2.5 text-[0.78rem] text-[var(--ink-soft)]">{product.colornote}</p>}
          </div>
        )}

        {!product.soon && <Tiers product={product} qty={qty} setQty={setQty} />}

        <div className="mt-6">
          {product.soon ? (
            <>
              <button type="button" className="btn cursor-default opacity-60" disabled>{product.soonLabel || 'Bald verfügbar'}</button>
              <p className="mt-3 text-[0.85rem] text-[var(--ink-soft)]">
                Dieses Produkt ist in Vorbereitung. Sobald Lieferant und eigene Fotos stehen, kannst du es bestellen.
              </p>
            </>
          ) : (
            <>
              <div className="text-[0.85rem] text-[var(--ink-soft)]" aria-live="polite">
                {!ready ? 'Wähle deine Farbe, dann in den Warenkorb.' : `Gewählt: ${farbe || 'Standard'}${qty > 1 ? ` · ${tier?.h}` : ''}`}
              </div>
              <Magnetic strength={12}>
                <button
                  type="button"
                  onClick={buy}
                  disabled={!ready}
                  className="btn mt-3 w-full sm:w-auto"
                  data-cart-add={ready ? product.variantId || '' : undefined}
                  data-cart-farbe={ready ? farbe : undefined}
                  data-cart-menge={ready && qty > 1 ? qty : undefined}
                >
                  {!ready ? 'Bitte Farbe wählen' : qty > 1 ? `${tier?.h} in den Warenkorb` : 'In den Warenkorb'}
                  <span className="arw" aria-hidden="true" />
                </button>
              </Magnetic>
            </>
          )}
        </div>

        {!!product.trust.length && (
          <div className="mt-7 grid gap-2.5 border-t border-[var(--line)] pt-6 text-[0.92rem] sm:grid-cols-2">
            {product.trust.map((t) => (
              <div key={t} className="flex items-start"><span className="chk mt-[0.2em]" aria-hidden="true" /><span>{t}</span></div>
            ))}
          </div>
        )}
        {!!product.pays.length && (
          <div className="mt-4 flex flex-wrap gap-2 text-[0.72rem] font-semibold uppercase tracking-wide text-[var(--ink-soft)]">
            {product.pays.map((p) => (
              <span key={p} className="rounded-full border border-[var(--line)] px-3 py-1.5">{p}</span>
            ))}
          </div>
        )}
      </Reveal>
    </div>
  );
}

/* ---------- Video (lazy, wie im Original: Laden erst bei Annäherung, Autoplay-Fallback auf controls) ---------- */
function VideoSection({ product }: { product: Product }) {
  const v = product.video;
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { margin: '300px', once: true } as any);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!inView || !el || loaded || !v) return;
    setLoaded(true);
    el.autoplay = true;
    el.src = imgUrl(v.src);
    const p = el.play();
    if (p && p.catch) p.catch(() => { el.controls = true; });
    const t = setTimeout(() => { if (el.paused && !el.controls) el.controls = true; }, 1500);
    return () => clearTimeout(t);
  }, [inView, loaded, v]);

  if (!v) return null;
  return (
    <section className="bg-[var(--char)] py-20 text-[var(--paper)] md:py-28">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
        <Reveal y={50}>
          <video
            ref={ref}
            muted loop playsInline preload="none"
            poster={imgUrl(v.poster)}
            aria-label={v.aria}
            className="aspect-video w-full rounded-2xl border border-[rgba(242,237,228,0.12)] object-cover"
          />
        </Reveal>
        <Reveal delay={0.12}>
          <span className="eyebrow" style={{ color: 'var(--camel)' }}>Im Einsatz</span>
          <h2 className="mt-3 font-display text-[clamp(1.8rem,3.6vw,2.8rem)]">So läuft das Packen ab.</h2>
          <p className="mt-4 text-[rgba(242,237,228,0.72)]">
            Kleidung rein, Reißverschluss zu, flach drücken — und der Würfel passt sauber in den Koffer. Ohne Ton, du musst nichts anklicken.
          </p>
          <p className="mt-3 text-[0.9rem] text-[rgba(242,237,228,0.55)]">Aufgenommen mit dem 4-teiligen Set in Beige.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- FAQ als animiertes Akkordeon ---------- */
function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold transition-colors hover:text-[var(--camel-deep)]"
            >
              {f.q}
              <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3 }} className="flex-none text-xl font-light text-[var(--camel-deep)]">+</motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[68ch] pb-5 leading-relaxed text-[var(--ink-soft)]">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Mobile Kaufleiste ---------- */
function BuyBar({ product, targetRef }: { product: Product; targetRef: React.RefObject<HTMLElement | null> }) {
  const inView = useInView(targetRef as any, { amount: 0.15 });
  return (
    <AnimatePresence>
      {!inView && !product.soon && (
        <motion.div
          initial={{ y: 90 }} animate={{ y: 0 }} exit={{ y: 90 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed inset-x-0 bottom-0 z-[110] border-t border-[var(--line)] bg-[rgba(28,26,23,0.92)] p-3.5 text-[var(--paper)] backdrop-blur-xl md:hidden"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="leading-tight">
              <div className="font-bold">{product.priceText}</div>
              <small className="text-[0.7rem] text-[rgba(242,237,228,0.6)]">Endpreis · gratis in 10–15 Werktagen</small>
            </div>
            <a href="#kaufen" className="btn btn-light flex-none !px-6 !py-3" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
              {product.colors.length ? 'Farbe wählen' : 'Bestellen'} <span className="arw" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Seite ---------- */
export function ProductPage() {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\//, '').replace(/\.html$/, '');
  const product = bySlug(slug);
  const kaufenRef = useRef<HTMLElement>(null);
  useSeo(product?.metaTitle, product?.metaDescription);

  // JSON-LD (Product-Schema) wie auf den alten PDPs
  useEffect(() => {
    if (!product || product.soon || !product.price) return;
    const ld = {
      '@context': 'https://schema.org/',
      '@type': 'Product',
      name: product.metaTitle,
      image: product.gallery.slice(0, 3).map((g) => `https://ordvik.de/${g.src}`),
      description: product.metaDescription || product.lead,
      brand: { '@type': 'Brand', name: 'Ordvik' },
      offers: {
        '@type': 'Offer', priceCurrency: 'EUR', price: product.price.toFixed(2),
        availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition',
        url: product.canonical || `https://ordvik.de/${product.slug}`,
      },
    };
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.text = JSON.stringify(ld);
    document.head.appendChild(s);
    return () => { document.head.removeChild(s); };
  }, [product]);

  if (!product) {
    return (
      <div className="wrap flex min-h-[70vh] flex-col items-center justify-center pt-24 text-center">
        <h1 className="font-display text-4xl">Dieses Produkt gibt es nicht.</h1>
        <Link to="/" className="btn mt-8">Zurück zum Shop <span className="arw" aria-hidden="true" /></Link>
      </div>
    );
  }

  return (
    <div className="pb-24 md:pb-0">
      <section id="kaufen" ref={kaufenRef} className="wrap pt-28 md:pt-36">
        <BuyBox product={product} />
      </section>

      {!!product.features.length && (
        <section className="mt-24 border-t border-[var(--line)] bg-[var(--paper-2)] py-20 md:mt-32 md:py-28">
          <div className="wrap flex flex-col gap-16 md:gap-24">
            {product.features.map((f, i) => (
              <div key={f.num} className={`grid items-center gap-8 md:grid-cols-2 md:gap-16 ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
                <Reveal y={50}>
                  {f.img ? (
                    <div className="overflow-hidden rounded-2xl">
                      <motion.div whileHover={{ scale: 1.04 }} transition={{ duration: 0.8, ease: EASE }}>
                        <picture>
                          <source srcSet={webpUrl(f.img)} type="image/webp" />
                          <img src={imgUrl(f.img)} alt={f.alt || f.h3} loading="lazy" className="aspect-square w-full object-cover" />
                        </picture>
                      </motion.div>
                      {f.cap && <p className="mt-3 text-[0.8rem] leading-relaxed text-[var(--ink-soft)]">{f.cap}</p>}
                    </div>
                  ) : (
                    <div className="grid aspect-square place-items-center rounded-2xl border border-dashed border-[var(--paper-3)] bg-[rgba(255,255,255,0.4)]">
                      <span className="font-display text-2xl text-[var(--ink-soft)]">{f.phLabel || 'Bild folgt'}</span>
                    </div>
                  )}
                </Reveal>
                <Reveal delay={0.12}>
                  <span className="font-display text-[3.4rem] leading-none text-[var(--paper-3)]">{f.num}</span>
                  <h3 className="mt-2 font-display text-[clamp(1.6rem,3vw,2.3rem)]">{f.h3}</h3>
                  <p className="mt-4 max-w-[52ch] leading-relaxed text-[var(--ink-soft)] [&_strong]:text-[var(--ink)]" dangerouslySetInnerHTML={{ __html: f.p }} />
                </Reveal>
              </div>
            ))}
          </div>
        </section>
      )}

      <VideoSection product={product} />

      {!!product.specs.length && (
        <section id="details" className="py-20 md:py-28">
          <div className="wrap max-w-[880px]">
            <Reveal>
              <h2 className="mb-8 font-display text-[clamp(1.8rem,3.6vw,2.8rem)]">{product.specsTitle || 'Auf einen Blick'}</h2>
            </Reveal>
            <Reveal delay={0.08}>
              <table className="w-full border-collapse text-[0.95rem]">
                <tbody>
                  {product.specs.map(([k, v2]) => (
                    <tr key={k} className="border-t border-[var(--line)] last:border-b">
                      <td className="w-[38%] py-4 pr-4 font-semibold align-top">{k}</td>
                      <td className="py-4 text-[var(--ink-soft)]">{v2}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </div>
        </section>
      )}

      {!!product.faq.length && (
        <section className="bg-[var(--paper-2)] py-20 md:py-28">
          <div className="wrap max-w-[880px]">
            <Reveal><h2 className="mb-8 font-display text-[clamp(1.8rem,3.6vw,2.8rem)]">Häufige Fragen</h2></Reveal>
            <Reveal delay={0.08}><Faq items={product.faq} /></Reveal>
          </div>
        </section>
      )}

      {!!product.cross.length && (
        <section className="py-20 md:py-28">
          <div className="wrap">
            <Reveal>
              <h2 className="font-display text-[clamp(1.8rem,3.6vw,2.8rem)]">Passt dazu</h2>
              <p className="mb-10 mt-3 text-[var(--ink-soft)]">Ordnung für die ganze Reise.</p>
            </Reveal>
            <Stagger className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
              {product.cross.map((c) => (
                <StaggerItem key={c.slug}><ProductCard card={c} aspect="aspect-square" /></StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {product.gpsr && (
        <section className="border-t border-[var(--line)] bg-[var(--paper-2)] py-16">
          <div className="wrap">
            <Reveal>
              <span className="eyebrow">{product.gpsr.eyebrow || 'Produktsicherheit · GPSR'}</span>
              {product.gpsr.title && <h2 className="mb-8 mt-2 font-display text-[clamp(1.5rem,3vw,2.1rem)]">{product.gpsr.title}</h2>}
              <div className="grid gap-8 text-[0.9rem] leading-relaxed text-[var(--ink-soft)] md:grid-cols-3">
                <div>
                  <strong className="mb-2 block text-[var(--ink)]">Hersteller &amp; Verantwortlicher (EU)</strong>
                  Ordvik – Benjamin Nino Zänker<br />Hindenburgdamm 135<br />12203 Berlin, Deutschland<br />
                  <a href="mailto:support@ordvik.de" className="text-[var(--camel-deep)]">support@ordvik.de</a><br />
                  <span className="mt-2 block text-[0.85rem] opacity-75">
                    Wir bringen dieses Produkt unter eigenem Namen in Verkehr und gelten damit als Hersteller im Sinne der EU-Produktsicherheitsverordnung (GPSR).
                  </span>
                </div>
                {product.gpsr.product && <div dangerouslySetInnerHTML={{ __html: product.gpsr.product.replace(/^<strong[^>]*>(.*?)<\/strong>/, '<strong class="mb-2 block text-[var(--ink)]">$1</strong>') }} />}
                {product.gpsr.safety && <div dangerouslySetInnerHTML={{ __html: product.gpsr.safety.replace(/^<strong[^>]*>(.*?)<\/strong>/, '<strong class="mb-2 block text-[var(--ink)]">$1</strong>') }} />}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <BuyBar product={product} targetRef={kaufenRef} />
    </div>
  );
}
