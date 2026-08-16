// Normales Bundle (Fummelbrett, v45): drei Karten lesen, jede Stufe waehlen, Kopfpreis und Knopf lesen,
// fuer 2 und 3 in den Warenkorb legen und die Summe gegen die Karte halten. Aufruf: node bundle_test.mjs <theme|live>
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
const theme = process.argv[2] && process.argv[2] !== 'live' ? process.argv[2] : '';
const pfad = process.argv[3] || '/products/instinkt-fummelbrett-holz';
const url = `https://fokuwa.de${pfad}${theme ? `?preview_theme_id=${theme}` : ''}`;
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const fehler = [];
page.on('pageerror', (e) => fehler.push(String(e.message).slice(0, 160)));
await page.evaluateOnNewDocument(() => { try { localStorage.setItem('kkpop-v2-gesehen', '1'); } catch (e) {} });
await page.goto(url, { waitUntil: 'load', timeout: 90000 });
await page.evaluate(() => document.querySelector('#shopify-pc__banner__btn-decline')?.click());
const w = (ms) => new Promise((r) => setTimeout(r, ms));
await w(2500);
const lesen = () => page.evaluate(() => {
  const t = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');
  const karten = [...document.querySelectorAll('.kkbb__stufe')].map((s) => ({
    n: s.querySelector('.kkbb__radio')?.value,
    an: s.querySelector('.kkbb__radio')?.checked,
    titel: t(s.querySelector('.kkbb__titel')),
    unter: t(s.querySelector('.kkbb__unter')),
    summe: t(s.querySelector('[data-summe]')),
    gesamt: s.querySelector('[data-summe]')?.dataset.gesamt,
    statt: t(s.querySelector('[data-voll]')),
    pille: t(s.querySelector('[data-sparen]')),
    set: !!s.querySelector('.kkbb__set'),
  }));
  const kopf = {
    preis: t(document.querySelector('.st_pi-price')),
    statt: document.querySelector('.st_pi-compare')?.hidden ? '(versteckt)' : t(document.querySelector('.st_pi-compare')),
    pille: document.querySelector('[data-kkp-vorteil]') ? (document.querySelector('[data-kkp-vorteil]').hidden ? '(versteckt)' : t(document.querySelector('[data-kkp-vorteil]'))) : '(keine)',
  };
  const knopf = t(document.querySelector('form[action*="/cart/add"] button[name="add"]'));
  const leiste = t(document.querySelector('[data-kk-leistenpreis]'));
  const wrap = document.querySelector('buybox-ladder');
  return { karten, kopf, knopf, leiste, modus: { upsell: wrap?.dataset.upsell || '', jubi: wrap?.dataset.jubi || '', p2: wrap?.dataset.p2, p3: wrap?.dataset.p3 } };
});
const start = await lesen();
console.log('Modus', JSON.stringify(start.modus));
for (const k of start.karten) console.log('Karte', JSON.stringify(k));
const box = await page.$('.kkbb');
if (box) await box.screenshot({ path: `bundle_karten_${theme || 'live'}.png` });
for (const n of [1, 2, 3]) {
  await page.evaluate((n) => { const r = [...document.querySelectorAll('.kkbb__radio')].find((x) => x.value === String(n)); r?.closest('label')?.click(); }, n);
  await w(900);
  const z = await lesen();
  console.log(`Stufe ${n}: Kopf ${JSON.stringify(z.kopf)} | Knopf "${z.knopf}" | Leiste "${z.leiste}"`);
  if (n > 1) {
    await page.evaluate(async () => { await fetch('/cart/clear.js', { method: 'POST' }); });
    await page.evaluate(() => document.querySelector('form[action*="/cart/add"] button[name="add"]').click());
    await page.waitForFunction(() => document.querySelector('#cart-drawer cart-items-component [name="checkout"]'), { timeout: 20000 }).catch(() => {});
    await w(2500);
    const korb = await page.evaluate(async () => { const k = await (await fetch('/cart.js')).json(); return { summe: k.total_price, rabatt: k.total_discount, zeilen: k.items.map((i) => `${i.quantity}x ${i.handle} ${i.final_line_price} ${(i.line_level_discount_allocations || []).map((d) => d.discount_application.title + ' -' + d.amount).join('; ')}`) }; });
    const karte = z.karten.find((k) => k.n === String(n));
    console.log(`   Warenkorb ${JSON.stringify(korb)} | Karte ${karte?.gesamt} → ${String(korb.summe / 100).replace('.', ',')}`);
    await page.screenshot({ path: `bundle_warenkorb_${n}_${theme || 'live'}.png` });
    await page.evaluate(() => document.querySelector('#cart-drawer .theme-drawer__close-button, #cart-drawer [aria-label*="chlie"]')?.click());
    await w(600);
  }
}
await page.evaluate(async () => { await fetch('/cart/clear.js', { method: 'POST' }); });
console.log('JS-Fehler:', fehler.length ? fehler : 'keine');
await browser.close();
