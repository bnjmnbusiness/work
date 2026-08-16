// Alle :has()-Regeln der geladenen Produktseite, gruppiert nach Anker (body/html/:root zuerst), plus gesperrte Blätter.
import puppeteer from 'file:///C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await page.goto('https://fokuwa.de/products/katzenkorb-naturgeflecht?preview_theme_id=206970585425', { waitUntil: 'load', timeout: 90000 });
await new Promise((r) => setTimeout(r, 2500));
const erg = await page.evaluate(() => {
  const regeln = [];
  const gesperrt = [];
  const gehe = (liste, quelle) => {
    for (const r of liste) {
      if (r.cssRules && !r.selectorText) { gehe(r.cssRules, quelle); continue; }
      if (r.selectorText && r.selectorText.includes(':has(')) {
        for (const teil of r.selectorText.split(/,(?![^(]*\))/)) if (teil.includes(':has(')) regeln.push({ sel: teil.trim().replace(/\s+/g, ' ').slice(0, 150), quelle });
      }
      if (r.cssRules && r.selectorText) gehe(r.cssRules, quelle);
    }
  };
  for (const s of document.styleSheets) {
    const quelle = (s.href || (s.ownerNode && (s.ownerNode.id || s.ownerNode.tagName + '.' + (s.ownerNode.className || '') )) || 'inline').split('/').pop().split('?')[0].slice(0, 40);
    try { gehe(s.cssRules, quelle); } catch (e) { gesperrt.push(s.href); }
  }
  return { regeln, gesperrt, anzahl: document.styleSheets.length };
});
const anker = (sel) => { const m = sel.match(/^([^:\s]*):has\(/); return m ? m[1] || '*' : (sel.split(':has(')[0].trim().split(/\s+|>|\+|~/).filter(Boolean).pop() || '*'); };
const breit = erg.regeln.filter((r) => /^(html|body|:root)\b/.test(r.sel) || /^:has|^\*:has|^:where\([^)]*\):has/.test(r.sel));
console.log(`Blaetter ${erg.anzahl}, gesperrt ${erg.gesperrt.length}: ${erg.gesperrt.join(' ')}`);
console.log(`:has()-Regeln gesamt ${erg.regeln.length}, am body/html/:root oder ohne Anker ${breit.length}:`);
for (const r of breit) console.log('  ', r.quelle.padEnd(22), r.sel);
const zaehl = new Map();
for (const r of erg.regeln) { const a = anker(r.sel); zaehl.set(a, (zaehl.get(a) || 0) + 1); }
console.log('Anker (Top 25):', [...zaehl.entries()].sort((a, b) => b[1] - a[1]).slice(0, 25).map(([k, v]) => `${k}×${v}`).join('  '));
await browser.close();
