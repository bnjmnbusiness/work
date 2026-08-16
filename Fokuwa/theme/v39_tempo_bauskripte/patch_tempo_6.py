"""v39 Tempo Handy, Runde 3d (26.09.2026): Zahlungslogos der Fusszeile als Bilddatei statt eingebettetem SVG.
Zehn Logos waren 25 KB im HTML jeder Seite; als <img> kommen sie aus Shopifys CDN und erst, wenn man unten ist.
Gleiche Groesse (Klasse kkfz__zahlicon: 38 x 24, am Handy 28 x 18). Aufruf: python patch_tempo_6.py <theme-ordner>"""
import io
import sys

T = sys.argv[1]
P = f'{T}/sections/kk-fusszeile.liquid'
s = io.open(P, encoding='utf-8', newline='').read()
alt = """          <li>{{ type | payment_type_svg_tag: class: 'kkfz__zahlicon' }}</li>"""
neu = """          {%- comment -%} Tempo Handy (26.09.2026): als Bilddatei statt eingebettet, spart 25 KB HTML je Seite. {%- endcomment -%}
          <li><img class="kkfz__zahlicon" src="{{ type | payment_type_img_url }}" alt="{{ type | replace: '_', ' ' | capitalize }}" width="38" height="24" loading="lazy" decoding="async"></li>"""
if s.count(alt) != 1:
    raise SystemExit(f'{s.count(alt)}x gefunden')
io.open(P, 'w', encoding='utf-8', newline='').write(s.replace(alt, neu))
print('ok kk-fusszeile.liquid')
