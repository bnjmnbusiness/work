// Vorschauzeile pruefen: Daten je Produktseite, Bildschirmfoto der Vorschau (langsames Netz haelt sie offen),
// Lage der Vorschauzeile gegen die echte Zeile danach.
// Aufruf: node vorschau_pruefen.mjs [theme] [pfad] [stufe=1] [breite=390]
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';

const theme = process.argv[2] || '206970585425';
const pfad = process.argv[3] || '/products/katzenkorb-naturgeflecht';
const stufe = Number(process.argv[4] || 1);
const breite = Number(process.argv[5] || 390);
const name = pfad.split('/').pop().split('-')[0] + (stufe > 1 ? `_${stufe}` : '') + (breite > 500 ? '_breit' : '');
const q = `?preview_theme_id=${theme}`;
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: breite, height: breite > 500 ? 900 : 844, deviceScaleFactor: 2, isMobile: breite < 500, hasTouch: breite < 500 });
const fehler = [];
page.on('pageerror', (e) => fehler.push(String(e.message).slice(0, 160)));
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') { const t = m.text(); if (/kk|vorschau|cart/i.test(t)) fehler.push('console: ' + t.slice(0, 160)); } });
await page.evaluateOnNewDocument(() => { try { localStorage.setItem('kkpop-v2-gesehen', '1'); } catch (e) {} });
await page.goto(`https://fokuwa.de${pfad}${q}`, { waitUntil: 'load', timeout: 90000 });
await page.evaluate(() => document.querySelector('#shopify-pc__banner__btn-decline')?.click());
await new Promise((r) => setTimeout(r, 3000));
const daten = await page.evaluate(() => {
  const el = document.querySelector('script[data-kk-vorschau-daten]');
  if (!el) return { fehlt: true };
  try {
    const d = JSON.parse(el.textContent);
    const id = document.querySelector('form[action*="/cart/add"] [name="id"]')?.value;
    return { g: d.g, fest: d.fest, bilder: Object.keys(d.b).length, produkte: Object.values(d.p), varianten: Object.keys(d.v).length, gewaehlt: d.v[id], bild_gewaehlt: d.v[id] ? d.b[d.v[id][4]] : null, kb: Math.round(el.textContent.length / 1024 * 10) / 10 };
  } catch (e) { return { kaputt: String(e).slice(0, 200), anfang: el.textContent.slice(0, 300) }; }
});
console.log(name, JSON.stringify(daten));
if (daten.fehlt) { console.log('SEITE', page.url(), await page.title(), await page.evaluate(() => document.body.innerText.slice(0, 300).replace(/s+/g, ' '))); await page.screenshot({ path: 'fehlt.png' }); await browser.close(); process.exit(0); }
if (stufe > 1) { await page.evaluate((n) => document.querySelector(`.kkbb__radio[value="${n}"]`)?.click(), stufe); await new Promise((r) => setTimeout(r, 800)); }
// Langsames Netz: die Antwort braucht lange, die Vorschau bleibt stehen
const cdp = await page.createCDPSession();
await cdp.send('Network.enable');
await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 1500, downloadThroughput: 500000, uploadThroughput: 500000 });
await page.evaluate(() => document.querySelector('form[action*="/cart/add"] button[name="add"]').click());
await new Promise((r) => setTimeout(r, 900));
const lage = () => page.evaluate(() => {
  const d = document.querySelector('#cart-drawer dialog');
  const o = d.getBoundingClientRect();
  const r = (el) => { if (!el) return null; const b = el.getBoundingClientRect(); return [Math.round(b.left - o.left), Math.round(b.top - o.top), Math.round(b.width), Math.round(b.height)]; };
  const vor = d.querySelector('.kkwk__vorschau');
  const echt = d.querySelector('cart-items-component');
  const teil = (wurzel, sel) => r(wurzel && wurzel.querySelector(sel));
  const aus = (w) => w ? { zusagen: teil(w, '.kkwk__zeile'), zeile: teil(w, 'tbody .cart-items__table-row'), bild: teil(w, '.cart-items__media-container'), name: teil(w, '.cart-items__title'), unter: teil(w, '.kkwk__untertitel'), varianten: teil(w, '.cart-items__variants-wrapper'), menge: teil(w, '.quantity-selector'), muell: teil(w, '.cart-items__remove'), preis: teil(w, '.cart-items__price'), zeilen: w.querySelectorAll('tbody .cart-items__table-row').length } : null;
  const kopf = r(d.querySelector('.kkwk__kopf'));
  return { laedt: document.getElementById('cart-drawer').hasAttribute('data-kk-laedt'), mitVorschau: !!d.querySelector('.kkwk__laden[data-kk-mit-vorschau]'), kopf, laden: r(d.querySelector('.kkwk__laden')), vorschau: aus(vor), text: vor ? vor.innerText.replace(/\s+/g, ' ').slice(0, 300) : '' , echt: aus(echt) };
});
const l1 = await lage();
console.log('VORSCHAU', JSON.stringify({ laedt: l1.laedt, mitVorschau: l1.mitVorschau, kopf: l1.kopf, laden: l1.laden, text: l1.text, lage: l1.vorschau }));
await page.screenshot({ path: `vorschau_${name}.png` });
await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
await page.waitForFunction(() => !document.getElementById('cart-drawer').hasAttribute('data-kk-laedt'), { timeout: 30000 }).catch(() => {});
await new Promise((r) => setTimeout(r, 1200));
const l2 = await lage();
console.log('ECHT    ', JSON.stringify({ laedt: l2.laedt, kopf: l2.kopf, lage: l2.echt }));
await page.screenshot({ path: `echt_${name}.png` });
console.log('JS-Fehler:', fehler.length ? fehler : 'keine');
await page.evaluate(async () => { await fetch('/cart/clear.js', { method: 'POST' }); });
await browser.close();
