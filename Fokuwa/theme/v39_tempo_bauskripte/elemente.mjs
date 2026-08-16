// Welche Custom Elements tauchen auf den Seiten auf, auch mit gefuelltem Warenkorb, offenem Menue, offener Suche
// (mit Treffern) und offener Warenkorb-Schublade? Ergebnis: elemente.json {seite: [tags]}.
// Aufruf: node elemente.mjs [theme]
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
import fs from 'node:fs';

const theme = process.argv[2] && process.argv[2] !== 'live' ? process.argv[2] : '';
const q = (p) => `https://fokuwa.de${p}${theme ? (p.includes('?') ? '&' : '?') + 'preview_theme_id=' + theme : ''}`;
const SEITEN = ['/', '/collections/shop', '/products/katzenkorb-naturgeflecht', '/products/instinkt-matte-baumwollseil',
  '/products/instinkt-fummelbrett-holz', '/pages/ueber-uns', '/pages/kontakt', '/cart', '/search?q=korb', '/pages/gewoehnungsanleitung'];
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
const fehler = [];
page.on('pageerror', (e) => fehler.push(page.url().replace(/\?.*/, '') + ': ' + String(e.message).slice(0, 150)));
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await page.goto(q('/'), { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.evaluate(() => { try { localStorage.setItem('kkpop-v2-gesehen', '1'); } catch (e) {} document.querySelector('#shopify-pc__banner__btn-decline')?.click(); });
// Einen Korb in den Warenkorb
await page.evaluate(async () => {
  const p = await (await fetch('/products/katzenkorb-naturgeflecht.js')).json();
  await fetch('/cart/add.js', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: [{ id: p.variants[0].id, quantity: 1 }] }) });
});
const sammeln = () => page.evaluate(() => [...new Set([...document.querySelectorAll('*')].map((e) => e.tagName.toLowerCase()).filter((t) => t.includes('-')))]);
const ergebnis = {};
for (const s of SEITEN) {
  await page.goto(q(s), { waitUntil: 'load', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 1500));
  const tags = new Set(await sammeln());
  // Menue auf
  await page.evaluate(() => { const b = document.querySelector('header-drawer summary, .header__icon--menu, [aria-controls*="menu"], button[aria-label*="Menü"], summary[aria-label*="Menü"]'); b?.click(); });
  await new Promise((r) => setTimeout(r, 800));
  (await sammeln()).forEach((t) => tags.add(t));
  await page.keyboard.press('Escape');
  // Suche mit Treffern
  await page.evaluate(() => { const b = document.querySelector('[href="/search"], button[aria-label*="Such"], .search-action, predictive-search-component button, [data-testid="search-button"]'); b?.click(); });
  await new Promise((r) => setTimeout(r, 800));
  await page.evaluate(() => { const i = document.querySelector('input[type="search"], input[name="q"]'); if (i) { i.focus(); i.value = 'korb'; i.dispatchEvent(new Event('input', { bubbles: true })); } });
  await new Promise((r) => setTimeout(r, 2000));
  (await sammeln()).forEach((t) => tags.add(t));
  await page.keyboard.press('Escape');
  // Warenkorb-Schublade auf
  await page.evaluate(() => { const b = document.querySelector('cart-icon, .header-actions__cart-icon, [aria-label*="Warenkorb"], a[href="/cart"]'); b?.click(); });
  await new Promise((r) => setTimeout(r, 2000));
  (await sammeln()).forEach((t) => tags.add(t));
  await page.keyboard.press('Escape');
  ergebnis[s] = [...tags].sort();
  console.log(s, ergebnis[s].length);
}
fs.writeFileSync(process.env.AUS || 'elemente.json', JSON.stringify(ergebnis, null, 1));
console.log('JS-Fehler:', fehler.length ? fehler : 'keine');
// Warenkorb wieder leeren
await page.evaluate(async () => { await fetch('/cart/clear.js', { method: 'POST' }); });
await browser.close();
