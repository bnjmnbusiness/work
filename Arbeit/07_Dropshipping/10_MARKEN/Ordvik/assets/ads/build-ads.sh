#!/usr/bin/env bash
# Ordvik — Anzeigenmotiv-Generator
# Baut Meta-/Instagram-Motive aus den aufbereiteten Produktbildern.
# Aufruf:  bash build-ads.sh
# Voraussetzung: ImageMagick 7 + die Schriften in ./fonts/
set -euo pipefail

M="/c/Program Files/ImageMagick-7.1.2-Q16-HDRI/magick.exe"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
IMG="$ROOT/website/img"
MARK="$ROOT/assets/brand-kit/ordvik-02-icon-dunkel.svg"
FONTS="$(dirname "$0")/fonts"
SERIF="$FONTS/Newsreader.ttf"
SANS="$FONTS/Figtree.ttf"
OUT="$(dirname "$0")"

CREAM="#f2ede4"; INK="#22201d"; GREY="#57534c"; CAMEL="#a6763f"

# make_ad <produktbild> <zeile1> <zeile2> <subline> <preiszeile> <ausgabe>
make_ad() {
  local SRC="$1" H1="$2" H2="$3" SUB="$4" PRICE="$5" DEST="$6"
  local W=1080 H=1350

  # Bildmarke rendern (klein, für die Fußzeile)
  "$M" -background none -density 300 "$MARK" -resize 46x46 png32:"$OUT/.mark.png"

  "$M" -size ${W}x${H} xc:"$CREAM" \
    \( "$SRC" -fuzz 4% -trim +repage -resize 860x830 \
       -background none -gravity center -extent 900x830 \) \
       -gravity north -geometry +0+310 -composite \
    -font "$SERIF" -fill "$INK" -pointsize 76 -gravity north \
      -annotate +0+96 "$H1" \
      -annotate +0+186 "$H2" \
    -fill "$CAMEL" -draw "rectangle 505,268 575,270" \
    -font "$SANS" -fill "$GREY" -pointsize 31 -gravity north \
      -annotate +0+1166 "$SUB" \
    -font "$SANS" -fill "$GREY" -pointsize 25 -gravity north \
      -annotate +0+1213 "$PRICE" \
    -quality 92 -strip "$DEST"

  # Logo (Bildmarke + Wortmarke) mittig in die Fußzeile setzen
  local LOGO="$OUT/.logo.png"
  "$M" -background none -size 200x50 xc:none \
    -font "$SERIF" -fill "$INK" -pointsize 40 -kerning 7 -gravity west \
    -annotate +0+0 "Ordvik" -trim +repage png32:"$LOGO"
  "$M" "$DEST" \
    \( "$OUT/.mark.png" \) -gravity north -geometry -88+1268 -composite \
    \( "$LOGO" \) -gravity north -geometry +22+1276 -composite \
    -quality 92 -strip "$DEST"

  rm -f "$OUT/.mark.png" "$LOGO"
  echo "  → $(basename "$DEST")"
}

echo "Baue Anzeigenmotive …"

make_ad "$IMG/organizer-tasche.jpg" \
  "Schluss mit" "dem Kramen." \
  "15 durchdachte Fächer. Vom Laptop bis zum Lippenstift." \
  "54,95 € · kostenloser Versand · 14 Tage Widerruf" \
  "$OUT/ad-organizer-tasche-1.jpg"

make_ad "$IMG/organizer-tasche-7.jpg" \
  "Vom Büro" "bis zum Gate." \
  "Gepolstertes 14-Zoll-Fach, abnehmbarer Schulterriemen." \
  "54,95 € · kostenloser Versand · 14 Tage Widerruf" \
  "$OUT/ad-organizer-tasche-2.jpg"

make_ad "$IMG/packwuerfel.jpg" \
  "Dein Koffer," "endlich sortiert." \
  "Vier Kompressions-Würfel. Mehr Platz, weniger Suchen." \
  "34,95 € · kostenloser Versand · 14 Tage Widerruf" \
  "$OUT/ad-packwuerfel-1.jpg"

make_ad "$IMG/packwuerfel-2.jpg" \
  "Luft raus." "Platz da." \
  "Zusammendrücken, Reißverschluss zu – und alles wird flach." \
  "34,95 € · kostenloser Versand · 14 Tage Widerruf" \
  "$OUT/ad-packwuerfel-2.jpg"

echo "Fertig."
