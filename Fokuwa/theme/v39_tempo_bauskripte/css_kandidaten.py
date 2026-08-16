"""Selektoren aus den {% stylesheet %}-Bloecken ungenutzter Theme-Dateien sammeln (fuer css_treffer.mjs).
Pseudo-Klassen, die im ruhenden DOM nie greifen (:hover, :focus ...), und Pseudo-Elemente werden entfernt,
verschachtelte Regeln (&) mit dem Elternselektor zusammengesetzt. Aufruf: python css_kandidaten.py <theme-ordner>"""
import glob
import json
import os
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')
T = sys.argv[1]
g = json.load(open('genutzt.json', encoding='utf-8'))
R_CSS = re.compile(r'{%-?\s*stylesheet\s*-?%}(.*?){%-?\s*endstylesheet\s*-?%}', re.S)
PSEUDO_WEG = re.compile(r'::?(?:hover|focus-visible|focus-within|focus|active|visited|link|before|after|placeholder|marker|selection|backdrop|first-letter|first-line|-webkit-[a-z-]+|-moz-[a-z-]+|target|popover-open|open|user-invalid|user-valid|autofill|modal|fullscreen|placeholder-shown)(?:\([^)]*\))?')


def selektoren(css):
    """(selektor) je Regel, auch in @media/@supports/@container und verschachtelt (&)."""
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    out = []

    def block(text, eltern):
        i, n, kopf = 0, len(text), ''
        while i < n:
            c = text[i]
            if c == '{':
                k = kopf.strip()
                kopf = ''
                tiefe, j = 1, i + 1
                while j < n and tiefe:
                    if text[j] == '{':
                        tiefe += 1
                    elif text[j] == '}':
                        tiefe -= 1
                    j += 1
                inhalt = text[i + 1:j - 1]
                if k.startswith('@'):
                    if re.match(r'@(media|supports|container|layer|scope)\b', k):
                        block(inhalt, eltern)
                    # @keyframes, @font-face, @property: keine Selektoren
                else:
                    teile = [t.strip() for t in k.split(',') if t.strip()]
                    volle = []
                    for t in teile:
                        if eltern:
                            for e in eltern:
                                volle.append(t.replace('&', e) if '&' in t else f'{e} {t}')
                        else:
                            volle.append(t)
                    out.extend(volle)
                    if '{' in inhalt:
                        block(inhalt, volle)
                i = j
                continue
            elif c == ';':
                kopf = ''
            elif c == '}':
                kopf = ''
            else:
                kopf += c
            i += 1

    block(css, [])
    return out


def ruhend(sel):
    s = PSEUDO_WEG.sub('', sel)
    s = re.sub(r'\s+', ' ', s).strip()
    s = re.sub(r'([>+~])\s*$', '', s).strip()
    return s or '*'


kandidaten = {}
for art, menge in (('sections', set(g['sections'])), ('blocks', set(g['blocks'])), ('snippets', set(g['snippets']))):
    for p in sorted(glob.glob(os.path.join(T, art, '*.liquid'))):
        name = os.path.basename(p)[:-7]
        if name in menge:
            continue
        text = open(p, encoding='utf-8').read()
        css = ''.join(m.group(1) for m in R_CSS.finditer(text))
        if not css.strip():
            continue
        sel = sorted(set(ruhend(s) for s in selektoren(css)))
        kandidaten[f'{art}/{name}.liquid'] = {'bytes': len(css), 'selektoren': sel}
json.dump(kandidaten, open('css_kandidaten.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(kandidaten), 'Dateien,', sum(v['bytes'] for v in kandidaten.values()) // 1024, 'KB CSS,',
      sum(len(v['selektoren']) for v in kandidaten.values()), 'Selektoren')
