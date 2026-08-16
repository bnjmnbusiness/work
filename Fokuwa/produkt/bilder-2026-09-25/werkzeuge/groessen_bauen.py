"""Größenbilder (Korb, Matte, Fummelbrett) und Farbraster der Matte als HTML bauen.

Maßlinien sitzen auf den gemessenen Produktkanten der echten Fotos (Pixel im Original):
- Korb  z-farbwahl-1-kaffee-v2: breiteste Zeile y=715, x 323..1674; Ohrspitze y=176; Boden vorn ~1400;
  sichtbare Wandhöhe ~360 px (vorn 1040..1400), Ball unten ~1830.
- Matte matte-farbe-karamell-v2: breiteste Zeile y~692, x 409..1588; oben 392, Schnur unten ~1600.
- Brett hf_..._63424d61 (2048): A(206,806) B(1241,381) C(1853,886) D'(768,1688) A'(242,1078) C'(1806,1162),
  Unterkanten als Geraden durch die rembg-Maske gelegt (Steigung rechts -0,509, links 1,170).
Zahlen und Wörter stammen aus den Produktseiten und Variantennamen (Stand 25.09.2026).
"""
import math
from pathlib import Path
from PIL import Image
import numpy as np

HIER = Path(__file__).parent
BASIS = HIER / 'basis'
AUS = HIER / 'groessen_html'
AUS.mkdir(exist_ok=True)

KORB = BASIS / 'z-farbwahl-1-kaffee-v2_57323ea0-3b95-4b0f-a960-e9f7bb7dca63.jpg'
MATTE = BASIS / 'matte-farbe-karamell-v2_ce7c6253-0aa0-4267-8ff3-e9cb2e61c9e7.jpg'
BRETT = BASIS / 'hf_20260910_143357_63424d61-af4f-4024-9bea-4996ab8d766a.png'
FARBEN = ['Anthrazit', 'Karamell', 'Himmelblau', 'Silbergrau', 'Flieder', 'Schleierkraut', 'Limette', 'Olivgrün']
DATEI = {'Anthrazit': 'anthrazit', 'Karamell': 'karamell', 'Himmelblau': 'himmelblau', 'Silbergrau': 'silbergrau',
         'Flieder': 'flieder', 'Schleierkraut': 'schleierkraut', 'Limette': 'limette', 'Olivgrün': 'olivgruen'}

TEXT = '#1a1917'


def kopf(bg):
    return f'''<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Assistant:wght@300;400;600;700;800&display=block" rel="stylesheet">
<style>
html,body{{margin:0;width:2048px;height:2048px;overflow:hidden;background:{bg};font-family:'Assistant',sans-serif;color:{TEXT};-webkit-font-smoothing:antialiased}}
.titel{{position:absolute;left:128px;top:124px;font-size:100px;line-height:1.06;letter-spacing:-0.012em}}
.foto{{position:absolute;
  -webkit-mask-image:linear-gradient(to right,transparent 0,#000 6%,#000 94%,transparent 100%),linear-gradient(to bottom,transparent 0,#000 6%,#000 94%,transparent 100%);
  -webkit-mask-composite:source-in;mask-composite:intersect}}
svg{{position:absolute;inset:0}}
.mass{{font-size:64px;font-weight:700;fill:{TEXT};paint-order:stroke;stroke:{bg};stroke-width:16px;stroke-linejoin:round}}
.tabelle{{position:absolute;left:88px;right:88px;display:grid;grid-template-columns:repeat(3,1fr)}}
.spalte{{text-align:center;padding:0 28px}}
.spalte+.spalte{{border-left:2px solid rgba(26,25,23,.16)}}
.gr{{font-size:92px;font-weight:800;line-height:1}}
.z1{{font-size:66px;font-weight:600;line-height:1.15;margin-top:16px}}
.z2{{font-size:66px;font-weight:400;line-height:1.15}}
.z3{{font-size:58px;font-weight:400;line-height:1.2;color:rgba(26,25,23,.74);margin-top:8px}}
</style></head><body>'''


def linie(x1, y1, x2, y2, w=5):
    return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{TEXT}" stroke-width="{w}" stroke-linecap="round"/>'


def masslinie(p1, p2, tick=34, w=5):
    """Linie p1-p2 mit Endstrichen quer zur Linie."""
    (x1, y1), (x2, y2) = p1, p2
    l = math.hypot(x2 - x1, y2 - y1)
    nx, ny = -(y2 - y1) / l, (x2 - x1) / l
    t = tick / 2
    s = linie(x1, y1, x2, y2, w)
    s += linie(x1 - nx * t, y1 - ny * t, x1 + nx * t, y1 + ny * t, w)
    s += linie(x2 - nx * t, y2 - ny * t, x2 + nx * t, y2 + ny * t, w)
    return s


def beschriftung(x, y, text, winkel=0, anker='middle'):
    return (f'<text class="mass" x="{x:.1f}" y="{y:.1f}" text-anchor="{anker}" dominant-baseline="middle" '
            f'transform="rotate({winkel:.1f} {x:.1f} {y:.1f})">{text}</text>')


