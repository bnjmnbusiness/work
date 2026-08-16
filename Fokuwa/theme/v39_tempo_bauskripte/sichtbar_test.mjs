// Sieht man je einen leeren Platzhalter? An jeder Scrollposition 600 ms warten, dann alle Bilder zaehlen, die im
// Bildschirm liegen (waagerecht und senkrecht) und noch Platzhalter sind. Zusaetzlich die laufende Reihe 6 s beobachten
// und den Knopf „Mehr anzeigen“ druecken. Aufruf: node sichtbar_test.mjs <theme>
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';

const theme = process.argv[2] && process.argv[2] !== 'live' ? process.argv[2] : '';
const q = (p) => `https://fokuwa.de${p}${theme ? (p.includes('?') ? '&' : '?') + 'preview_theme_id=' + theme : ''}`;
const SEITEN = ['/', '/products/katzenkorb-naturgeflecht', '/products/instinkt-matte-baumwollseil', '/products/instinkt-fummelbrett-holz', '/pages/ueber-uns', '/collections/shop'];
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const leerImBild = () => [...document.querySelectorAll('img')].filter((b) => {
  if (!(b.hasAttribute('data-kk-spaet') || (b.src || '').startsWith('data:image/svg'))) return false;
  if (b.hasAttribute('data-kk-hover')) return false;
  const r = b.getBoundingClientRect();
  if (r.width < 2 || r.height < 2) return false;
  const cs = getComputedStyle(b);
  if (cs.visibility === 'hidden' || cs.opacity === '0') return false;
  return r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
}).map((b) => (b.dataset.src || b.src).split('/').pop().slice(0, 50));
for (const s of SEITEN) {
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await page.goto(q(s), { waitUntil: 'load', timeout: 60000 });
  await page.evaluate(() => { try { localStorage.setItem('kkpop-v2-gesehen', '1'); } catch (e) {} document.querySelector('#shopify-pc__banner__btn-decline')?.click(); });
  await new Promise((r) => setTimeout(r, 800));
  const funde = new Set();
  const hoehe = await page.evaluate(() => Math.max(document.documentElement.scrollHeight, document.querySelector('.page-wrapper')?.scrollHeight || 0));
  for (let y = 0; y < hoehe; y += 420) {
    await page.evaluate((y) => { const w = document.querySelector('.page-wrapper'); if (w && w.scrollHeight > innerHeight + 50) w.scrollTop = y; window.scrollTo(0, y); }, y);
    await new Promise((r) => setTimeout(r, 600));
    (await page.evaluate(leerImBild)).forEach((n) => funde.add(`y=${y}: ${n}`));
  }
  // Laufende Reihe beobachten
  const reihe = await page.evaluate(async (leer) => {
    const l = document.querySelector('[data-kkbw-lauf]');
    if (!l) return 'keine Reihe';
    l.scrollIntoView({ block: 'center' });
    const f = new Function('return (' + leer + ')()');
    const gefunden = new Set();
    for (let i = 0; i < 12; i++) { await new Promise((r) => setTimeout(r, 500)); f().forEach((n) => gefunden.add(n)); }
    return [...gefunden];
  }, leerImBild.toString());
  // „Mehr anzeigen“ aufklappen
  const mehr = await page.evaluate(async (leer) => {
    const k = document.querySelector('[data-kkbw-mehr]');
    if (!k) return 'kein Knopf';
    const raster = k.closest('[data-kkbw]').querySelector('[data-kkbw-raster]');
    k.click();
    await new Promise((r) => setTimeout(r, 300));
    raster.scrollIntoView({ block: 'start' });
    const f = new Function('return (' + leer + ')()');
    await new Promise((r) => setTimeout(r, 900));
    return f();
  }, leerImBild.toString());
  console.log(`${s}: leere Bilder beim Scrollen ${funde.size}${funde.size ? ' ' + [...funde].slice(0, 6).join(' | ') : ''} | Reihe: ${Array.isArray(reihe) ? reihe.length + ' leer' : reihe} | Mehr anzeigen: ${Array.isArray(mehr) ? mehr.length + ' leer' : mehr}`);
  await page.close();
}
await browser.close();
