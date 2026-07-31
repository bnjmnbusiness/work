# TODO — KUROGANE

*Nur Zukunft. Was erledigt ist, wandert nach `02_LOG.md`.*
*Stand: 23.07.2026*

---

## ✅ GATE 0 — abgeschlossen

- [x] **Waffenrecht geklärt (23.07.):** Der Schirm ist weder Waffe noch Anscheinswaffe.
      Verkauf und Führen zulässig. Details in `50_recht.md`.
- [x] **TikTok organisch geklärt (23.07.):** Community Guidelines erlauben es. Nur bezahlte Ads
      und TikTok Shop sind gesperrt. Belege in `40_marketing.md`.
- [x] **Lieferant gefunden (23.07., selbst im Browser geprüft):** Item **1005008816954916**,
      landed EK **26,16 €**, **Lieferzeit 7–14 Tage**, 4,9 ★, generisches Listing ohne Anime-IP.
      Der alte Blocker galt nur für das ursprüngliche Listing. → `20_produkte.md`
- [x] **Marge gerechnet (23.07.):** VK **44,95 €** → DB **15,70 €**, nach Bruchkorrektur ≈ 15,20 €.
      Ab 3 Stück Einkauf 18,06 €. Trägt.
- [x] **Markenname entschieden (23.07.): KUROGANE.** DPMA/EUIPO/IR exakt 0 Treffer, Wildcard-Suche
      durchgeführt, `kurogane.de` frei. **TOBARI und KOSHIRAE sind neu verbrannt** — beide haben ein
      aktives Zeichen mit einem Buchstaben Abstand. Restrisiko und Rückfallname in `namensrecherche.md`.

---

## 🔴 JETZT — in dieser Reihenfolge

- [ ] 🔴 **Muster bestellen, beide Varianten (~48 €).** Das ist der Gatekeeper des ganzen Projekts:
      ohne physisches Produkt gibt es keinen TikTok-Clip, keine eigenen Fotos und keine Aussage über
      die Qualität. Variante A braucht bis Ende August — **wer die Dezember-Saison will, bestellt heute.**
      - B: `1005008816954916`, schwarz — Ankunft ca. 30.07.–06.08.
      - A: `1005008309210727`, schwarz 16K — Ankunft ca. 16.–30.08.
- [ ] 🔴 **`kurogane.de` kaufen.** War am 23.07. frei. Domains werden täglich vergeben.
      Vor dem Logo, vor allem anderen.
- [x] ✅ **Geschäftsadresse entschieden (23.07., Ansage des Inhabers):** wie bei allen
      Schwestermarken **Hindenburgdamm 135, 12203 Berlin**. Steht so in Impressum, AGB,
      Widerruf, Versand, Kontakt, GPSR-Block und in jeder Fußzeile.
      ⬜ Falls später doch eine ladungsfähige Ersatzanschrift kommen soll: sie steht an
      **9 Stellen** in `website/` und muss überall zusammen geändert werden.
- [ ] 🟡 **TikTok-Shadowban-Test.** Wegwerf-Account, drei Clips mit dem Produkt, eine Woche laufen
      lassen. Kostet null Euro und beantwortet die Frage, auf der die gesamte Strategie ruht:
      Bleiben organische Katana-Videos stehen, oder werden sie lautlos gedrosselt?
      Geht erst nach Ankunft des Musters.

---

## 🟡 GATE 1 — Marke steht

- [ ] Ordner `_NEU_Katana` → `Kurogane` umbenennen, alle Verweise mitziehen
- [ ] Social-Handles prüfen und sichern (TikTok, Instagram, YouTube)
- [x] ✅ **Logo gebaut (23.07.):** Tsuba als reine SVG-Geometrie — `website/favicon.svg`,
      `img/tsuba.svg`, `img/siegel.svg`, `img/lockup.svg`. Einfarbig über `currentColor`,
      graustufentauglich, bei 16 px lesbar, stick- und druckfähig.
      ⬜ Offen: `lockup.svg` trägt die Wortmarke noch als `<text>` — vor dem ersten Druck in
      Pfade wandeln. Und das Testprotokoll aus `10_marke.md` (Favicon, Graustufen, 15 mm,
      Gedächtnis, Armlänge) ist **noch nicht durchlaufen** — dafür muss man es sehen.
