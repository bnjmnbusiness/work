"""Was laedt vor dem LCP? Netzwerkanfragen eines Lighthouse-Berichts, die vor dem beobachteten LCP beginnen,
nach Groesse und Typ. Aufruf: python lh_netz.py <bericht.json> [n]"""
import json
import sys
from collections import defaultdict

sys.stdout.reconfigure(encoding='utf-8')
lr = json.load(open(sys.argv[1], encoding='utf-8'))
n = int(sys.argv[2]) if len(sys.argv) > 2 else 40
au = lr['audits']
m = au['metrics']['details']['items'][0]
lcp_obs = m.get('observedLargestContentfulPaint')
fcp_obs = m.get('observedFirstContentfulPaint')
t0 = m.get('observedNavigationStart', 0)
print(f"beobachtet: FCP {fcp_obs} ms, LCP {lcp_obs} ms, load {m.get('observedLoad')} ms | simuliert: FCP {m.get('firstContentfulPaint')}, LCP {m.get('largestContentfulPaint')}")
req = au['network-requests']['details']['items']
vor = [r for r in req if r.get('networkRequestTime', r.get('startTime', 0)) < lcp_obs]
summe = sum(r.get('transferSize', 0) for r in vor)
print(f'{len(vor)} von {len(req)} Anfragen beginnen vor dem LCP, zusammen {summe/1024:.0f} KB uebertragen')
nach_typ = defaultdict(lambda: [0, 0])
for r in vor:
    t = r.get('resourceType', '?')
    nach_typ[t][0] += 1
    nach_typ[t][1] += r.get('transferSize', 0)
for t, (k, b) in sorted(nach_typ.items(), key=lambda x: -x[1][1]):
    print(f'   {t:12} {k:4} Anfragen {b/1024:7.0f} KB')
print(f'\nGroesste Anfragen vor dem LCP (Start ms, Ende ms, KB, Prioritaet):')
for r in sorted(vor, key=lambda r: -r.get('transferSize', 0))[:n]:
    u = r['url'].replace('https://fokuwa.de', '').replace('https://cdn.shopify.com', 'CDN')
    st = r.get('networkRequestTime', r.get('startTime', 0))
    en = r.get('networkEndTime', r.get('endTime', 0))
    print(f"   {st:7.0f} {en:7.0f} {r.get('transferSize', 0)/1024:6.0f}  {r.get('priority', ''):8} {r.get('resourceType', ''):10} {u[:105]}")
