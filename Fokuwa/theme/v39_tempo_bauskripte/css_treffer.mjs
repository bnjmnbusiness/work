// Trifft irgendein Selektor der Kandidaten (css_kandidaten.json) auf irgendeiner Seite in irgendeinem Zustand ein
// Element? Zustaende: geladen, Menue offen, Suche mit Treffern, Schublade mit Artikel, Newsletter-Fenster; Handy und
// Desktop. Ergebnis: css_treffer.json {datei: [getroffene Selektoren]}. Aufruf: node css_treffer.mjs [theme]
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
import fs from 'node:fs';

const theme = process.argv[2] && process.argv[2] !== 'live' ? process.argv[2] : '';
const q = (p) => `https://fokuwa.de${p}${theme ? (p.includes('?') ? '&' : '?') + 'preview_theme_id=' + theme : ''}`;
const kand = JSON.parse(fs.readFileSync('css_kandidaten.json', 'utf8'));
const SEITEN = ['/', '/collections/shop', '/collections/all', '/products/katzenkorb-naturgeflecht', '/products/instinkt-matte-baumwollseil',
  '/products/instinkt-fummelbrett-holz', '/pages/ueber-uns', '/pages/kontakt', '/pages/widerruf', '/pages/gewoehnungsanleitung',
  '/cart', '/search?q=korb', '/blogs/news', '/policies/refund-policy', '/404-gibt-es-nicht'];
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const treffer = {};
const ungueltig = new Set();
const pruefen = async (page) => {
  const erg = await page.evaluate((kand) => {
    const t = {}; const bad = [];
    for (const [datei, v] of Object.entries(kand)) {
      for (const s of v.selektoren) {
        try { if (document.querySelector(s)) (t[datei] = t[datei] || []).push(s); } catch (e) { bad.push(s); }
      }
    }
    return { t, bad };
  }, kand);
  for (const [d, liste] of Object.entries(erg.t)) { treffer[d] = treffer[d] || new Set(); liste.forEach((s) => treffer[d].add(s)); }
  erg.bad.forEach((s) => ungueltig.add(s));
};
for (const breite of [390, 1280]) {
  const page = await browser.newPage();
  await page.setViewport({ width: breite, height: 844, deviceScaleFactor: 1, isMobile: breite < 750, hasTouch: breite < 750 });
  await page.goto(q('/'), { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.evaluate(async () => {
    try { localStorage.setItem('kkpop-v2-gesehen', '1'); } catch (e) {}
    document.querySelector('#shopify-pc__banner__btn-decline')?.click();
    const p = await (await fetch('/products/katzenkorb-naturgeflecht.js')).json();
    await fetch('/cart/add.js', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: [{ id: p.variants[0].id, quantity: 1 }] }) });
  });
  for (const s of SEITEN) {
    try { await page.goto(q(s), { waitUntil: 'load', timeout: 60000 }); } catch (e) { continue; }
    await new Promise((r) => setTimeout(r, 1200));
    await pruefen(page);
    await page.evaluate(() => { document.querySelector('header-drawer summary, .header__icon--menu, summary[aria-label*="Menü"], button[aria-label*="Menü"]')?.click(); });
    await new Promise((r) => setTimeout(r, 600));
    await pruefen(page);
    await page.keyboard.press('Escape');
    await page.evaluate(() => { document.querySelector('[href="/search"], button[aria-label*="Such"], predictive-search-component button, search-button button, search-button')?.click(); });
    await new Promise((r) => setTimeout(r, 600));
    await page.evaluate(() => { const i = document.querySelector('input[type="search"], input[name="q"]'); if (i) { i.focus(); i.value = 'korb'; i.dispatchEvent(new Event('input', { bubbles: true })); } });
    await new Promise((r) => setTimeout(r, 1800));
    await pruefen(page);
    await page.keyboard.press('Escape');
    await page.evaluate(() => { document.querySelector('cart-icon, .header-actions__cart-icon, [aria-label*="Warenkorb"], a[href="/cart"]')?.click(); });
    await new Promise((r) => setTimeout(r, 1800));
    await pruefen(page);
    await page.keyboard.press('Escape');
    // Newsletter-Fenster, falls vorhanden
    await page.evaluate(() => { const m = document.querySelector('email-capture-modal, dialog[id*="email"], [data-email-capture]'); if (m && m.showModal) try { m.showModal(); } catch (e) {} if (m && m.open === false) m.open = true; });
    await new Promise((r) => setTimeout(r, 300));
    await pruefen(page);
  }
  await page.evaluate(async () => { await fetch('/cart/clear.js', { method: 'POST' }); });
  await page.close();
}
await browser.close();
const aus = {};
for (const [d, s] of Object.entries(treffer)) aus[d] = [...s];
fs.writeFileSync('css_treffer.json', JSON.stringify({ treffer: aus, ungueltig: [...ungueltig] }, null, 1));
const frei = Object.keys(kand).filter((d) => !aus[d]);
console.log('Dateien mit Treffern:', Object.keys(aus).length, '| ohne jeden Treffer:', frei.length, '=', frei.reduce((a, d) => a + kand[d].bytes, 0) >> 10, 'KB');
for (const [d, s] of Object.entries(aus)) console.log('  BLEIBT', d, s.slice(0, 4));
console.log('Ungueltige Selektoren (bleiben vorsichtshalber):', [...ungueltig].slice(0, 10));
