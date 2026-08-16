// Im Seitenkontext auszufuehren: nimmt alle Selektorteile mit :has() am html/body aus dem CSSOM.
// Gibt die Zahl der entfernten Teile zurueck.
(() => {
  let n = 0;
  const amKopf = /^\s*(html|body)[^,]*:has\(/;
  const teilen = (sel) => {
    const teile = [];
    let tiefe = 0;
    let start = 0;
    for (let i = 0; i < sel.length; i++) {
      const c = sel[i];
      if (c === '(') tiefe++;
      else if (c === ')') tiefe--;
      else if (c === ',' && tiefe === 0) { teile.push(sel.slice(start, i)); start = i + 1; }
    }
    teile.push(sel.slice(start));
    return teile;
  };
  const gehe = (eltern, liste) => {
    for (let i = liste.length - 1; i >= 0; i--) {
      const r = liste[i];
      if (r.selectorText) {
        const teile = teilen(r.selectorText);
        const bleiben = teile.filter((t) => !amKopf.test(t));
        if (bleiben.length !== teile.length) {
          n += teile.length - bleiben.length;
          if (!bleiben.length) eltern.deleteRule(i);
          else r.selectorText = bleiben.join(',');
        }
      } else if (r.cssRules) {
        gehe(r, r.cssRules);
      }
    }
  };
  for (const blatt of document.styleSheets) {
    try { gehe(blatt, blatt.cssRules); } catch (e) {}
  }
  return n;
})()
