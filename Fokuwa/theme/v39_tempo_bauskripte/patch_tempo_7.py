"""v39 Tempo Handy, Runde 4 (26.09.2026): CSS unbenutzter Bausteine aus dem globalen Buendel (compiled_assets/styles.css,
render-blockierend auf jeder Seite) in den Baustein selbst verlegen: `{% stylesheet %}` wird ein `{% style %}` am
Dateianfang. Heute rendert keine Vorlage diese Dateien, also kostet ihr CSS nichts mehr; setzt Benjamin einen davon
spaeter im Editor ein, kommt der Stil mit. Nur Dateien, deren Selektoren auf keiner Seite in keinem Zustand ein
Element treffen (scratchpad/tempo/css_treffer.json). Aufruf: python patch_tempo_7.py <theme-ordner> <treffer.json> <kandidaten.json>"""
import io
import json
import re
import sys

T, TREFFER, KAND = sys.argv[1:4]
treffer = json.load(open(TREFFER, encoding='utf-8'))
kand = json.load(open(KAND, encoding='utf-8'))
getroffen = set(treffer['treffer'])
ungueltig = set(treffer.get('ungueltig', []))
R = re.compile(r'{%-?\s*stylesheet\s*-?%}(.*?){%-?\s*endstylesheet\s*-?%}\n?', re.S)
HINWEIS = ("{%- comment -%} Tempo Handy (26.09.2026): Stil aus dem globalen Buendel hierher verlegt; er laedt nur, wenn "
           "der Baustein gerendert wird (heute nirgends). {%- endcomment -%}\n")
verlegt, bytes_ = [], 0
for datei, v in sorted(kand.items()):
    if datei in getroffen:
        continue
    if any(s in ungueltig for s in v['selektoren']):
        print('uebersprungen (ungueltiger Selektor):', datei)
        continue
    p = f'{T}/{datei}'
    s = io.open(p, encoding='utf-8', newline='').read()
    bloecke = list(R.finditer(s))
    if not bloecke:
        continue
    css = ''.join(m.group(1) for m in bloecke)
    rest = R.sub('', s)
    stil = HINWEIS + '{% style %}' + css.rstrip() + '\n{% endstyle %}\n'
    # nach einem {% doc %}-Block am Anfang einsetzen, sonst ganz vorn
    m = re.match(r'\s*{%-?\s*doc\s*-?%}.*?{%-?\s*enddoc\s*-?%}\n?', rest, re.S)
    neu = (rest[:m.end()] + stil + rest[m.end():]) if m else (stil + rest)
    io.open(p, 'w', encoding='utf-8', newline='').write(neu)
    verlegt.append(datei)
    bytes_ += len(css)
print(f'{len(verlegt)} Dateien verlegt, {bytes_ // 1024} KB CSS aus dem Buendel')
json.dump(verlegt, open('verlegt.json', 'w', encoding='utf-8'), indent=1)
