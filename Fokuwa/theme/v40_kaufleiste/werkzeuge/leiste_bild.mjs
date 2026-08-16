// Bildschirmfoto nach dem Tipp auf die Kaufleiste (Korb, Handy): liegt die Auswahl frei unter dem Kopf?
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await page.evaluateOnNewDocument(() => { try { localStorage.setItem('kkpop-v2-gesehen', '1'); } catch (e) {} });
await page.goto('https://fokuwa.de/products/' + (process.argv[2] || 'katzenkorb-naturgeflecht') + '?preview_theme_id=206970585425', { waitUntil: 'load', timeout: 90000 });
await page.evaluate(() => document.querySelector('#shopify-pc__banner__btn-decline')?.click());
await new Promise((r) => setTimeout(r, 2500));
await page.evaluate(() => { const s = [...document.querySelectorAll('main .shopify-section')]; s[Math.floor(s.length * 0.6)]?.scrollIntoView({ block: 'center' }); });
await new Promise((r) => setTimeout(r, 1500));
await page.evaluate(() => document.querySelector('[data-kk-kl-knopf]').click());
const verlauf = [];
for (const ms of [300, 600, 900, 1200, 1600, 2400]) { await new Promise((r) => setTimeout(r, ms - (verlauf.length ? [300, 600, 900, 1200, 1600, 2400][verlauf.length - 1] : 0))); verlauf.push(ms + ':' + await page.evaluate(() => { const b = [...document.querySelectorAll('.kkbb__farbe, .kkbb__groesse')].find((x) => x.getClientRects().length); const f = b && (b.closest('.kkbb__auswahl') || b.parentElement); return f ? Math.round(f.getBoundingClientRect().top) : 'x'; })); }
console.log('Oberkante der Auswahl nach ms:', verlauf.join('  '));
const kopf = await page.evaluate(() => { const h = document.querySelector('header-component, .header'); const b = h && h.getBoundingClientRect(); return b ? Math.round(b.bottom) : null; });
console.log('Kopf endet bei', kopf, 'px');
await page.screenshot({ path: `leiste_${process.argv[2] || 'korb'}.png` });
await browser.close();
