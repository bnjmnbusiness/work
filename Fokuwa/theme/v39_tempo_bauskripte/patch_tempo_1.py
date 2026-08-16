"""v39 Tempo Handy, Runde 1 (26.09.2026). Aufruf im Ordner mit dem Theme: python patch_tempo_1.py <theme-ordner>
Jede Ersetzung muss genau einmal passen, sonst bricht das Skript ab."""
import io
import sys

T = sys.argv[1]


def ersetze(datei, alt, neu):
    p = f'{T}/{datei}'
    s = io.open(p, encoding='utf-8', newline='').read()
    n = s.count(alt)
    if n != 1:
        raise SystemExit(f'{datei}: {n}x gefunden: {alt[:100]!r}')
    io.open(p, 'w', encoding='utf-8', newline='').write(s.replace(alt, neu))
    print('ok', datei, '|', alt.strip().splitlines()[0][:70])


# 1. Matte-Sprung (CLS 0,855): kk-staffel.css kam erst im Body, die Seite wurde vorher halb gezeichnet.
#    Jetzt als normales Stylesheet am Ende des Kopfs, also an derselben Stelle der Kaskade wie bisher
#    (nach kk-hell.css, kk-warenkorb-marke.css und den beiden Inline-Stilen), aber vor dem ersten Zeichnen.
ersetze('layout/theme.liquid',
        """      <script src="{{ 'swiper-bundle.min.js' | asset_url }}" defer></script>
      <link rel="preload" href="{{ 'kk-staffel.css' | asset_url }}" as="style">
""",
        """      <script src="{{ 'swiper-bundle.min.js' | asset_url }}" defer></script>
""")
ersetze('layout/theme.liquid',
        """        .kkbb__stufe--gratis .kkbb__summe { font-size: 1.375rem; }
      }
    </style>
    {%- endif -%}
  </head>
""",
        """        .kkbb__stufe--gratis .kkbb__summe { font-size: 1.375rem; }
      }
    </style>
    {%- endif -%}
    {%- comment -%}
      Tempo Handy (26.09.2026): kk-staffel.css stand bisher als <link> mitten im Body (Snippet kk-staffel).
      Der Browser zeichnete die Galerie vorher schon einmal, dann rutschte beim Eintreffen alles an seinen
      Platz: Layout-Verschiebung 0,855 auf der Mattenseite (Lighthouse Handy). Hier, am Ende des Kopfs,
      steht die Datei in der Kaskade an derselben Stelle relativ zu kk-hell.css und den Inline-Stilen.
    {%- endcomment -%}
    {%- if template.name == 'product' -%}
      <link rel="stylesheet" href="{{ 'kk-staffel.css' | asset_url }}" data-kk-staffel>
    {%- endif -%}
  </head>
""")
ersetze('snippets/kk-staffel.liquid',
        """{%- comment -%}
  Tempo (12.09.2026): Die 65 KB CSS der Set-Box (kein Liquid darin) liegen in
  `assets/kk-staffel.css`; `layout/theme.liquid` laedt sie auf Produktseiten per preload vor.
{%- endcomment -%}
<link rel="stylesheet" href="{{ 'kk-staffel.css' | asset_url }}" data-kk-staffel>
""",
        """{%- comment -%}
  Tempo (12.09.2026): Die 65 KB CSS der Set-Box (kein Liquid darin) liegen in
  `assets/kk-staffel.css`. Seit 26.09.2026 laedt `layout/theme.liquid` sie am Ende des Kopfs
  (vorher stand hier ein <link> im Body; die Seite wurde davor halb gezeichnet und sprang).
{%- endcomment -%}
""")

# 2. view-transitions.js nur laden, wenn Seitenuebergaenge eingeschaltet sind (beide Schalter stehen auf aus,
#    das Skript lief trotzdem und kostete am Handy bis zu 170 ms am Stueck).
ersetze('snippets/scripts.liquid',
        """<script
  src="{{ 'view-transitions.js' | asset_url }}"
  async
  {% if settings.page_transition_enabled or settings.transition_to_main_product %}
    blocking="render"
  {% endif %}
></script>
""",
        """{%- comment -%}
  Tempo Handy (26.09.2026): nur laden, wenn ein Seitenuebergang eingeschaltet ist. Beide Schalter stehen
  auf aus; das Skript lief trotzdem bei jedem Seitenaufruf (Handy bis 170 ms am Stueck).
{%- endcomment -%}
{%- if settings.page_transition_enabled or settings.transition_to_main_product -%}
<script
  src="{{ 'view-transitions.js' | asset_url }}"
  async
  blocking="render"
></script>
{%- endif -%}
""")

