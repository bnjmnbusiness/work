# -*- coding: utf-8 -*-
"""Baut die Textkarten fuer Tag 8 (drei Karten) und Tag 10 (Fragekarte).

⚠️ Text geht ueber eine UTF-8-Datei an ImageMagick (label:@datei). Direkt auf
   der Kommandozeile gehen die Umlaute verloren — bei den Siegeln stand danach
   vierzehnmal "Kruemelt" auf den Bildern.
"""
import io, os, subprocess

M = r"C:\Program Files\ImageMagick-7.1.2-Q16-HDRI\magick.exe"
D = os.path.dirname(os.path.abspath(__file__))
TMP = os.path.join(D, "_tmp")
if not os.path.isdir(TMP):
    os.makedirs(TMP)

BREIT, HOCH = 1080, 1350
CREME = "#f2ede4"
TINTE = "#22201d"
CAMEL = "#a6763f"
GRAU  = "#6b6459"
LINIE = "#d9d1c3"
RAND  = 110


def lauf(args):
    r = subprocess.run([M] + args, capture_output=True)
    if r.returncode != 0:
        raise SystemExit("magick: " + r.stderr.decode("utf-8", "replace")[:500])
    return r.stdout.decode("utf-8", "replace").strip()


def text_png(zeilen, groesse, farbe, ziel, zeilenabstand=None, sperrung=0):
    txt = os.path.join(TMP, "_t.txt")
    io.open(txt, "w", encoding="utf-8").write("\n".join(zeilen))
    za = zeilenabstand if zeilenabstand is not None else groesse * 30 // 100
    args = ["-background", "none", "-fill", farbe, "-font", "Arial-Bold",
            "-pointsize", str(groesse), "-interline-spacing", str(za - groesse)]
    if sperrung:
        args += ["-kerning", str(sperrung)]
    args += ["label:@" + txt, ziel]
    lauf(args)
    return ziel


def hoehe(p):
    return int(lauf(["identify", "-format", "%h", p]))


def karte(ziel, bloecke, streifen=None):
    """bloecke = Liste aus (bild, y). Streifen wird buendig unten gesetzt."""
    lauf(["-size", "%dx%d" % (BREIT, HOCH), "xc:" + CREME, os.path.join(TMP, "_k.png")])
    args = [os.path.join(TMP, "_k.png")]
    for bild, y in bloecke:
        args += [bild, "-geometry", "+%d+%d" % (RAND, y), "-composite"]
    if streifen:
        args += [streifen, "-gravity", "south", "-geometry", "+0+0", "-composite"]
    args += ["-quality", "92", "-strip", ziel]
    lauf(args)
    print("ok", os.path.basename(ziel))


# ------------------------------------------------------------- Tag 8, Karte 1-3
KOPF = "SO WIRD DER KORB IHRER"

KARTEN = [
    # ⛔ NICHT "Sie kratzt am Rand" — vom Inhaber verworfen:
    #    "was für am rand kratzen mein gott". Er selbst sagt "sie krallt sich rein".
    ("08-karte1.jpg", "1",
     ["Sie krallt sich rein.", "Sie reibt sich daran."],
     "Weiter wischen", None),
    ("08-karte2.jpg", "2",
     ["Ihr Geruch bleibt im Seil.", "Baumwolle ist offen", "und hält ihn fest."],
     "Plastik kann das nicht", None),
    ("08-karte3.jpg", "3",
     ["Sie kommt wieder an", "dieselbe Stelle."],
     None, "Ab da ist er ihrer."),
]

for datei, ziffer, zeilen, fuss, schluss in KARTEN:
    kopf = text_png([KOPF], 36, CAMEL, os.path.join(TMP, "k.png"), sperrung=6)
    zif  = text_png([ziffer], 120, CAMEL, os.path.join(TMP, "z.png"))
    txt  = text_png(zeilen, 72, TINTE, os.path.join(TMP, "t.png"), zeilenabstand=104)

    y = 150
    bloecke = [(kopf, y)]
    y += hoehe(kopf) + 90
    bloecke.append((zif, y))
    y += hoehe(zif) + 40
    bloecke.append((txt, y))
    y += hoehe(txt)

    if schluss:
        # waagerechte Linie, dann die fette Schlusszeile
        y += 70
        lauf(["-size", "%dx3" % (BREIT - 2 * RAND), "xc:" + LINIE, os.path.join(TMP, "l.png")])
        bloecke.append((os.path.join(TMP, "l.png"), y))
        y += 70
        s = text_png([schluss], 84, TINTE, os.path.join(TMP, "s.png"))
        bloecke.append((s, y))

    if fuss:
        f = text_png([fuss], 46, GRAU, os.path.join(TMP, "f.png"))
        bloecke.append((f, HOCH - 120 - hoehe(f)))

    karte(os.path.join(D, datei), bloecke)

# ------------------------------------------------------------------- Tag 10
lauf([os.path.join(D, "..", "werk", "werk-seite.jpg"),
      "-crop", "780x150+95+272", "+repage", "-resize", "%dx208!" % BREIT,
      os.path.join(TMP, "streifen.jpg")])

kopf = text_png(["EINE FRAGE AN DICH"], 36, CAMEL, os.path.join(TMP, "k.png"), sperrung=6)
haupt = text_png(["Wo schläft deine", "Katze wirklich?"], 96, TINTE,
                 os.path.join(TMP, "h.png"), zeilenabstand=118)
liste = text_png(["Der Karton?", "Der Wäschekorb?", "Die Fensterbank?", "Der eine Stuhl?"],
                 54, TINTE, os.path.join(TMP, "li.png"), zeilenabstand=84)
auf = text_png(["Schreib es in die Kommentare."], 46, GRAU, os.path.join(TMP, "a.png"))

y = 160
bl = [(kopf, y)]
y += hoehe(kopf) + 80
bl.append((haupt, y))
y += hoehe(haupt) + 80
bl.append((liste, y))
y += hoehe(liste) + 70
bl.append((auf, y))

karte(os.path.join(D, "10-fragekarte.jpg"), bl, streifen=os.path.join(TMP, "streifen.jpg"))

for f in os.listdir(TMP):
    if f.startswith("_") or f == "streifen.jpg":
        try:
            os.remove(os.path.join(TMP, f))
        except OSError:
            pass
