// Warenkorb mit Prozentrabatt ansehen: n Stueck ueber die Set-Box (Stufe n), Zeilen, Rabattzeilen, Summe, Bildschirmfoto.
// Aufruf: node prozent_warenkorb.mjs <theme|live> <handle> <stufe> <bildname>
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
const [themeArg, handle, stufeArg, bild] = process.argv.slice(2);
const q = themeArg && themeArg !== 'live' ? `?preview_theme_id=${themeArg}` : '';
const stufe = Number(stufeArg || 2);
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const fehler = [];
page.on('pageerror', (e) => fehler.push(String(e.message).slice(0, 160)));
await page.evaluateOnNewDocument(() => { try { localStorage.setItem('kkpop-v2-gesehen', '1'); } catch (e) {} });
await page.goto(`https://fokuwa.de/products/${handle}${q}`, { waitUntil: 'load', timeout: 90000 });
await page.evaluate(() => document.querySelector('#shopify-pc__banner__btn-decline')?.click());
await new Promise((r) => setTimeout(r, 2500));
const w = (ms) => new Promise((r) => setTimeout(r, ms));
if (stufe >= 2) { await page.evaluate(() => (document.querySelector('.kkbb [data-zweitkorb]') || document.querySelector('.kkbb__radio[value="2"]')).click()); await w(900); }
if (process.env.ZWEI_GROSS) { await page.evaluate(() => { const z = document.querySelector('.kkbb__auswahl[data-auswahl="2"] .kkbb__zeile[data-zeile-nr="2"]'); z.querySelectorAll('.kkbb__groesse')[2].click(); }); await w(900); }
if (stufe >= 3) { await page.evaluate(() => { const b = document.querySelector('.kkbb [data-drittkorb]'); if (b && b.offsetParent) b.click(); else document.querySelector('.kkbb__radio[value="3"]').click(); }); await w(900); }
if (process.env.GEMISCHT) { await page.evaluate(() => { const z = document.querySelector('.kkbb__auswahl[data-auswahl="2"] .kkbb__zeile[data-zeile-nr="2"]'); const g = z && z.querySelectorAll('.kkbb__groesse')[2]; g && g.click(); }); await w(900); }
const seite = await page.evaluate(() => ({ stand: document.querySelector('.kkbb__auswahl:not([hidden]) [data-stand]')?.innerText, knopf: document.querySelector('form[action*="/cart/add"] button[name="add"]')?.innerText.replace(/\s+/g, ' ') }));
await page.evaluate(() => document.querySelector('form[action*="/cart/add"] button[name="add"]').click());
await page.waitForFunction(() => !document.getElementById('cart-drawer').hasAttribute('data-kk-laedt') && document.querySelector('#cart-drawer cart-items-component [name="checkout"]'), { timeout: 20000 }).catch(() => {});
await w(1800);
const korb = await page.evaluate(async () => { const k = await (await fetch('/cart.js')).json(); return { summe: k.total_price, rabatte: k.cart_level_discount_applications?.length, zeilen: k.items.map((i) => `${i.quantity}x ${i.handle} ${i.final_line_price}/${i.original_line_price} ${i.line_level_discount_allocations.map((a) => a.discount_application.title + ' -' + a.amount).join(',')}`) }; });
const schublade = await page.evaluate(() => [...document.querySelectorAll('#cart-drawer cart-items-component tbody .cart-items__table-row')].map((z) => z.querySelector('.cart-items__details').innerText.replace(/\s+/g, ' ') + ' | ' + z.querySelector('.cart-items__price').innerText.replace(/\s+/g, ' ')));
const summe = await page.evaluate(() => document.querySelector('#cart-drawer .cart-drawer__summary')?.innerText.replace(/\s+/g, ' ').slice(0, 200));
console.log(JSON.stringify({ seite, korb, schublade, summe }, null, 1));
await page.screenshot({ path: bild || 'prozent.png' });
console.log('JS-Fehler:', fehler.length ? fehler : 'keine');
await page.evaluate(async () => { await fetch('/cart/clear.js', { method: 'POST' }); });
await browser.close();
