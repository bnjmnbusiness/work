// Performance-Trace eines Kaufklicks (Handy, 4x gedrosselt): welche Arbeit auf dem Hauptthread wie lange dauert
// (Stil neu berechnen, Layout, Skript), mit Zeitpunkt seit dem Klick und Ausloeser.
// Aufruf: node kaufklick_trace.mjs [theme|live] [pfad] [drossel=4]
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
import fs from 'node:fs';

const theme = process.argv[2] && process.argv[2] !== 'live' ? process.argv[2] : '';
const pfad = process.argv[3] || '/products/katzenkorb-naturgeflecht';
const drossel = Number(process.argv[4] || 4);
const q = theme ? `?preview_theme_id=${theme}` : '';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
// Keine gefaelschte Android-Kennung: sie loest Shopifys Bot-Pruefung aus (26.09.2026)
const cdp = await page.createCDPSession();
await page.evaluateOnNewDocument(() => { try { localStorage.setItem('kkpop-v2-gesehen', '1'); } catch (e) {} });
await cdp.send('Emulation.setCPUThrottlingRate', { rate: drossel });
await cdp.send('Network.enable');
await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 80, downloadThroughput: (12 * 1024 * 1024) / 8, uploadThroughput: (4 * 1024 * 1024) / 8 });
await page.goto(`https://fokuwa.de${pfad}${q}`, { waitUntil: 'load', timeout: 90000 });
await page.evaluate(() => document.querySelector('#shopify-pc__banner__btn-decline')?.click());
await new Promise((r) => setTimeout(r, 6000));
await page.evaluate(() => document.querySelector('form[action*="/cart/add"] button[name="add"]').scrollIntoView({ block: 'center' }));
await new Promise((r) => setTimeout(r, 800));
if (process.env.OHNE_HAS) {
  // Versuch: die :has()-Regeln am body/html aus dem CSSOM nehmen (simuliert den Umbau, ohne Dateien zu aendern)
  const weg = await page.evaluate(fs.readFileSync('has_entfernen.js', 'utf8'));
  console.log('OHNE_HAS: entfernte Selektorteile', weg, 'Blaetter', await page.evaluate(() => document.styleSheets.length), 'body:has uebrig', await page.evaluate(() => { let c = 0; const g = (l) => { for (const r of l) { if (r.selectorText && /body:has/.test(r.selectorText)) c++; if (r.cssRules) g(r.cssRules); } }; for (const s of document.styleSheets) { try { g(s.cssRules); } catch (e) {} } return c; }));
  if (process.env.NUR_HAS) { await browser.close(); process.exit(0); }
}
const dom = await page.evaluate(() => document.getElementsByTagName('*').length);
await page.tracing.start({ categories: ['devtools.timeline', 'disabled-by-default-devtools.timeline', 'disabled-by-default-devtools.timeline.invalidationTracking', 'disabled-by-default-devtools.timeline.stack', 'blink.user_timing', 'v8.execute'] });
await page.evaluate(() => { performance.mark('kk-klick'); document.querySelector('form[action*="/cart/add"] button[name="add"]').click(); });
await new Promise((r) => setTimeout(r, 3500));
const puffer = await page.tracing.stop();
const text = Buffer.from(puffer).toString("utf8");
const trace = JSON.parse(text);
const ev = trace.traceEvents || trace;
const marke = ev.find((e) => e.name === 'kk-klick');
const t0 = marke ? marke.ts : ev[0].ts;
// Hauptthread des Renderers: der Thread mit dem Klick-Mark
const pid = marke.pid, tid = marke.tid;
const haupt = ev.filter((e) => e.pid === pid && e.tid === tid && e.ph === 'X' && e.dur);
const namen = new Map();
const lang = [];
for (const e of haupt) {
  if (e.ts < t0) continue;
  const n = e.name;
  if (!['UpdateLayoutTree', 'Layout', 'FunctionCall', 'EvaluateScript', 'EventDispatch', 'TimerFire', 'FireAnimationFrame', 'RunMicrotasks', 'Paint', 'PrePaint', 'Layerize', 'ParseHTML', 'RecalculateStyles', 'HitTest', 'v8.run', 'ScheduleStyleRecalculation', 'UpdateLayerTree', 'Commit', 'IntersectionObserverController::computeIntersections', 'ProfileCall', 'XHRReadyStateChange', 'ResourceReceiveResponse', 'ParseAuthorStyleSheet'].includes(n)) continue;
  namen.set(n, (namen.get(n) || 0) + e.dur / 1000);
  if ((n === 'UpdateLayoutTree' || n === 'Layout' || n === 'ParseAuthorStyleSheet') && e.dur > 15000) {
    const d = e.args?.beginData || e.args?.data || {};
    const st = (d.stackTrace || []).slice(0, 3).map((s) => `${(s.url || '').split('/').pop().split('?')[0]}:${s.functionName || '?'}:${s.lineNumber}`).join(' < ');
    lang.push(`${String(Math.round((e.ts - t0) / 1000)).padStart(5)} ms  ${n.padEnd(17)} ${Math.round(e.dur / 1000)} ms  Elemente ${d.elementCount || e.args?.elementCount || ''} ${st}`);
  }
  if ((n === 'FunctionCall' || n === 'EventDispatch' || n === 'TimerFire' || n === 'FireAnimationFrame' || n === 'RunMicrotasks') && e.dur > 30000) {
    const d = e.args?.data || {};
    lang.push(`${String(Math.round((e.ts - t0) / 1000)).padStart(5)} ms  ${n.padEnd(17)} ${Math.round(e.dur / 1000)} ms  ${d.type || ''} ${(d.url || '').split('/').pop().split('?')[0]}:${d.functionName || ''}:${d.lineNumber || ''}`);
  }
}
console.log(`${theme || 'live'} ${pfad} Drossel ${drossel}x, DOM-Elemente ${dom}`);
console.log('Summen seit Klick (ms):', [...namen.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12).map(([k, v]) => `${k} ${Math.round(v)}`).join(' | '));
console.log(lang.sort((a, b) => parseInt(a) - parseInt(b)).join('\n'));
fs.writeFileSync("kaufklick_trace.json", text);
await page.evaluate(async () => { await fetch('/cart/clear.js', { method: 'POST' }); });
await browser.close();
