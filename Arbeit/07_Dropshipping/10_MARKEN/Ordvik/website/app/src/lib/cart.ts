/* Ordvik — Warenkorb-Logik (1:1-Port von cart.js ins React-Redesign)
 *
 * UNVERÄNDERT übernommen (REGELN.md Nr. 1 — die Kaufkette bleibt funktional identisch):
 *  - localStorage-Schlüssel 'ordvik_cart_v1', Positionsform { v, q, c }
 *  - Varianten-IDs, Preise, Farbbilder
 *  - BUNDLE20: 20 % ab 2 Stück derselben Sorte (pro PRODUKT gezählt, farbübergreifend)
 *  - Kassen-Kette: /cart/clear → verkettete /cart/add mit properties[Farbe] → /checkout
 *    (Shopifys kurzer Sammel-Link kann Warenkorb-Eigenschaften NICHT übertragen)
 *  - InitiateCheckout-Signal an Meta/TikTok-Pixel vor dem Sprung
 */

export interface CartItem { v: string; q: number; c: string }
export interface CartProduct { name: string; preis: number; bild: string; url: string }

const SHOP = 'https://ordvik-store.myshopify.com';
const KEY = 'ordvik_cart_v1';

export const PRODUKTE: Record<string, CartProduct> = {
  '54012517089623': { name: 'Organizer-Tasche', preis: 54.95, bild: '/img/organizer-tasche.jpg', url: '/organizer-tasche' },
  '54019063710039': { name: 'Packwürfel-Set', preis: 34.95, bild: '/img/packwuerfel.jpg', url: '/packwuerfel' },
  '54019075735895': { name: 'Kabel-Organizer', preis: 29.95, bild: '/img/kabel-organizer.jpg', url: '/kabel-organizer' },
  '54019084714327': { name: 'Kulturbeutel', preis: 29.95, bild: '/img/kulturbeutel.jpg', url: '/kulturbeutel' },
  '54111718015319': { name: 'Reise-Spender', preis: 24.95, bild: '/img/reise-spender.jpg', url: '/reise-spender' },
};

/* Bild je Farbe — dieselben Pfade wie data-img der Farbfelder auf den PDPs. */
const FARBBILD: Record<string, Record<string, string>> = {
  '54019063710039': {
    'Beige': '/img/packwuerfel.jpg',
    'Rosé': '/img/packwuerfel-rose.jpg',
  },
  '54019084714327': {
    'Grau': '/img/kulturbeutel-grau.jpg',
    'Dunkelblau': '/img/kulturbeutel-dunkelblau.jpg',
    'Schwarz': '/img/kulturbeutel-schwarz.jpg',
  },
  '54019075735895': {
    'Schwarz': '/img/kabel-organizer-schwarz.jpg',
    'Grau': '/img/kabel-organizer-grau.jpg',
    'Blau': '/img/kabel-organizer-blau.jpg',
  },
};

export const bildFuer = (variante: string, farbe: string): string =>
  (FARBBILD[variante] && farbe && FARBBILD[variante][farbe]) || PRODUKTE[variante].bild;

export const euro = (n: number) => n.toFixed(2).replace('.', ',') + ' €';

export function lesen(): CartItem[] {
  try {
    const r = JSON.parse(localStorage.getItem(KEY) || 'null');
    return Array.isArray(r) ? (r as CartItem[]).filter((i) => PRODUKTE[i.v]) : [];
  } catch {
    return [];
  }
}

export function schreiben(items: CartItem[]) {
  try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* ignore */ }
}

export const anzahl = (items: CartItem[]) => items.reduce((s, i) => s + i.q, 0);
export const summe = (items: CartItem[]) => items.reduce((s, i) => s + PRODUKTE[i.v].preis * i.q, 0);

/* BUNDLE20 — 20 % ab 2 Stück DERSELBEN Sorte, gezählt pro Produkt (nicht pro Position). */
export function rabatt(items: CartItem[]): { code: string; betrag: number; text: string } | null {
  const proProdukt: Record<string, number> = {};
  items.forEach((it) => { proProdukt[it.v] = (proProdukt[it.v] || 0) + it.q; });
  let b20 = 0;
  Object.keys(proProdukt).forEach((v) => {
    if (proProdukt[v] >= 2) b20 += PRODUKTE[v].preis * proProdukt[v] * 0.2;
  });
  if (b20 <= 0) return null;
  return { code: 'BUNDLE20', betrag: b20, text: 'Mengenrabatt 20 %' };
}

export function hinzufuegen(items: CartItem[], variante: string, farbe: string, menge: number): CartItem[] {
  if (!PRODUKTE[variante]) return items;
  const n = Number.isFinite(menge) && menge > 0 ? Math.floor(menge) : 1;
  const next = [...items];
  const vorhanden = next.find((i) => i.v === variante && (i.c || '') === (farbe || ''));
  if (vorhanden) vorhanden.q += n;
  else next.push({ v: variante, q: n, c: farbe || '' });
  return next;
}

/* Kette aus /cart/add-Aufrufen (von hinten nach vorne), damit die Farben erhalten
   bleiben; beginnt mit /cart/clear, weil /cart/add DAZULEGT statt ersetzt. */
export function kasseUrl(items: CartItem[]): string | null {
  if (!items.length) return null;
  const r = rabatt(items);
  let ziel = '/checkout' + (r ? '?discount=' + r.code : '');
  for (let i = items.length - 1; i >= 0; i--) {
    const it = items[i];
    let u = '/cart/add?id=' + encodeURIComponent(it.v) + '&quantity=' + it.q;
    if (it.c) u += '&properties%5BFarbe%5D=' + encodeURIComponent(it.c);
    u += '&return_to=' + encodeURIComponent(ziel);
    ziel = u;
  }
  return SHOP + '/cart/clear?return_to=' + encodeURIComponent(ziel);
}

export function zurKasse(items: CartItem[]) {
  const url = kasseUrl(items);
  if (!url) return;
  try { (window as any).fbq?.('track', 'InitiateCheckout'); } catch { /* ignore */ }
  try { (window as any).ttq?.track('InitiateCheckout'); } catch { /* ignore */ }
  window.location.href = url;
}
