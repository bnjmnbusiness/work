// CPU-Profil einer Seite am Handy (4x CPU-Drossel, langsames 4G), Selbstzeit nach Datei und Funktion.
// Aufruf: node profil.mjs <pfad> [preview_theme_id] [sekunden]
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
import fs from 'node:fs';

const pfad = process.argv[2] || '/products/katzenkorb-naturgeflecht';
const vorschau = process.argv[3] && process.argv[3] !== 'live' ? process.argv[3] : '';
const sek = Number(process.argv[4] || 10);
const url = `https://fokuwa.de${pfad}${vorschau ? (pfad.includes('?') ? '&' : '?') + 'preview_theme_id=' + vorschau : ''}`;
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 412, height: 823, deviceScaleFactor: 1.75, isMobile: true, hasTouch: true });
await page.setUserAgent('Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Mobile Safari/537.36');
const cdp = await page.createCDPSession();
await cdp.send('Network.enable');
await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 });
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
await cdp.send('Profiler.enable');
await cdp.send('Profiler.setSamplingInterval', { interval: 200 });
// Cookie-Banner vorab ablehnen wie ein wiederkehrender Besucher? Nein: erster Besuch wie bei PageSpeed.
await cdp.send('Profiler.start');
const t0 = Date.now();
await page.goto(url, { waitUntil: 'load', timeout: 90000 });
const ladezeit = Date.now() - t0;
await new Promise((r) => setTimeout(r, sek * 1000));
const { profile } = await cdp.send('Profiler.stop');
const lcp = await page.evaluate(() => new Promise((r) => {
  let wert = 0;
  new PerformanceObserver((l) => { for (const e of l.getEntries()) wert = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
  setTimeout(() => r(Math.round(wert)), 300);
}));
const nav = await page.evaluate(() => { const n = performance.getEntriesByType('navigation')[0]; return { dcl: Math.round(n.domContentLoadedEventEnd), load: Math.round(n.loadEventEnd) }; });
fs.writeFileSync('profil_letzt.json', JSON.stringify(profile));
// Selbstzeit je Knoten
const knoten = new Map(profile.nodes.map((n) => [n.id, n]));
const selbst = new Map();
const dts = profile.timeDeltas;
for (let i = 0; i < profile.samples.length; i++) {
  const id = profile.samples[i];
  selbst.set(id, (selbst.get(id) || 0) + (dts[i] || 0) / 1000);
}
const nachFunktion = new Map();
const nachDatei = new Map();
for (const [id, ms] of selbst) {
  const n = knoten.get(id);
  const cf = n.callFrame;
  const datei = (cf.url || `(${cf.functionName || 'program'})`).replace('https://fokuwa.de', '').replace(/\?v=\d+/, '').replace('https://cdn.shopify.com', 'CDN');
  const schluessel = `${datei} :: ${cf.functionName || '(anonym)'}:${cf.lineNumber + 1}`;
  nachFunktion.set(schluessel, (nachFunktion.get(schluessel) || 0) + ms);
  nachDatei.set(datei, (nachDatei.get(datei) || 0) + ms);
}
const top = (m, k) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, k);
console.log(`${url}\nLCP ${lcp} ms, DCL ${nav.dcl} ms, load ${nav.load} ms (Wand ${ladezeit} ms)`);
console.log('\n== Selbstzeit nach Datei (ms, gedrosselt gemessen)');
for (const [d, ms] of top(nachDatei, 22)) console.log(`${ms.toFixed(0).padStart(7)}  ${d.slice(0, 110)}`);
console.log('\n== Heisseste Funktionen');
for (const [f, ms] of top(nachFunktion, 30)) console.log(`${ms.toFixed(0).padStart(7)}  ${f.slice(0, 150)}`);
await browser.close();
