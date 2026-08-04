import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/* Ordvik – DSGVO-Cookie-Consent + Marketing-Pixel (Meta/TikTok) — 1:1-Port von consent.js
 * (REGELN.md Nr. 2: Consent wird niemals entfernt, umgangen oder abgeschwächt.)
 *  - Gleicher localStorage-Schlüssel 'cc_consent'
 *  - Pixel laden ERST nach „Alles akzeptieren" (bzw. bei gespeicherter Einwilligung)
 *  - Meta-Pixel: 2475060593004232 (Datensatz „Ordvik", Portfolio bnjmn.business0)
 *  - TikTok: Platzhalter-ID — lädt nicht, solange keine echte ID eingetragen ist
 *  - Datenschutz-Link: neue SPA-Route /datenschutz (war datenschutz.html) */

const META = '2475060593004232';
const TIKTOK = 'TIKTOK_PIXEL_ID';
const KEY = 'cc_consent';

function loadPixels() {
  if (META.indexOf('META_') < 0) {
    const w = window as any;
    if (!w.fbq) {
      const n: any = (w.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); });
      if (!w._fbq) w._fbq = n;
      n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      const t = document.createElement('script');
      t.async = true;
      t.src = 'https://connect.facebook.net/en_US/fbevents.js';
      const s = document.getElementsByTagName('script')[0];
      s.parentNode?.insertBefore(t, s);
    }
    w.fbq('init', META);
    w.fbq('track', 'PageView');
  }
  if (TIKTOK.indexOf('TIKTOK_') < 0) {
    const w = window as any, t = 'ttq';
    w.TiktokAnalyticsObject = t;
    const q: any = (w[t] = w[t] || []);
    q.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie', 'grantConsent'];
    q.setAndDefer = (tt: any, e: string) => { tt[e] = function () { tt.push([e].concat(Array.prototype.slice.call(arguments, 0))); }; };
    for (let i = 0; i < q.methods.length; i++) q.setAndDefer(q, q.methods[i]);
    q.load = (e: string) => {
      const r = 'https://analytics.tiktok.com/i18n/pixel/events.js';
      q._i = q._i || {}; q._i[e] = []; q._i[e]._u = r;
      q._t = q._t || {}; q._t[e] = +new Date();
      const s = document.createElement('script');
      s.type = 'text/javascript'; s.async = true; s.src = r + '?sdkid=' + e + '&lib=' + t;
      const f = document.getElementsByTagName('script')[0];
      f.parentNode?.insertBefore(s, f);
    };
    q.load(TIKTOK);
    q.page();
  }
}

export function readConsent(): string | null {
  try { return localStorage.getItem(KEY); } catch { return null; }
}

export function ConsentBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const c = readConsent();
    if (c === 'yes') loadPixels();
    else if (c !== 'no') setVisible(true);
  }, []);

  const decide = (yes: boolean) => {
    try { localStorage.setItem(KEY, yes ? 'yes' : 'no'); } catch { /* ignore */ }
    setVisible(false);
    if (yes) loadPixels();
    // Popup-Logik der Newsletter-Komponente lauscht auf dieses Event
    window.dispatchEvent(new CustomEvent('ordvik:consent'));
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          className="fixed bottom-4 left-1/2 z-[200] w-[min(720px,calc(100%-2rem))] -translate-x-1/2"
          role="dialog" aria-label="Cookie-Einwilligung"
        >
          <div className="flex flex-col gap-4 rounded-2xl border border-[var(--line)] bg-[rgba(28,26,23,0.94)] p-5 text-[var(--paper)] shadow-2xl backdrop-blur-xl sm:flex-row sm:items-center">
            <div className="text-[0.88rem] leading-relaxed">
              <strong className="mb-1 block font-display text-[1.05rem]">Kurz zu Cookies 🍪</strong>
              Wir verwenden Cookies, um dir passende Angebote zu zeigen und deinen Einkauf angenehmer zu machen.
              Du entscheidest – und kannst das jederzeit ändern. Mehr in der{' '}
              <a href="/datenschutz" target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-[var(--camel)]">
                Datenschutzerklärung
              </a>.
            </div>
            <div className="flex flex-none gap-2.5">
              <button
                type="button"
                onClick={() => decide(false)}
                className="rounded-full border border-[rgba(242,237,228,0.35)] px-5 py-2.5 text-[0.88rem] font-medium transition-colors hover:bg-[rgba(242,237,228,0.12)]"
              >
                Ablehnen
              </button>
              <button
                type="button"
                onClick={() => decide(true)}
                className="rounded-full bg-[var(--paper)] px-5 py-2.5 text-[0.88rem] font-semibold text-[var(--ink)] transition-colors hover:bg-white"
              >
                Alles akzeptieren
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
