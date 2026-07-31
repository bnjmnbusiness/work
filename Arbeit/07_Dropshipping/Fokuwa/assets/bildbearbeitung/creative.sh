#!/usr/bin/env bash
# Fokuwa — statisches Ad-Creative bauen
#
#   bash creative.sh <produktbild> <hook> <preis> <ausgabe> [format]
#
#   format: 45 (1080x1350, Standard fuers Meta-Feed) oder 11 (1080x1080)
#
# Aufbau, bewusst nach der Marken-DNA:
#   oben  Produktfoto, quadratisch beschnitten
#   unten EIN Block Tannengruen mit dem Hook — das ist die "Kippung":
#         die Flaeche kippt genau einmal die Farbe, wie auf der Website
#   Gold erscheint genau einmal, als Punkt hinter dem Markennamen
#
# Bewusst NICHT drin: Farbverlaeufe, Schlagschatten, Rahmen, Sterne-Bewertungen,
# "50% OFF"-Stoerer. Das sind die Muster, die nach Dropshipping aussehen.
set -euo pipefail

M="/c/Program Files/ImageMagick-7.1.2-Q16-HDRI/magick.exe"
HIER="$(cd "$(dirname "$0")" && pwd)"
FONT="$HIER/fonts/Manrope.ttf"

BILD="$1"; HOOK="$2"; PREIS="$3"; OUT="$4"; FORMAT="${5:-45}"

# ⚠️ Prozentzeichen verdoppeln, sonst frisst ImageMagick sie.
# caption: und label: lesen "%" als Beginn einer Bildeigenschaft (%w, %h, ...).
# Aus "31 % der unter 40-Jaehrigen" wurde dadurch stillschweigend "31 der unter
# 40-Jaehrigen" — eine Statistik-Anzeige ohne ihre Zahl. Es gab nur eine Warnung
# auf der Konsole, kein Fehler, die Datei wurde ganz normal geschrieben.
HOOK="${HOOK//%/%%}"
PREIS="${PREIS//%/%%}"

TANNE="#2E3D34"
GOLD="#C4995B"
CREME="#F3F1EB"

B=1080
# FUSS = Abstand der Fusszeile vom unteren Rand.
# Bei 9:16 muss der deutlich groesser sein: Instagram und Facebook legen ueber
# Reels und Stories unten ihre eigene Bedienleiste (Profil, Kommentare, Teilen).
# Wer Markenname und Preis dort hinsetzt, verdeckt sie sich selbst.
# ZOOM = wie nah das Produktfoto herangeholt wird (100 = unveraendert einpassen).
# Bei 9:16 ist die Bildflaeche fast quadratisch, das Lieferantenfoto hat aber viel
# Luft um das Produkt — ohne Zoom sitzt ein Briefmarken-Produkt in einer weissen
# Wueste. 130 schneidet die tote Flaeche weg, ohne das Produkt anzuschneiden.
ZOOM_GESETZT="${ZOOM:-}"          # merken, bevor der Fall-Block ihn ueberschreibt
case "$FORMAT" in
  11)  H=1080; BILDH=620;  FUSS=70;  ZOOM=100 ;;
  916) H=1920; BILDH=1150; FUSS=360; ZOOM=130 ;;
  *)   H=1350; BILDH=820;  FUSS=70;  ZOOM=100 ;;
esac
TEXTH=$((H - BILDH))

# Der Formatwert ist nur die Voreinstellung. Manche Lieferantenfotos sind schon
# beschnitten (die kleine Box ist ein Ausschnitt des oberen Drittels) — die
# vertragen keinen zusaetzlichen Zoom. Deshalb ueberschreibbar:
#   ZOOM=100 bash creative.sh ...
ZOOM="${ZOOM_GESETZT:-$ZOOM}"

TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT

# 1 — Produktfoto auf Breite bringen und auf die Bildhoehe beschneiden
"$M" "$BILD" -resize $((B * ZOOM / 100))x$((BILDH * ZOOM / 100))^ \
  -gravity center -extent ${B}x${BILDH} "$TMP/foto.png"

# 2 — Textflaeche in Tannengruen
"$M" -size ${B}x${TEXTH} xc:"$TANNE" "$TMP/band.png"

# 3 — Hook setzen. caption: bricht selbst um, Kontur simuliert SemiBold
#     (die variable Manrope-TTF laesst sich in ImageMagick nicht auf eine
#      Gewichtsachse stellen, deshalb der Kontur-Trick — 1,3 trifft SemiBold)
# Feste Groesse statt automatischer Fuellung: caption: skaliert sonst so weit
# hoch, bis der Kasten voll ist — dann rutscht der Hook in die Fusszeile.
PT="${PT:-52}"
"$M" -background none -fill "$CREME" -font "$FONT" -pointsize "$PT" \
  -stroke "$CREME" -strokewidth 1.3 -interline-spacing 10 \
  -size $((B - 160))x -gravity west \
  caption:"$HOOK" "$TMP/hook.png"

# Sicherung: passt der Hook nicht in den freien Raum, Schrift verkleinern
HOOKH=$("$M" identify -format %h "$TMP/hook.png")
MAXH=$((TEXTH - FUSS - 140))
while [ "$HOOKH" -gt "$MAXH" ] && [ "$PT" -gt 30 ]; do
  PT=$((PT - 4))
  "$M" -background none -fill "$CREME" -font "$FONT" -pointsize "$PT" \
    -stroke "$CREME" -strokewidth 1.3 -interline-spacing 10 \
    -size $((B - 160))x -gravity west \
    caption:"$HOOK" "$TMP/hook.png"
  HOOKH=$("$M" identify -format %h "$TMP/hook.png")
done

# 4 — Fusszeile: Markenname mit Goldpunkt, rechts der Preis
"$M" -background none -fill "$CREME" -font "$FONT" -pointsize 34 \
  -stroke "$CREME" -strokewidth 0.9 label:"Fokuwa" "$TMP/marke.png"
"$M" -size 14x14 xc:none -fill "$GOLD" -draw "circle 7,7 7,1" "$TMP/punkt.png"
"$M" -background none -fill "$CREME" -font "$FONT" -pointsize 30 \
  label:"$PREIS" "$TMP/preis.png"

# 5 — zusammensetzen
"$M" "$TMP/band.png" \
  "$TMP/hook.png" -gravity northwest -geometry +80+80 -composite \
  "$TMP/marke.png" -gravity southwest -geometry +80+${FUSS} -composite \
  "$TMP/punkt.png" -gravity southwest -geometry +215+$((FUSS + 18)) -composite \
  "$TMP/preis.png" -gravity southeast -geometry +80+$((FUSS + 2)) -composite \
  "$TMP/band-fertig.png"

"$M" -size ${B}x${H} xc:"$CREME" \
  "$TMP/foto.png" -gravity north -composite \
  "$TMP/band-fertig.png" -gravity south -composite \
  -quality 90 -strip "$OUT"

echo "$(basename "$OUT")  —  $("$M" identify -format '%wx%h, %[size]' "$OUT")"
