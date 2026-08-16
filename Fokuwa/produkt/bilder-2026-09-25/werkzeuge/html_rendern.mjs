// Rendert HTML-Seiten (2048 x 2048) zu JPEG. Aufruf: node html_rendern.mjs seite1.html:aus1.jpg [seite2.html:aus2.jpg ...]
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const S = 2048;
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--no-sandbox', '--allow-file-access-from-files'],
});
const page = await browser.newPage();
await page.setViewport({ width: S, height: S, deviceScaleFactor: 1 });
for (const paar of process.argv.slice(2)) {
  const i = paar.lastIndexOf(':');
  const html = path.resolve(paar.slice(0, i));
  const aus = path.resolve(paar.slice(i + 1));
  await page.goto(pathToFileURL(html).href, { waitUntil: 'networkidle0', timeout: 60000 });
  await page.evaluate(async () => { await document.fonts.ready; });
  // Texte, die aus ihrem Kasten laufen oder über den Bildrand ragen, melden
  const probleme = await page.evaluate((S) => {
    const p = [];
    for (const el of document.querySelectorAll('[data-t]')) {
      const r = el.getBoundingClientRect();
      if (r.left < 0 || r.top < 0 || r.right > S || r.bottom > S) p.push('raus: ' + el.textContent.trim());
      if (el.scrollWidth > el.clientWidth + 1) p.push('zu breit: ' + el.textContent.trim());
    }
    return p;
  }, S);
  fs.mkdirSync(path.dirname(aus), { recursive: true });
  await page.screenshot({ path: aus, type: 'jpeg', quality: 90 });
  console.log(path.basename(aus), probleme.length ? probleme.join(' | ') : 'ok');
}
await browser.close();
