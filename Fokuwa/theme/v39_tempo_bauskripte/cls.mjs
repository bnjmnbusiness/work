// Layout-Verschiebungen einer Seite am Handy protokollieren (wer, wann, von wo nach wo).
// Aufruf: MSYS_NO_PATHCONV=1 node cls.mjs <pfad> [preview_theme_id]
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';

const pfad = process.argv[2] || '/products/instinkt-matte-baumwollseil';
const vorschau = process.argv[3] && process.argv[3] !== 'live' ? process.argv[3] : '';
const url = `https://fokuwa.de${pfad}${vorschau ? (pfad.includes('?') ? '&' : '?') + 'preview_theme_id=' + vorschau : ''}`;
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 412, height: 823, deviceScaleFactor: 1.75, isMobile: true, hasTouch: true });
const cdp = await page.createCDPSession();
await cdp.send('Network.enable');
await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 });
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
await page.evaluateOnNewDocument(() => {
  window.__verschiebungen = [];
  new PerformanceObserver((liste) => {
    for (const e of liste.getEntries()) {
      window.__verschiebungen.push({
        t: Math.round(e.startTime), wert: +e.value.toFixed(4), input: e.hadRecentInput,
        quellen: (e.sources || []).map((q) => ({
          knoten: q.node ? (q.node.nodeType === 1 ? `${q.node.tagName.toLowerCase()}.${String(q.node.className).trim().split(/\s+/).slice(0, 3).join('.')}` : '#text') : null,
          vorher: `${Math.round(q.previousRect.x)},${Math.round(q.previousRect.y)} ${Math.round(q.previousRect.width)}x${Math.round(q.previousRect.height)}`,
          nachher: `${Math.round(q.currentRect.x)},${Math.round(q.currentRect.y)} ${Math.round(q.currentRect.width)}x${Math.round(q.currentRect.height)}`,
        })),
      });
    }
  }).observe({ type: 'layout-shift', buffered: true });
});
await page.goto(url, { waitUntil: 'load', timeout: 90000 });
await new Promise((r) => setTimeout(r, 8000));
const v = await page.evaluate(() => window.__verschiebungen);
let summe = 0;
for (const e of v) {
  if (!e.input) summe += e.wert;
  console.log(`${String(e.t).padStart(6)} ms  ${e.wert}${e.input ? ' (nach Eingabe)' : ''}`);
  for (const q of e.quellen) console.log(`          ${q.knoten}  ${q.vorher} -> ${q.nachher}`);
}
console.log('CLS-Summe (ohne Eingabe):', summe.toFixed(3));
await page.screenshot({ path: 'cls_letzt.png' });
await browser.close();
