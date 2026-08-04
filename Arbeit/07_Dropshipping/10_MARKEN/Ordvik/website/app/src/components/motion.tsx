import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, type MotionProps } from 'framer-motion';
import { useLocation } from 'react-router-dom';

/* ---------- Scroll-Reveal ---------- */
export function Reveal({
  children, delay = 0, y = 36, className, once = true, amount = 0.3,
}: {
  children: React.ReactNode; delay?: number; y?: number; className?: string; once?: boolean; amount?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.9, delay, ease: [0.19, 1, 0.22, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Gestaffelte Gruppe ---------- */
export function Stagger({ children, className, gap = 0.09 }: { children: React.ReactNode; className?: string; gap?: number }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{ show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={{ hidden: { opacity: 0, y: 44 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.19, 1, 0.22, 1] } } }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Parallax-Bild ---------- */
export function Parallax({ src, alt, className, speed = 0.14, imgClassName }: {
  src: string; alt: string; className?: string; speed?: number; imgClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`${speed * 100}%`, `${-speed * 100}%`]);
  return (
    <div ref={ref} className={`overflow-hidden ${className || ''}`}>
      <motion.img src={src} alt={alt} style={{ y, scale: 1 + speed * 2.2 }} className={`h-full w-full object-cover ${imgClassName || ''}`} />
    </div>
  );
}

/* ---------- Magnetischer Wrapper (Button folgt leicht dem Cursor) ---------- */
export function Magnetic({ children, strength = 14 }: { children: React.ReactNode; strength?: number }) {
  const el = useRef<HTMLSpanElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const r = el.current?.getBoundingClientRect();
    if (!r || !el.current) return;
    const x = ((e.clientX - r.left) / r.width - 0.5) * strength;
    const y = ((e.clientY - r.top) / r.height - 0.5) * strength;
    el.current.style.transform = `translate(${x}px, ${y}px)`;
  };
  const onLeave = () => { if (el.current) el.current.style.transform = 'translate(0,0)'; };
  return (
    <span onMouseMove={onMove} onMouseLeave={onLeave} className="inline-block">
      <span ref={el} className="inline-block transition-transform duration-300 ease-out will-change-transform">
        {children}
      </span>
    </span>
  );
}

/* ---------- Wort-für-Wort-Reveal für große Zeilen ---------- */
export function WordsReveal({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(' ');
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '110%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.85, delay: delay + i * 0.045, ease: [0.19, 1, 0.22, 1] }}
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ---------- Scroll-gekoppelte Wort-Opazitaet (Statement) ---------- */
export function ScrollWords({ html, className }: { html: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.82', 'end 0.45'] });
  const raw = html.split(/(<[^>]+>|\s+)/).filter((t) => t && t.trim() !== '');
  // <em>-Zustand mitfuehren, damit Kursiv-Woerter ihre Markierung behalten
  const words: { t: string; em: boolean }[] = [];
  let em = false;
  for (const tok of raw) {
    if (tok.startsWith('<')) {
      if (/^<em[\s>]/i.test(tok)) em = true;
      else if (/^<\/em>/i.test(tok)) em = false;
      continue;
    }
    words.push({ t: tok, em });
  }
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} index={i} total={words.length} token={w.t} em={w.em} />
      ))}
    </p>
  );
}

function Word({ progress, index, total, token, em }: { progress: any; index: number; total: number; token: string; em: boolean }) {
  const start = index / total;
  const end = Math.min(1, start + 1.6 / total);
  const opacity = useTransform(progress, [start, end], [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className={`inline-block ${em ? 'serif-i text-[var(--camel-deep)]' : ''}`}>
      {token}
      {' '}
    </motion.span>
  );
}

/* ---------- Marquee-Band ---------- */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = [...items, ...items, ...items];
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className || ''}`} aria-hidden="true">
      <motion.div
        className="inline-flex gap-0 will-change-transform"
        animate={{ x: ['0%', '-33.333%'] }}
        transition={{ duration: 26, ease: 'linear', repeat: Infinity }}
      >
        {row.map((t, i) => (
          <span key={i} className="mx-6 inline-flex items-center gap-6 text-[0.8rem] font-medium uppercase tracking-[0.22em]">
            {t} <span style={{ color: 'var(--camel)', opacity: 0.7 }}>✳</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ---------- Seitenwechsel: nach oben scrollen + Titel setzen ---------- */
export function useSeo(title?: string | null, description?: string | null) {
  useEffect(() => {
    if (title) document.title = title;
    if (description) {
      let m = document.querySelector('meta[name="description"]');
      if (!m) {
        m = document.createElement('meta');
        m.setAttribute('name', 'description');
        document.head.appendChild(m);
      }
      m.setAttribute('content', description);
    }
  }, [title, description]);
}

export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) { el.scrollIntoView({ behavior: 'smooth' }); return; }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

export const motionPropsFade = (delay = 0): MotionProps => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.85, delay, ease: [0.19, 1, 0.22, 1] },
});
