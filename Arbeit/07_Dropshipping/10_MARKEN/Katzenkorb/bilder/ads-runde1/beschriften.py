# -*- coding: utf-8 -*-
"""Brennt die deutschen Zeilen in die Anzeigenbilder und schneidet das
2x2-Raster in vier Karussell-Slides.

⚠️ Text geht ueber eine UTF-8-Datei an ImageMagick (label:@datei). Direkt auf
   der Kommandozeile gehen die Umlaute verloren — bei den Siegeln stand danach
   vierzehnmal "Kruemelt" auf den Bildern.
"""
import io, os, subprocess

M = r"C:\Program Files\ImageMagick-7.1.2-Q16-HDRI\magick.exe"
D = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(D, "fertig")
TMP = os.path.join(D, "_tmp")
for p in (OUT, TMP):
    if not os.path.isdir(p):
        os.makedirs(p)

CREME = "#f2ede4"
TINTE = "#22201d"
CAMEL = "#a6763f"
GRAU  = "#6b6459"

# Zielformat Karussell und Feed: 4:5
BREIT, HOCH = 1080, 1350


def lauf(args):
    r = subprocess.run([M] + args, capture_output=True)
    if r.returncode != 0:
        raise SystemExit("magick: " + r.stderr.decode("utf-8", "replace")[:500])
    return r.stdout.decode("utf-8", "replace").strip()


def text_png(zeilen, groesse, farbe, ziel, fett=True, zeilenabstand=None):
    """Text ueber UTF-8-Datei rendern — nie direkt als Argument."""
    txt = os.path.join(TMP, "t.txt")
    io.open(txt, "w", encoding="utf-8").write("\n".join(zeilen))
    font = "Arial-Bold" if fett else "Arial"
    za = zeilenabstand if zeilenabstand is not None else groesse * 30 // 100
    lauf(["-background", "none", "-fill", farbe, "-font", font,
          "-pointsize", str(groesse), "-interline-spacing", str(za),
          "label:@" + txt, ziel])
    return ziel