- [x] ✅ **Schriften selbst gehostet (23.07.):** 8 woff2 in `website/fonts/`, nur `latin` +
      `latin-ext`. Zen Old Mincho ist dadurch **15,5 KB statt Megabyte CJK**. Kein
      Google-Aufruf, also keine Besucher-IP an Google. Lizenztext liegt bei.
- [x] ✅ **Lieferzeit festgelegt: „2 bis 3 Wochen".** Wortgleich auf Produktseite, AGB,
      Versand-, Kontakt- und Startseite (statisch geprüft).
      ⬜ Vierte Stelle fehlt noch: das **Shopify-Versandprofil**.

## 🟡 GATE 2 — Recht

- [x] ✅ **GPSR-Block steht** auf der Produktseite, sichtbar statt nur verlinkt (Art. 19):
      Hersteller mit Anschrift und E-Mail, Produktkennung, Chargennummer, Warnhinweise auf
      Deutsch, Pflege.
- [x] ✅ **Warnhinweis „Kein Spielzeug"** steht im GPSR-Block und zusätzlich als eigene FAQ-Frage.
      Keine Kinder in Bildern oder Texten.
- [x] ✅ **Rechtstexte ausgefertigt (23.07.):** Impressum, Datenschutz, AGB, Widerruf, Versand,
      Kontakt — sechs Seiten in `website/`, aus dem Master in `00_FIRMA/10_Recht/`.
      Geprüft: kein „inkl. MwSt.", keine USt-IdNr., § 19 überall, Lieferzeit überall gleich.
- [x] ✅ **Widerrufsbelehrung MIT Teillieferungs-Absatz.** Der Master hatte nur den Fristbeginn
      für eine einzelne Ware — die beiden fehlenden Varianten (mehrere getrennt gelieferte Waren,
      mehrere Teilsendungen) sind nach Art. 246a § 1 Abs. 2 EGBGB ergänzt. Rücksendekosten
      ausdrücklich beim Verbraucher. Keine 30-Tage-Klausel.
- [ ] 🔴 **Textilkennzeichnung:** genaue Faserzusammensetzung der Bespannung. Auf der
      Produktseite steht sie derzeit als offene Angabe. Beim Lieferanten erfragen, dann auf
      Verpackung **und** Produktseite. **Ohne das darf nicht verkauft werden.**
- [ ] Datenschutz: **Hoster eintragen** — Platzhalter `[HOSTER EINTRAGEN]` steht in
      `datenschutz.html`, samt Kasten, der erklärt warum. Dazu der AV-Vertrag.
- [ ] Datenschutz: **Shopify-Store eintragen** — Platzhalter `[SHOPIFY-STORE EINTRAGEN]`
- [ ] LUCID: Markenname **KUROGANE** ergänzen ⚠️ nach Eingabe nicht mehr editierbar, Schreibweise
      muss beim ersten Mal exakt stimmen
- [ ] Systembeteiligungsmenge beim dualen System erweitern

## 🟡 GATE 3 — Shop

- [x] ✅ **Website gebaut (23.07.):** 9 Seiten in `website/`, 383 KB. Stand, Prüfprotokoll und
      die vollständige Platzhalter-Liste: **`02_website.md`**
- [x] ✅ **Eigener Warenkorb** mit Kassenkette `/cart/clear → /cart/add → /checkout`.
      Im Browser durchgeklickt: Knopf → Schublade → Kette wird korrekt gebaut.
      Enthält einen **Platzhalter-Wächter**: solange Store und Varianten-ID Platzhalter sind,
      zeigt die Kasse „Der Shop ist noch nicht eröffnet" statt einer toten Weiterleitung.
