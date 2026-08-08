import { defineConfig } from 'astro/config';

/* ═══════════════════════════════════════════════════════════════════════════
   Astro — und ausdrücklich NICHT Next.js.

   Begründung, damit sie nicht wieder verhandelt wird:
   ordvik.de braucht keinen Server und keinen Frontend-Zustand. Shopify macht
   Warenkorb und Kasse; die Seite ist ein Katalog aus fünf Produkten. Astro
   liefert statisches HTML und schickt standardmäßig KEIN JavaScript mit —
   damit bleiben Netlify-Deploy, Ladezeit und SEO genau wie vorher, und
   cart.js / mess.js / consent.js laufen unverändert weiter.
   Next.js würde ein Framework-Bundle und einen Hydration-Schritt hinzufügen,
   ohne dass ein einziges Feature davon gebraucht wird.

   Was wir gewinnen: EINE Kopfzeile statt 17, und Preise an EINER Stelle
   statt an 30.
   ═══════════════════════════════════════════════════════════════════════════ */

export default defineConfig({
  site: 'https://ordvik.de',

  /* Endungslose URLs wie bisher: /kulturbeutel statt /kulturbeutel.html.
     ⚠️ Die alten Seiten liegen als .html auf Netlify. Beim Umstellen die
     Weiterleitungen in netlify.toml setzen, sonst laufen Google-Treffer und
     verschickte Links ins Leere. */
  trailingSlash: 'never',
  build: { format: 'file' },

  /* Bilder liegen fertig als WebP in public/img. Astros Bildoptimierung
     braucht sharp und würde hier nur Bauzeit kosten, ohne etwas zu verbessern. */
  image: { service: { entrypoint: 'astro/assets/services/noop' } },

  devToolbar: { enabled: false },
});
