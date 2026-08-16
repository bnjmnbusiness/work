// Kaufleiste am Handy: runterscrollen, Leistenknopf druecken. Mit Farb-/Groessenwahl muss die Seite zur Auswahl
// hochscrollen und der Korb leer bleiben; ohne Wahl (Fummelbrett) muss der Artikel direkt in den Korb.
// Aufruf: node kaufleiste_test.mjs [theme|live]
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';

const theme = process.argv[2] && process.argv[2] !== 'live' ? process.argv[2] : '';
const q = theme ? `?preview_theme_id=${theme}` : '';
const pfade = ['/products/katzenkorb-naturgeflecht', '/products/instinkt-matte-baumwollseil', '/products/instinkt-fummelbrett-holz'];
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await page.setUserAgent('Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0 Mobile Safari/537.36');
const fehler = [];
page.on('pageerror', (e) => fehler.push(String(e.message).slice(0, 140)));
await page.goto(`https://fokuwa.de/${q}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.evaluate(() => { try { localStorage.setItem('kkpop-v2-gesehen', '1'); } catch (e) {} document.querySelector('#shopify-pc__banner__btn-decline')?.click(); });
const warte = (ms) => new Promise((r) => setTimeout(r, ms));
for (const pfad of pfade) {
  await page.goto(`https://fokuwa.de${pfad}${q}`, { waitUntil: 'load', timeout: 90000 });
  await page.evaluate(() => document.querySelector('#shopify-pc__banner__btn-decline')?.click());
  await warte(2500);
  await page.evaluate(() => {
    const s = [...document.querySelectorAll('main .shopify-section')];
    s[Math.floor(s.length * 0.6)]?.scrollIntoView({ block: 'center' });
  });
  await warte(1500);
  const vorher = await page.evaluate(async () => ({
    leiste_sichtbar: !document.querySelector('[data-kkp-leiste]')?.hidden,
    korb: (await (await fetch('/cart.js')).json()).item_count,
  }));
  await page.evaluate(() => document.querySelector('[data-kk-kl-knopf]')?.click());
  await warte(1800);
  const mitte = await page.evaluate(() => {
    const b = [...document.querySelectorAll('.kkbb__farbe, .kkbb__groesse')].filter((x) => x.getClientRects().length);
    const f = b[0] ? (b[0].closest('.kkbb__auswahl') || b[0].parentElement) : null;
    return {
      wahlknoepfe: b.length,
      auswahl_oben_px: f ? Math.round(f.getBoundingClientRect().top) : null,
      rahmen: f ? getComputedStyle(f).outlineColor : null,
      fokus: document.activeElement?.className?.toString().slice(0, 40) || '',
    };
  });
  await warte(2000);
  const nachher = await page.evaluate(async () => ({
    korb: (await (await fetch('/cart.js')).json()).item_count,
    schublade_offen: !!document.querySelector('#cart-drawer dialog[open], cart-drawer-component dialog[open]'),
    rahmen_weg: (() => { const b = [...document.querySelectorAll('.kkbb__farbe, .kkbb__groesse')].filter((x) => x.getClientRects().length); const f = b[0] ? (b[0].closest('.kkbb__auswahl') || b[0].parentElement) : null; return f ? f.style.outline === '' : true; })(),
  }));
  console.log(JSON.stringify({ pfad, ...vorher, ...mitte, korb_danach: nachher.korb, schublade_offen: nachher.schublade_offen, rahmen_weg: nachher.rahmen_weg }));
  if (nachher.korb) await page.evaluate(async () => { await fetch('/cart/clear.js', { method: 'POST' }); });
}
console.log('JS-Fehler:', fehler.length ? fehler : 'keine');
await browser.close();
