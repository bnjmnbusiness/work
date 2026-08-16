// Set-Box am Handy: Ausgangslage, nach „Mehrere Katzen?“, nach drittem Korb. Bildschirmfotos und Texte.
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
const theme = process.argv[2] || '206970585425';
const handle = process.argv[3] || 'katzenkorb-naturgeflecht';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await page.evaluateOnNewDocument(() => { try { localStorage.setItem('kkpop-v2-gesehen', '1'); } catch (e) {} });
await page.goto(`https://fokuwa.de/products/${handle}?preview_theme_id=${theme}`, { waitUntil: 'load', timeout: 90000 });
await page.evaluate(() => document.querySelector('#shopify-pc__banner__btn-decline')?.click());
await new Promise((r) => setTimeout(r, 2500));
const zustand = async (name) => {
  const info = await page.evaluate(() => {
    const box = document.querySelector('.kkbb');
    if (!box) return { fehlt: true };
    const knopf = document.querySelector('form[action*="/cart/add"] button[name="add"]');
    return {
      stufe: document.querySelector('.kkbb__radio:checked')?.value,
      text: box.innerText.replace(/\s+/g, ' ').slice(0, 900),
      knopf: knopf ? knopf.innerText.replace(/\s+/g, ' ') : '',
    };
  });
  console.log(`\n=== ${name}:`, JSON.stringify(info, null, 1));
  const box = await page.$('.kkbb');
  if (box) await box.screenshot({ path: `setbox_${name}.png` });
};
await zustand('1_start');
// Das Angebot „Mehrere Katzen?“ antippen (Element suchen, das den Text traegt)
const geklickt = await page.evaluate(() => {
  const el = [...document.querySelectorAll('.kkbb button, .kkbb label, .kkbb a, .kkbb [role="button"]')].find((e) => /Mehrere Katzen|Zweite/i.test(e.innerText));
  if (!el) return 'nicht gefunden';
  el.click();
  return el.tagName + '.' + String(el.className).slice(0, 60);
});
console.log('\nGeklickt:', geklickt);
await new Promise((r) => setTimeout(r, 1200));
await zustand('2_nach_klick');
const dritt = await page.evaluate(() => { const b = document.querySelector('.kkbb [data-drittkorb]'); if (!b || !b.offsetParent) return 'kein Knopf'; b.click(); return 'geklickt'; });
console.log('Dritter Korb:', dritt);
await new Promise((r) => setTimeout(r, 1200));
await zustand('3_drei');
const schilder = await page.evaluate(() => [...document.querySelectorAll('.kkbb__rabatt')].map((e) => `${e.dataset.zeileRabatt || (e.hasAttribute('data-zweitkorb-rabatt') ? 'angebot2' : 'angebot3')}:${e.hidden ? 'versteckt' : 'sichtbar'}:${e.textContent}`));
console.log('Schilder:', schilder);
const radios = await page.evaluate(() => [...document.querySelectorAll('.kkbb__radio')].map((r) => `${r.value}:${r.checked}:${r.closest('label, .kkbb__stufe')?.innerText.replace(/\s+/g, ' ').slice(0, 80) || ''}`));
console.log('\nStufen:', radios);
await browser.close();
