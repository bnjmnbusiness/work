// Wie lange rechnet Shopify an /cart/add.js, je nachdem welche Sektionen mitgerendert werden?
// Im Browser gemessen (Cookies, keine Bot-Sperre), ungedrosselt, Serverzeit = requestStart bis responseStart.
// Aufruf: node servermessung.mjs [theme|live] [runden=3]
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';

const theme = process.argv[2] && process.argv[2] !== 'live' ? process.argv[2] : '';
const runden = Number(process.argv[3] || 3);
const q = theme ? `?preview_theme_id=${theme}` : '';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await page.goto(`https://fokuwa.de/products/katzenkorb-naturgeflecht${q}`, { waitUntil: 'load', timeout: 90000 });
const erg = await page.evaluate(async (runden) => {
  const id = document.querySelector('form[action*="/cart/add"] [name="id"]').value;
  const leeren = () => fetch('/cart/clear.js', { method: 'POST' });
  const server = (url) => {
    const e = performance.getEntriesByType('resource').filter((r) => r.name.includes(url)).pop();
    return e ? Math.round(e.responseStart - e.requestStart) : -1;
  };
  const faelle = { ohne: '', nur_json: 'kk-warenkorb-json', nur_schublade: 'cart-drawer-section', beides: 'cart-drawer-section,kk-warenkorb-json' };
  const aus = {};
  for (let r = 0; r < runden; r++) {
    for (const [name, sek] of Object.entries(faelle)) {
      await leeren();
      const fd = new FormData();
      fd.set('id', id); fd.set('quantity', '1');
      if (sek) fd.set('sections', sek);
      const marke = `/cart/add.js?kk=${name}${r}`;
      const a = performance.now();
      await (await fetch(marke, { method: 'POST', body: fd, headers: { Accept: 'application/javascript', 'X-Requested-With': 'XMLHttpRequest' } })).text();
      (aus[name] = aus[name] || []).push(`${server(marke)}/${Math.round(performance.now() - a)}`);
    }
    // Schublade allein rendern lassen (Korb hat jetzt 1 Artikel)
    const m2 = `/?sections=cart-drawer-section&kk=get${r}`;
    const b = performance.now();
    await (await fetch(m2)).text();
    (aus.get_schublade = aus.get_schublade || []).push(`${server(m2)}/${Math.round(performance.now() - b)}`);
  }
  await leeren();
  return aus;
}, runden);
console.log(`${theme || 'live'}: Serverzeit/Gesamtzeit in ms je Runde`);
for (const [k, v] of Object.entries(erg)) console.log(k.padEnd(15), v.join('  '));
await browser.close();
