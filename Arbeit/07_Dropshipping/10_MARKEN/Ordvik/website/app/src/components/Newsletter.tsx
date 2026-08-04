import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '@/state/cart';
import { readConsent } from './Consent';
import { Reveal } from './motion';

/* Ordvik — Newsletter (Klaviyo) — Port von newsletter.js
 * DSGVO-Kernpunkte unverändert:
 *  - KEIN Klaviyo-onsite.js. Ein einziger fetch() geht raus, und zwar NUR wenn
 *    der Besucher das Formular selbst abschickt.
 *  - Double-Opt-In auf Liste TpKBc7 (Pflicht in DE).
 *  - Der Rabattcode steht NICHT in der Meldung — er liegt auf Klaviyos
 *    „Success page" nach dem Bestätigungsklick (LG Stendal: DOI-Mail bleibt werbefrei). */

const COMPANY = 'Yq2ub6';   // Public API Key (öffentlich, darf im Quelltext stehen)
const LISTE = 'TpKBc7';     // Liste „Email List"
const REVISION = '2024-10-15';
const POPUP_KEY = 'ordvik_nl_popup';

const popupErledigt = () => { try { return localStorage.getItem(POPUP_KEY) === '1'; } catch { return true; } };
const popupMerken = () => { try { localStorage.setItem(POPUP_KEY, '1'); } catch { /* ignore */ } };

type Status = { kind: 'idle' | 'busy' | 'ok' | 'fehler'; text?: React.ReactNode };