def chip(text, ziel, hoehe=54, pad=26):
    """Abgerundete Camel-Flaeche mit weisser Versalschrift."""
    t = text_png([text.upper()], hoehe * 52 // 100, "white", os.path.join(TMP, "chip_t.png"))
    tw = int(lauf(["identify", "-format", "%w", t]))
    bw = tw + pad * 2
    lauf(["-size", "%dx%d" % (bw, hoehe), "xc:none", "-fill", CAMEL,
          "-draw", "roundrectangle 0,0 %d,%d %d,%d" % (bw - 1, hoehe - 1, hoehe // 2, hoehe // 2),
          os.path.join(TMP, "chip_b.png")])
    lauf([os.path.join(TMP, "chip_b.png"), t, "-gravity", "center", "-composite", ziel])
    return ziel


def streifen(zeilen, breite, ziel, groesse=34, hoehe=None, deckkraft=0.74, links=34):
    """Halbtransparentes Tintenband mit weissem Text, linksbuendig."""
    t = text_png(zeilen, groesse, "white", os.path.join(TMP, "st_t.png"))
    th = int(lauf(["identify", "-format", "%h", t]))
    h = hoehe or (th + 40)
    lauf(["-size", "%dx%d" % (breite, h), "xc:rgba(34,32,29,%.2f)" % deckkraft,
          os.path.join(TMP, "st_b.png")])
    lauf([os.path.join(TMP, "st_b.png"), t, "-gravity", "west",
          "-geometry", "+%d+0" % links, "-composite", ziel])
    return ziel


def pruefe_breite(quelle, name):
    """🔴 NIE hochrechnen. Die erste Fassung der Karussell-Kacheln war nur
       368 px breit und wurde auf 1080 gezogen — fast das Dreifache. Ergebnis
       war sichtbar matschig, gemeldet vom Inhaber.
       Quelle muss mindestens so breit sein wie das Ziel."""
    w = int(lauf(["identify", "-format", "%w", quelle]))
    if w < BREIT:
        print("  ⛔ %s ist nur %d px breit, Ziel sind %d. NICHT hochrechnen —"
              " Motiv in hoeherer Aufloesung neu erzeugen (2k bzw. 4k)." % (name, w, BREIT))
        return False
    return True


def auf_4x5(quelle, ziel, gravity="south", versatz="+0+0"):
    w = int(lauf(["identify", "-format", "%w", quelle]))
    h = int(lauf(["identify", "-format", "%h", quelle]))
    zielh = w * 5 // 4
    if zielh <= h:
        lauf([quelle, "-gravity", gravity, "-crop", "%dx%d%s" % (w, zielh, versatz),
              "+repage", "-filter", "Lanczos", "-resize", "%dx%d!" % (BREIT, HOCH),
              "-unsharp", "0x0.75+0.75+0.008", ziel])
    else:
        zielw = h * 4 // 5
        lauf([quelle, "-gravity", "center", "-crop", "%dx%d+0+0" % (zielw, h),
              "+repage", "-filter", "Lanczos", "-resize", "%dx%d!" % (BREIT, HOCH),
              "-unsharp", "0x0.75+0.75+0.008", ziel])
    return ziel


# ---------------------------------------------------------------- Slides 1-4
RASTER = os.path.join(D, "01-vier-zustaende-B.png")
KACHELN = [
    ("368x668+12+16",  "TAG 1",    ["Sie riecht dran und geht weg.", "Das ist kein Fehlkauf."]),
    ("369x668+388+16", "TAG 3",    ["Sie sitzt daneben.", "Und beobachtet."]),
    ("368x691+12+685", "WOCHE 2",  ["Sie liegt drin."]),
    ("369x691+388+685","ODER NIE", ["Dann geht er zurück.", "30 Tage, ohne Diskussion."]),
]

for i, (crop, chiptext, zeilen) in enumerate(KACHELN, start=1):
    roh = os.path.join(TMP, "k%d.png" % i)
    lauf([RASTER, "-crop", crop, "+repage", roh])
    pruefe_breite(roh, "Kachel %d" % i)
    fertig = os.path.join(TMP, "k%d_45.png" % i)
    auf_4x5(roh, fertig, gravity="south", versatz="+0+30")

    c = chip(chiptext, os.path.join(TMP, "c%d.png" % i), hoehe=58)
    s = streifen(zeilen, BREIT, os.path.join(TMP, "s%d.png" % i), groesse=38)
    sh = int(lauf(["identify", "-format", "%h", s]))

    ziel = os.path.join(OUT, "karussell-%d.jpg" % i)
    lauf([fertig,
          c, "-gravity", "northwest", "-geometry", "+40+40", "-composite",
          s, "-gravity", "south", "-geometry", "+0+0", "-composite",
          "-quality", "92", "-strip", ziel])
    print("ok", os.path.basename(ziel))

# ------------------------------------------------------------------ Motiv 2
Q = os.path.join(D, "02-bett-leer-B.png")
b = auf_4x5(Q, os.path.join(TMP, "m2.png"), gravity="center")

# \ud83d\udd34 Die Quellenzeile MUSS im dunklen Band liegen. Weiss auf hellem Bild war
#    unlesbar \u2014 und ohne lesbare Quelle liest sich das Zitat wie eine
#    erfundene Bewertung. Genau die Position, mit der wir uns abgrenzen.
zitat = text_png(["\u201eKatzen sind ja schon weich,",
                  "die brauchen kein Polster.\u201c"], 42, "white",
                 os.path.join(TMP, "m2z.png"))
quelle = text_png(["\u2014 aus der deutschen Katzen-Community auf Reddit"],
                  24, "#cfc8bd", os.path.join(TMP, "m2q.png"), fett=False)
zh = int(lauf(["identify", "-format", "%h", zitat]))
qh = int(lauf(["identify", "-format", "%h", quelle]))
bandh = zh + qh + 58
lauf(["-size", "%dx%d" % (BREIT, bandh), "xc:rgba(34,32,29,0.78)",
      zitat, "-gravity", "northwest", "-geometry", "+34+22", "-composite",
      quelle, "-gravity", "northwest", "-geometry", "+34+%d" % (zh + 32), "-composite",
      os.path.join(TMP, "m2k.png")])
kopf = os.path.join(TMP, "m2k.png")
links = chip("zerf\u00e4llt", os.path.join(TMP, "m2c1.png"), hoehe=52)
lauf(["-size", "1x1", "xc:none", os.path.join(TMP, "leer.png")])
rechts = chip("zerf\u00e4llt nicht", os.path.join(TMP, "m2c2.png"), hoehe=52)
fuss = streifen(["Flach. Rand ringsum. Rau. Mitten im Raum."], BREIT,
                os.path.join(TMP, "m2f.png"), groesse=40, links=0)
lauf([b,
      kopf, "-gravity", "north", "-geometry", "+0+0", "-composite",
      links, "-gravity", "west", "-geometry", "+60+120", "-composite",
      rechts, "-gravity", "east", "-geometry", "+40+120", "-composite",
      fuss, "-gravity", "south", "-geometry", "+0+0", "-composite",
      "-quality", "92", "-strip", os.path.join(OUT, "bett-leer.jpg")])
print("ok bett-leer.jpg")

# ------------------------------------------------------------------ Motiv 3
Q = os.path.join(D, "03-makro-wicklung-A-4x5.png")
s3 = streifen(["Von Hand geflochten."], BREIT, os.path.join(TMP, "m3.png"), groesse=46)
lauf([Q, "-resize", "%dx%d!" % (BREIT, HOCH),
      s3, "-gravity", "south", "-geometry", "+0+0", "-composite",
      "-quality", "92", "-strip", os.path.join(OUT, "makro-wicklung.jpg")])
print("ok makro-wicklung.jpg")

# ------------------------------------------------------------------ Motiv 4
Q = os.path.join(D, "04-drei-groessen-B-4x5.png")
karte = text_png(["bis 3,5 kg   \u00b7   \u00d8 36 cm",
                  "3,5\u20136 kg   \u00b7   \u00d8 40 cm",
                  "6\u20138 kg   \u00b7   \u00d8 45 cm"],
                 40, TINTE, os.path.join(TMP, "m4t.png"), zeilenabstand=22)
lauf([Q, "-resize", "%dx%d!" % (BREIT, HOCH),
      karte, "-gravity", "south", "-geometry", "+0+70", "-composite",
      "-quality", "92", "-strip", os.path.join(OUT, "drei-groessen.jpg")])
print("ok drei-groessen.jpg")

for f in os.listdir(TMP):
    try:
        os.remove(os.path.join(TMP, f))
    except OSError:
        pass
