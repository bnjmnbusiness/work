import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { home } from '@/data/site';
import { Magnetic, Marquee, Reveal, ScrollWords, Stagger, StaggerItem } from '@/components/motion';
import { ProductCard } from '@/components/ProductCard';
import { NewsletterBand } from '@/components/Newsletter';

const EASE = [0.19, 1, 0.22, 1] as const;

/* Hero-Headline: Wort für Wort aus der Tiefe */
function HeroLine() {
  const words: { t: string; em?: boolean }[] = [
    { t: 'Damit' }, { t: 'im' }, { t: 'Gepäck', em: true }, { t: 'alles' }, { t: 'seinen' }, { t: 'Platz' }, { t: 'hat.' },
  ];
  return (
    <h1 className="font-display text-[clamp(2.6rem,7.4vw,5.6rem)] leading-[1.02] tracking-tight text-[var(--paper)]">
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom">
          <motion.span
            className={`inline-block will-change-transform ${w.em ? 'serif-i text-[var(--camel)]' : ''}`}
            initial={{ y: '112%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.05, delay: 0.55 + i * 0.06, ease: EASE }}
          >
            {w.t}{i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-end overflow-hidden bg-[var(--char)]">
      {/* Hintergrundbild mit Parallax + Zoom */}
      <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
        <motion.picture
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: EASE }}
          className="block h-full w-full"
        >
          <source srcSet="/img/hero-m.webp" type="image/webp" media="(max-width: 900px)" />
          <source srcSet="/img/hero.webp" type="image/webp" />
          <img src="/img/hero.jpg" alt="" fetchPriority="high" className="h-full w-full object-cover" />
        </motion.picture>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(28,26,23,0.34)_0%,rgba(28,26,23,0.18)_40%,rgba(28,26,23,0.82)_100%)]" />
      </motion.div>

      <motion.div style={{ opacity: fade }} className="wrap relative z-10 pb-24 pt-40 md:pb-32">
        <motion.span
          initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: EASE }}
          className="eyebrow" style={{ color: 'var(--camel)' }}
        >
          {home.heroEyebrow}
        </motion.span>
        <div className="mt-5 max-w-[16ch]"><HeroLine /></div>
        <motion.p
          initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 1.05, ease: EASE }}
          className="mt-6 max-w-[52ch] text-[clamp(1rem,1.4vw,1.15rem)] leading-relaxed text-[rgba(242,237,228,0.85)]"
        >
          {home.heroLead}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 1.2, ease: EASE }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <Magnetic>
            <a href="#shop" className="btn btn-light" onClick={(e) => { e.preventDefault(); document.querySelector('#shop')?.scrollIntoView({ behavior: 'smooth' }); }}>
              Zum Shop <span className="arw" aria-hidden="true" />
            </a>
          </Magnetic>
          <Magnetic>
            <Link to="/reise-spender" className="btn btn-ghost text-[var(--paper)]">
              Reise-Spender ansehen
            </Link>
          </Magnetic>
        </motion.div>
      </motion.div>

      {/* Scroll-Indikator */}
      <motion.div style={{ opacity: cueOpacity }} className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-[rgba(242,237,228,0.75)]">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.3em]"
        >
          Scrollen
          <span className="h-9 w-[1.5px] bg-[rgba(242,237,228,0.5)]" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* Editorialer Bildstreifen — drei Bildausschnitte mit Parallax, rein visuell */
