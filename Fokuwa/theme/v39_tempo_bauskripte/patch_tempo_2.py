"""v39 Tempo Handy, Runde 2 (26.09.2026): Style-Bloecke vor das Markup ihrer Section.
Grund: Der Stil stand hinter dem Markup. Der Browser zeichnete den Abschnitt ungestylt und schob ihn beim Eintreffen
des Stils zurecht (Mattenseite: Layout-Verschiebung 0,855). Zwischen alter und neuer Stelle liegt kein anderes
Stylesheet, die Kaskade bleibt gleich. Aufruf: python patch_tempo_2.py <theme-ordner>"""
import io
import re
import sys

T = sys.argv[1]
DATEIEN = ['kk-aktionsbanner', 'kk-garantie', 'kk-material', 'kk-mitohne', 'kk-produkt', 'kk-vertrauensleiste',
           'kk-zeitstrahl', 'shop-raster']
MUSTER = re.compile(r'<style>\{% raw %\}.*?\{% endraw %\}</style>\n?', re.S)
HINWEIS = ("{%- comment -%} Tempo Handy (26.09.2026): Stil VOR dem Markup, sonst zeichnet der Browser den Abschnitt "
           "erst ungestylt und schiebt ihn dann zurecht (Layout-Verschiebung). {%- endcomment -%}\n")
for name in DATEIEN:
    p = f'{T}/sections/{name}.liquid'
    s = io.open(p, encoding='utf-8', newline='').read()
    treffer = list(MUSTER.finditer(s))
    if len(treffer) != 1:
        raise SystemExit(f'{name}: {len(treffer)} Style-Bloecke')
    m = treffer[0]
    markup = min([i for i in (s.find('<section'), s.find('<div'), s.find('<ul'), s.find('<aside')) if i >= 0])
    if m.start() < markup:
        raise SystemExit(f'{name}: Stil steht schon vor dem Markup')
    block = m.group(0)
    if not block.endswith('\n'):
        block += '\n'
    rest = s[:m.start()] + s[m.end():]
    neu = HINWEIS + block + rest
    io.open(p, 'w', encoding='utf-8', newline='').write(neu)
    print(f'ok {name}: {len(block)} Zeichen nach vorn')
