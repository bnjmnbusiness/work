// Liest kaufklick_trace.json: fuer jede grosse Stilberechnung die Invalidierungen davor (Grund, Element, Stack).
import fs from 'node:fs';
const ev = JSON.parse(fs.readFileSync('kaufklick_trace.json', 'utf8')).traceEvents;
const marke = ev.find((e) => e.name === 'kk-klick');
const t0 = marke.ts, pid = marke.pid, tid = marke.tid;
const recalcs = ev.filter((e) => e.pid === pid && e.tid === tid && e.name === 'UpdateLayoutTree' && e.ph === 'X' && e.ts >= t0).sort((a, b) => a.ts - b.ts);
const inv = ev.filter((e) => e.pid === pid && /InvalidationTracking/.test(e.name) && e.ts >= t0 - 50000).sort((a, b) => a.ts - b.ts);
let vorher = t0 - 50000;
for (const r of recalcs) {
  const d = r.args?.elementCount ?? r.args?.beginData?.elementCount ?? '';
  const inner = inv.filter((e) => e.ts > vorher && e.ts <= r.ts + r.dur);
  vorher = r.ts + r.dur;
  if (r.dur < 40000) continue;
  const zaehl = new Map();
  for (const e of inner) {
    const x = e.args?.data || {};
    const was = x.changedClass ? `Klasse ${x.changedClass}` : x.changedAttribute ? `Attribut ${x.changedAttribute}` : x.changedPseudo ? `Pseudo ${x.changedPseudo}` : x.changedId ? `id ${x.changedId}` : (x.reason || '');
    const st = (x.stackTrace || []).slice(0, 2).map((s) => `${(s.url || '').split('/').pop().split('?')[0]}:${s.functionName || '?'}:${s.lineNumber}`).join(' < ');
    const k = `${e.name.replace('InvalidationTracking', '')} ${x.nodeName || ''} ${was} ${x.subtree ? '[Teilbaum]' : ''} ${st}`;
    zaehl.set(k, (zaehl.get(k) || 0) + 1);
  }
  console.log(`\n== ${Math.round((r.ts - t0) / 1000)} ms Stil ${Math.round(r.dur / 1000)} ms, Elemente ${d}`);
  [...zaehl.entries()].sort((a, b) => b[1] - a[1]).slice(0, 14).forEach(([k, n]) => console.log(`  ${String(n).padStart(4)}x ${k.slice(0, 230)}`));
}
