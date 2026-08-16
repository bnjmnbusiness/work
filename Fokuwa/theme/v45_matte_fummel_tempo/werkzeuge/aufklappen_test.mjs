// Ablauf des Inhabers: Korb 1, „Zweiter Korb“, „Dritter Korb“, dann Korb 1 und Korb 2 wieder aufklappen („Ändern“).
// Liest danach die Preise jeder Zeile, Angebote und Stand-Zeile; legt in den Warenkorb und vergleicht die Summe.
// Aufruf: node aufklappen_test.mjs <theme> [groesse-korb2-index]
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
const [theme, g2arg, pfadArg] = process.argv.slice(2);
const g2 = g2arg === '-' ? undefined : g2arg;
const pfad = pfadArg || '/products/katzenkorb-naturgeflecht';
const name = pfad.split('/').pop().split('-')[1] || 'seite';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const fehler = [];
page.on('pageerror', (e) => fehler.push(String(e.message).slice(0, 160)));
await page.evaluateOnNewDocument(() => { try { localStorage.setItem('kkpop-v2-gesehen', '1'); } catch (e) {} });
await page.goto(`https://fokuwa.de${pfad}?preview_theme_id=${theme}`, { waitUntil: 'load', timeout: 90000 });
await page.evaluate(() => document.querySelector('#shopify-pc__banner__btn-decline')?.click());
await new Promise((r) => setTimeout(r, 2500));
const w = (ms) => new Promise((r) => setTimeout(r, ms));
const lesen = () => page.evaluate(() => {
  const sichtbar = (el) => el && el.getClientRects().length > 0;
  const t = (el) => (el ? el.innerText.replace(/\s+/g, ' ').trim() : '');
  const panel = [...document.querySelectorAll('.kkbb__auswahl')].find(sichtbar);
  return {
    stand: t([...document.querySelectorAll('[data-stand]')].find(sichtbar)),
    zeilen: panel ? [...panel.querySelectorAll('.kkbb__zeile[data-zeile-nr]')].map((z) => {
      const knoepfe = [...z.querySelectorAll('.kkbb__groesse')].filter(sichtbar);
      return `Korb ${z.dataset.zeileNr}: ` + (knoepfe.length ? knoepfe.map((b) => b.querySelector('[data-groesse-preis]')?.innerText).join(' | ') : '(zu) ' + t(z.querySelector('[data-zeile-summe]')));
    }) : [],
    angebote: [...document.querySelectorAll('.kkbb__zweitkorb')].filter(sichtbar).map(t),
    knopf: t(document.querySelector('form[action*="/cart/add"] button[name="add"]')),
  };
});
console.log('1 Korb:', JSON.stringify(await lesen()));
await page.evaluate(() => document.querySelector('.kkbb [data-zweitkorb]').click());
await w(900);
if (g2 !== undefined) {
  await page.evaluate((i) => document.querySelector('.kkbb__auswahl[data-auswahl="2"] .kkbb__zeile[data-zeile-nr="2"]').querySelectorAll('.kkbb__groesse')[Number(i)].click(), g2);
  await w(800);
}
console.log('2 Körbe:', JSON.stringify(await lesen()));
await page.evaluate(() => document.querySelector('.kkbb [data-drittkorb]').click());
await w(900);
console.log('3 Körbe:', JSON.stringify(await lesen()));
// Korb 1 und Korb 2 wieder aufklappen
for (const nr of [1, 2]) {
  await page.evaluate((nr) => document.querySelector(`.kkbb__auswahl[data-auswahl="3"] .kkbb__zeile[data-zeile-nr="${nr}"] [data-zeile-summe]`)?.click(), nr);
  await w(700);
  console.log(`3 Körbe, Korb ${nr} aufgeklappt:`, JSON.stringify(await lesen()));
}
await page.evaluate(() => document.querySelector('.kkbb__auswahl[data-auswahl="3"]')?.scrollIntoView({ block: 'start' }));
await w(600);
const box = await page.$('.kkbb');
if (box) await box.screenshot({ path: 'aufklappen_' + name + '_' + (g2 || 'std') + '.png' });
await page.evaluate(() => document.querySelector('form[action*="/cart/add"] button[name="add"]').click());
await page.waitForFunction(() => !document.getElementById('cart-drawer').hasAttribute('data-kk-laedt') && document.querySelector('#cart-drawer cart-items-component [name="checkout"]'), { timeout: 20000 }).catch(() => {});
await w(1800);
const korb = await page.evaluate(async () => { const k = await (await fetch('/cart.js')).json(); return { summe: k.total_price, zeilen: k.items.map((i) => `${i.quantity}x ${i.handle} ${i.final_line_price} ${JSON.stringify(i.properties)}`) }; });
const schublade = await page.evaluate(() => [...document.querySelectorAll('#cart-drawer cart-items-component tbody .cart-items__table-row')].map((z) => z.innerText.replace(/\s+/g, ' ').replace(/Menge verringern|Menge erhöhen|Entfernen/g, '').slice(0, 150)));
const sparen = await page.evaluate(() => document.querySelector('#cart-drawer .kkwk__sparen')?.innerText.replace(/\s+/g, ' '));
console.log('Warenkorb:', JSON.stringify(korb), '\nSchublade:', JSON.stringify(schublade, null, 1), '\n', sparen);
await page.screenshot({ path: 'aufklappen_warenkorb_' + name + '_' + (g2 || 'std') + '.png' });
console.log('JS-Fehler:', fehler.length ? fehler : 'keine');
await page.evaluate(async () => { await fetch('/cart/clear.js', { method: 'POST' }); });
await browser.close();
