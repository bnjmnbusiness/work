// Zeitlinie eines Kaufklicks (1 Stueck, Hauptknopf) am Handy: Schublade offen, add.js Start/Ende, Artikel sichtbar,
// dazu CPU-Profil des Fensters Klick -> Artikel sichtbar (Selbstzeit je Funktion).
// Aufruf: node kaufklick_profil.mjs [theme|live] [pfad] [ohne-profil]
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';

const theme = process.argv[2] && process.argv[2] !== 'live' ? process.argv[2] : '';
const pfad = process.argv[3] || '/products/katzenkorb-naturgeflecht';
const mitProfil = process.argv[4] !== 'ohne-profil';
const q = theme ? `?preview_theme_id=${theme}` : '';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
await page.setUserAgent('Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0 Mobile Safari/537.36');
const cdp = await page.createCDPSession();
const fehler = [];
page.on('pageerror', (e) => fehler.push(String(e.message).slice(0, 140)));
await page.goto(`https://fokuwa.de/${q}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.evaluate(() => { try { localStorage.setItem('kkpop-v2-gesehen', '1'); } catch (e) {} document.querySelector('#shopify-pc__banner__btn-decline')?.click(); });
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
await cdp.send('Network.enable');
await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 80, downloadThroughput: (12 * 1024 * 1024) / 8, uploadThroughput: (4 * 1024 * 1024) / 8 });
await page.goto(`https://fokuwa.de${pfad}${q}`, { waitUntil: 'load', timeout: 90000 });
await page.evaluate(() => document.querySelector('#shopify-pc__banner__btn-decline')?.click());
await new Promise((r) => setTimeout(r, 6000));
await page.evaluate(() => {
  window.__kk = { t0: 0, marken: {} };
  const mark = (n) => { if (!window.__kk.marken[n]) window.__kk.marken[n] = Math.round(performance.now() - window.__kk.t0); };
  const pruef = () => {
    if (!window.__kk.t0) return requestAnimationFrame(pruef);
    if (document.querySelector('#cart-drawer dialog[open], cart-drawer-component dialog[open]')) mark('schublade_offen');
    if (document.querySelector('[data-kk-laedt]')) mark('ladehinweis');
    if (document.querySelector('#cart-drawer dialog[open] [name="checkout"], cart-drawer-component dialog[open] [name="checkout"]')) mark('artikel_sichtbar');
    if (!window.__kk.marken.artikel_sichtbar && performance.now() - window.__kk.t0 < 15000) requestAnimationFrame(pruef);
  };
  requestAnimationFrame(pruef);
  try {
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (window.__kk.t0 && e.startTime > window.__kk.t0) (window.__kk.lang = window.__kk.lang || []).push(`${Math.round(e.startTime - window.__kk.t0)}+${Math.round(e.duration)}`); }).observe({ type: 'longtask', buffered: false });
  } catch (e) {}
});
if (mitProfil) { await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 200 }); await cdp.send('Profiler.start'); }
await page.evaluate(() => {
  const k = document.querySelector('form[action*="/cart/add"] button[name="add"]');
  k.scrollIntoView({ block: 'center' });
});
await new Promise((r) => setTimeout(r, 800));
await page.evaluate(() => {
  const k = document.querySelector('form[action*="/cart/add"] button[name="add"]');
  window.__kk.t0 = performance.now();
  k.click();
});
await page.waitForFunction(() => window.__kk.marken.artikel_sichtbar || performance.now() - window.__kk.t0 > 15000, { timeout: 30000, polling: 50 });
const erg = await page.evaluate(() => {
  const t0 = window.__kk.t0;
  const res = performance.getEntriesByType('resource').filter((r) => r.startTime >= t0 - 5).map((r) => `${Math.round(r.startTime - t0)}->${Math.round(r.responseEnd - t0)} ${r.name.replace('https://fokuwa.de', '').split('?')[0].slice(0, 60)}${r.name.includes('sections=') ? ' [sections]' : ''}`);
  return { marken: window.__kk.marken, lang: window.__kk.lang || [], anfragen: res.slice(0, 20) };
});
let top = [];
if (mitProfil) {
  const { profile } = await cdp.send('Profiler.stop');
  const knoten = new Map(profile.nodes.map((n) => [n.id, n]));
  const selbst = new Map();
  profile.samples.forEach((id, i) => {
    const n = knoten.get(id); const cf = n.callFrame;
    const k = `${(cf.url || '(' + (cf.functionName || 'program') + ')').replace('https://fokuwa.de', '').replace(/\?v=\d+/, '').split('/').pop()} :: ${cf.functionName || '(anonym)'}:${cf.lineNumber + 1}`;
    selbst.set(k, (selbst.get(k) || 0) + (profile.timeDeltas[i] || 0) / 1000);
  });
  top = [...selbst.entries()].filter(([k]) => !k.includes('(idle)')).sort((a, b) => b[1] - a[1]).slice(0, 22).map(([k, v]) => `${v.toFixed(0).padStart(6)} ms  ${k.slice(0, 120)}`);
}
const korb = await page.evaluate(async () => (await (await fetch('/cart.js')).json()).item_count);
console.log(JSON.stringify({ theme: theme || 'live', marken: erg.marken, lange_aufgaben: erg.lang, anfragen: erg.anfragen, artikel_im_korb: korb, fehler }, null, 1));
if (top.length) console.log('CPU (Selbstzeit, 4x gedrosselt):\n' + top.join('\n'));
await page.evaluate(async () => { await fetch('/cart/clear.js', { method: 'POST' }); });
await browser.close();
