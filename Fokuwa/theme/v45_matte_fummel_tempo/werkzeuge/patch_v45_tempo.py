"""v45 Tempo Handy (26.09.2026), nach Benjamins PageSpeed-Bericht der Korbseite (Handy 66, LCP 6,8 s).
Aufruf im Ordner basis: python ../patch_v45_tempo.py
Jede Ersetzung muss genau einmal (bzw. so oft wie angegeben) treffen, sonst bricht das Skript ab."""
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')


def lesen(p):
    return open(p, encoding='utf-8', newline='').read()


def schreiben(p, s):
    open(p, 'w', encoding='utf-8', newline='').write(s)


def ersetze(p, alt, neu, anzahl=1):
    s = lesen(p)
    n = s.count(alt)
    if n != anzahl:
        raise SystemExit(f'{p}: {n} Treffer statt {anzahl} fuer {alt[:80]!r}')
    schreiben(p, s.replace(alt, neu))
    print('ok', p, '|', alt.strip()[:60])


def css_kommentare_raus(p):
    """CSS-Kommentare in gerenderten <style>-Bloecken werden Liquid-Kommentare: im Quelltext bleibt die
    Erklaerung stehen, beim Kunden kommt sie nicht mehr an. Ohne Bindestriche, damit kein Leerraum zwischen
    zwei Selektoren verschwindet."""
    s = lesen(p)
    gespart = 0

    def block(m):
        nonlocal gespart
        kopf, inhalt, fuss = m.group(1), m.group(2), m.group(3)
        # ⚠️ Stilbloecke in {% raw %}: dort waere ein Liquid-Kommentar Text in der CSS. Deshalb raw kurz beenden.
        roh = [(r.start(), r.end()) for r in re.finditer(r'\{%-?\s*raw\s*-?%\}.*?\{%-?\s*endraw\s*-?%\}', inhalt, flags=re.S)]
        offen_ohne_ende = re.search(r'\{%-?\s*raw\s*-?%\}(?!.*\{%-?\s*endraw)', inhalt, flags=re.S)
        if offen_ohne_ende:
            raise SystemExit(f'{p}: raw ohne endraw im Stilblock')

        def kom(k):
            nonlocal gespart
            text = k.group(0)
            if '{%' in text or '%}' in text or '{{' in text or '}}' in text:
                return text  # Liquid im Kommentar: nicht anfassen
            gespart += len(text.encode())
            innen = text[2:-2]
            if any(a <= k.start() < e for a, e in roh):
                return '{% endraw %}{% comment %}' + innen + '{% endcomment %}{% raw %}'
            return '{% comment %}' + innen + '{% endcomment %}'

        return kopf + re.sub(r'/\*.*?\*/', kom, inhalt, flags=re.S) + fuss

    neu = re.sub(r'(<style[^>]*>)(.*?)(</style>)', block, s, flags=re.S)
    schreiben(p, neu)
    print(f'ok {p} | CSS-Kommentare raus aus der Ausgabe: {gespart} Bytes')


# 1) Doppelte Vorverbindung: Shopify setzt cdn.shopify.com schon selbst (Link-Header und content_for_header).
ersetze('layout/theme.liquid',
        """    <link rel="preconnect" href="https://cdn.shopify.com" crossorigin>
""",
        """    {%- comment -%}
      v45 Tempo (26.09.2026): hier stand <link rel="preconnect" href="https://cdn.shopify.com" crossorigin>.
      Shopify setzt dieselbe Vorverbindung schon im Link-Header und in content_for_header; PageSpeed meldete
      „mehr als vier preconnect-Links“ und eine davon als ungenutzt.
    {%- endcomment -%}
""")

