// Was aendert sich im Moment einer Layout-Verschiebung? Protokolliert alle 30 ms Kopfhoehe, Logo, Lage der
// Galerie und Sichtbarkeit von Kaufbereich und Pfeilen, dazu die Verschiebungen mit Zeitstempel.
// Aufruf: MSYS_NO_PATHCONV=1 node sprung.mjs <pfad> [theme]
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';

const pfad = process.argv[2] || '/products/instinkt-matte-baumwollseil';
const theme = process.argv[3] && process.argv[3] !== 'live' ? process.argv[3] : '';
const url = `https://fokuwa.de${pfad}${theme ? '?preview_theme_id=' + theme : ''}`;
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 412, height: 823, deviceScaleFactor: 1.75, isMobile: true, hasTouch: true });
const cdp = await page.createCDPSession();
await cdp.send('Network.enable');
await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 });
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
await page.evaluateOnNewDocument(() => {
  window.__log = [];
  let letzt = '';
  const t0 = performance.now();
  const lesen = () => {
    const kopf = document.querySelector('#header-group') || document.querySelector('header');
    const logo = document.querySelector('header img, .header__logo img, [class*="logo"] img');
    const raster = document.querySelector('.kkp__raster');
    const kauf = document.querySelector('.kkp__kauf');
    const pfeil = document.querySelector('.kkp__pfeil');
    const leiste = document.querySelector('.kk-herbst-leiste, [class*="herbst"]');
    const zustand = [
      kopf ? 'kopf=' + Math.round(kopf.getBoundingClientRect().height) : 'kopf=-',
      leiste ? 'leiste=' + Math.round(leiste.getBoundingClientRect().height) : 'leiste=-',
      logo ? 'logo=' + (logo.complete ? 'da' : 'laedt') + ':' + Math.round(logo.getBoundingClientRect().height) : 'logo=-',
      raster ? 'raster.y=' + Math.round(raster.getBoundingClientRect().top) : 'raster=-',
      kauf ? 'kauf=' + getComputedStyle(kauf).display + ':' + Math.round(kauf.getBoundingClientRect().height) : 'kauf=-',
      pfeil ? 'pfeil=' + getComputedStyle(pfeil).display : 'pfeil=-',
      'css=' + document.styleSheets.length,
      'html=' + document.documentElement.className.slice(0, 40),
    ].join(' ');
    if (zustand !== letzt) { window.__log.push(Math.round(performance.now() - t0) + ' ' + zustand); letzt = zustand; }
  };
  const iv = setInterval(lesen, 30);
  setTimeout(() => clearInterval(iv), 12000);
  new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__log.push(`${Math.round(e.startTime)} SHIFT ${e.value.toFixed(3)} input=${e.hadRecentInput}`); }).observe({ type: 'layout-shift', buffered: true });
  new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__log.push(`${Math.round(e.startTime)} PAINT ${e.name}`); }).observe({ type: 'paint', buffered: true });
});
await page.goto(url, { waitUntil: 'load', timeout: 90000 });
await new Promise((r) => setTimeout(r, 5000));
const log = await page.evaluate(() => window.__log);
console.log(log.join('\n'));
await browser.close();
