"""v39 Tempo Handy, Runde 3a (26.09.2026): Horizon-Module nur dort laden, wo ihre Elemente vorkommen.
Gemessen auf 10 Seiten mit gefuelltem Warenkorb, offener Schublade, Suche mit Treffern und offenem Menue
(scratchpad/tempo/elemente.mjs). Schlank: Startseite, Shop (collection.shop), Inhaltsseiten, Produktseiten.
Warenkorb, Suche, allgemeine Kollektion, Blog und Theme-Editor laden unveraendert alles.
Aufruf: python patch_tempo_3.py <theme-ordner>"""
import io
import re
import sys

T = sys.argv[1]
P = f'{T}/snippets/scripts.liquid'
s = io.open(P, encoding='utf-8', newline='').read()


def modul(name, einrueck=''):
    return (f'{einrueck}<script\n{einrueck}  src="{{{{ \'{name}.js\' | asset_url }}}}"\n{einrueck}  type="module"\n'
            f'{einrueck}  fetchpriority="low"\n{einrueck}></script>\n')


def einmal(alt, neu):
    global s
    n = s.count(alt)
    if n != 1:
        raise SystemExit(f'{n}x gefunden: {alt[:80]!r}')
    s = s.replace(alt, neu)


# 1. Schalter vor den Modulen
KOPF = """{%- comment -%}
  Tempo Handy (26.09.2026): Horizon laedt hier rund 30 Module auf JEDER Seite. Gemessen auf 10 Seiten (auch mit
  gefuelltem Warenkorb, offener Schublade, Suche mit Treffern und offenem Menue): 16 davon definieren Elemente, die
  nirgends vorkommen, 5 weitere braucht nur der Schnellkauf auf Warenkorb- und Suchseite. Auf den schlanken Seiten
  bleiben sie weg. Wer eine Seite mit Horizon-Produktkarten, Schnellkauf, Mengenwaehler oder Slideshow baut,
  muss die Vorlage hier ausnehmen (kk_schlank), sonst fehlen die Skripte.
{%- endcomment -%}
{%- liquid
  assign kk_schlank = false
  assign kk_ohne_kauf = false
  unless request.design_mode
    if template.name == 'index' or template.name == 'page' or template.name == 'product'
      assign kk_schlank = true
    elsif template.name == 'collection' and template.suffix == 'shop'
      assign kk_schlank = true
    endif
    if template.name == 'index' or template.name == 'page'
      assign kk_ohne_kauf = true
    elsif template.name == 'collection' and template.suffix == 'shop'
      assign kk_ohne_kauf = true
    endif
  endunless
-%}
"""
einmal(modul('popover-polyfill'), KOPF + """{%- if kk_schlank -%}
  {%- comment -%} Popover-Polyfill nur fuer Browser ohne Popover (Safari vor 17). {%- endcomment -%}
  <script>
    if (!HTMLElement.prototype.hasOwnProperty('popover')) {
      var kkPop = document.createElement('script');
      kkPop.type = 'module';
      kkPop.src = '{{ 'popover-polyfill.js' | asset_url }}';
      document.head.appendChild(kkPop);
    }
  </script>
{%- else -%}
""" + modul('popover-polyfill') + "{%- endif -%}\n")

# 2. Schnellkauf, Variantenwaehler, Produktkarte nur ausserhalb der schlanken Seiten
einmal(modul('quick-add'), "{%- unless kk_schlank -%}\n" + modul('quick-add') + "{%- endunless -%}\n")
einmal(modul('variant-picker') + modul('product-card') + modul('product-form') + modul('fly-to-cart'),
       "{%- unless kk_schlank -%}\n" + modul('variant-picker') + modul('product-card') + "{%- endunless -%}\n"
       + "{%- unless kk_ohne_kauf -%}\n" + modul('product-form') + modul('fly-to-cart') + "{%- endunless -%}\n")

# 3. Nirgends genutzte Module (auf den schlanken Seiten)
REIHE = ['media', 'product-price', 'product-sku', 'product-inventory', 'show-more', 'slideshow', 'layered-slideshow',
         'anchored-popover', 'floating-panel', 'video-background', 'component-quantity-selector', 'media-gallery',
         'rte-formatter', 'volume-pricing', 'price-per-item', 'volume-pricing-info']
block = ''.join(modul(n) for n in REIHE)
einmal(block, "{%- unless kk_schlank -%}\n" + block + "{%- endunless -%}\n")

# 4. Horizons Klebe-Kaufleiste: Element kommt auf unseren Produktseiten nicht vor (eigene Kaufleiste in kk-produkt)
einmal(modul('sticky-add-to-cart', '  '),
       "  {%- unless kk_schlank -%}\n" + modul('sticky-add-to-cart', '  ') + "  {%- endunless -%}\n")

io.open(P, 'w', encoding='utf-8', newline='').write(s)
print('ok scripts.liquid')