def titel(leicht, fett):
    return f'<div class="titel" data-t><span style="font-weight:300">{leicht}</span><br><span style="font-weight:700">{fett}</span></div>'


def tabelle(top, spalten):
    s = f'<div class="tabelle" style="top:{top}px">'
    for sp in spalten:
        s += '<div class="spalte">' + ''.join(f'<div class="{k}" data-t>{t}</div>' for k, t in sp) + '</div>'
    return s + '</div>'


def foto(pfad, x, y, breite):
    return f'<img class="foto" src="{pfad.resolve().as_uri()}" style="left:{x:.1f}px;top:{y:.1f}px;width:{breite:.1f}px">'


# ── Korb ────────────────────────────────────────────────────────────────────
s, ox, oy = 0.70, 1024 - 0.70 * 998, 400 - 0.70 * 176
K = lambda x, y: (ox + s * x, oy + s * y)
svg = '<svg viewBox="0 0 2048 2048" width="2048" height="2048">'
a, b = K(323, 715), K(1674, 715)
svg += masslinie(a, b)
svg += beschriftung((a[0] + b[0]) / 2, a[1] - 44, 'Ø')
# Höhe rechts (25.09.2026 nachgemessen am feinen Raster): vom äußersten Randpunkt (1675, 722) bis dahin, wo die Wand
# rechts in den Boden übergeht (etwa 1510, 1200); vorher endete die Linie bei 1075 und damit sichtbar zu früh.
h1, h2 = K(1770, 722), K(1770, 1200)
svg += linie(*K(1692, 722), *K(1792, 722), 2)
svg += linie(*K(1528, 1200), *K(1792, 1200), 2)
svg += masslinie(h1, h2)
svg += beschriftung(h1[0] + 34, (h1[1] + h2[1]) / 2, 'Höhe', anker='start')
svg += '</svg>'
html = kopf('#F1EDE4') + foto(KORB, ox, oy, 2000 * s) + svg + titel('Welche Größe passt', 'zu deiner Katze?')
html += tabelle(1622, [
    [('gr', 'S'), ('z1', 'Ø 36 cm'), ('z2', '13 cm hoch'), ('z3', 'bis 3,5 kg')],
    [('gr', 'M'), ('z1', 'Ø 40 cm'), ('z2', '14 cm hoch'), ('z3', '3,5–6 kg')],
    [('gr', 'L'), ('z1', 'Ø 46 cm'), ('z2', '16 cm hoch'), ('z3', '6–8 kg')],
]) + '</body></html>'
(AUS / 'korb.html').write_text(html, encoding='utf-8')

# ── Matte ───────────────────────────────────────────────────────────────────
s = 0.86
ox, oy = 1024 - s * 1045, 1560 - s * 1600
M = lambda x, y: (ox + s * x, oy + s * y)
svg = '<svg viewBox="0 0 2048 2048" width="2048" height="2048">'
a, b = M(409, 692), M(1588, 692)
svg += masslinie(a, b)
svg += beschriftung((a[0] + b[0]) / 2, a[1] - 46, 'Ø')
svg += '</svg>'
html = kopf('#F1EDE4') + foto(MATTE, ox, oy, 2000 * s) + svg + titel('Welche Größe passt', 'zu deiner Katze?')
html += tabelle(1622, [
    [('gr', 'Ø 43 cm'), ('z3', 'passt den meisten Katzen')],
    [('gr', 'Ø 50 cm'), ('z3', 'für alle, die sich lang machen')],
    [('gr', 'Ø 60 cm'), ('z3', 'für große Rassen')],
]) + '</body></html>'
(AUS / 'matte.html').write_text(html, encoding='utf-8')

# ── Fummelbrett ─────────────────────────────────────────────────────────────
# ohne Titel (Benjamin, 25.09.2026: „Es liegt flach auf dem Boden ist schlecht, juckt niemanden“): Brett mittig
s = 0.92
ox, oy = 1024 - s * 1070, 1024 - s * 1066
B = lambda p: (ox + s * p[0], oy + s * p[1])
# Ecken aus Geraden durch die ganze Unterkante der rembg-Maske (25.09.2026 korrigiert: die frühere Messung
# nahm den tiefsten Punkt nahe der Randspalte; weil die Kante perspektivisch nach innen läuft, lag C' viel zu hoch
# und die 35-cm-Linie schnitt ins Brett)
A_, C, C_, D_ = (242, 1078), (1853, 886), (1806, 1162), (768, 1688)


def versetzt(p, q, abstand):
    l = math.hypot(q[0] - p[0], q[1] - p[1])
    ux, uy = (q[0] - p[0]) / l, (q[1] - p[1]) / l
    return ux, uy


