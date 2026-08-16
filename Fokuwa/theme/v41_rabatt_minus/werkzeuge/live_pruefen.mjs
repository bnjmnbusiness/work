// Live-Seite (ohne Vorschau) pruefen: aktives Theme und das neue Schild am zweiten Korb.
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
const fehler = [];
page.on('pageerror', (e) => fehler.push(String(e.message).slice(0, 140)));
await page.goto('https://fokuwa.de/products/katzenkorb-naturgeflecht', { waitUntil: 'load', timeout: 90000 });
await new Promise((r) => setTimeout(r, 2500));
const info = await page.evaluate(() => ({
  theme: window.Shopify && Shopify.theme && Shopify.theme.id,
  name: window.Shopify && Shopify.theme && Shopify.theme.name,
  angebot: document.querySelector('.kkbb__zweitkorb-zeile')?.innerText.replace(/\s+/g, ' '),
  schild_sichtbar: !document.querySelector('[data-zweitkorb-rabatt]')?.hidden,
}));
console.log(JSON.stringify(info), 'JS-Fehler:', fehler.length ? fehler : 'keine');
await browser.close();