# 2) Warenkorb-CSS blockiert das erste Bild nicht mehr: es gilt nur in der Schublade (#cart-drawer …).
ersetze('layout/theme.liquid',
        """    {{ 'kk-warenkorb-marke.css' | asset_url | stylesheet_tag }}
""",
        """    {%- comment -%}
      v45 Tempo (26.09.2026): kk-warenkorb-marke.css betrifft nur die Schublade (#cart-drawer …) und den
      Kassenknopf beim Klick. Sie laedt deshalb ohne das erste Bild aufzuhalten (media=print, dann all);
      die Reihenfolge im Kaskadenbaum bleibt, weil das Element an derselben Stelle steht.
    {%- endcomment -%}
    <link rel="stylesheet" href="{{ 'kk-warenkorb-marke.css' | asset_url }}" media="print" onload="this.media='all'">
    <noscript>{{ 'kk-warenkorb-marke.css' | asset_url | stylesheet_tag }}</noscript>
""")

# 3) Erzwungener Umbruch im Einblende-Skript: innerHeight einmal vor der Schleife lesen, nicht nach jeder Klassenaenderung.
ersetze('layout/theme.liquid',
        """        var io = new IntersectionObserver(function (eintraege) {
          eintraege.forEach(function (e) {""",
        """        var io = new IntersectionObserver(function (eintraege) {
          // v45 Tempo (26.09.2026): einmal lesen, bevor die Schleife Klassen setzt. Innerhalb der Schleife
          // erzwang jedes window.innerHeight nach classList.add einen neuen Umbruch (PageSpeed: 76 ms).
          var hoehe = window.innerHeight;
          eintraege.forEach(function (e) {""")
ersetze('layout/theme.liquid',
        """              if (e.isIntersecting || e.boundingClientRect.top < window.innerHeight) {""",
        """              if (e.isIntersecting || e.boundingClientRect.top < hoehe) {""")

# 4) Wortmarke der Schublade erst nach dem Laden holen (sie ist beim Oeffnen der Seite unsichtbar).
ersetze('snippets/cart-drawer.liquid',
        """image_tag: alt: shop.name, class: 'kkwk__marke', loading: 'eager', fetchpriority: 'low', sizes: '130px' }}""",
        """image_tag: alt: shop.name, class: 'kkwk__marke', loading: 'lazy', fetchpriority: 'low', sizes: '130px' }}""",
        anzahl=2)
ersetze('layout/theme.liquid',
        """        if (document.readyState === 'complete') start();
        else window.addEventListener('load', function () { setTimeout(start, 0); }, { once: true });
      })();
    </script>
  </body>""",
        """        // v45 Tempo (26.09.2026): die Wortmarke der Schublade laedt nicht mehr vor dem ersten Bild mit
        // (loading=lazy in snippets/cart-drawer). Nach dem Laden der Seite holt sie der Browser vor, damit sie
        // beim ersten Oeffnen der Schublade schon da ist.
        function markeVorholen() {
          var m = document.querySelectorAll('img.kkwk__marke[loading="lazy"]');
          for (var j = 0; j < m.length; j++) m[j].loading = 'eager';
        }
        if (document.readyState === 'complete') { start(); markeVorholen(); }
        else window.addEventListener('load', function () { setTimeout(start, 0); setTimeout(markeVorholen, 1500); }, { once: true });
      })();
    </script>
  </body>""")

# 5) overflow-list.css (Horizon, 1,3 KB) direkt in den Schatten-DOM statt eigener Datei samt Preload.
ol_css = lesen('assets/overflow-list.css').strip()
ersetze('snippets/stylesheets.liquid',
        """{{ 'overflow-list.css' | asset_url | preload_tag: as: 'style' }}
""",
        """{%- comment -%} v45 Tempo (26.09.2026): overflow-list.css steht jetzt direkt in snippets/overflow-list (1,3 KB), kein Preload mehr. {%- endcomment -%}
""")
ersetze('snippets/overflow-list.liquid',
        """    {{ 'overflow-list.css' | asset_url | stylesheet_tag }}
""",
        """    {%- comment -%}
      v45 Tempo (26.09.2026): Inhalt von assets/overflow-list.css (Horizon) direkt hier. Als eigene Datei stand er
      bei PageSpeed unter „Anfragen zum Blockieren des Renderings“. Wer die Datei aendert, aendert auch hier.
    {%- endcomment -%}
    <style>""" + ol_css + """</style>
""")

