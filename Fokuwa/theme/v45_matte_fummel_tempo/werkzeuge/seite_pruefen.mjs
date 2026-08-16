import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 900 });
const r = await page.goto('https://fokuwa.de/products/katzenkorb-naturgeflecht?preview_theme_id=206970585425', { waitUntil: 'load', timeout: 90000 });
console.log(r.status(), await page.title(), await page.evaluate(() => [!!document.querySelector('script[data-kk-vorschau-daten]'), !!document.querySelector('form[action*="/cart/add"] button[name="add"]'), document.body.innerText.slice(0, 120).replace(/\s+/g, ' ')]));
await browser.close();
