// Kaufweg in der Vorschau durchspielen (Handy): 3 Koerbe ueber die Set-Box, Zugabe in der Schublade dazulegen,
// eine Zeile entfernen. Prueft Warenkorb-Inhalt, Ladezustand und JS-Fehler. Aufruf: node funktion_test.mjs [theme]
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';

const theme = process.argv[2] || '206970585425';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const fehler = [];
page.on('pageerror', (e) => fehler.push(String(e.message).slice(0, 160)));
await page.evaluateOnNewDocument(() => { try { localStorage.setItem('kkpop-v2-gesehen', '1'); } catch (e) {} });
await page.goto(`https://fokuwa.de/products/katzenkorb-naturgeflecht?preview_theme_id=${theme}`, { waitUntil: 'load', timeout: 90000 });
await page.evaluate(() => document.querySelector('#shopify-pc__banner__btn-decline')?.click());
await new Promise((r) => setTimeout(r, 2500));
const warte = (ms) => new Promise((r) => setTimeout(r, ms));
const korb = () => page.evaluate(async () => { const k = await (await fetch('/cart.js')).json(); return { stueck: k.item_count, summe: k.total_price, zeilen: k.items.map((i) => `${i.quantity}x ${i.handle} ${i.final_line_price}`) }; });
const zustand = () => page.evaluate(() => {
  const d = document.getElementById('cart-drawer');
  return { offen: !!d.querySelector('dialog[open]'), laedt: d.hasAttribute('data-kk-laedt'), fertig: d.hasAttribute('data-kk-fertig'), vorschauAn: d.hasAttribute('data-kk-vorschau-an'),
    zeilen: d.querySelectorAll('cart-items-component tbody .cart-items__table-row').length, kasse: !!d.querySelector('cart-items-component [name="checkout"]') };
});

// 1. Drei Koerbe
await page.evaluate(() => document.querySelector('.kkbb__radio[value="3"]').click());
await warte(800);
await page.evaluate(() => document.querySelector('form[action*="/cart/add"] button[name="add"]').click());
await page.waitForFunction(() => !document.getElementById('cart-drawer').hasAttribute('data-kk-laedt'), { timeout: 20000 }).catch(() => {});
await warte(1500);
console.log('1 Drei Koerbe:', JSON.stringify(await zustand()), JSON.stringify(await korb()));

// 2. Zugabe in der Schublade dazulegen (erste Karte)
const karte = await page.evaluate(() => { const k = document.querySelector('#cart-drawer [data-kkzg-knopf]'); if (!k) return null; const t = k.closest('[data-kkzg]').innerText.replace(/\s+/g, ' ').slice(0, 60); k.click(); return t; });
await warte(3500);
console.log('2 Zugabe', karte, JSON.stringify(await zustand()), JSON.stringify(await korb()));

// 3. Letzte Zeile entfernen
await page.evaluate(() => { const b = [...document.querySelectorAll('#cart-drawer cart-items-component .cart-items__remove')].pop(); b && b.click(); });
await warte(3500);
console.log('3 Entfernt:', JSON.stringify(await zustand()), JSON.stringify(await korb()));

console.log('JS-Fehler:', fehler.length ? fehler : 'keine');
await page.evaluate(async () => { await fetch('/cart/clear.js', { method: 'POST' }); });
await browser.close();
