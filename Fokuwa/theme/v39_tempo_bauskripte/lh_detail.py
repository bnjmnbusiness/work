"""Details eines Lighthouse-Berichts: LCP-Phasen, blockierende Dateien, Skripte nach Rechenzeit, Bilder, Fremdanbieter.
Aufruf: python lh_detail.py <bericht.json>"""
import json
import sys

sys.stdout.reconfigure(encoding='utf-8')
lr = json.load(open(sys.argv[1], encoding='utf-8'))
au = lr['audits']


def kurz(u, n=95):
    u = str(u or '')
    return u.replace('https://fokuwa.de', '').replace('https://cdn.shopify.com', 'CDN')[:n]


def tabelle(aid, felder, n=12, sortier=None):
    a = au.get(aid)
    if not a:
        return
    d = a.get('details') or {}
    items = d.get('items') or []
    # Insights haben verschachtelte Tabellen
    flach = []
    for it in items:
        if isinstance(it, dict) and it.get('type') in ('table', 'list') and 'items' in it:
            flach.extend(it['items'])
        else:
            flach.append(it)
    if sortier:
        flach.sort(key=lambda r: -(r.get(sortier) or 0) if isinstance(r, dict) else 0)
    print(f"\n== {aid}: {a.get('displayValue') or ''} ({a.get('title')})")
    for r in flach[:n]:
        if not isinstance(r, dict):
            continue
        teile = []
        for f in felder:
            v = r.get(f)
            if isinstance(v, dict):
                v = v.get('text') or v.get('url') or v.get('snippet') or v.get('value')
            if isinstance(v, float):
                v = round(v)
            teile.append(kurz(v) if f in ('url', 'source', 'entity', 'node', 'label') else str(v))
        print('   ' + ' | '.join(teile))


tabelle('lcp-breakdown-insight', ['subpart', 'label', 'duration'], 8)
tabelle('lcp-phases-insight', ['phase', 'label', 'duration', 'timing'], 8)
# LCP-Element
for aid in ('lcp-breakdown-insight', 'largest-contentful-paint-element', 'lcp-discovery-insight'):
    a = au.get(aid)
    if not a:
        continue
    d = a.get('details') or {}
    for it in d.get('items') or []:
        if isinstance(it, dict) and it.get('type') == 'node':
            print(f'   LCP-Knoten ({aid}):', (it.get('snippet') or '')[:220])
        if isinstance(it, dict) and it.get('type') == 'checklist':
            for k, v in (it.get('items') or {}).items():
                print(f'   {aid} {k}: {v.get("value")} {v.get("label")}')
tabelle('render-blocking-insight', ['url', 'totalBytes', 'wastedMs'], 12)
tabelle('bootup-time', ['url', 'total', 'scripting', 'scriptParseCompile'], 14, 'total')
tabelle('unused-javascript', ['url', 'totalBytes', 'wastedBytes'], 10, 'wastedBytes')
tabelle('unused-css-rules', ['url', 'totalBytes', 'wastedBytes'], 6, 'wastedBytes')
tabelle('image-delivery-insight', ['url', 'totalBytes', 'wastedBytes'], 12, 'wastedBytes')
tabelle('third-parties-insight', ['entity', 'transferSize', 'mainThreadTime'], 12, 'mainThreadTime')
tabelle('long-tasks', ['url', 'startTime', 'duration'], 12, 'duration')
tabelle('mainthread-work-breakdown', ['groupLabel', 'duration'], 8)
tabelle('forced-reflow-insight', ['source', 'reflowTime'], 8)
tabelle('font-display-insight', ['url', 'wastedMs'], 6)
tabelle('bf-cache', ['reason', 'failureType'], 6)
tabelle('third-party-cookies', ['name', 'url'], 6)
tabelle('inspector-issues', ['issueType', 'subItems'], 6)
tabelle('errors-in-console', ['source', 'description'], 6)
tabelle('network-dependency-tree-insight', ['url'], 4)
tabelle('uses-rel-preconnect', ['url', 'wastedMs'], 6)
tabelle('non-composited-animations', ['node', 'failureReason'], 6)
tabelle('total-byte-weight', ['url', 'totalBytes'], 12, 'totalBytes')
print('\nGesamtgewicht:', au['total-byte-weight'].get('displayValue'))
# Netzwerk: Anzahl Anfragen und Bytes nach Typ
rs = au.get('resource-summary', {}).get('details', {}).get('items', [])
for r in rs:
    print(f"   {r.get('label'):20} {r.get('requestCount'):>4} Anfragen {r.get('transferSize', 0)/1024:8.0f} KB")