# 6) Galerie: Bildgroesse passend zum echten Platz (Seitenrand 20/30/50 px, siehe --kk-rand in kk-hell.css).
alt_sizes = 'sizes="(max-width: 989px) 100vw, 660px"'
neu_sizes = 'sizes="(max-width: 479px) calc(100vw - 40px), (max-width: 749px) calc(100vw - 60px), (max-width: 989px) calc(100vw - 100px), 660px"'
ersetze('sections/kk-produkt.liquid', alt_sizes, neu_sizes, anzahl=2)
ersetze('sections/kk-produkt.liquid',
        """                        {%- for kk_w in (1..5) -%}
                          {%- case kk_w -%}{%- when 1 -%}{%- assign kk_wz = 500 -%}{%- when 2 -%}{%- assign kk_wz = 750 -%}{%- when 3 -%}{%- assign kk_wz = 900 -%}{%- when 4 -%}{%- assign kk_wz = 1100 -%}{%- else -%}{%- assign kk_wz = 1400 -%}{%- endcase -%}
""",
        """                        {%- comment -%} v45 Tempo (26.09.2026): Stufen 400 und 660 dazu, Handy mit 412 px laedt 660 statt 750. {%- endcomment -%}
                        {%- assign kk_titel_breiten = '400,500,660,750,900,1100,1400' | split: ',' -%}
                        {%- for kk_w in kk_titel_breiten -%}
                          {%- assign kk_wz = kk_w | plus: 0 -%}
""")
ersetze('sections/kk-produkt.liquid',
        """                      {%- assign kk_breiten = '500,750,900,1100,1400' | split: ',' -%}""",
        """                      {%- assign kk_breiten = '400,500,660,750,900,1100,1400' | split: ',' -%}""")
# Miniaturen: niedrige Prioritaet, das Titelbild geht vor.
ersetze('sections/kk-produkt.liquid',
        """sizes="(max-width: 749px) 64px, 90px" alt="" loading="lazy" decoding="async" width="90" height="90">""",
        """sizes="(max-width: 749px) 64px, 90px" alt="" loading="lazy" decoding="async" fetchpriority="low" width="90" height="90">""")

# 7) Miniaturen ohne Swipers a11y-Modul: es setzte role="group" auf die <button> (PageSpeed: ARIA-Rolle
#    unpassend) und ueberschrieb unser aria-label „Bild 1“ mit „1 / 10“.
ersetze('assets/kk-produkt.js',
        """        watchSlidesProgress: true,
        preloadImages: false,
        initialSlide: start
      });""",
        """        watchSlidesProgress: true,
        preloadImages: false,
        /* v45 (26.09.2026): kein a11y-Modul fuer die Miniaturen, sie sind schon <button> mit aria-label. */
        a11y: { enabled: false },
        initialSlide: start
      });""")

# 8) CSS-Kommentare aus den gerenderten Stilbloecken (Shop-Raster, Produktseite, theme.liquid).
for p in ('sections/shop-raster.liquid', 'sections/kk-produkt.liquid', 'layout/theme.liquid'):
    css_kommentare_raus(p)

# 9) Herbst-Leiste am Handy: neue Datei 720 x 120 (vorher 840 x 140, 18 KB).
ersetze('sections/kk-herbst-leiste.liquid',
        """srcset="{{ 'kk-herbst-leiste-handy.webp' | asset_url }}" width="840" height="176">""",
        """srcset="{{ 'kk-herbst-leiste-handy.webp' | asset_url }}" width="720" height="120">""")
print('fertig')
