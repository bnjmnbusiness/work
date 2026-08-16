// Echte Warenkorbzeile nach einem Kaufklick vermessen (Handy), Bildschirmfoto der Schublade.
// Aufruf: node schublade_vermessen.mjs [theme|live] [pfad] [bildname]
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';

const theme = process.argv[2] && process.argv[2] !== 'live' ? process.argv[2] : '';
const pfad = process.argv[3] || '/products/katzenkorb-naturgeflecht';
const bildname = process.argv[4] || 'schublade_echt.png';
const q = theme ? `?preview_theme_id=${theme}` : '';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await page.goto(`https://fokuwa.de/${q}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.evaluate(async () => { try { localStorage.setItem('kkpop-v2-gesehen', '1'); } catch (e) {} document.querySelector('#shopify-pc__banner__btn-decline')?.click(); await fetch('/cart/clear.js', { method: 'POST' }); });
await page.goto(`https://fokuwa.de${pfad}${q}`, { waitUntil: 'load', timeout: 90000 });
await page.evaluate(() => document.querySelector('#shopify-pc__banner__btn-decline')?.click());
await new Promise((r) => setTimeout(r, 2500));
const stufe = Number(process.env.STUFE || 1);
if (stufe > 1) { await page.evaluate((n) => { const r = document.querySelector(`.kkbb__radio[value="${n}"]`); r.click(); }, stufe); await new Promise((r) => setTimeout(r, 800)); }
await page.evaluate(() => document.querySelector('form[action*="/cart/add"] button[name="add"]').click());
await page.waitForFunction(() => document.querySelector('#cart-drawer dialog[open] cart-items-component [name="checkout"]') && !document.getElementById('cart-drawer').hasAttribute('data-kk-laedt'), { timeout: 20000 });
await new Promise((r) => setTimeout(r, 1500));
const mass = await page.evaluate(() => {
  const d = document.querySelector('#cart-drawer dialog');
  const o = d.getBoundingClientRect();
  const r = (sel) => {
    const el = d.querySelector(sel);
    if (!el) return null;
    const b = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return `${Math.round(b.left - o.left)},${Math.round(b.top - o.top)} ${Math.round(b.width)}x${Math.round(b.height)} | ${s.fontSize} ${s.fontWeight} lh ${s.lineHeight} pad ${s.padding} ${s.color}`;
  };
  const felder = ['.kkwk__kopf', 'cart-items-component .kkwk__zeile', 'cart-items-component .cart-drawer__items', 'cart-items-component .cart-items', 'cart-items-component tbody .cart-items__table-row', '.cart-items__media', '.cart-items__media-container', '.cart-items__title', '.kkwk__untertitel', '.cart-items__variants-wrapper', '.cart-items__unit-price-wrapper', '.cart-items__quantity', '.cart-items__price', '.kkwk__zeile-regulaer', '.cart-items__price text-component', '.kkzg, [data-kkzg]', '.cart-drawer__summary', 'cart-items-component .quantity-selector', 'cart-items-component .quantity-minus', 'cart-items-component .quantity-selector input', 'cart-items-component .quantity-plus', 'cart-items-component .cart-items__remove', 'cart-items-component .quantity-minus svg'];
  const aus = {};
  for (const f of felder) aus[f] = r(f);
  const zeile = d.querySelector('cart-items-component tbody .cart-items__table-row');
  aus.zeile_html = zeile ? zeile.outerHTML.replace(/\s+/g, ' ').slice(0, 6000) : '';
  aus.alle_zeilen = [...d.querySelectorAll('cart-items-component tbody .cart-items__table-row')].map((z) => z.querySelector('.cart-items__details').innerText.replace(/\s+/g, ' ') + ' | ' + z.querySelector('.cart-items__price').innerText.replace(/\s+/g, ' ') + ' | ' + (z.querySelector('.cart-items__properties') ? z.querySelector('.cart-items__properties').outerHTML.replace(/\s+/g, ' ') : ''));
  aus.zusagen_html = (d.querySelector('cart-items-component .kkwk__zeile') || {}).outerHTML?.replace(/\s+/g, ' ').slice(0, 900) || '';
  aus.dialog = `${Math.round(o.width)}x${Math.round(o.height)}`;
  return aus;
});
console.log(JSON.stringify(mass, null, 1));
await page.screenshot({ path: bildname });
await page.evaluate(async () => { await fetch('/cart/clear.js', { method: 'POST' }); });
await browser.close();
