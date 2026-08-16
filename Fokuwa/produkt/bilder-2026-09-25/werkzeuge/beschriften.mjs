// Produktfotos beschriften wie die großen Marken (Tuft+Paw, Hepper): eine Zeile in zwei
// Schriftstärken der Shop-Schrift Assistant, optional ein von Hand gezogener Pfeil.
// Keine Kästen, keine Pillen, keine Aufzählungen.
//
// Aufruf: node beschriften.mjs auftrag.json [nur-dieser-name]
// auftrag.json: [{ "src": "gpt/x.png", "out": "fertig/x.jpg",
//   "zeilen": [["Kratzen und schlafen", 300], ["an einem Platz", 700]],
//   "x": 128, "y": 120, "groesse": 100, "farbe": "#1a1917", "ausrichtung": "left",
//   "schleier": true,                       // weicher heller Verlauf hinter dem Text
//   "pfeil": { "von": [x, y], "nach": [x, y], "bogen": 0.35 } }]
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const auftragDatei = process.argv[2];
const nur = process.argv[3] || '';
const auftraege = JSON.parse(fs.readFileSync(auftragDatei, 'utf8')).filter((a) => !nur || a.out.includes(nur));
const basis = path.dirname(path.resolve(auftragDatei));
const S = 2048;

function pfeilSvg(p, farbe) {
  const [x1, y1] = p.von;
  const [x2, y2] = p.nach;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const k = p.bogen ?? 0.35;
  // Kontrollpunkte seitlich versetzt: ergibt einen weichen, leicht ungleichmäßigen Bogen
  const c1 = [x1 + dx * 0.25 - dy * k, y1 + dy * 0.25 + dx * k];
  const c2 = [x1 + dx * 0.8 - dy * k * 0.4, y1 + dy * 0.8 + dx * k * 0.4];
  // Richtung am Ende aus der Tangente (c2 -> Ende)
  const tx = x2 - c2[0];
  const ty = y2 - c2[1];
  const l = Math.hypot(tx, ty) || 1;
  const ux = tx / l;
  const uy = ty / l;
  const spitze = p.spitze ?? 38;
  const w = 0.5; // halber Öffnungswinkel in Radiant
  const a1 = [x2 - spitze * (ux * Math.cos(w) - uy * Math.sin(w)), y2 - spitze * (uy * Math.cos(w) + ux * Math.sin(w))];
  const a2 = [x2 - spitze * (ux * Math.cos(-w) - uy * Math.sin(-w)), y2 - spitze * (uy * Math.cos(-w) + ux * Math.sin(-w))];
  const staerke = p.staerke ?? 6;
  return `<svg class="pfeil" viewBox="0 0 ${S} ${S}" width="${S}" height="${S}">
    <path d="M ${x1} ${y1} C ${c1.join(' ')} ${c2.join(' ')} ${x2} ${y2}" fill="none" stroke="${farbe}" stroke-width="${staerke}" stroke-linecap="round"/>
    <path d="M ${a1.join(' ')} L ${x2} ${y2} L ${a2.join(' ')}" fill="none" stroke="${farbe}" stroke-width="${staerke}" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

function seite(a) {
  const bild = pathToFileURL(path.resolve(basis, a.src)).href;
  const farbe = a.farbe || '#1a1917';
  const groesse = a.groesse || 100;
  const ausrichtung = a.ausrichtung || 'left';
  const hell = farbe.toLowerCase() === '#ffffff' || farbe.toLowerCase() === '#fff';
  const schatten = hell ? 'text-shadow: 0 2px 28px rgba(0,0,0,.28), 0 1px 3px rgba(0,0,0,.18);' : '';
  const zeilen = a.zeilen
    .map(([t, g]) => `<span style="font-weight:${g}">${t}</span>`)
    .join('<br>');
  const posX = ausrichtung === 'right' ? `right:${a.x ?? 128}px` : `left:${a.x ?? 128}px`;
  const schleier = a.schleier
    ? `<div class="schleier" style="${ausrichtung === 'right' ? 'right' : 'left'}:0"></div>`
    : '';
  return `<!doctype html><html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Assistant:wght@300;400;600;700;800&display=block" rel="stylesheet">
<style>
  html,body{margin:0;padding:0;width:${S}px;height:${S}px;overflow:hidden;background:#faf9f7}
  .bild{position:absolute;inset:0;width:${S}px;height:${S}px;object-fit:cover}
  .schleier{position:absolute;top:0;width:${S * 0.75}px;height:${S * 0.42}px;
    background:radial-gradient(ellipse at ${ausrichtung === 'right' ? '75%' : '25%'} 30%, rgba(250,249,247,.55), rgba(250,249,247,0) 70%)}
  .text{position:absolute;top:${a.y ?? 120}px;${posX};font-family:'Assistant',sans-serif;color:${farbe};
    font-size:${groesse}px;line-height:1.06;letter-spacing:-0.012em;text-align:${ausrichtung};${schatten}
    font-feature-settings:"kern" 1;-webkit-font-smoothing:antialiased}
  .pfeil{position:absolute;inset:0}
</style></head><body>
<img class="bild" src="${bild}">
${schleier}
<div class="text">${zeilen}</div>
${a.pfeil ? pfeilSvg(a.pfeil, a.pfeil.farbe || farbe) : ''}
</body></html>`;
}

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--no-sandbox', '--allow-file-access-from-files'],
});
const page = await browser.newPage();
await page.setViewport({ width: S, height: S, deviceScaleFactor: 1 });
for (const a of auftraege) {
  const html = seite(a);
  const tmp = path.resolve(basis, '_beschriften_tmp.html');
  fs.writeFileSync(tmp, html, 'utf8');
  await page.goto(pathToFileURL(tmp).href, { waitUntil: 'networkidle0', timeout: 60000 });
  await page.evaluate(async () => { await document.fonts.ready; });
  const geladen = await page.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.weight));
  const masse = await page.evaluate(() => {
    const r = document.querySelector('.text').getBoundingClientRect();
    return { links: Math.round(r.left), oben: Math.round(r.top), breite: Math.round(r.width), hoehe: Math.round(r.height) };
  });
  const out = path.resolve(basis, a.out);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await page.screenshot({ path: out, type: 'jpeg', quality: 90 });
  console.log(JSON.stringify({ out: a.out, schrift: geladen, text: masse }));
}
await browser.close();
