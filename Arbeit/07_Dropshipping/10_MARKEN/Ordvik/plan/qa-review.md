# Ampel-Prüfbericht Ordvik — Phase 6 (Launch-Prüfung)

*Geprüft am 06.08.2026 über den Netlify-Upload-Stand (`_NETLIFY-UPLOAD`), 16 Prüf-Agenten
(9 Dimensionen parallel, alle nicht-grünen Befunde adversarisch gegengeprüft), 61 Einzelbefunde.
Jeder grüne Punkt trägt einen ausgeführten Befehl als Beleg — nichts ist aus der Doku geglaubt.
Die zwei roten Befunde wurden **noch am selben Tag behoben und nachgeprüft** (Stand unten).*

## Gesamtampel: 🟢 — Upload freigegeben

| Bereich | Ampel | Kern |
|---|---|---|
| Rechtstexte | 🟢 | Alle 6 Seiten lokal + erreichbar, keine externen Policy-Links, Consent-Banner → eigene Datenschutzseite, § 19 sauber (kein „inkl. MwSt."), Telefon nur 6809144 |
| GPSR (je PDP) | 🟢 | Herstellerblock auf allen 5 PDPs vollständig (Name, Anschrift, E-Mail, Produktart, Modell, deutsche Warnhinweise), Omnibus-Hinweis + Aktionsende überall, keine verbotenen Formulierungen, Lieferzeit 10–15 Werktage konsistent |
| KI-Bilder | 🟢 | Alle 6 Szenen angesehen: keine Personen/Hände → keine Art.-50-Kennzeichnung auf der Website nötig (Einordnung in `web\ASSETS.md`) |
| Technik | 🟢 | Keine toten Links, canonical/og:url/og:image absolut auf allen 14 Seiten, Fonts lokal, kein CDN/alicdn, Umlaute sauber, _redirects/_headers/robots/sitemap/404 im Root, Pixel consent-gated (Laufzeit-belegt), TikTok-Platzhalter lädt nie |
| Kaufweg | 🟢 | produkte.ts = cart.js = CLAUDE.md = Shopify (5/5 Preise + Varianten-IDs), Kette clear→add(+Farbe)→checkout, je PDP genau 2 Kaufknöpfe mit derselben ID, Klicktest: Position mit Farbe + Preis korrekt im Korb |
| Shopify-Zustand | 🟢 | Per API abgefragt: taxable false (5/5), Inventar untracked (5/5), Preise + compareAtPrice korrekt, WILLKOMMEN5/BUNDLE20/DANKE15 ACTIVE, REISESET-ARCHIV-2607 EXPIRED, 6 shopPolicies vorhanden |
| Bilder | 🟢 | Alle 65 Bildreferenzen existieren, alle 23 Galerie-Thumbs haben -400-Varianten, neue Szenen ≤ 228 KB, kulturbeutel-3 restlos entfernt |
| Zahlen | 🟢 | DB je Produkt nachgerechnet, alle positiv (26,07/20,16/15,33/14,60/7,94 €), BUNDLE20-Text = Rechnung, SALE_BIS = Countdown = 31.08. |
| Messung | 🟢 | Lighthouse mobil: Start **97**/A11y **100** (LCP 2,61 s), PDP **95**/**100** (LCP 2,95 s); Ordnungs-Band lazy, ist belegt NICHT das LCP |

## 🔴 Nachtrag 06.08.2026, nachts: zwei 404 auf den DREI SEITEN, die dieser Bericht nie gesehen hat

⚠️ **Der Bericht oben ist nicht falsch — er ist unvollständig geworden.** Er prüfte **14 Seiten**.
Danach kamen `/ratgeber` und drei Ratgeber-Artikel dazu, und **die liegen als erste Seiten der
Marke in einem Unterordner.** Genau dort brachen zwei Dinge, die oben zu Recht grün stehen:

| Oben grün | Auf `/ratgeber/<artikel>` tatsächlich |
|---|---|
| „Consent-Banner → eigene Datenschutzseite" | `PRIVACY='datenschutz.html'` löst zu `/ratgeber/datenschutz.html` auf → **404**. Die nach § 25 TDDDG und Art. 13 DSGVO **vor** der Einwilligung geschuldete Information war unerreichbar. |
| „Keine toten Links" | Alle 5 Produktlinks im Warenkorb → `/ratgeber/<produkt>.html` **404**, alle 9 Bildpfade → `/ratgeber/img/…` **404**: leere Kästen unmittelbar vor der Kasse. |

**Behoben:** alle Pfade in `cart.js` und `consent.js` absolut, `.html` entfernt. **Gegen den
Live-Server nachgemessen: 16 Bildpfade und 5 Ziel-URLs antworten mit 200.** Neu gebaut,
Preis-Gate 5/5, FREIGABE, 144 Dateien. ⬜ Wirkt erst nach dem Netlify-Upload.

🔑 **Die Lehre für den nächsten Prüfbericht — sie steht jetzt im Skill `website-bauen`:**
Eine Ampel gilt für den **Seitenbestand zum Prüfzeitpunkt**. Wer danach eine Seite in einer neuen
Verzeichnisebene ergänzt, hat einen **ungeprüften Bestand**, auch wenn die Datei selbst korrekt
ist. ➡️ **Neue Verzeichnisebene = die Technik-Ampel neu ziehen, und zwar auf der tiefsten Seite,
nicht auf der Startseite.**

---

## Die 2 roten Befunde — am selben Tag behoben ✅

1. **Kabel-Organizer: Hauptbild grau, vorbelegte Farbe „Schwarz".** Kunde hätte Grau gesehen
   und Schwarz bestellt (Gewährleistungs-/Widerrufsrisiko ab Bestellung 1).
   ➡️ Behoben: `farben[0]` = Grau in `produkte.ts`; im Browser nachgeprüft — beide Kaufknöpfe
   tragen jetzt `data-cart-farbe="Grau"`, Hauptbild grau.
2. **`unit-economics.md` überholt** (Stand 01.08., alte VK — obwohl „einzige Quelle").
   ➡️ Behoben: komplett neu gerechnet auf produkte.ts-Basis (Kurs 0,876), BUNDLE20 in der
   Bündel-Tabelle eingerechnet, BE-ROAS entfernt (nur organisch seit 03.08.).

## Gelbe Befunde — Stand

| Befund | Status |
|---|---|
| Firmenbezeichnung „Ordvik – Inh. Benjamin Nino Zänker" fehlte in Impressum/Datenschutz | ✅ behoben (impressum.astro, datenschutz.astro) |
| JSON-LD ohne priceValidUntil | ✅ behoben (= SALE_BIS solange Sale läuft) |
| Querverweis-Kacheln auf PDPs mit fetchpriority/eager unter der Falz | ✅ behoben (`lcp={false}`-Prop) |
| 1-Cent-EK-Drift CLAUDE.md ↔ produkte.ts | ✅ geklärt: zwei Kurs-Stände (0,8765 vs. 0,876); produkte.ts ist Quelle, CLAUDE.md angeglichen |
| CONTEXT.md ohne `web/skripte/` | ✅ ergänzt |
| Kauf-Link-Muster in CLAUDE.md beschrieb nicht den echten Kaufweg | ✅ präzisiert |
| **Modellcodes `[KÜRZEL]-[Typ][Nr.]` existieren nirgends** (SKU in Shopify leer, GPSR-Blöcke nutzen Varianten-IDs — das ist GPSR-konform, weicht aber von der Firmenkonvention ab) | ⬜ **offen — Inhaber-Entscheidung.** Vor dem ersten Wareneingang festlegen: Codes vergeben (SKU + Etikett + Ryans Liste) oder Konvention für Ordvik bewusst auf Varianten-IDs umstellen. Blockiert den Website-Launch nicht. |

## Nach der Prüfung zusätzlich geändert (heute, vor dem finalen Deploy)

- Haarlinien-Rahmen um alle Bildflächen (Inhaber-Wunsch, „Umrandungs"-Befund) — Ursache war
  die Tonkante `--paper` (#f2ede4) vs. `--paper-foto` (#f1ede7).
- Text-Audit (3 Prüf-Blickwinkel, 35 Befunde) umgesetzt: u. a. **Faktenfehler „vier Würfel"
  → drei Würfel + Schuhbeutel**, Kammern→Sprühflaschen, falscher Staffel-Claim beim
  Kabel-Organizer entfernt, GPSR-Hinweislogik korrigiert, Cookie-Banner ehrlich formuliert.
- Neuausrichtung der Markentexte: Reise-Tools, die Packen leichter und Reisen ruhiger machen.
- BUNDLE20-Hinweis von der Sale-Bedingung entkoppelt (Rabatt läuft auch nach dem 31.08.).
- Fuß: alle 5 Produkte verlinkt (vorher 3) · Mobil 375 px: Name/Preis-Kollision in Kacheln
  behoben (gestapelt).
- Nach den Änderungen: frischer Build, Preis-Gate 5/5 ✅, FREIGABE 117 Dateien.

## Was nur der Inhaber kann (unverändert offen)

1. Geschäftsadresse in Shopify (Pflichtdialog).
2. Krankenkassen-Meldung · Produkthaftpflicht (kein rückwirkender Schutz).
3. USt-IdNr. → steuerlich Pflicht (erste Voranmeldung 10.10.2026); als Ads-Startsperre derzeit
   gegenstandslos (nur organisch).
4. ⏰ **31.08.2026:** `compareAtPrice` in Shopify manuell leeren (Website macht es automatisch).
5. ⏰ **14.10.2026:** Shopify-Plan springt auf 36 €/Monat.
6. Modellcode-Entscheidung (siehe oben) vor dem ersten Wareneingang.
