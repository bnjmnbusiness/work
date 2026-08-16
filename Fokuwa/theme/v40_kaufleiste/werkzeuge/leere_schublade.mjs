// Leere Schublade (ueber das Symbol geoeffnet) live gegen Vorschau: Kopf, Marke, Schliessen, Inhalt; Bildschirmfotos.
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
for (const [theme, name] of [['live', 'live'], ['206970585425', 'v40']]) {
  for (const breite of [390, 1280]) {
    const page = await browser.newPage();
    await page.setViewport({ width: breite, height: breite > 500 ? 900 : 844, deviceScaleFactor: 2, isMobile: breite < 500, hasTouch: breite < 500 });
    await page.evaluateOnNewDocument(() => { try { localStorage.setItem('kkpop-v2-gesehen', '1'); } catch (e) {} });
    const q = theme === 'live' ? '' : `?preview_theme_id=${theme}`;
    await page.goto(`https://fokuwa.de/products/instinkt-matte-baumwollseil${q}`, { waitUntil: 'load', timeout: 90000 });
    await page.evaluate(() => document.querySelector('#shopify-pc__banner__btn-decline')?.click());
    await new Promise((r) => setTimeout(r, 2500));
    await page.evaluate(() => document.querySelector('.header-actions__cart-icon, [aria-controls="cart-drawer"]')?.click());
    await new Promise((r) => setTimeout(r, 1800));
    const m = await page.evaluate(() => {
      const d = document.querySelector('#cart-drawer dialog');
      if (!d || !d.open) return { offen: false, text: document.body.innerText.slice(0, 80) };
      const o = d.getBoundingClientRect();
      const r = (s) => { const el = d.querySelector(s); if (!el) return null; const b = el.getBoundingClientRect(); return b.width ? `${Math.round(b.left - o.left)},${Math.round(b.top - o.top)} ${Math.round(b.width)}x${Math.round(b.height)}` : 'unsichtbar'; };
      return { offen: true, kopf: r('.kkwk__kopf'), marke: r('.kkwk__marke'), titel_laden: r('.kkwk__titel--laden'), schliessen: r('.theme-drawer__close-button'), leer_titel: r('#cart-drawer-heading'), knopf: r('.cart-items__empty-button'), text: d.innerText.replace(/\s+/g, ' ').slice(0, 120) };
    });
    console.log(name, breite, JSON.stringify(m));
    await page.screenshot({ path: `leer_${name}_${breite}.png` });
    await page.close();
  }
}
await browser.close();
