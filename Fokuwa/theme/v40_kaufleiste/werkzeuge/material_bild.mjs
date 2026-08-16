// Bildschirmfoto des Material-Abschnitts (Handy oder Desktop) in der Vorschau, dazu die Karten.
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
const [handle, breiteArg] = process.argv.slice(2);
const breite = Number(breiteArg || 390);
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: breite, height: breite > 500 ? 900 : 844, deviceScaleFactor: 2, isMobile: breite < 500, hasTouch: breite < 500 });
await page.evaluateOnNewDocument(() => { try { localStorage.setItem('kkpop-v2-gesehen', '1'); } catch (e) {} });
await page.goto(`https://fokuwa.de/products/${handle}?preview_theme_id=206970585425`, { waitUntil: 'load', timeout: 90000 });
await page.evaluate(() => document.querySelector('#shopify-pc__banner__btn-decline')?.click());
await new Promise((r) => setTimeout(r, 2000));
const info = await page.evaluate(() => {
  const liste = document.querySelector('.kkma__merkmale');
  if (!liste) return { fehlt: true, titel: document.title };
  liste.scrollIntoView({ block: 'center' });
  return { karten: [...liste.querySelectorAll('.kkma__merkmal')].map((k) => { const b = k.getBoundingClientRect(); return `${k.querySelector('strong').innerText} (${Math.round(b.width)}x${Math.round(b.height)})`; }) };
});
await new Promise((r) => setTimeout(r, 3000));
console.log(handle, breite, JSON.stringify(info));
await page.screenshot({ path: `material_${handle.split('-')[0]}_${breite}.png` });
await browser.close();