function NewsletterForm({ compact, buttonLabel, onSuccess }: { compact?: boolean; buttonLabel: string; onSuccess?: () => void }) {
  const [email, setEmail] = useState('');
  const [ok, setOk] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const btnRef = useRef<HTMLButtonElement>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const mail = email.trim();
    if (!mail || mail.indexOf('@') < 1 || mail.indexOf('.') < 0) {
      setStatus({ kind: 'fehler', text: 'Bitte eine gültige E-Mail-Adresse eingeben.' });
      return;
    }
    if (!ok) {
      setStatus({ kind: 'fehler', text: 'Bitte bestätige noch kurz die Einwilligung.' });
      return;
    }
    if (btnRef.current) btnRef.current.disabled = true;
    setStatus({ kind: 'busy', text: 'Einen Moment …' });
    try {
      const r = await fetch(`https://a.klaviyo.com/client/subscriptions/?company_id=${COMPANY}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', revision: REVISION },
        body: JSON.stringify({
          data: {
            type: 'subscription',
            attributes: {
              custom_source: 'Website — Fußzeile',
              profile: { data: { type: 'profile', attributes: { email: mail } } },
            },
            relationships: { list: { data: { type: 'list', id: LISTE } } },
          },
        }),
      });
      if (r.status === 202 || r.ok) {
        popupMerken();
        onSuccess?.();
        setStatus({
          kind: 'ok',
          text: (
            <>
              Danke dir. Wir haben dir eine E-Mail geschickt — Absender <strong>Ordvik</strong>, Betreff
              „Bitte bestätige deine Anmeldung zum Ordvik-Newsletter“. <strong>Erst der Klick auf
              „Anmeldung bestätigen“ macht deine Anmeldung gültig</strong> — und auf der Seite, die sich
              danach öffnet, wartet dein Willkommensrabatt.<br />
              Nichts im Postfach? Schau im <strong>Spam-Ordner</strong> nach oder suche dort nach „Ordvik“.
              Vertippt? Dann melde dich einfach noch einmal an. Wenn gar nichts ankommt, schreib an{' '}
              <a href="mailto:support@ordvik.de" className="underline">support@ordvik.de</a>.
            </>
          ),
        });
      } else {
        throw new Error('Status ' + r.status);
      }
    } catch {
      if (btnRef.current) btnRef.current.disabled = false;
      setStatus({ kind: 'fehler', text: 'Das hat gerade nicht geklappt. Bitte später noch einmal versuchen — oder schreib uns an support@ordvik.de.' });
    }
  };

  return (
    <form onSubmit={submit} noValidate className="w-full">
      {status.kind !== 'ok' && (
        <>
          <div className={`flex ${compact ? 'flex-col' : 'flex-col sm:flex-row'} gap-3`}>
            <label htmlFor={compact ? 'nlpopmail' : 'nlmail'} className="sr-only">E-Mail-Adresse</label>
            <input
              id={compact ? 'nlpopmail' : 'nlmail'}
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="deine@email.de"
              spellCheck={false}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-[52px] flex-1 rounded-full border border-[rgba(242,237,228,0.3)] bg-[rgba(242,237,228,0.08)] px-5 text-[0.95rem] text-[var(--paper)] outline-none transition-all placeholder:text-[rgba(242,237,228,0.45)] focus:border-[var(--camel)] focus:bg-[rgba(242,237,228,0.14)]"
            />
            <button ref={btnRef} type="submit" className="btn btn-light h-[52px] flex-none">
              {buttonLabel} <span className="arw" aria-hidden="true" />
            </button>
          </div>
          <label className="mt-3.5 flex cursor-pointer items-start gap-2.5 text-[0.8rem] leading-relaxed text-[rgba(242,237,228,0.75)]">
            <input
              type="checkbox"
              required
              checked={ok}
              onChange={(e) => setOk(e.target.checked)}
              className="mt-0.5 h-4 w-4 flex-none cursor-pointer accent-[var(--camel)]"
            />
            <span>
              Ich möchte den Ordvik-Newsletter per E-Mail erhalten. Die{' '}
              <a href="/datenschutz" className="underline underline-offset-2">Datenschutzerklärung</a> habe ich gelesen.
            </span>
          </label>
        </>
      )}
      <p
        role="status"
        aria-live="polite"
        className={`mt-3 text-[0.85rem] leading-relaxed ${
          status.kind === 'fehler' ? 'text-[#e8a596]' : status.kind === 'ok' ? 'text-[#b9d8c2]' : 'text-[rgba(242,237,228,0.65)]'
        }`}
      >
        {status.text}
      </p>
    </form>
  );
}

/* ---------- Band über dem Footer ---------- */
export function NewsletterBand() {
  return (
    <section className="relative overflow-hidden bg-[var(--char)] py-20 text-[var(--paper)] md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full opacity-[0.14]"
        style={{ background: 'radial-gradient(circle, var(--camel) 0%, transparent 65%)' }}
      />
      <div className="wrap grid items-center gap-10 md:grid-cols-2">
        <Reveal>
          <span className="eyebrow" style={{ color: 'var(--camel)' }}>Newsletter</span>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,3rem)]">5&nbsp;% auf deine erste Bestellung</h2>
          <p className="mt-4 max-w-[46ch] text-[rgba(242,237,228,0.72)]">
            Ein bis zwei Mails im Monat: neue Stücke, gelegentlich ein Rabatt. Kein täglicher Werbedruck,
            Abmeldung mit einem Klick. Den Rabattcode zeigen wir dir, sobald du die Anmeldung per E-Mail bestätigt hast.
          </p>
        </Reveal>
        <Reveal delay={0.12}>
          <NewsletterForm buttonLabel="Anmelden" />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Popup (25 s oder Exit-Intent, einmal pro Besucher) ---------- */
export function NewsletterPopup() {
  const [open, setOpen] = useState(false);
  const [closeLabel, setCloseLabel] = useState('Nein danke');
  const { open: cartOpen } = useCart();
  const fired = useRef(false);
  const versuche = useRef(0);
  const cartOpenRef = useRef(cartOpen);
  cartOpenRef.current = cartOpen;

  const zeigen = useCallback(() => {
    if (fired.current || popupErledigt()) return;
    // Kein Popup, solange die Cookie-Frage offen ist oder der Warenkorb offen ist.
    // Wie im Original: später nochmal versuchen, nach ~60 s (12 Versuche) aufgeben.
    if (!readConsent() || cartOpenRef.current) {
      versuche.current += 1;
      if (versuche.current <= 12) setTimeout(zeigen, 5000);
      return;
    }
    fired.current = true;
    setOpen(true);
  }, []);

  useEffect(() => {
    if (popupErledigt()) return;
    const t = setTimeout(zeigen, 25000);
    const onMouseOut = (e: MouseEvent) => {
      if (e.clientY <= 0 && !e.relatedTarget) zeigen();
    };
    if (window.innerWidth > 720) document.addEventListener('mouseout', onMouseOut);
    const onConsent = () => zeigen();
    window.addEventListener('ordvik:consent', onConsent);
    return () => {
      clearTimeout(t);
      document.removeEventListener('mouseout', onMouseOut);
      window.removeEventListener('ordvik:consent', onConsent);
    };
  }, [zeigen]);

  const zu = useCallback(() => {
    popupMerken();
    setOpen(false);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') zu(); };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, zu]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[140]">
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[rgba(28,26,23,0.55)] backdrop-blur-[3px]"
            onClick={zu}
          />
          <motion.div
            role="dialog" aria-modal="true" aria-labelledby="nlpop-t"
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            className="absolute inset-x-4 bottom-4 mx-auto w-[min(560px,100%)] rounded-3xl border border-[rgba(242,237,228,0.14)] bg-[var(--char)] p-7 text-[var(--paper)] shadow-2xl sm:inset-x-auto sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:p-9"
          >
            <button
              type="button" aria-label="Schließen" onClick={zu}
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-2xl leading-none text-[rgba(242,237,228,0.6)] transition-colors hover:bg-[rgba(242,237,228,0.1)] hover:text-[var(--paper)]"
            >
              &times;
            </button>
            <span className="eyebrow" style={{ color: 'var(--camel)' }}>Newsletter</span>
            <h2 id="nlpop-t" className="mt-2 font-display text-[1.8rem]">5&nbsp;% auf deine erste Bestellung</h2>
            <p className="mb-5 mt-2.5 text-[0.92rem] text-[rgba(242,237,228,0.72)]">
              Ein bis zwei Mails im Monat. Kein täglicher Werbedruck, Abmeldung mit einem Klick.
              Den Rabattcode zeigen wir dir, sobald du die Anmeldung per E-Mail bestätigt hast.
            </p>
            <NewsletterForm compact buttonLabel="Code sichern" onSuccess={() => setCloseLabel('Schließen')} />
            <button type="button" onClick={zu} className="mx-auto mt-2 block text-[0.85rem] text-[rgba(242,237,228,0.55)] underline underline-offset-2 hover:text-[var(--paper)]">
              {closeLabel}
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
