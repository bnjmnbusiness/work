// Berechnete Stile zweier Theme-Fassungen vergleichen (z. B. live gegen Vorschau), Element fuer Element.
// Aufruf: MSYS_NO_PATHCONV=1 node stil_vergleich.mjs <pfad> <themeA|live> <themeB> [wurzel-selektor] [breite]
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';

const [pfad, a, b, wurzel = 'main', breiteArg] = process.argv.slice(2);
const breite = Number(breiteArg || 390);
const EIG = ['display', 'position', 'width', 'height', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left',
  'padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'font-size', 'font-weight', 'line-height', 'font-family',
  'color', 'background-color', 'background-image', 'border-top-width', 'border-top-color', 'border-radius', 'grid-template-columns',
  'flex-direction', 'justify-content', 'align-items', 'gap', 'opacity', 'visibility', 'text-align', 'box-shadow', 'transform', 'z-index', 'overflow'];
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });

async function aufnehmen(theme) {
  const page = await browser.newPage();
  await page.setViewport({ width: breite, height: 844, deviceScaleFactor: 2, isMobile: breite < 750, hasTouch: breite < 750 });
  const q = theme && theme !== 'live' ? `${pfad.includes('?') ? '&' : '?'}preview_theme_id=${theme}` : '';
  // Direkt auf die Seite: der Umweg ueber die Startseite loest Shopifys Bot-Pruefung aus (26.09.2026)
  await page.evaluateOnNewDocument(() => { try { localStorage.setItem('kkpop-v2-gesehen', '1'); } catch (e) {} });
  await page.goto(`https://fokuwa.de${pfad}${q}`, { waitUntil: 'load', timeout: 90000 });
  await page.evaluate(() => document.querySelector('#shopify-pc__banner__btn-decline')?.click());
  await new Promise((r) => setTimeout(r, 3500));
  if (process.env.SCHUBLADE) { await page.evaluate(() => document.getElementById('cart-drawer').open()); await new Promise((r) => setTimeout(r, 1500)); }
  if (process.env.ALLE_BILDER) {
    // Alle Bilder vollstaendig laden (spaete und lazy), damit nur der Endzustand verglichen wird
    await page.evaluate(async () => {
      const imgs = [...document.querySelectorAll('img')];
      imgs.forEach((i) => {
        if (i.hasAttribute('data-kk-spaet')) {
          if (i.dataset.srcset) i.setAttribute('srcset', i.dataset.srcset);
          if (i.dataset.src) i.setAttribute('src', i.dataset.src);
          i.removeAttribute('data-kk-spaet');
        }
        i.loading = 'eager';
      });
      await Promise.all(imgs.map((i) => (i.decode ? i.decode().catch(() => {}) : null)));
    });
    await new Promise((r) => setTimeout(r, 800));
  }
  const daten = await page.evaluate((wurzel, EIG) => {
    const w = document.querySelector(wurzel);
    if (!w) return null;
    const alle = [w, ...w.querySelectorAll('*')].filter((el) => !['STYLE', 'SCRIPT', 'LINK', 'NOSCRIPT', 'TEMPLATE'].includes(el.tagName) && (!el.closest('svg') || el.tagName.toLowerCase() === 'svg'));
    const wr = w.getBoundingClientRect();
    return alle.map((el, i) => {
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const o = { i, lauf: !!el.closest('[data-kkbw-lauf]'), tag: el.tagName.toLowerCase(), cls: String(el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className).trim().split(/\s+/).slice(0, 2).join('.'),
        rect: `${Math.round(r.left - wr.left)},${Math.round(r.top - wr.top)} ${Math.round(r.width)}x${Math.round(r.height)}` };
      for (const e of EIG) o[e] = cs.getPropertyValue(e);
      return o;
    });
  }, wurzel, EIG);
  await page.close();
  return daten;
}

const A = await aufnehmen(a);
const B = await aufnehmen(b);
await browser.close();
if (!A || !B) { console.log('Wurzel nicht gefunden', !!A, !!B); process.exit(1); }
console.log(`${pfad} @${breite}px: ${A.length} Elemente (A) / ${B.length} (B)`);
let n = 0;
const m = Math.min(A.length, B.length);
for (let i = 0; i < m; i++) {
  const x = A[i], y = B[i];
  if (x.tag !== y.tag) { console.log(`#${i} Struktur weicht ab: ${x.tag}.${x.cls} / ${y.tag}.${y.cls}`); n++; if (n > 40) break; continue; }
  const diffs = [];
  if (x.rect !== y.rect) diffs.push(`rect ${x.rect} -> ${y.rect}`);
  for (const e of EIG) if (x[e] !== y[e]) diffs.push(`${e}: ${x[e].slice(0, 60)} -> ${y[e].slice(0, 60)}`);
  // Die laufende Bewertungsreihe bewegt sich; ihre Lage haengt nur vom Zeitpunkt ab (OHNE_LAUF=1 blendet sie aus).
  if (diffs.length && process.env.OHNE_LAUF && x.lauf && diffs.every((d) => d.startsWith('rect '))) continue;
  if (diffs.length) { n++; if (n <= 40) console.log(`#${i} ${x.tag}.${x.cls}\n    ` + diffs.join('\n    ')); }
}
console.log(n ? `${n} Elemente mit Abweichung` : 'KEINE Abweichung');