svg = '<svg viewBox="0 0 2048 2048" width="2048" height="2048">'
# lange Seite D'->C' (35 cm), nach außen (unten rechts) versetzt
ux, uy = versetzt(D_, C_, 0)
nx, ny = uy * -1 * -1, -ux * -1  # Normale nach unten rechts
nx, ny = -uy, ux
if ny < 0:
    nx, ny = -nx, -ny
off = 90
p1, p2 = (D_[0] + nx * off, D_[1] + ny * off), (C_[0] + nx * off, C_[1] + ny * off)
svg += linie(*B(D_), *B((D_[0] + nx * (off + 18), D_[1] + ny * (off + 18))), 2)
svg += linie(*B(C_), *B((C_[0] + nx * (off + 18), C_[1] + ny * (off + 18))), 2)
svg += masslinie(B(p1), B(p2))
m = ((p1[0] + p2[0]) / 2 + nx * 62, (p1[1] + p2[1]) / 2 + ny * 62)
svg += beschriftung(*B(m), '35 cm', math.degrees(math.atan2(uy, ux)))
# kurze Seite A'->D' (25,8 cm), nach außen (unten links) versetzt
ux, uy = versetzt(A_, D_, 0)
nx, ny = -uy, ux
if nx > 0:
    nx, ny = -nx, -ny
q1, q2 = (A_[0] + nx * off, A_[1] + ny * off), (D_[0] + nx * off, D_[1] + ny * off)
svg += linie(*B(A_), *B((A_[0] + nx * (off + 18), A_[1] + ny * (off + 18))), 2)
svg += linie(*B(D_), *B((D_[0] + nx * (off + 18), D_[1] + ny * (off + 18))), 2)
svg += masslinie(B(q1), B(q2))
m = ((q1[0] + q2[0]) / 2 + nx * 62, (q1[1] + q2[1]) / 2 + ny * 62)
svg += beschriftung(*B(m), '25,8 cm', math.degrees(math.atan2(uy, ux)))
# Höhe an der rechten Kante C->C' (4 cm laut Produktseite)
h1, h2 = (C[0] + 70, C[1]), (C_[0] + 70, C_[1])
svg += masslinie(B(h1), B(h2), tick=28)
svg += beschriftung(B(h1)[0] + 26, (B(h1)[1] + B(h2)[1]) / 2, '4 cm', anker='start')
svg += '</svg>'
html = kopf('#F3E1D3') + foto(BRETT, ox, oy, 2048 * s) + svg + '</body></html>'
(AUS / 'brett.html').write_text(html, encoding='utf-8')

# ── Farbraster der Matte: Titel plus acht Farben, 3 x 3 ─────────────────────
KACHEL = HIER / 'groessen_html' / 'kacheln'
KACHEL.mkdir(exist_ok=True)
bg = np.array([241, 237, 228])
for name in FARBEN:
    f = next(BASIS.glob(f'matte-farbe-{DATEI[name]}-v2_*.jpg'))
    im = Image.open(f).convert('RGB')
    a = np.array(im).astype(int)
    maske = np.abs(a - bg).sum(axis=2) > 45
    zeilen = [(y, np.where(maske[y])[0]) for y in range(0, a.shape[0], 4)]
    breiteste = max((xs[-1] - xs[0], y, xs[0], xs[-1]) for y, xs in zeilen if len(xs) > 20)
    _, yb, xl, xr = breiteste
    oben = next(y for y, xs in zeilen if len(xs) > 20)
    seite = int((xr - xl) * 1.22)
    cx = (xl + xr) // 2
    x0 = max(0, min(im.width - seite, cx - seite // 2))
    y0 = max(0, min(im.height - seite, oben - int(seite * 0.08)))
    im.crop((x0, y0, x0 + seite, y0 + seite)).resize((640, 640), Image.LANCZOS).save(KACHEL / f'{DATEI[name]}.jpg', quality=92)
    print(name, 'Matte x', xl, xr, 'oben', oben, 'Ausschnitt', x0, y0, seite)

zellen = ['<div class="zelle titelzelle"><div data-t style="font-size:128px;line-height:1.04;letter-spacing:-0.015em">'
          '<span style="font-weight:300">Acht</span><br><span style="font-weight:700">Farben</span></div></div>']
for name in FARBEN:
    zellen.append(f'<div class="zelle"><img src="{(KACHEL / (DATEI[name] + ".jpg")).resolve().as_uri()}">'
                  f'<div class="name" data-t>{name}</div></div>')
html = kopf('#F1EDE4') + '''<style>
.raster{position:absolute;left:88px;top:64px;display:grid;grid-template-columns:repeat(3,600px);grid-auto-rows:620px;gap:30px 36px}
.zelle{display:flex;flex-direction:column;align-items:center}
.zelle img{width:540px;height:540px;border-radius:18px}
.name{font-size:60px;font-weight:600;line-height:1;margin-top:14px}
.titelzelle{align-items:flex-start;justify-content:center;padding-left:40px}
</style><div class="raster">''' + ''.join(zellen) + '</div></body></html>'
(AUS / 'farben.html').write_text(html, encoding='utf-8')
print('fertig')
