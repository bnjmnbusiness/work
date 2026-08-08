/* ═══════════════════════════════════════════════════════════════════════════
   PREIS-ABGLEICH Website ↔ Shopify        Aufruf:  npm run preise
   ═══════════════════════════════════════════════════════════════════════════

   WARUM ES DAS GIBT (Phase 2): Es existieren zwangsläufig ZWEI Preisquellen —
   produkte.ts (Website) und Shopify (Kasse). Laufen sie auseinander, zeigt die
   Seite einen anderen Preis, als die Kasse abbucht. Am 05.08.2026 wurde das
   nur manuell per API-Abfrage geprüft; dieses Skript macht die Prüfung
   wiederholbar und für jeden Deploy erzwingbar.

   FUNKTIONSWEISE OHNE ZUGANGSDATEN: Shopify liefert unter
   /products.json die öffentlichen Produktdaten samt Variantenpreisen —
   dieselben Zahlen, die die Kasse verwendet. Kein Admin-Token nötig, das
   Skript kann also gefahrlos überall laufen.

   EXIT-CODE 1 bei Abweichung → als Teil von deploy.ps1 bricht es den
   Deploy ab, bevor ein falscher Preis live geht.
   ═══════════════════════════════════════════════════════════════════════════ */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const SHOP = 'https://ordvik-store.myshopify.com';
const hier = dirname(fileURLToPath(import.meta.url));

/* produkte.ts ist TypeScript — Node kann es nicht importieren. Statt einer
   Build-Abhängigkeit lesen wir die drei Felder je Eintrag per Muster:
   variantenId, preis, name. Bewusst NUR Einträge mit nicht-leerer
   variantenId (bestellbare Produkte). */
const quelle = readFileSync(join(hier, '..', 'src', 'data', 'produkte.ts'), 'utf8');
const eintraege = [];
const muster = /name:\s*'([^']+)'[\s\S]{0,200}?variantenId:\s*'(\d+)'[\s\S]{0,120}?preis:\s*([\d.]+)/g;
let m;
while ((m = muster.exec(quelle))) {
  eintraege.push({ name: m[1], variante: m[2], preisWeb: Number(m[3]) });
}

if (eintraege.length < 5) {
  console.error(`⛔ Nur ${eintraege.length} Produkte aus produkte.ts gelesen — Muster prüfen!`);
  process.exit(1);
}

const antwort = await fetch(`${SHOP}/products.json?limit=50`);
if (!antwort.ok) {
  console.error(`⛔ Shopify nicht erreichbar (HTTP ${antwort.status}) — Abgleich nicht möglich.`);
  process.exit(1);
}
const { products } = await antwort.json();

/* Varianten-ID → Shopify-Preis */
const shopify = new Map();
for (const p of products)
  for (const v of p.variants) shopify.set(String(v.id), Number(v.price));

let fehler = 0;
console.log('Produkt                    Website     Shopify');
console.log('─'.repeat(52));
for (const e of eintraege) {
  const sp = shopify.get(e.variante);
  const ok = sp !== undefined && Math.abs(sp - e.preisWeb) < 0.005;
  if (!ok) fehler++;
  console.log(
    `${e.name.padEnd(26)} ${e.preisWeb.toFixed(2).padStart(7)} €  ${
      sp === undefined ? 'NICHT IN SHOPIFY' : sp.toFixed(2).padStart(7) + ' €'
    }  ${ok ? '✅' : '⛔ WEICHT AB'}`
  );
}

console.log('─'.repeat(52));
if (fehler) {
  console.error(`⛔ ${fehler} Abweichung(en) — Website und Kasse zeigen verschiedene Preise!`);
  process.exit(1);
}
console.log(`✅ ${eintraege.length}/${eintraege.length} Preise stimmen mit Shopify überein.`);
