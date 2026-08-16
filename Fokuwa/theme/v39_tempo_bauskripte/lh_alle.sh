#!/usr/bin/env bash
# Lighthouse (Handy, simulierte Drosselung wie PageSpeed) fuer alle Seiten.
# Aufruf: bash lh_alle.sh <etikett> [preview_theme_id]
cd "$(dirname "$0")"
ETIKETT="$1"
VORSCHAU="$2"
LH="C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/lighthouse/cli/index.js"
mkdir -p "$ETIKETT"
SEITEN="start:/ shop:/collections/shop korb:/products/katzenkorb-naturgeflecht matte:/products/instinkt-matte-baumwollseil fummel:/products/instinkt-fummelbrett-holz ueber:/pages/ueber-uns kontakt:/pages/kontakt warenkorb:/cart"
for s in $SEITEN; do
  name="${s%%:*}"; pfad="${s#*:}"
  url="https://fokuwa.de${pfad}"
  if [ -n "$VORSCHAU" ]; then
    case "$url" in *\?*) url="${url}&preview_theme_id=${VORSCHAU}" ;; *) url="${url}?preview_theme_id=${VORSCHAU}" ;; esac
  fi
  node "$LH" "$url" --output=json --output-path="$ETIKETT/$name.json" \
    --only-categories=performance,accessibility,best-practices,seo \
    --chrome-flags="--headless=new --no-sandbox" --locale=de --quiet > "$ETIKETT/$name.log" 2>&1
  echo "fertig $name"
  sleep 5
done
