"""Lighthouse-Ergebnisse eines Laufs zusammenfassen: Scores, Kennzahlen, groesste Hebel.
Aufruf: python lh_auswerten.py <etikett> [--details]"""
import glob
import json
import os
import sys

sys.stdout.reconfigure(encoding='utf-8')
ordner = sys.argv[1]
details = '--details' in sys.argv
KENN = [('first-contentful-paint', 'FCP'), ('largest-contentful-paint', 'LCP'), ('total-blocking-time', 'TBT'),
        ('cumulative-layout-shift', 'CLS'), ('speed-index', 'SI')]
REIHE = ['start', 'shop', 'korb', 'matte', 'fummel', 'ueber', 'kontakt', 'warenkorb']
dateien = sorted(glob.glob(os.path.join(ordner, '*.json')), key=lambda p: REIHE.index(os.path.basename(p)[:-5]) if os.path.basename(p)[:-5] in REIHE else 99)
print(f"{'Seite':10} {'Leist':>5} {'A11y':>5} {'BP':>4} {'SEO':>4} | " + ' '.join(f'{k:>8}' for _, k in KENN) + ' | Bench')
for p in dateien:
    try:
        lr = json.load(open(p, encoding='utf-8'))
    except Exception as e:
        print(os.path.basename(p), 'FEHLER', e)
        continue
    if 'categories' not in lr:
        print(os.path.basename(p), 'kein Ergebnis', lr.get('runtimeError'))
        continue
    c = {k: round((v.get('score') or 0) * 100) for k, v in lr['categories'].items()}
    werte = []
    for a, _ in KENN:
        x = lr['audits'][a]
        nv = x.get('numericValue') or 0
        werte.append(f"{nv/1000:.1f}s" if a not in ('total-blocking-time', 'cumulative-layout-shift') else (f"{nv:.0f}ms" if a == 'total-blocking-time' else f"{nv:.3f}"))
    name = os.path.basename(p)[:-5]
    bench = lr.get('environment', {}).get('benchmarkIndex')
    print(f"{name:10} {c.get('performance',0):>5} {c.get('accessibility',0):>5} {c.get('best-practices',0):>4} {c.get('seo',0):>4} | " + ' '.join(f'{w:>8}' for w in werte) + f' | {bench}')
    if details:
        au = lr['audits']
        print('   Hebel:')
        for aid, a in au.items():
            if a.get('score') is not None and a.get('score') < 0.9 and a.get('scoreDisplayMode') in ('metricSavings', 'numeric', 'binary'):
                if aid in [k for k, _ in KENN] or aid in ('interactive', 'max-potential-fid'):
                    continue
                print(f"    - {aid}: {a.get('displayValue') or ''} | {a.get('title')}")
        lcp = au.get('largest-contentful-paint-element', {}).get('details', {})
        try:
            items = lcp.get('items', [])
            for it in items:
                if it.get('type') == 'table':
                    for row in it.get('items', []):
                        n = row.get('node') or {}
                        if n:
                            print('   LCP-Element:', (n.get('snippet') or '')[:160])
                        if 'phase' in row:
                            print(f"     {row['phase']}: {row.get('timing', 0):.0f} ms ({row.get('percent','')})")
        except Exception:
            pass
        tp = au.get('third-party-summary', {}).get('details', {}).get('items', [])
        if tp:
            print('   Fremdskripte (Blockierzeit ms / KB):')
            for row in sorted(tp, key=lambda r: -(r.get('blockingTime') or 0))[:8]:
                ent = row.get('entity')
                ent = ent.get('text') if isinstance(ent, dict) else ent
                print(f"     {str(ent)[:40]:40} {row.get('blockingTime', 0):7.0f} {row.get('transferSize', 0)/1024:7.0f}")
