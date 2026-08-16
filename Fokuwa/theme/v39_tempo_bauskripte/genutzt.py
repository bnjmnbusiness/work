"""Welche Theme-Dateien werden wirklich gerendert? Startet bei Vorlagen, Section-Gruppen und Layout und folgt
render/include/section/sections/content_for. Listet ungenutzte Dateien mit {% stylesheet %} bzw. {% javascript %}.
Aufruf: python genutzt.py <theme-ordner>"""
import glob
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')
T = sys.argv[1]


def lies(p):
    try:
        return open(p, encoding='utf-8').read()
    except FileNotFoundError:
        return ''


def json_lesen(p):
    s = lies(p)
    s = re.sub(r'^\s*/\*.*?\*/', '', s, flags=re.S)
    try:
        return json.loads(s)
    except Exception as e:
        print('JSON?', p, e)
        return {}


sections, blocks, snippets = set(), set(), set()
offen = []


def bloecke_aus(obj):
    if isinstance(obj, dict):
        if 'type' in obj and isinstance(obj['type'], str) and ('settings' in obj or 'blocks' in obj or 'block_order' in obj):
            yield obj['type']
        for v in obj.values():
            yield from bloecke_aus(v)
    elif isinstance(obj, list):
        for v in obj:
            yield from bloecke_aus(v)


def json_datei(p):
    d = json_lesen(p)
    for sid, sec in (d.get('sections') or {}).items():
        t = sec.get('type')
        if t and not t.startswith('shopify://') and t not in sections:
            sections.add(t)
            offen.append(('sections', t))
        for bt in bloecke_aus(sec.get('blocks') or {}):
            if bt.startswith('shopify://') or bt.startswith('@'):
                continue
            if bt not in blocks:
                blocks.add(bt)
                offen.append(('blocks', bt))


for p in glob.glob(os.path.join(T, 'templates', '**', '*.json'), recursive=True):
    json_datei(p)
for p in glob.glob(os.path.join(T, 'sections', '*.json')):
    json_datei(p)
# Liquid-Vorlagen und Layouts
start_liquid = glob.glob(os.path.join(T, 'layout', '*.liquid')) + glob.glob(os.path.join(T, 'templates', '**', '*.liquid'), recursive=True)

R_RENDER = re.compile(r"{%-?\s*(?:render|include)\s+'([^']+)'")
R_RENDER_LIQ = re.compile(r"^\s*(?:render|include)\s+'([^']+)'", re.M)
R_SECTION = re.compile(r"{%-?\s*section\s+'([^']+)'")
R_SECTIONS = re.compile(r"{%-?\s*sections\s+'([^']+)'")
R_BLOCK = re.compile(r"content_for\s+'block'\s*,\s*type:\s*'([^']+)'")


def folge(text):
    for m in R_RENDER.finditer(text):
        yield ('snippets', m.group(1))
    for m in R_RENDER_LIQ.finditer(text):
        yield ('snippets', m.group(1))
    for m in R_SECTION.finditer(text):
        yield ('sections', m.group(1))
    for m in R_SECTIONS.finditer(text):
        json_datei(os.path.join(T, 'sections', m.group(1) + '.json'))
    for m in R_BLOCK.finditer(text):
        yield ('blocks', m.group(1))


for p in start_liquid:
    for art, name in folge(lies(p)):
        ziel = {'snippets': snippets, 'sections': sections, 'blocks': blocks}[art]
        if name not in ziel:
            ziel.add(name)
            offen.append((art, name))

while offen:
    art, name = offen.pop()
    text = lies(os.path.join(T, art, name + '.liquid'))
    # Bloecke, die ein Schema als Vorgabe nennt (presets/blocks mit type), zaehlen nicht automatisch
    for a2, n2 in folge(text):
        ziel = {'snippets': snippets, 'sections': sections, 'blocks': blocks}[a2]
        if n2 not in ziel:
            ziel.add(n2)
            offen.append((a2, n2))

R_CSS = re.compile(r'{%-?\s*stylesheet\s*-?%}(.*?){%-?\s*endstylesheet\s*-?%}', re.S)
R_JS = re.compile(r'{%-?\s*javascript\s*-?%}(.*?){%-?\s*endjavascript\s*-?%}', re.S)
genutzt_css = ungenutzt_css = 0
zeilen = []
for art, menge in (('sections', sections), ('blocks', blocks), ('snippets', snippets)):
    for p in sorted(glob.glob(os.path.join(T, art, '*.liquid'))):
        name = os.path.basename(p)[:-7]
        text = lies(p)
        css = sum(len(m.group(1)) for m in R_CSS.finditer(text))
        js = sum(len(m.group(1)) for m in R_JS.finditer(text))
        benutzt = name in menge
        if css:
            if benutzt:
                genutzt_css += css
            else:
                ungenutzt_css += css
        if (css or js) and not benutzt:
            zeilen.append((css + js, f'{art}/{name}.liquid', css, js))
print(f'Genutzt: {len(sections)} Sections, {len(blocks)} Bloecke, {len(snippets)} Snippets')
print(f'CSS im Buendel: genutzt {genutzt_css/1024:.0f} KB, UNGENUTZT {ungenutzt_css/1024:.0f} KB')
print('Ungenutzte Dateien mit CSS/JS im Buendel (Bytes css / js):')
for _, datei, css, js in sorted(zeilen, reverse=True):
    print(f'   {css:7} {js:6}  {datei}')
json.dump({'sections': sorted(sections), 'blocks': sorted(blocks), 'snippets': sorted(snippets)}, open('genutzt.json', 'w', encoding='utf-8'), indent=1)
