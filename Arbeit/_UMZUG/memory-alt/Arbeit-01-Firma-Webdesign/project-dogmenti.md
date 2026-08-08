---
name: project-dogmenti
description: "Dogmenti Hundeschule website redesign — status, structure, image sources"
metadata: 
  node_type: memory
  type: project
  originSessionId: be65c284-8184-415d-9df6-96a4ca0657d7
---

Redesign of **Dogmenti Hundeschule** (Berlin dog school; owner Stephanie Zänker) from https://www.dogmenti-hundeschule.de/. Built as static multi-page site in the working dir root (`index.html` + 10 more, `css/styles.css`, `js/main.js`, `img/`). Design: Organic Calm × Warm Craft — pine `#2c3d31`, oat `#f4eee3`, ochre `#c8823c`; Fraunces + Figtree; signature "das unsichtbare Band" scroll-drawn line.

**Real content facts** are locked in `_build/FACTS.md` (Fakten-Sperre). No named testimonials exist on the source site → none invented; no Referenzen page.

**Images** (`img/`): pulled the REAL Dogmenti photos (hero-highfive = chihuahua paw-to-hand, pack-nature, hall-wide + hall-training = the real hall, team-stephanie/annaluise/stefanie = the three real trainers — mapping verified from the source team page HTML order) plus 4 warm brand-safe Unsplash stock (stock-leash/training/golden/walk). Team portrait→name mapping is factual; hall photos only for "hall"; stock dogs are decorative.

**After first review** the user said it looked "too AI" → replaced ALL grey `.photo-ph` placeholders with real photos, added editorial art-direction (hero collage w/ floating card + Ken-Burns, cinematic full-bleed bands, bento with image tile, image-led features, real team faces, warm/muted tone treatments in the CSS "IMAGERY/FIGURES" section). See [[feedback-handcrafted-real-images]].

**Robustness:** page visibility no longer hinges on rAF — `html.js` guard + `setTimeout` fallbacks in main.js reveal content even in throttled/frozen renderers (the in-app preview browser has rAF/IO frozen, so screenshots don't work there; the site is fine in real browsers / double-click). Preview via a local PowerShell static server (scratchpad/serve2.ps1) — note its head-of-line quirk needed the load-event fallback.

Impressum/Datenschutz have real legal data + `[…]` placeholders → owner must finalise. Contact form is a mailto fallback → needs backend. Google Fonts loaded via CDN → offer self-hosting for full DSGVO.
