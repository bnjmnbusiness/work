"""v39 Tempo Handy, Runde 3b (26.09.2026): leichtere Galerie und spaetes Laden der Bilder unter dem ersten Bildschirm.
PageSpeed rechnet das Handy-Ergebnis aus allem hoch, was vor dem groessten Bild startet (Korb live: 717 KB Bilder,
davon rund 275 KB weit unten). Aufruf: python patch_tempo_4.py <theme-ordner>"""
import io
import sys

T = sys.argv[1]
PLATZ = ("data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%22{w}%22%20height=%22{h}%22/%3E")


def ersetze(datei, alt, neu, anzahl=1):
    p = f'{T}/{datei}'
    s = io.open(p, encoding='utf-8', newline='').read()
    n = s.count(alt)
    if n != anzahl:
        raise SystemExit(f'{datei}: {n}x statt {anzahl}x gefunden: {alt[:100]!r}')
    io.open(p, 'w', encoding='utf-8', newline='').write(s.replace(alt, neu))
    print('ok', datei, '|', alt.strip().splitlines()[0][:80])


# ── A. Galerie: Qualitaet 75 und eine 750-px-Stufe (am Handy 412 px x 1,75 = 721 px) ─────────────────────────
#    Gemessen: Titelbild Korb 83 -> 34 KB, Matte 152 -> 70 KB, Fummelbrett 141 -> 59 KB; am Handy kein Unterschied.
KP = 'sections/kk-produkt.liquid'
ersetze(KP, """                      {{ media.preview_image | image_url: width: 1400 | image_tag: loading: 'eager', fetchpriority: 'high', widths: '500, 700, 900, 1100, 1400', sizes: '(max-width: 989px) 100vw, 660px', alt: media.alt }}""",
        """                      {%- comment -%} Tempo Handy (26.09.2026): Qualitaet 75 und Stufe 750, halbiert das Titelbild. {%- endcomment -%}
                      {%- capture kk_titel_satz -%}
                        {%- for kk_w in (1..5) -%}
                          {%- case kk_w -%}{%- when 1 -%}{%- assign kk_wz = 500 -%}{%- when 2 -%}{%- assign kk_wz = 750 -%}{%- when 3 -%}{%- assign kk_wz = 900 -%}{%- when 4 -%}{%- assign kk_wz = 1100 -%}{%- else -%}{%- assign kk_wz = 1400 -%}{%- endcase -%}
                          {{ media.preview_image | image_url: width: kk_wz }}&quality=75 {{ kk_wz }}w{% unless forloop.last %}, {% endunless %}
                        {%- endfor -%}
                      {%- endcapture -%}
                      <img src="{{ media.preview_image | image_url: width: 750 }}&quality=75" srcset="{{ kk_titel_satz | strip }}" sizes="(max-width: 989px) 100vw, 660px" width="{{ media.preview_image.width }}" height="{{ media.preview_image.height }}" alt="{{ media.alt | escape }}" loading="eager" fetchpriority="high">""")
ersetze(KP, """                      {%- assign kk_breiten = '500,700,900,1100,1400' | split: ',' -%}""",
        """                      {%- assign kk_breiten = '500,750,900,1100,1400' | split: ',' -%}""")
ersetze(KP, """                          {{ media.preview_image | image_url: width: kk_wz }} {{ kk_wz }}w{% unless forloop.last %}, {% endunless %}""",
        """                          {{ media.preview_image | image_url: width: kk_wz }}&quality=75 {{ kk_wz }}w{% unless forloop.last %}, {% endunless %}""")
ersetze(KP, """<img class="swiper-lazy" data-src="{{ media.preview_image | image_url: width: 900 }}" """,
        """<img class="swiper-lazy" data-src="{{ media.preview_image | image_url: width: 750 }}&quality=75" """)
ersetze(KP, """<img src="{{ media.preview_image | image_url: width: 180 }}" srcset="{{ media.preview_image | image_url: width: 120 }} 120w, {{ media.preview_image | image_url: width: 180 }} 180w, {{ media.preview_image | image_url: width: 270 }} 270w" """,
        """<img src="{{ media.preview_image | image_url: width: 180 }}&quality=75" srcset="{{ media.preview_image | image_url: width: 120 }}&quality=75 120w, {{ media.preview_image | image_url: width: 180 }}&quality=75 180w, {{ media.preview_image | image_url: width: 270 }}&quality=75 270w" """)

