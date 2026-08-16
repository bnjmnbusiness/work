// Genaue Zeitlinie eines Kaufklicks (1 Stueck, Hauptknopf, leerer Warenkorb) am Handy.
// Haengt sich vor dem Laden in Browser-Funktionen (View Transition, DOMParser, showModal, getAnimations,
// JSON.parse, fetch) und schreibt mit, wann was passiert und wie lange es dauert.
// Aufruf: node kaufklick_zeitlinie.mjs [theme|live] [pfad] [drossel=4]
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';

const theme = process.argv[2] && process.argv[2] !== 'live' ? process.argv[2] : '';
const pfad = process.argv[3] || '/products/katzenkorb-naturgeflecht';
const drossel = Number(process.argv[4] || 4);
const q = theme ? `?preview_theme_id=${theme}` : '';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
// Keine gefaelschte Android-Kennung: sie loest Shopifys Bot-Pruefung aus (26.09.2026)
const cdp = await page.createCDPSession();
await page.evaluateOnNewDocument(() => { try { localStorage.setItem('kkpop-v2-gesehen', '1'); } catch (e) {} });
const fehler = [];
page.on('pageerror', (e) => fehler.push(String(e.message).slice(0, 160)));
await page.evaluateOnNewDocument(() => {
  window.__kz = { t0: 0, log: [] };
  const L = (s) => { if (window.__kz.t0) window.__kz.log.push(`${String(Math.round(performance.now() - window.__kz.t0)).padStart(5)}  ${s}`); };
  window.__kzL = L;
  const vt = document.startViewTransition;
  if (vt) document.startViewTransition = function (cb) {
    L('ViewTransition gestartet');
    const t = vt.call(document, () => { L('ViewTransition: Umbau startet'); const r = cb && cb(); L('ViewTransition: Umbau-Aufruf zurueck'); return r; });
    t.ready.then(() => L('ViewTransition: Animation laeuft'), () => L('ViewTransition: abgebrochen'));
    t.finished.then(() => L('ViewTransition: fertig'));
    return t;
  };
  const pfs = DOMParser.prototype.parseFromString;
  DOMParser.prototype.parseFromString = function (s, t) {
    const a = performance.now(); const r = pfs.call(this, s, t);
    L(`DOMParser ${Math.round(performance.now() - a)} ms fuer ${Math.round(String(s).length / 1024)} KB`); return r;
  };
  const sm = HTMLDialogElement.prototype.showModal;
  HTMLDialogElement.prototype.showModal = function () { const a = performance.now(); const r = sm.call(this); L(`showModal ${Math.round(performance.now() - a)} ms`); return r; };
  const ga = Element.prototype.getAnimations;
  Element.prototype.getAnimations = function (o) {
    const a = performance.now(); const r = ga.call(this, o); const d = performance.now() - a;
    if (d > 4) L(`getAnimations ${Math.round(d)} ms an ${this.tagName.toLowerCase()}.${String(this.className).split(' ')[0].slice(0, 30)}`); return r;
  };
  const jp = JSON.parse;
  JSON.parse = function (s, r) { const a = performance.now(); const x = jp.call(this, s, r); const d = performance.now() - a; if (d > 3) L(`JSON.parse ${Math.round(d)} ms fuer ${Math.round(String(s).length / 1024)} KB`); return x; };
  const of = window.fetch;
  window.fetch = function (u, o) {
    const kurz = String((u && u.url) || u).replace(location.origin, '').split('?')[0];
    L(`fetch los ${kurz}`);
    return of.call(this, u, o).then((res) => { L(`fetch Kopf da ${kurz} (${res.status})`); return res; });
  };
  const rj = Response.prototype.json;
  Response.prototype.json = function () { const u = this.url.replace(location.origin, '').split('?')[0]; return rj.call(this).then((x) => { L(`Antwort gelesen ${u}`); return x; }); };
});
if (drossel > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: drossel });
await cdp.send('Network.enable');
await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 80, downloadThroughput: (12 * 1024 * 1024) / 8, uploadThroughput: (4 * 1024 * 1024) / 8 });
await page.goto(`https://fokuwa.de${pfad}${q}`, { waitUntil: 'load', timeout: 90000 });
await page.evaluate(() => document.querySelector('#shopify-pc__banner__btn-decline')?.click());
await new Promise((r) => setTimeout(r, 6000));
await page.evaluate(() => {
  const L = window.__kzL;
  const d = document.getElementById('cart-drawer');
  const gesehen = {};
  const einmal = (n, s) => { if (!gesehen[n]) { gesehen[n] = 1; L(s); } };
  let letzter = 0;
  const bild = () => {
    const t = performance.now();
    if (window.__kz.t0) {
      if (letzter && t - letzter > 60) L(`(Bild haengt ${Math.round(t - letzter)} ms)`);
      if (document.querySelector('#cart-drawer dialog[open]')) einmal('offen', 'SCHUBLADE OFFEN');
      if (d && d.hasAttribute('data-kk-laedt')) einmal('laedt', 'Ladehinweis an');
      if (gesehen.laedt && d && !d.hasAttribute('data-kk-laedt')) einmal('laedtaus', 'Ladehinweis aus');
      if (document.querySelector('#cart-drawer .kkwk__laden[data-kk-mit-vorschau] tbody tr')) einmal('vorschau', 'VORSCHAUZEILE sichtbar');
      if (d && d.hasAttribute('data-kk-fertig')) einmal('fertig', 'Ueberblendung startet');
      if (document.querySelector('#cart-drawer cart-items-component tbody .cart-items__table-row')) einmal('zeile', 'ECHTE ZEILE im DOM');
      if (document.querySelector('#cart-drawer dialog[open] cart-items-component [name="checkout"]')) einmal('kasse', 'KASSENKNOPF im DOM');
    }
    letzter = t;
    if (performance.now() - (window.__kz.t0 || performance.now()) < 4000) requestAnimationFrame(bild);
  };
  requestAnimationFrame(bild);
  try {
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (window.__kz.t0 && e.startTime > window.__kz.t0) L(`[lange Aufgabe ${Math.round(e.startTime - window.__kz.t0)} bis ${Math.round(e.startTime + e.duration - window.__kz.t0)}]`); }).observe({ type: 'longtask', buffered: false });
  } catch (e) {}
});
const hatKnopf = await page.evaluate(() => !!document.querySelector('form[action*="/cart/add"] button[name="add"]'));
if (!hatKnopf) {
  console.log('KEIN KAUFKNOPF', page.url(), await page.title(), await page.evaluate(() => document.body.innerText.slice(0, 400).replace(/\s+/g, ' ')));
  await page.screenshot({ path: 'kein_knopf.png' });
  await browser.close();
  process.exit(1);
}
await page.evaluate(() => document.querySelector('form[action*="/cart/add"] button[name="add"]').scrollIntoView({ block: 'center' }));
await new Promise((r) => setTimeout(r, 800));
await page.evaluate(() => {
  const k = document.querySelector('form[action*="/cart/add"] button[name="add"]');
  window.__kz.t0 = performance.now();
  window.__kzL('KLICK');
  k.click();
});
await new Promise((r) => setTimeout(r, 4200));
const erg = await page.evaluate(() => {
  const t0 = window.__kz.t0;
  const add = performance.getEntriesByType('resource').find((r) => r.name.includes('/cart/add') && r.startTime >= t0 - 5);
  const netz = add ? `add.js: los ${Math.round(add.startTime - t0)}, Anfrage raus ${Math.round(add.requestStart - t0)}, erstes Byte ${Math.round(add.responseStart - t0)} (Server ${Math.round(add.responseStart - add.requestStart)} ms), fertig ${Math.round(add.responseEnd - t0)}, ${Math.round((add.encodedBodySize || 0) / 1024)} KB komprimiert` : 'add.js nicht gefunden';
  return { log: window.__kz.log, netz };
});
const korb = await page.evaluate(async () => { try { return (await (await fetch('/cart.js')).json()).item_count; } catch (e) { return 'unbekannt (Bot-Pruefung)'; } });
console.log(`${theme || 'live'} ${pfad} Drossel ${drossel}x`);
console.log(erg.netz);
console.log(erg.log.join('\n'));
console.log('Artikel im Korb:', korb, '| JS-Fehler:', fehler.length ? fehler : 'keine');
await page.evaluate(async () => { try { await fetch('/cart/clear.js', { method: 'POST' }); } catch (e) {} });
await browser.close();
