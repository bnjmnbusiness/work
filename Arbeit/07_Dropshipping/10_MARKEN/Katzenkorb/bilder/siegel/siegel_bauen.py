# -*- coding: utf-8 -*-
"""Brennt ein Siegel (gruener Haken + zweizeiliger Text auf dunkler Flaeche)
unten links in alle Produktbilder.

⚠️ Der Text wird ueber eine UTF-8-Datei an ImageMagick uebergeben (label:@datei).
   Direkt auf der Kommandozeile gehen die Umlaute verloren — im ersten Versuch
   stand auf vierzehn Bildern "Kruemelt" und "haengt".
"""
import io, os, subprocess, sys

M = r"C:\Program Files\ImageMagick-7.1.2-Q16-HDRI\magick.exe"
SP = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(SP, "siegel")

# Siegeltexte von Stimulicat, uebersetzt — so vom Inhaber verlangt.
# Die ersten vier stehen dort auf den Bildern, die uebrigen im Haken-Block
# "WHY INSTINCT BASKET?" und in den Merkmalskacheln.
#
# ⛔ INNERHALB EINER FARBE DARF KEIN TEXT ZWEIMAL VORKOMMEN.
#    Der Kunde sieht in der Galerie nur seine Farbe — Kaffeebraun sechs Bilder,
#    Grau und Gruen je vier. Wiederholt sich dort ein Satz, wirkt es wie ein
#    Fehler, nicht wie eine Botschaft. Deshalb sechs verschiedene fuer Braun.
BIOLOGIE = ("Ihre Biologie kann dem Naturseil nicht", "widerstehen, das Baumrinde nachahmt")
STRESS   = ("Verhindert den Stress, der zu",          "gesundheitlichen Problemen führt")
REVIER   = ("Geschütztes Revier, das",                "Wohnungskatzen ruhig hält")
GERUCH   = ("Kein Stress durch fremde,",              "synthetische Gerüche")
PHEROMON = ("Pheromone ziehen dauerhaft ein —",       "Kunstfaser stößt sie nach Stunden ab")
BESSER   = ("Wird mit jedem Kratzen besser,",         "statt langsam kaputtzugehen")
EINPLATZ = ("Alles an einem Platz: kratzen,",         "schlafen, spielen")
JAHRE    = ("Gebaut für Jahre,",                      "nicht für Monate")
HOEHLE   = ("Erhöhter Rand ringsum —",                "wie eine eigene Höhle")
BALL     = ("Angenähter Spielball weckt",             "den Jagdinstinkt")

BILDER = [
    # Kaffeebraun — sechs Bilder, sechs verschiedene Texte
    ("wohnzimmer-katze-im-korb",  ) + REVIER,
    ("katze-kratzt-am-rand",      ) + BIOLOGIE,
    ("katze-spielt-mit-ball",     ) + BALL,
    ("zwei-koerbe-zwei-katzen",   ) + PHEROMON,
    ("kueche-katze-im-korb",      ) + STRESS,
    ("schlafzimmer-katze-im-korb",) + GERUCH,
    # Grau — vier Bilder, vier verschiedene Texte
    ("arbeitszimmer-korb-grau",   ) + STRESS,
    ("wohnzimmer-korb-grau",      ) + REVIER,
    ("kratzen-korb-grau",         ) + BIOLOGIE,
    ("schlafzimmer-korb-grau",    ) + GERUCH,
    # Gruen — vier Bilder, vier verschiedene Texte
    ("fensterbank-korb-gruen",    ) + HOEHLE,
    ("ball-korb-gruen",           ) + BALL,
    ("kueche-korb-gruen",         ) + BESSER,
    ("wohnzimmer-korb-gruen",     ) + JAHRE,
]


def lauf(args):
    r = subprocess.run([M] + args, capture_output=True)
    if r.returncode != 0:
        raise SystemExit("magick: " + r.stderr.decode("utf-8", "replace")[:400])
    return r.stdout.decode("utf-8", "replace").strip()


def siegeln(quelle, ziel, z1, z2):
    w = int(lauf(["identify", "-format", "%w", quelle]))
    schrift = w * 34 // 1000
    kreis = w * 62 // 1000
    pad = w * 22 // 1000
    rand = w * 45 // 1000

    txt = os.path.join(OUT, "_t.txt")
    io.open(txt, "w", encoding="utf-8").write(z1 + "\n" + z2)

    lauf(["-background", "none", "-fill", "white", "-font", "Arial-Bold",
          "-pointsize", str(schrift), "-interline-spacing", str(schrift * 28 // 100),
          "label:@" + txt, os.path.join(OUT, "_text.png")])

    tw = int(lauf(["identify", "-format", "%w", os.path.join(OUT, "_text.png")]))
    th = int(lauf(["identify", "-format", "%h", os.path.join(OUT, "_text.png")]))

    r = kreis // 2
    s = max(2, kreis * 9 // 100)
    lauf(["-size", "%dx%d" % (kreis, kreis), "xc:none",
          "-fill", "#21b24b", "-draw", "circle %d,%d %d,0" % (r, r, r),
          "-stroke", "white", "-strokewidth", str(s), "-fill", "none",
          "-draw", "polyline %d,%d %d,%d %d,%d" % (
              kreis * 28 // 100, kreis * 52 // 100,
              kreis * 44 // 100, kreis * 68 // 100,
              kreis * 74 // 100, kreis * 33 // 100),
          os.path.join(OUT, "_haken.png")])

    bw = pad + kreis + pad + tw + pad
    bh = max(th + pad * 2, kreis + pad)
    rad = bh * 26 // 100
    lauf(["-size", "%dx%d" % (bw, bh), "xc:none",
          "-fill", "rgba(24,22,20,0.72)",
          "-draw", "roundrectangle 0,0 %d,%d %d,%d" % (bw - 1, bh - 1, rad, rad),
          os.path.join(OUT, "_flaeche.png")])

    lauf([os.path.join(OUT, "_flaeche.png"),
          os.path.join(OUT, "_haken.png"), "-gravity", "west", "-geometry", "+%d+0" % pad, "-composite",
          os.path.join(OUT, "_text.png"), "-gravity", "west",
          "-geometry", "+%d+0" % (pad + kreis + pad), "-composite",
          os.path.join(OUT, "_siegel.png")])

    lauf([quelle, os.path.join(OUT, "_siegel.png"), "-gravity", "southwest",
          "-geometry", "+%d+%d" % (rand, rand), "-composite",
          "-quality", "88", "-strip", ziel])


if __name__ == "__main__":
    for name, z1, z2 in BILDER:
        q = os.path.join(OUT, "src-%s.jpg" % name)
        z = os.path.join(OUT, "%s-siegel.jpg" % name)
        if not os.path.exists(q):
            print("FEHLT:", q)
            continue
        siegeln(q, z, z1, z2)
        print("ok", os.path.basename(z), os.path.getsize(z))
    for f in ("_t.txt", "_text.png", "_haken.png", "_flaeche.png", "_siegel.png"):
        p = os.path.join(OUT, f)
        if os.path.exists(p):
            os.remove(p)