- [x] ✅ **Consent-Banner gebaut**, lädt nichts vor der Einwilligung, Widerruf über den
      Fußzeilen-Link. Ohne Pixel-IDs erscheint bewusst **kein** Banner — die Seite ist dann
      nachweislich trackingfrei, und genau das sagt die Datenschutzerklärung auch.
- [ ] Shopify-Store anlegen
- [ ] Produkt mit echten Daten (Steuer aus, Inventar aus, **eine Variante, Schwarz**)
- [ ] Versandprofil Deutschland — Lieferzeit **„2 bis 3 Wochen"**, wortgleich
- [ ] Zahlungsarten freischalten
- [ ] 🔴 **Varianten-ID an 4 Stellen eintragen** (`cart.js` + 3× `katana-regenschirm.html`),
      danach `KuroganeCart.kasseUrl()` in der Konsole prüfen. Steht sie nur im HTML, bricht der
      Warenkorb kommentarlos ab.
- [ ] Meta-/TikTok-Pixel anlegen und in `consent.js` eintragen — **danach** den
      Reichweitenmessungs-Abschnitt in `datenschutz.html` durch die ausführliche Fassung
      ersetzen, sonst stimmt die Erklärung nicht mehr
- [ ] `robots.txt`: `Disallow: /` löschen (hält die halbfertige Seite bis dahin aus dem Index)
- [ ] Erster Deploy: `.\00_FIRMA\50_Skripte\deploy.ps1 -Marke _NEU_Katana` —
      ⚠️ ob das Skript mit diesem Ordnernamen umgeht, ist **ungeprüft**
- [ ] Produktseite einmal **auf dem Handy ansehen** — sie konnte nicht bei echter Fensterbreite
      auf horizontalen Überlauf gemessen werden

## 🟡 GATE 4 — Launch

- [ ] DSers verbinden (**erst jetzt**, wegen der 3-Store-Grenze)
- [ ] Testbestellung
- [ ] Organisch starten: TikTok
- [ ] **Niemals bezahlte Ads für dieses Produkt.** Ein Bann träfe das gemeinsame
      Meta-Portfolio und damit auch Kvistra, Mysvik und Ordvik.

---

## Offene Fragen an den Lieferanten

- [ ] Maße geöffnet und geschlossen, Gewicht
- [ ] **Faserzusammensetzung der Bespannung** (Pflichtangabe)
- [ ] Verpackungsart und -gewicht (für die Verpackungsmeldung)
- [ ] Windfestigkeit, Gestänge — die typische Schwachstelle, hier nur 8 Rippen aus Eisen
- [ ] Gibt es eine Anleitung, und in welcher Sprache
- [ ] Fotos ohne eingebrannten Text
- [ ] Nachlieferbarkeit: nur 36 Stück auf Lager — was passiert bei 50 Bestellungen?

---

## Was aus den Vorprojekten übernommen wird

| Was | Wo es liegt |
|---|---|
| Eigener Warenkorb mit Kassenkette | `Fokuwa/web/cart.js` |
| Consent-Banner, DSGVO-fest | `Fokuwa/web/consent.js` |
| Galerie-Umschaltung | `Fokuwa/web/app.js` |
| Creative-Generator (ImageMagick) | `Fokuwa/assets/bildbearbeitung/creative.sh` |
| Freisteller-Skript | `Fokuwa/assets/bildbearbeitung/freistellen.sh` |
| Rechtstexte-Master | `00_FIRMA/10_Recht/` |
| Deploy-Skript | `00_FIRMA/50_Skripte/deploy.ps1` |
| EPR-Anbietervergleich | `Fokuwa/legal/epr-anbietervergleich.md` |
| Geschäftsadressen-Recherche | `Fokuwa/legal/geschaeftsadresse.md` |
