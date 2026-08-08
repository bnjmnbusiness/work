---
name: website-bauen
description: ⛔ Marken bekommen KEINE eigene Website mehr — Shopify ist seit 07.08.2026 das Frontend, Netlify ist gekündigt und das Konto gelöscht. Laden bei jeder Anfrage nach einer Marken-Website, einer Produktseite in HTML, einem eigenen Shop-Frontend, `website/`, `cart.js`, `consent.js` oder einem Deploy — damit nicht gebaut wird, was nirgendwo hin kann.
---

# ⛔ Keine eigene Website mehr bauen

**Entscheidung des Inhabers, 07.08.2026: Netlify und Klaviyo sind gekündigt, beide Konten
gelöscht. Die selbstgebaute Website ist aufgegeben. Shopify ist das Frontend.**

Wer hier landet, will vermutlich eine Marken-Website, eine Produktseite oder einen Deploy
bauen. **Das gibt es nicht mehr** — und zwar nicht als Versäumnis, sondern als Entscheidung.
Eine neu gebaute Seite hätte keinen Hoster, keinen Deploy-Weg und keine Domain, auf die sie
zeigen könnte.

## Was an die Stelle tritt

| Früher | Jetzt |
|---|---|
| `website/` mit `index.html`, PDPs, `brand.css` | Shopify-Theme, Produktseiten im Admin |
| `cart.js`, Cart-Permalinks, `properties[Farbe]` | Shopify-Warenkorb, echte Produktvarianten |
| `consent.js` | Shopify-Cookie-Banner (Einstellungen → Kundendatenschutz) |
| `newsletter.js` → Klaviyo | ⛔ kein Newsletter. `[OFFEN: ob Shopify Email eingerichtet wird, ist nicht entschieden]` |
| eigene Rechtsseiten unter `website/recht/` | Shopify-Richtlinien + Footer-Menü |
| `deploy.ps1` → Netlify-Upload | kein Deploy. Siehe `00_FIRMA\50_Skripte\00_HINWEIS-deploy-entfaellt.md` |

**Handgriffe im Admin stehen im Skill `shopify-handgriffe`.** Bilder aufbereiten:
`bilder-freistellen`. Rechtstexte: `00_FIRMA\10_Recht\10_master-rechtstexte.md`.

## Was aus dem alten Muster weiter gilt

Diese Punkte hingen nicht am Hoster, sondern an der Sache — sie gelten in Shopify genauso:

- **Farb- und Größenauswahl gehört als echte Shopify-Variante angelegt**, nicht als
  Warenkorb-Eigenschaft. Der alte Weg über `properties[Farbe]` war ein Behelf der eigenen
  Seite und entfällt.
- **Keine alicdn-Hotlinks.** Bilder in Shopify hochladen. Hotlinks sind langsam, vom
  Lieferanten jederzeit abschaltbar, und jeder Besucher baut eine Verbindung nach China auf,
  die in die Datenschutzerklärung müsste.
- **Tracking-Pixel erst nach Einwilligung.** Nach dem Einrichten einmal im privaten Fenster
  prüfen, dass vor der Zustimmung nichts an Meta geht.
- **Preis auf der Seite und Preis an der Kasse müssen identisch sein.** Das war früher die
  Hauptfehlerquelle (zwei Orte, Handpflege) — in Shopify gibt es nur noch einen Ort. Genau
  deshalb ist der Umstieg passiert.
- **Anti-KI-Floskel-Kritikpass über jeden Text.** Keine erfundenen Statistiken, keine
  Fake-Reviews, keine erfundene Knappheit.
- **Nichts aus dem Markenordner wird veröffentlicht.** Dort liegen EK-Preise,
  Lieferanten-Item-IDs und interne Notizen. Das alte `deploy.ps1` hat das automatisch geprüft
  — **diese Prüfung macht jetzt niemand mehr.** Beim Einfügen von Texten und Bildern in
  Shopify selbst darauf achten.

## Wenn doch jemand eine eigene Seite will

Das ist eine Entscheidung des Inhabers, keine technische Frage. **Nicht einfach anfangen zu
bauen** — erst benennen, dass Hoster, Deploy und Doppelpflege der Preise damit zurückkämen,
und die Entscheidung einholen.

*Die frühere Fassung dieses Skills (453 Zeilen: Layout-Messwerte, Warenkorb-Regeln,
Unterordner-Falle, Deploy-Ablauf) steht in der Git-Historie, Stand 06.08.2026.*