# 3. Laufende Bewertungsreihe: erst rechnen, wenn der IntersectionObserver die Reihe im Bild meldet.
#    Bisher stand `sichtbar` anfangs auf true; bis zur ersten Meldung (am Handy beim Laden Sekunden spaeter)
#    schrieb sie jedes Bild scrollLeft, obwohl sie weit unten lag (0,44 s Rechenzeit im Profil).
ersetze('sections/kk-bewertungen.liquid',
        'var nutzer = false, nutzerUhr = null, maus = false, sichtbar = true;',
        "var nutzer = false, nutzerUhr = null, maus = false, sichtbar = !('IntersectionObserver' in window);")

# 4. Preisformat: ein Formatierer statt bei jedem Aufruf ein neuer (toLocaleString mit Optionen baut jedes
#    Mal Intl.NumberFormat neu; im Profil 0,19 s). Ausgabe identisch, z. B. „49,95 €“.
ersetze('assets/kk-staffel.js',
        """      geld(cent) {
        return (cent / 100).toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
      }""",
        """      geld(cent) {
        // Tempo Handy (26.09.2026): einmal gebauter Formatierer, gleiche Ausgabe wie toLocaleString.
        const f = window.__kkGeldFormat || (window.__kkGeldFormat = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
        return f.format(cent / 100) + ' €';
      }""")
ersetze('assets/kk-produkt.js',
        """  function geld(betrag) {
    return betrag.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
  }""",
        """  function geld(betrag) {
    /* Tempo Handy (26.09.2026): einmal gebauter Formatierer, gleiche Ausgabe wie toLocaleString. */
    var f = window.__kkGeldFormat || (window.__kkGeldFormat = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
    return f.format(betrag) + ' €';
  }""")

# 5. Galerie: die naechste Folie erst nach dem Laden der Seite vorladen. Bisher kam sie sofort mit
#    (Korb: 200 KB fuer Folie 2, waehrend das Titelbild noch lud).
ersetze('assets/kk-produkt.js',
        """      lazy: { loadPrevNext: true, loadPrevNextAmount: 1, loadOnTransitionStart: true, checkInView: false },""",
        """      /* Tempo Handy (26.09.2026): loadPrevNext erst nach dem Laden der Seite (siehe vorladenSpaeter). */
      lazy: { loadPrevNext: false, loadPrevNextAmount: 1, loadOnTransitionStart: true, checkInView: false },""")
ersetze('assets/kk-produkt.js',
        """    /* Layout kann beim Start 0 breit sein (Hintergrund-Tab): nachmessen. */
    var nachmessen = function () { try { sw.update(); if (thumbs) thumbs.update(); } catch (e) {} };""",
        """    /* Tempo Handy (26.09.2026): die Nachbarfolie erst laden, wenn die Seite fertig ist und der Browser
       Luft hat. Wer vorher wischt, bekommt die Zielfolie ueber loadOnTransitionStart wie bisher. */
    var vorladenSpaeter = function () {
      var los = function () {
        try {
          if (sw.destroyed) return;
          sw.params.lazy.loadPrevNext = true;
          if (sw.lazy && sw.lazy.load) sw.lazy.load();
        } catch (e) {}
      };
      var danach = function () { if ('requestIdleCallback' in window) window.requestIdleCallback(los, { timeout: 2500 }); else setTimeout(los, 1200); };
      if (document.readyState === 'complete') danach(); else window.addEventListener('load', danach, { once: true });
    };
    vorladenSpaeter();
    /* Layout kann beim Start 0 breit sein (Hintergrund-Tab): nachmessen. */
    var nachmessen = function () { try { sw.update(); if (thumbs) thumbs.update(); } catch (e) {} };""")

# 6. Miniaturen: 64 px (Handy) bzw. 90 px (Desktop) breit angezeigt, geladen wurden 200 px.
ersetze('sections/kk-produkt.liquid',
        """                  <img src="{{ media.preview_image | image_url: width: 200 }}" alt="" loading="lazy" width="90" height="90">""",
        """                  {%- comment -%} Tempo Handy (26.09.2026): passende Breite statt immer 200 px. {%- endcomment -%}
                  <img src="{{ media.preview_image | image_url: width: 180 }}" srcset="{{ media.preview_image | image_url: width: 120 }} 120w, {{ media.preview_image | image_url: width: 180 }} 180w, {{ media.preview_image | image_url: width: 270 }} 270w" sizes="(max-width: 749px) 64px, 90px" alt="" loading="lazy" decoding="async" width="90" height="90">""")

# 7. Bilder weiter unten (Material, Mit/Ohne usw.): niedrige Prioritaet, damit sie beim Laden nicht mit
#    dem Titelbild um die Leitung konkurrieren (Chrome laedt lazy-Bilder am langsamen Handy schon 2500 px vorher).
ersetze('snippets/kk-bild-quelle.liquid',
        """    loading="lazy"
    decoding="async"
  >""",
        """    loading="lazy"
    decoding="async"
    fetchpriority="low"
  >""")
print('Runde 1 fertig')
