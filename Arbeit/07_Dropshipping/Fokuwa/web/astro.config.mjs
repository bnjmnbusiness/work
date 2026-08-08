import { defineConfig } from 'astro/config';

/* ═══════════════════════════════════════════════════════════════════════════
   Astro — Architektur übernommen von ordvik.de (06.08.2026)

   Begründung, damit sie nicht wieder verhandelt wird:
   fokuwa.de braucht keinen Server und keinen Frontend-Zustand. Shopify macht
   Warenkorb und Kasse; die Seite ist ein Katalog aus EINEM Produkt. Astro
   liefert statisches HTML und schickt standardmäßig KEIN JavaScript mit —
   cart.js und consent.js laufen als klassische Skripte aus public/.

   Was wir gewinnen: Preis und Varianten-ID stehen an EINER Stelle
   (src/data/produkte.ts) statt in jeder Datei.
   ═══════════════════════════════════════════════════════════════════════════ */

export default defineConfig({
  site: 'https://fokuwa.de',

  /* Endungslose URLs: /katana-regenschirm statt /katana-regenschirm.html.
     Die alte statische Fokuwa-Seite lief mit .html — die Weiterleitungen
     stehen in netlify.toml. */
  trailingSlash: 'never',

  /* inlineStylesheets 'always' (06.08.2026, PageSpeed-Pass): Das gebündelte
     CSS sind ~13 KB. Als eigene Datei ist es der EINZIGE render-blockende
     Request der Seite — inline entfällt der komplette Round-Trip, und die
     Seite rendert mit dem ersten HTML-Paket. Der Preis (13 KB in jeder der
     9 HTML-Dateien statt einmal gecacht) ist bei dieser Seitenzahl egal. */
  build: { format: 'file', inlineStylesheets: 'always' },

  /* Bilder liegen fertig als WebP in public/img. Astros Bildoptimierung
     bräuchte sharp und würde hier nur Bauzeit kosten. */
  image: { service: { entrypoint: 'astro/assets/services/noop' } },

  devToolbar: { enabled: false },
});
