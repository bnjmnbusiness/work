// v45 Einzelpruefungen: Miniaturen ohne role, aria-label; Galerie-Bild; Schubladen-Logo nach dem Laden; CSS-Dateien.
// Aufruf: node einzel_pruefen.mjs <theme|live> [pfad]
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
const theme = process.argv[2] && process.argv[2] !== 'live' ? process.argv[2] : '';
const pfad = process.argv[3] || '/products/katzenkorb-naturgeflecht';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 412, height: 823, deviceScaleFactor: 1.75, isMobile: true, hasTouch: true });
const fehler = [];
page.on('pageerror', (e) => fehler.push(String(e.message).slice(0, 160)));
const anfragen = [];
page.on('requestfinished', (r) => anfragen.push(r.url()));
await page.evaluateOnNewDocument(() => { try { localStorage.setItem('kkpop-v2-gesehen', '1'); } catch (e) {} });
await page.goto(`https://fokuwa.de${pfad}${theme ? `?preview_theme_id=${theme}` : ''}`, { waitUntil: 'load', timeout: 90000 });
const vorLoad = anfragen.filter((u) => /wortmarke-fokuwa\.png/.test(u)).map((u) => u.replace(/^.*wortmarke-fokuwa\.png/, 'wortmarke'));
await new Promise((r) => setTimeout(r, 3500));
const r = await page.evaluate(() => {
  const minis = [...document.querySelectorAll('.kkp__mini')];
  const titel = document.querySelector('.kkp__folie img[fetchpriority="high"]');
  const marke = [...document.querySelectorAll('img.kkwk__marke')];
  return {
    miniaturen: minis.length,
    mitRolle: minis.filter((m) => m.hasAttribute('role')).length,
    labels: minis.slice(0, 3).map((m) => m.getAttribute('aria-label')),
    titelbild: titel ? { breite: titel.getBoundingClientRect().width, geladen: (titel.currentSrc || '').replace(/^.*\?/, '?'), sizes: titel.sizes } : null,
    marke: marke.map((m) => ({ loading: m.loading, fertig: m.complete && m.naturalWidth > 0 })),
    blockierendeCss: [...document.querySelectorAll('head link[rel="stylesheet"]')].filter((l) => !l.media || l.media === 'all').map((l) => l.href.replace(/^.*\/(assets|compiled_assets)\//, '').replace(/\?.*$/, '')),
    preconnect: [...document.querySelectorAll('link[rel~="preconnect"]')].map((l) => l.href),
    overflowListDatei: !!document.querySelector('link[href*="overflow-list.css"]'),
    herbstBild: (document.querySelector('.kkhl__bild img')?.currentSrc || '').replace(/^.*\/assets\//, ''),
  };
});
r.markeVorDemLoad = vorLoad;
console.log(JSON.stringify(r, null, 1));
console.log('JS-Fehler:', fehler.length ? fehler : 'keine');
await browser.close();
