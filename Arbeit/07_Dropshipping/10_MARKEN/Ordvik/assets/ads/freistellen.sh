#!/usr/bin/env bash
# Ordvik — Produktfoto auf Markenfläche freistellen
#
# Ersetzt einen WEISSEN Studio-Hintergrund durch Creme (#f2ede4), ohne das
# Produkt anzufassen. Arbeitet mit Flood-Fill von den Ecken aus und sucht
# danach eingeschlossene Weißflächen (z. B. zwischen Henkeln) automatisch nach.
#
#   bash freistellen.sh <eingabe> <ausgabe> [kantenlaenge=1200] [toleranz=12]
#
# TOLERANZ ist der wichtigste Regler. Faustregel:
#   dunkles Produkt auf Weiß  → 12  (großzügig, spart Nacharbeit)
#   helles/cremefarbenes Produkt auf Weiß → 3–5  (sonst läuft die Füllung INS
#   Produkt und frisst ihm die Kanten weg — bei den Packwürfeln passiert genau das)
# Nach dem Lauf immer das Ergebnis ansehen.
#
# ⚠️ Nur für Bilder mit weißem Hintergrund verwenden. Bei Lifestyle-Fotos
#    (Tisch, Teppich, Bad) macht das Verfahren keinen Sinn — die bleiben, wie sie sind.
# ⚠️ Hat das PRODUKT selbst große weiße Flächen, die den Rand berühren, kann es
#    sie mitfärben. Ergebnis immer ansehen.
set -euo pipefail

M="/c/Program Files/ImageMagick-7.1.2-Q16-HDRI/magick.exe"
IN="$1"; OUT="$2"; SIZE="${3:-1200}"; FZ="${4:-12}"
CREAM="#f2ede4"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT

w=$("$M" identify -format %w "$IN"); h=$("$M" identify -format %h "$IN")

# Schritt 1 — von den vier Ecken aus fluten
"$M" "$IN" -alpha off -fuzz ${FZ}% -fill "$CREAM" \
  -floodfill +2+2 white \
  -floodfill +$((w-3))+2 white \
  -floodfill +2+$((h-3)) white \
  -floodfill +$((w-3))+$((h-3)) white \
  "$TMP/a.png"

# Schritt 2 — eingeschlossene Weißreste finden und einzeln fluten (zwei Durchgänge)
for pass in 1 2; do
  "$M" "$TMP/a.png" -resize 100x100! txt:- > "$TMP/d.txt"
  # `|| true`, weil grep ohne Treffer mit 1 endet — das ist hier der Erfolgsfall
  # (keine Weißreste mehr) und darf das Skript unter `pipefail` nicht abbrechen.
  SEEDS=$(grep -i 'FFFFFF' "$TMP/d.txt" | cut -d: -f1 \
          | awk -F, -v w="$w" -v h="$h" '{printf "+%d+%d ", $1*w/100+w/200, $2*h/100+h/200}' || true)
  [ -z "$SEEDS" ] && break
  ARGS=""; for s in $SEEDS; do ARGS="$ARGS -floodfill $s white"; done
  "$M" "$TMP/a.png" -fuzz ${FZ}% -fill "$CREAM" $ARGS "$TMP/b.png"
  mv "$TMP/b.png" "$TMP/a.png"
done

# Schritt 3 — auf einheitliche Markenfläche setzen
"$M" "$TMP/a.png" -resize $((SIZE*87/100))x$((SIZE*87/100))\> \
  -background "$CREAM" -gravity center -extent ${SIZE}x${SIZE} \
  -quality 90 -strip "$OUT"

REST=$("$M" "$OUT" -resize 100x100! txt:- | grep -ci 'FFFFFF' || true)
echo "$(basename "$OUT")  —  verbleibende Weißpixel: $REST"