# ── B. kk-bild-satz: neuer Schalter `spaet` ───────────────────────────────────────────────────────────────────
ersetze('snippets/kk-bild-satz.liquid',
        """  @param {boolean} [eager] - LCP-Bild: sofort und mit hoher Prioritaet
{% enddoc %}""",
        """  @param {boolean} [eager] - LCP-Bild: sofort und mit hoher Prioritaet
  @param {boolean} [spaet] - Bild unter dem ersten Bildschirm: laedt erst nach dem Seitenaufbau (Lader in
    layout/theme.liquid, Tempo Handy 26.09.2026). Ein Platzhalter mit gleichem Seitenverhaeltnis haelt den Platz.
{% enddoc %}""")
ersetze('snippets/kk-bild-satz.liquid',
        """<img src="{{ standard }}" srcset="{{ satz }}" sizes="{{ sizes | default: '100vw' }}" alt="{{ alt | escape }}"{% if klasse %} class="{{ klasse }}"{% endif %}{% if width %} width="{{ width }}"{% endif %}{% if height %} height="{{ height }}"{% endif %}{% if eager %} loading="eager" fetchpriority="high"{% else %} loading="lazy" decoding="async"{% endif %}>""",
        """{%- if spaet and eager != true -%}
<img src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%22{{ width | default: 1 }}%22%20height=%22{{ height | default: 1 }}%22/%3E" data-src="{{ standard }}" data-srcset="{{ satz }}" data-kk-spaet sizes="{{ sizes | default: '100vw' }}" alt="{{ alt | escape }}"{% if klasse %} class="{{ klasse }}"{% endif %}{% if width %} width="{{ width }}"{% endif %}{% if height %} height="{{ height }}"{% endif %} loading="lazy" decoding="async">
{%- else -%}
<img src="{{ standard }}" srcset="{{ satz }}" sizes="{{ sizes | default: '100vw' }}" alt="{{ alt | escape }}"{% if klasse %} class="{{ klasse }}"{% endif %}{% if width %} width="{{ width }}"{% endif %}{% if height %} height="{{ height }}"{% endif %}{% if eager %} loading="eager" fetchpriority="high"{% else %} loading="lazy" decoding="async"{% endif %}>
{%- endif -%}""")

# ── C. kk-bild-quelle: Schalter `spaet` durchreichen ──────────────────────────────────────────────────────────
ersetze('snippets/kk-bild-quelle.liquid',
        """  @param {string} [klasse]
{% enddoc %}""",
        """  @param {string} [klasse]
  @param {boolean} [spaet] - laedt erst nach dem Seitenaufbau (siehe kk-bild-satz)
{% enddoc %}""")
ersetze('snippets/kk-bild-quelle.liquid',
        """  <img
    src="{{ asset | asset_url }}"
    srcset="{{ klein | asset_url }} 700w, {{ asset | asset_url }} 1200w\"""",
        """  <img
    {% if spaet %}src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%22{{ width | default: 1 }}%22%20height=%22{{ height | default: 1 }}%22/%3E" data-src="{{ asset | asset_url }}" data-srcset="{{ klein | asset_url }} 700w, {{ asset | asset_url }} 1200w" data-kk-spaet{% else %}src="{{ asset | asset_url }}"
    srcset="{{ klein | asset_url }} 700w, {{ asset | asset_url }} 1200w"{% endif %}""")
ersetze('snippets/kk-bild-quelle.liquid',
        """max: 1200, width: width, height: height, klasse: klasse -%}""",
        """max: 1200, width: width, height: height, klasse: klasse, spaet: spaet -%}""")

