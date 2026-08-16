// Warenkorb: 2 Koerbe ueber die Set-Box, Schild der Folgezeile lesen, dann beide Zeilen mit dem Minus (Menge 1) entfernen.
// Aufruf: node minus_test.mjs [theme]
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';

const theme = process.argv[2] || '207002435921';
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
const korb = () => page.evaluate(async () => { const k = await (await fetch('/cart.js')).json(); return { stueck: k.item_count, zeilen: k.items.map((i) => `${i.quantity}x ${i.handle} ${JSON.stringify(i.properties)}`) }; });
const zeilen = () => page.evaluate(() => [...document.querySelectorAll('#cart-drawer cart-items-component tbody .cart-items__table-row')].map((z) => {
  const minus = z.querySelector('.quantity-minus');
  return `${z.querySelector('.cart-items__title')?.innerText} | ${(z.querySelector('.cart-items__properties')?.innerText || '').replace(/\s+/g, ' ')} | Minus ${minus ? (minus.disabled ? 'gesperrt' : 'aktiv') : 'fehlt'}`;
}));

await page.evaluate(() => document.querySelector('.kkbb [data-zweitkorb]').click());
await warte(900);
// Vorschau festhalten: kurz nach dem Klick
await page.evaluate(() => document.querySelector('form[action*="/cart/add"] button[name="add"]').click());
await warte(250);
const vorschau = await page.evaluate(() => [...document.querySelectorAll('#cart-drawer .kkwk__laden[data-kk-mit-vorschau] tbody tr')].map((z) => (z.querySelector('.cart-items__properties')?.innerText || '-').replace(/\s+/g, ' ')));
console.log('Vorschau-Schilder:', JSON.stringify(vorschau));
await page.waitForFunction(() => !document.getElementById('cart-drawer').hasAttribute('data-kk-laedt'), { timeout: 20000 }).catch(() => {});
await warte(1500);
console.log('1 Nach dem Kauf:', JSON.stringify(await zeilen()), JSON.stringify(await korb()));
await page.screenshot({ path: 'minus_1_schublade.png' });

// 2. Minus an der unteren Zeile (Folgekorb, Menge 1)
await page.evaluate(() => { const r = [...document.querySelectorAll('#cart-drawer cart-items-component tbody .cart-items__table-row')].pop(); r.querySelector('.quantity-minus').click(); });
await warte(3500);
console.log('2 Minus an Zeile 2:', JSON.stringify(await zeilen()), JSON.stringify(await korb()));

// 3. Minus an der letzten verbliebenen Zeile
await page.evaluate(() => { const r = document.querySelector('#cart-drawer cart-items-component tbody .cart-items__table-row'); r && r.querySelector('.quantity-minus').click(); });
await warte(3500);
const leer = await page.evaluate(() => ({ leer: !!document.querySelector('#cart-drawer [data-cart-drawer-empty], #cart-drawer .cart-drawer--empty'), text: document.querySelector('#cart-drawer dialog')?.innerText.replace(/\s+/g, ' ').slice(0, 60) }));
console.log('3 Minus an Zeile 1:', JSON.stringify(leer), JSON.stringify(await korb()));
await page.screenshot({ path: 'minus_3_leer.png' });
console.log('JS-Fehler:', fehler.length ? fehler : 'keine');
await page.evaluate(async () => { await fetch('/cart/clear.js', { method: 'POST' }); });
await browser.close();
