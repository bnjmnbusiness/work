#!/usr/bin/env bash
# Lighthouse Handy (simulierte Drosselung wie PageSpeed), abwechselnd Basis (Kopie von v44) und v45, je Seite zweimal.
# Aufruf: bash vergleich.sh
cd "$(dirname "$0")"
LH="C:/Users/benin/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules/lighthouse/cli/index.js"
BASIS=207015641425
NEU=207016722769
for runde in 1 2; do
  for seite in katzenkorb-naturgeflecht instinkt-matte-baumwollseil; do
    for th in $BASIS $NEU; do
      name="${seite%%-*}_${th}_${runde}"
      node "$LH" "https://fokuwa.de/products/${seite}?preview_theme_id=${th}" --output=json --output-path="${name}.json" \
        --only-categories=performance,accessibility,best-practices --chrome-flags="--headless=new --no-sandbox" --locale=de --quiet > "${name}.log" 2>&1
      python - "$name.json" <<'EOF'
import json,sys
lr=json.load(open(sys.argv[1],encoding='utf-8'))
a=lr['audits']; c=lr['categories']
f=lambda k:a[k]['numericValue']
print(sys.argv[1], 'Leistung',round(c['performance']['score']*100),'A11y',round(c['accessibility']['score']*100),'BP',round(c['best-practices']['score']*100),
      f"FCP {f('first-contentful-paint')/1000:.2f}s LCP {f('largest-contentful-paint')/1000:.2f}s TBT {f('total-blocking-time'):.0f}ms CLS {f('cumulative-layout-shift'):.3f} SI {f('speed-index')/1000:.2f}s", flush=True)
EOF
      sleep 4
    done
  done
done
echo FERTIG