# ── D. Aufrufer: Abschnitte, die auf keiner Seite oben stehen, laden spaet ─────────────────────────────────────
for datei, alt in [
    ('sections/kk-bewertungen.liquid', "sizes: '96px', widths: '150,300', max: 300, width: 96, height: 96 -%}"),
    ('sections/kk-bewertungen.liquid', "sizes: '214px', widths: '300,450,600', max: 600, width: 460, height: 460 -%}"),
    ('sections/kk-bewertungen.liquid', "sizes: '(max-width: 749px) 60vw, 214px', widths: '300,450,600', max: 600, width: 460, height: 460 -%}"),
    ('sections/kk-bild-text.liquid', "sizes: '(max-width: 989px) 100vw, 640px', widths: '400,600,800,1000,1200', max: 1200, width: 800, height: 800 -%}"),
    ('sections/kk-collage.liquid', "sizes: '(max-width: 749px) 50vw, 33vw', widths: '300,400,600,800,1000', max: 1000, width: 700, height: 700 -%}"),
    ('sections/kk-gruender.liquid', "sizes: '(max-width: 989px) 100vw, 640px', widths: '400,600,800,1000,1200', max: 1200, width: 1000, height: 750 -%}"),
    ('sections/kk-vorteile-diagramm.liquid', "sizes: '(max-width: 749px) 70vw, 320px', widths: '300,400,600,900', max: 900, width: 600, height: 600 -%}"),
    ('sections/kk-material.liquid', "sizes: '(max-width: 749px) 100vw, 560px', width: 1200, height: 1500 -%}"),
]:
    ersetze(datei, alt, alt.replace(' -%}', ', spaet: true -%}'))
ersetze('sections/kk-garantie.liquid', "sizes: '(max-width: 749px) 46vw, 280px', widths: '300,400,600,800', max: 800, width: 600, height: 600 -%}",
        "sizes: '(max-width: 749px) 46vw, 280px', widths: '300,400,600,800', max: 800, width: 600, height: 600, spaet: true -%}", anzahl=2)
ersetze('sections/kk-mitohne.liquid', "sizes: '(max-width: 749px) 46vw, 600px', width: 1200, height: 900 -%}",
        "sizes: '(max-width: 749px) 46vw, 600px', width: 1200, height: 900, spaet: true -%}", anzahl=2)
# Karten: auf „Ueber uns“ steht der erste Kartenblock direkt unter der Story, erst ab dem 3. Abschnitt spaet
ersetze('sections/kk-karten.liquid',
        "sizes: '(max-width: 749px) 100vw, (max-width: 989px) 50vw, 420px', widths: '400,600,800,900', max: 900, width: 800, height: 800 -%}",
        "sizes: '(max-width: 749px) 100vw, (max-width: 989px) 50vw, 420px', widths: '400,600,800,900', max: 900, width: 800, height: 800, spaet: kk_karten_spaet -%}")
p = f'{T}/sections/kk-karten.liquid'
s = io.open(p, encoding='utf-8', newline='').read()
s = ("{%- comment -%} Tempo Handy (26.09.2026): Bilder ab dem 3. Abschnitt laden erst nach dem Seitenaufbau. {%- endcomment -%}\n"
     "{%- liquid\n  assign kk_karten_spaet = false\n  if section.index > 2\n    assign kk_karten_spaet = true\n  endif\n-%}\n") + s
io.open(p, 'w', encoding='utf-8', newline='').write(s)
print('ok sections/kk-karten.liquid | Schalter kk_karten_spaet')

