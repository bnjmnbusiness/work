/* ═══════════════════════════════════════════════════════════════════════════
   SITEMAP — erzeugt beim Bauen aus produkte.ts
   ═══════════════════════════════════════════════════════════════════════════

   🔴 WARUM DIESE DATEI EXISTIERT: `robots.txt` verweist auf
   https://ordvik.de/sitemap.xml. Der alte Stand hatte die Datei von Hand
   gepflegt (16 Einträge); beim Umbau auf Astro fiel sie weg — der Verweis
   hätte nach dem Livegang auf einen 404 gezeigt. Gefunden am 05.08.2026.

   Bewusst OHNE @astrojs/sitemap gebaut: Die Integration wäre eine weitere
   Abhängigkeit, und sie kennt die Produktliste nicht. Diese Fassung liest
   dieselbe Quelle wie die Seiten selbst — ein neues Produkt in produkte.ts
   erscheint damit automatisch in der Sitemap, ohne dass jemand daran denkt.

   ⚠️ Die Endung .ts und der Name sitemap.xml.ts sind Absicht: Astro erzeugt
   daraus die Datei /sitemap.xml. Nicht in sitemap.ts umbenennen.
   ═══════════════════════════════════════════════════════════════════════════ */
import type { APIRoute } from 'astro';
import { PRODUKTE } from '../data/produkte';

const BASIS = 'https://ordvik.de';

/* Statische Seiten mit ihrer Bedeutung für die Suche.
   Rechtstexte bewusst mit niedriger Priorität, aber DRIN: Google prüft bei
   Shops, ob Impressum und Widerruf erreichbar sind. */
const SEITEN: { pfad: string; prio: string; wechsel: string }[] = [
  { pfad: '', prio: '1.0', wechsel: 'weekly' },
  /* Ratgeber: hohe Priorität, weil das die Seiten sind, die über Google
     gefunden werden sollen. ⚠️ Neuen Artikel HIER eintragen — die Sitemap
     liest nur produkte.ts automatisch, nicht den Seitenordner. */
  { pfad: 'ratgeber', prio: '0.8', wechsel: 'monthly' },
  { pfad: 'ratgeber/packwuerfel-was-sie-koennen', prio: '0.8', wechsel: 'monthly' },
  /* ⏰ Der Flüssigkeiten-Artikel ist der einzige mit Verfallsdatum (die
     Flughafen-Ausstattung ändert sich) — deshalb `monthly` und beim Bearbeiten
     das Standdatum im Artikel mitziehen. */
  { pfad: 'ratgeber/fluessigkeiten-handgepaeck', prio: '0.8', wechsel: 'monthly' },
  { pfad: 'ratgeber/kofferpacken-checkliste', prio: '0.8', wechsel: 'yearly' },
  { pfad: 'versand', prio: '0.5', wechsel: 'yearly' },
  { pfad: 'kontakt', prio: '0.5', wechsel: 'yearly' },
  { pfad: 'widerruf', prio: '0.3', wechsel: 'yearly' },
  { pfad: 'impressum', prio: '0.3', wechsel: 'yearly' },
  { pfad: 'agb', prio: '0.3', wechsel: 'yearly' },
  { pfad: 'datenschutz', prio: '0.3', wechsel: 'yearly' },
];

export const GET: APIRoute = () => {
  /* Ein Datum für alle Einträge: der Bauzeitpunkt. Ein erfundenes
     Änderungsdatum je Seite wäre eine Falschangabe an die Suchmaschine. */
  const heute = new Date().toISOString().slice(0, 10);

  const eintrag = (pfad: string, prio: string, wechsel: string) =>
    `  <url>\n` +
    `    <loc>${BASIS}${pfad ? '/' + pfad : '/'}</loc>\n` +
    `    <lastmod>${heute}</lastmod>\n` +
    `    <changefreq>${wechsel}</changefreq>\n` +
    `    <priority>${prio}</priority>\n` +
    `  </url>`;

  const zeilen = [
    ...SEITEN.map((s) => eintrag(s.pfad, s.prio, s.wechsel)),
    /* Produkte: bestellbare hoch, „Bald verfügbar" niedriger — sie haben
       nichts zu verkaufen, sollen aber gefunden werden. */
    ...PRODUKTE.map((p) =>
      eintrag(p.slug, p.bestellbar ? '0.9' : '0.4', p.bestellbar ? 'weekly' : 'monthly')
    ),
  ];

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    /* ⚠️ sitemapS.org — mit S. Ohne das ist der Namensraum ungültig und
       Google lehnt die Sitemap ab, ohne einen sichtbaren Fehler zu melden.
       Beim ersten Schreiben hier falsch gehabt. */
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    zeilen.join('\n') +
    `\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