function ImageStrip() {
  const tiles = [
    { src: '/img/kabel-organizer-lifestyle.webp', alt: 'Kabel-Organizer im Einsatz' },
    { src: '/img/packwuerfel-vorher-nachher.webp', alt: 'Packwürfel: vorher und nachher' },
    { src: '/img/reise-spender-4.webp', alt: 'Reise-Spender im gepackten Koffer' },
  ];
  return (
    <div className="wrap grid grid-cols-3 gap-3 md:gap-5">
      {tiles.map((t, i) => (
        <Reveal key={t.src} delay={i * 0.1} y={50} amount={0.2}>
          <div className={`overflow-hidden rounded-2xl ${i === 1 ? 'mt-8 md:mt-12' : ''}`}>
            <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.8, ease: EASE }}>
              <img src={t.src} alt={t.alt} loading="lazy" className="aspect-[3/4] w-full object-cover md:aspect-[4/5]" />
            </motion.div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function Home() {
  return (
    <>
      <Hero />

      {/* Werte-Band (laufend) */}
      <div className="border-y border-[var(--line)] bg-[var(--paper-2)] py-4 text-[var(--ink-soft)]">
        <Marquee items={['Kostenloser Versand', '14 Tage Widerruf', 'Lieferung in 10–15 Werktagen', 'PayPal · Klarna · Kreditkarte']} />
      </div>

      {/* Shop */}
      <section id="shop" className="py-20 md:py-28">
        <div className="wrap">
          <Reveal>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
              <div>
                <span className="eyebrow">Shop</span>
                <h2 className="mt-2 font-display text-[clamp(2.1rem,4.6vw,3.5rem)]">{home.shopHeadAvailable}</h2>
              </div>
              <p
                className="max-w-[40ch] text-[var(--ink-soft)] [&_strong]:text-[var(--camel-deep)]"
                dangerouslySetInnerHTML={{ __html: home.shopLeadAvailable }}
              />
            </div>
          </Reveal>
          <Stagger className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-3 xl:grid-cols-5">
            {home.cards.filter((c) => !c.soon).map((c) => (
              <StaggerItem key={c.slug}><ProductCard card={c} /></StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-20 md:mt-28">
            <div className="mb-10 md:mb-12">
              <h2 className="font-display text-[clamp(1.8rem,3.6vw,2.7rem)]">{home.shopHeadSoon}</h2>
              <p className="mt-3 max-w-[56ch] text-[var(--ink-soft)]">{home.shopLeadSoon}</p>
            </div>
          </Reveal>
          <Stagger className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
            {home.cards.filter((c) => c.soon).map((c) => (
              <StaggerItem key={c.slug}><ProductCard card={c} /></StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Die Idee — Statement mit scroll-gekoppelter Wort-Opazität */}
      <section className="bg-[var(--paper-2)] py-24 md:py-36">
        <div className="wrap max-w-[1000px]">
          <Reveal><span className="eyebrow">{home.statementEyebrow}</span></Reveal>
          <ScrollWords
            className="mt-6 font-display text-[clamp(1.6rem,3.6vw,2.9rem)] leading-[1.28] [&_em]:text-[var(--camel-deep)]"
            html={home.statement}
          />
          <Reveal delay={0.1} className="mt-9 flex flex-wrap gap-3">
            {home.statementKw.map((k) => (
              <span key={k} className="rounded-full border border-[var(--line)] bg-[rgba(255,255,255,0.5)] px-4 py-2 text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-[var(--ink-soft)]">
                {k}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Zitat-Band */}
      <section className="relative overflow-hidden bg-[var(--char)] py-24 text-center text-[var(--paper)] md:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.12]"
          style={{ background: 'radial-gradient(circle, var(--camel) 0%, transparent 62%)' }}
        />
        <div className="wrap relative">
          <Reveal>
            <blockquote
              className="font-display text-[clamp(2rem,5.2vw,4rem)] leading-[1.15] [&_em]:text-[var(--camel)]"
              dangerouslySetInnerHTML={{ __html: home.quote }}
            />
            <cite className="mt-6 block text-[0.78rem] font-semibold uppercase not-italic tracking-[0.3em] text-[rgba(242,237,228,0.55)]">
              {home.quoteCite}
            </cite>
          </Reveal>
        </div>
      </section>

      {/* Bildstreifen */}
      <section className="py-20 md:py-28"><ImageStrip /></section>

      {/* Werte */}
      <section className="border-y border-[var(--line)] bg-[var(--paper-2)] py-16 md:py-20">
        <div className="wrap grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {home.values.map((v, i) => (
            <Reveal key={v.b} delay={i * 0.08}>
              <div className="flex flex-col gap-3">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-8 w-8 text-[var(--camel-deep)]" dangerouslySetInnerHTML={{ __html: v.svg }} />
                <b className="text-[1.02rem]">{v.b}</b>
                <span className="text-[0.9rem] leading-relaxed text-[var(--ink-soft)]">{v.s}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Story */}
      <section id="story" className="py-24 md:py-36">
        <div className="wrap grid items-center gap-12 md:grid-cols-2 md:gap-20">
          <Reveal>
            <span className="eyebrow">{home.storyEyebrow}</span>
            <h2
              className="mt-3 font-display text-[clamp(2rem,4.4vw,3.4rem)]"
              dangerouslySetInnerHTML={{ __html: home.storyH2 }}
            />
            {home.storyPs.map((p, i) => (
              <p key={i} className="mt-5 max-w-[52ch] leading-relaxed text-[var(--ink-soft)]">{p}</p>
            ))}
            <div className="mt-8 border-l-2 border-[var(--camel)] pl-5">
              <span className="font-display text-[1.35rem]">{home.storySig.name}</span>
              <span className="mt-0.5 block text-[0.85rem] text-[var(--ink-soft)]">{home.storySig.rolle}</span>
              <a href={home.storySig.mail} className="mt-2 inline-flex items-center gap-2 text-[0.92rem] font-semibold text-[var(--camel-deep)] no-underline hover:underline">
                Schreib mir direkt <span className="arw" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.15} y={60}>
            <div className="relative">
              <div aria-hidden="true" className="absolute -left-5 -top-5 h-full w-full rounded-2xl border border-[var(--paper-3)]" />
              <picture>
                <source type="image/webp" srcSet="/img/story-m.webp 700w, /img/story.webp 1200w" sizes="(max-width: 820px) 92vw, 560px" />
                <motion.img
                  src="/img/story.jpg"
                  srcSet="/img/story-m.jpg 700w, /img/story.jpg 1200w"
                  sizes="(max-width: 820px) 92vw, 560px"
                  alt={home.storyImg.alt}
                  loading="lazy"
                  className="relative aspect-[2/3] w-full rounded-2xl object-cover"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.8, ease: EASE }}
                />
              </picture>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Finales CTA-Band */}
      <section className="relative overflow-hidden bg-[var(--char)] py-24 text-[var(--paper)] md:py-32">
        <div className="wrap relative text-center">
          <Reveal>
            <h2 className="font-display text-[clamp(2.2rem,5.4vw,4.2rem)]">{home.ctaH2}</h2>
            <p className="mx-auto mt-5 max-w-[52ch] text-[rgba(242,237,228,0.75)]">{home.ctaP}</p>
            <Magnetic strength={18}>
              <a
                href="#shop"
                onClick={(e) => { e.preventDefault(); document.querySelector('#shop')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="btn btn-light mt-9"
              >
                {home.ctaBtn} <span className="arw" aria-hidden="true" />
              </a>
            </Magnetic>
          </Reveal>
        </div>
      </section>

      <NewsletterBand />
    </>
  );
}