# ── E. Shop-Raster: auf Produkt- und Inhaltsseiten spaet; Hover-Bild nur mit Maus (oder bei Tastaturfokus) ─────
SR = 'sections/shop-raster.liquid'
ersetze(SR, """                {%- if produkt.featured_media -%}
                  {{
                    produkt.featured_media.preview_image
                    | image_url: width: 1400
                    | image_tag:
                      widths: '400,600,800,1000,1400',
                      sizes: kk_sizes,
                      alt: bild_alt,
                      class: 'kkshop__img kkshop__img--eins',
                      loading: kk_laden
                  }}
                  {%- if zweites and section.settings.hover_bild -%}
                    {{
                      zweites.preview_image
                      | image_url: width: 1400
                      | image_tag:
                        widths: '400,600,800,1000,1400',
                        sizes: kk_sizes,
                        alt: '',
                        class: 'kkshop__img kkshop__img--zwei',
                        loading: 'lazy'
                    }}
                  {%- endif -%}""",
        """                {%- if produkt.featured_media -%}
                  {%- comment -%}
                    Tempo Handy (26.09.2026): Auf Produkt- und Inhaltsseiten steht das Raster weit unten, die Bilder
                    laden erst nach dem Seitenaufbau (data-kk-spaet, Lader in layout/theme.liquid). Das Hover-Bild
                    laedt nur mit Maus oder bei Tastaturfokus; am Handy wird es nie gezeigt.
                  {%- endcomment -%}
                  {%- capture kk_bild_eins -%}
                  {{
                    produkt.featured_media.preview_image
                    | image_url: width: 1400
                    | image_tag:
                      widths: '400,600,800,1000,1400',
                      sizes: kk_sizes,
                      alt: bild_alt,
                      class: 'kkshop__img kkshop__img--eins',
                      loading: kk_laden
                  }}
                  {%- endcapture -%}
                  {%- if template.name == 'product' or template.name == 'page' -%}
                    {{ kk_bild_eins | replace: ' srcset="', ' data-srcset="' | replace: ' src="', ' data-kk-spaet src="KKPLATZ" data-src="' | replace: 'KKPLATZ', 'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%221%22%20height=%221%22/%3E' }}
                  {%- else -%}
                    {{ kk_bild_eins }}
                  {%- endif -%}
                  {%- if zweites and section.settings.hover_bild -%}
                    {%- capture kk_bild_zwei -%}
                    {{
                      zweites.preview_image
                      | image_url: width: 1400
                      | image_tag:
                        widths: '400,600,800,1000,1400',
                        sizes: kk_sizes,
                        alt: '',
                        class: 'kkshop__img kkshop__img--zwei',
                        loading: 'lazy'
                    }}
                    {%- endcapture -%}
                    {{ kk_bild_zwei | replace: ' srcset="', ' data-srcset="' | replace: ' src="', ' data-kk-spaet data-kk-hover src="KKPLATZ" data-src="' | replace: 'KKPLATZ', 'data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%221%22%20height=%221%22/%3E' }}
                  {%- endif -%}""")

# ── F. Lader am Ende der Seite ─────────────────────────────────────────────────────────────────────────────────
ersetze('layout/theme.liquid', """  </body>
</html>""", """    {%- comment -%}
      Tempo Handy (26.09.2026): Bilder mit data-kk-spaet (Abschnitte unter dem ersten Bildschirm) bekommen ihre
      Adresse erst nach dem Seitenaufbau, sobald sie bis auf 900 px an den Bildschirm herankommen. PageSpeed rechnet
      das Handy-Ergebnis aus allem hoch, was vor dem groessten Bild startet. Hover-Bilder (data-kk-hover) laden nur
      mit Maus oder bei Tastaturfokus auf ihrer Karte. Gesetzt in snippets/kk-bild-satz, kk-bild-quelle, shop-raster.
    {%- endcomment -%}
    <script>
      (function () {
        'use strict';
        var maus = !!(window.matchMedia && window.matchMedia('(hover: hover)').matches);
        function laden(img) {
          if (!img.hasAttribute('data-kk-spaet')) return;
          if (img.dataset.srcset) { img.setAttribute('srcset', img.dataset.srcset); img.removeAttribute('data-srcset'); }
          if (img.dataset.src) { img.setAttribute('src', img.dataset.src); img.removeAttribute('data-src'); }
          img.removeAttribute('data-kk-spaet');
        }
        function start() {
          var alle = document.querySelectorAll('img[data-kk-spaet]');
          var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (eintraege) {
            eintraege.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); laden(e.target); } });
          }, { rootMargin: '900px 900px' }) : null;
          for (var i = 0; i < alle.length; i++) {
            var img = alle[i];
            if (img.hasAttribute('data-kk-hover') && !maus) {
              var karte = img.closest('a, [tabindex]');
              if (karte) karte.addEventListener('focusin', laden.bind(null, img), { once: true });
              continue;
            }
            if (io) io.observe(img); else laden(img);
          }
        }
        if (document.readyState === 'complete') start();
        else window.addEventListener('load', function () { setTimeout(start, 0); }, { once: true });
      })();
    </script>
  </body>
</html>""")
print('Runde 3b fertig')
