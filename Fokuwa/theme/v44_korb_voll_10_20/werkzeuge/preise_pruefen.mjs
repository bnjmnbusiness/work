// Alle sichtbaren Preise der Set-Box (Korb) in allen Zustaenden, mit Groessenwechsel in Zeile 2 und 3.
// Aufruf: node preise_pruefen.mjs <theme> [handle] [groesse2-index] [groesse3-index]
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
const [theme, handle = 'katzenkorb-naturgeflecht', g2 = '2', g3 = ''] = process.argv.slice(2);
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const fehler = [];
page.on('pageerror', (e) => fehler.push(String(e.message).slice(0, 160)));
await page.evaluateOnNewDocument(() => { try { localStorage.setItem('kkpop-v2-gesehen', '1'); } catch (e) {} });
await page.goto(`https://fokuwa.de/products/${handle}?preview_theme_id=${theme}`, { waitUntil: 'load', timeout: 90000 });
await page.evaluate(() => document.querySelector('#shopify-pc__banner__btn-decline')?.click());
await new Promise((r) => setTimeout(r, 2500));
const w = (ms) => new Promise((r) => setTimeout(r, ms));
const lesen = (name) => page.evaluate((name) => {
  const sichtbar = (el) => el && el.getClientRects().length > 0;
  const t = (el) => (el ? el.innerText.replace(/\s+/g, ' ').trim() : '');
  const panel = [...document.querySelectorAll('.kkbb__auswahl')].find(sichtbar);
  const zeilen = panel ? [...panel.querySelectorAll('.kkbb__zeile[data-zeile-nr]')].map((z) => {
    const offen = [...z.querySelectorAll('.kkbb__groesse')].filter(sichtbar);
    const gewaehlt = z.querySelector('.kkbb__groesse[aria-pressed="true"]');
    return `Zeile ${z.dataset.zeileNr}: ${offen.length ? offen.map((b) => t(b).replace(/ Ø.*?cm/, '')).join(' | ') + (gewaehlt ? '  (gewählt: ' + t(gewaehlt).split(' ')[0] + ' ' + t(gewaehlt).split(' ')[1] + ')' : '') : t(z.querySelector('[data-zeile-summe]'))}`;
  }) : [];
  const angebote = [...document.querySelectorAll('.kkbb__zweitkorb')].filter(sichtbar).map(t);
  return { name, stand: t([...document.querySelectorAll('[data-stand]')].find(sichtbar)), zeilen, angebote, knopf: t(document.querySelector('form[action*="/cart/add"] button[name="add"]')), gross: t(document.querySelector('.kkkopf__jetzt')), alt: t(document.querySelector('.kkkopf__alt')) };
}, name);
console.log(JSON.stringify(await lesen('1 Korb'), null, 1));
await page.evaluate(() => document.querySelector('.kkbb [data-zweitkorb]').click());
await w(900);
console.log(JSON.stringify(await lesen('2 Körbe, Zeile 2 Standard'), null, 1));
await page.evaluate((i) => { const z = document.querySelector('.kkbb__auswahl[data-auswahl="2"] .kkbb__zeile[data-zeile-nr="2"]'); z.querySelectorAll('.kkbb__groesse')[Number(i)].click(); }, g2);
await w(900);
console.log(JSON.stringify(await lesen('2 Körbe, Zeile 2 Größe ' + g2), null, 1));
if (process.env.BILD) { const b = await page.$('.kkbb'); if (b) await b.screenshot({ path: process.env.BILD }); }
await page.evaluate(() => { const b = document.querySelector('.kkbb [data-drittkorb]'); b && b.click(); });
await w(900);
console.log(JSON.stringify(await lesen('3 Körbe'), null, 1));
if (g3 !== '') {
  await page.evaluate((i) => { const z = document.querySelector('.kkbb__auswahl[data-auswahl="3"] .kkbb__zeile[data-zeile-nr="3"]'); z.querySelectorAll('.kkbb__groesse')[Number(i)].click(); }, g3);
  await w(900);
  console.log(JSON.stringify(await lesen('3 Körbe, Zeile 3 Größe ' + g3), null, 1));
}
console.log('JS-Fehler:', fehler.length ? fehler : 'keine');
await browser.close();
