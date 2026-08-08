# Unit Economics je Produkt (V1) — inkl. Break-even-ROAS

*Stand: 19.07.2026 (echte EKs von den Listings gezogen) · Quellen: BRIEFING Teil 3/4, Live-Abruf der 4 AliExpress-Listings am 19.07., Gebühren-Websuche 19.07. · Pflege: bei jeder EK-/VK-Änderung.*

> ## ⚠️ AliExpress ist eine Zwischenlösung (User-Entscheid 20.07.2026)
> **Vor dem Launch wechseln alle vier Produkte zum eigenen Lieferanten (Ryans Team,
> „Fulfill @ Nova").** AliExpress diente nur dazu, überhaupt mit echten Zahlen rechnen zu
> können.
>
> **Was das für dieses Dokument bedeutet:**
> - **Lagerbestände und Seller-Bewertungen unten sind gegenstandslos.** „Nur 3 Stück",
>   „nur 4 übrig", „Verkäufer knapp unter 500" — alles AliExpress-Eigenschaften, die nach
>   dem Wechsel niemanden mehr betreffen. **Nicht mehr als Risiko führen.**
> - **Die EKs sind Platzhalter.** Belastbar werden sie erst mit Ryans Angebot.
>   Bekannt sind bereits: FW-LB01 **24,12 €** und FW-LB02 **12,97 €** (Landed Cost inkl.
>   Versand nach Deutschland und Zoll). Für FW-PT01 und FW-EP01 ist das Angebot angefragt
>   (`legal/nachricht-ryan.md`).
> - **Für FW-LB01 kippt dadurch die ganze Bewertung:** Mit AliExpress-EK 35,85 € liegt der
>   Break-even-ROAS bei **8,31** → unbewerbbar. Mit Ryans 24,12 € bei **2,53** → bewerbbar.
>   Die Empfehlung „LB01 zum Start nicht bewerben" gilt also **nur für den AliExpress-EK**
>   und ist nach dem Wechsel neu zu entscheiden.
> - Sale-Preise und Sale-Timer sind ohnehin irrelevant — es wurde durchgängig mit
>   Normalpreisen gerechnet.
>
> **Zu tun, sobald Ryans Angebot da ist:** alle vier EKs ersetzen, Deckungsbeiträge und
> Break-even-ROAS neu rechnen, `plan/kpi-dashboard.md` und `ads/meta/launch-runbook.md`
> nachziehen.

## Echte EKs (Live-Abruf 19.07.2026, Preise inkl. MwSt.) — Zwischenstand, siehe Kasten oben

| SKU | Item-ID | Sale-EK | Normal-EK | Versand | Lieferzeit | Seller-Check (Regel: 500+ Verkäufe, 4,5★+) |
|---|---|---|---|---|---|---|
| FW-EP01 Ohrstöpsel | 1005010332374487 | 3,85 € *(Sale-Timer!)* | 7,70 € | frei ab 10 € Warenwert, sonst [prüfen ~2 €] | 23.–28.07. (4–9 T) ✅ | 4,9★ · 1.828 Bew. · dieser Verkäufer 463 Verkäufe (Gesamt 10.000+) — **knapp unter 500** ⚠️ |
| FW-LB01 Lockbox groß | 1005010390314744 | 25,59 € | 34,12 € | **+1,73 €** | 28.07.–07.08. (9–19 T) ⚠️ länger als unser 8–14-Versprechen | **❌ schwach: 170 verkauft, 9 Bew., Shop 94,0 % positiv** (UP UP Jump 3C Store) |
| FW-LB02 Display-Box | 1005011587221515 | 6,59 € | 13,18 € | frei (Normal-EK > 10 €) | 23.–28.07. ✅ | 4,9★ · 101 Bew. · Verkäufer 306 Verkäufe ⚠️ · **nur 3 Stück Lager!** (EchoPoint Global Store) |
| FW-PT01 Pomodoro-Würfel | 1005006326588828 | — | 5,79 € (kein Sale) | frei ab 10 €, sonst [prüfen ~2 €] | 23.–28.07. ✅ | **✅ stark: 4,8★ · 545 Bew. · 5.000+ verkauft** (Bellala Off Store, 94,7 %) · Lageranzeige „nur 4 übrig" [beobachten] |

**Ryan-Quotes (Phase 2, Landed Cost):** FW-LB01 ohne Batterie **24,12 €** · FW-LB02 **12,97 €** *(vom Menschen bestätigt 19.07.)*.

⚠️ **Sale-Preise haben Countdown-Timer** — kalkuliert wird mit **Normal-EK** (Sale = Bonus-Szenario). Bei Einzelbestellungen unter 10 € Warenwert kommen Versandkosten dazu (Annahme +2 €, im ersten echten DSers-Checkout prüfen).

## Annahmen
- **Rechen-VK** (Mitte der Zielspanne, .95 — final in Phase 4 mit Research-Preisankern): FW-EP01 **26,95 €** · FW-LB01 **44,95 €** · FW-LB02 **39,95 €** · FW-PT01 **26,95 €**.
- **Zahlungsgebühr (Mix, konservativ): 3,0 % + 0,39 €** (Shopify Payments Basic DE ≈ 2,0–2,1 % + 0,25–0,30 € · PayPal Checkout 2,99 % + 0,39 €).
- **Retouren-/Storno-Puffer: 3 % vom VK** (Annahme, nach ~50 Bestellungen durch Ist-Wert ersetzen).
- **§ 19 UStG:** VK = Endpreis, kein Vorsteuerabzug. IOSS/Einfuhr → Steuerberater-Flag.

## Formeln
```
Nettobasis = 0,94 × VK − 0,39 €      (VK minus Zahlungsgebühr minus Retouren-Puffer)
DB         = Nettobasis − EK gesamt   (= Ziel-CPA: mehr darf 1 Kauf über Ads nicht kosten)
BE-ROAS    = VK / DB
```

## Ergebnis je Produkt (mit echten EKs)

> ⚠️ **ÜBERHOLT — nicht für Entscheidungen verwenden.** Dieser Abschnitt rechnet mit den
> Planpreisen von vor dem 19.07.: Ohrstöpsel 26,95 € (heute **23,95 €**) und große Box
> 44,95 € (heute **49,95 €**). Damit sind auch alle BE-ROAS-Werte darunter falsch.
> **Gültig ist der Abschnitt „STAND 19.07.2026 — alle vier Produkte live" weiter unten.**
> Der Abschnitt bleibt stehen, weil die Szenario-Vergleiche (Sale-EK, Ryan-EK) die
> Entscheidungsgrundlage dokumentieren — die Spalte VK stimmt nur nicht mehr.

| SKU | VK | Nettobasis | Szenario | EK gesamt | **DB = Max-CPA** | **BE-ROAS** | Produktmarge |
|---|---|---|---|---|---|---|---|
| FW-EP01 | 26,95 € | 24,94 € | **Normal + 2 € Versand** | 9,70 € | **15,24 €** | **1,77** | 64 % |
| | | | Sale + 2 € Versand | 5,85 € | 19,09 € | 1,41 | 78 % |
| FW-LB01 | 44,95 € | 41,86 € | **Normal + Versand** | 35,85 € | **6,01 €** | **7,48 ❌** | 20 % |
| | | | Sale + Versand | 27,32 € | 14,54 € | 3,09 ⚠️ | 39 % |
| | | | Ryan (Phase 2) | 24,12 € | 17,74 € | 2,53 | 46 % |
| FW-LB02 | 39,95 € | 37,16 € | **Normal (versandfrei)** | 13,18 € | **23,98 €** | **1,67** | 67 % |
| | | | Ryan (Phase 2) | 12,97 € | 24,19 € | 1,65 | 68 % |
| FW-PT01 | 26,95 € | 24,94 € | **Normal + 2 € Versand** | 7,79 € | **17,15 €** | **1,57** | 71 % |

## Ehrliche Lesart (Konsequenzen)

1. **FW-PT01 und FW-LB02 sind die Ads-Kandidaten Nr. 1** — BE-ROAS 1,57–1,67 mit echten Normal-EKs, starke bzw. akzeptable Seller. FW-EP01 folgt mit 1,77.
2. **FW-LB01 (Hero-Produkt) trägt sich mit DIESEM Listing nicht:** Normal-EK 35,85 € bei VK 44,95 € = 20 % Marge, BE-ROAS 7,48 — unwerbbar. Optionen (Entscheidung P3/P4): (a) besseren Seller suchen (ähnliche Listings ~30–31 € mit 400+ Verkäufen gesehen — auch knapp), (b) VK ans obere Spannenende 48,95 € (BRIEFING erlaubt bis 49 €), (c) **früh zu Ryan migrieren (24,12 € → BE-ROAS 2,53)** — die Ryan-Quote schlägt hier JEDEN AliExpress-Preis, (d) LB01 zum Start nicht bewerben, nur im Shop führen; Ads-Budget auf PT01/LB02/EP01. **Empfehlung: (d) + (a) parallel, Wechsel zu Ryan beim Migration-Trigger.**
3. **FW-EP01-Rolle „>80 % Marge" (Teil 4) wird mit Normal-EK verfehlt** (64 %; nur beim Sale-EK 78 %). Mit VK 28,95 € statt 26,95 €: 67 %. Kein Drama, aber ehrlich dokumentiert.
4. **Lieferzeit LB01 (9–19 Tage) reißt unser 8–14-Tage-Versprechen** — noch ein Grund für Seller-Wechsel oder Nicht-Bewerben zum Start.
5. ~~**Lager-Risiken:** LB02 nur 3 Stück, PT01-Anzeige „nur 4 übrig"~~ → **hinfällig seit 20.07.** Alle Produkte wechseln vor dem Launch zum eigenen Lieferanten. AliExpress-Lagerstände sind damit kein Risiko mehr und keine Alternativ-Seller-Suche nötig. Siehe Kasten am Dateianfang.

## VK-Szenarien FW-LB01 („Kann die große Box teurer werden?" — User-Frage 19.07.)

BRIEFING-Zielspanne ist 39–49 €. Darüber = Abweichung, nur mit Preisanker-Beleg aus dem P2-Research (Markt-Anker: Marken-Zeitschloss-Boxen wie „kSafe" liegen in DE bei ~60–100 € — [prüfen in P2]).

| VK | DB bei EK 35,85 (akt. Seller normal) | BE-ROAS | DB bei EK 27,32 (Sale) | BE-ROAS | DB bei EK 24,12 (Ryan) | BE-ROAS |
|---|---|---|---|---|---|---|
| 44,95 € | 6,01 € | 7,48 ❌ | 14,54 € | 3,09 ⚠️ | 17,74 € | 2,53 |
| 48,95 € (Spannen-Maximum) | 9,77 € | 5,01 ❌ | 18,30 € | 2,67 | 21,50 € | 2,28 |
| 54,95 € (über Spanne!) | 15,41 € | 3,57 ⚠️ | 24,30 € | 2,26 | 27,14 € | 2,02 |
| 59,95 € (über Spanne!) | 20,11 € | 2,98 ⚠️ | 29,30 € | 2,05 | 32,14 € | 1,87 |

**Fazit:** Mit dem aktuellen Seller (Normal-EK 35,85 €) wird LB01 selbst bei 59,95 € nicht richtig werbbar (BE-ROAS ~3) — und bei ~60 € konkurrieren wir mit Markenprodukten. **Der Hebel ist der EK, nicht der VK:** Mit Ryan-EK (24,12 €) ist schon 48,95 € gesund (BE-ROAS 2,28). Empfehlung unverändert: VK auf 48,95 € (Spannen-Maximum, Omnibus-sauber, keine Streichpreis-Spiele), zum Start nicht bewerben, Alternativ-Seller suchen bzw. beim Migration-Trigger zu Ryan — endgültige VK-Entscheidung in P4 mit echten Preisankern aus `research/insights.md`.

## ⭐ STAND 19.07.2026 — alle vier Produkte live, mit echten EKs

VK final gesetzt, EK in Shopify hinterlegt. Nettobasis = 0,94 × VK − 0,39 €.

| SKU | VK | EK heute (AliExpress) | DB | **BE-ROAS** | Bewertung |
|---|---|---|---|---|---|
| FW-PT01 Würfel | 26,95 € | 5,79 € | 19,15 € | **1,41** | ✅ bester Ads-Kandidat |
| FW-EP01 Ohrstöpsel | **23,95 €** | 7,70 € | 14,42 € | **1,66** | ✅ bewerbbar, Preis gesenkt |
| FW-LB02 Box klein | 39,95 € | 13,18 € | 23,98 € | **1,67** | ✅ gut bewerbbar |
| FW-LB01 Box groß | 49,95 € | 35,85 € | 6,01 € | **8,31** ❌ | ⚠️ heute **nicht** bewerbbar |

**Preisänderung Ohrstöpsel 26,95 € → 23,95 € (User-Entscheid 19.07., nach Research):**
Loop Quiet 2 kostet 24,95 € bei 30.673 Bewertungen, Alpine Silence regulär ebenfalls 24,95 €. Als unbekannte Marke über dem Marktführer zu liegen war die riskanteste Zahl im Research. Bei 23,95 € liegen wir knapp darunter und deutlich über den No-Name-Angeboten (9,99 €). Kosten: 2,82 € Deckungsbeitrag je Stück, BE-ROAS steigt von 1,56 auf 1,66. **Der Marktvorteil wiegt das auf** — zumal die Größen-Entscheidungshilfe auf der Seite genau den Punkt bedient, an dem Loop und Alpine auf Amazon Retouren einfahren.

### Die große Box mit Lieferant

Der User rechnet mit **~20 € beim eigenen Lieferanten** *(aus dem Gedächtnis genannt, noch nicht schriftlich bestätigt — Ryans dokumentierte Quote aus BRIEFING Teil 3 lautet 24,12 € ohne Batterie)*. Beide Szenarien:

| EK-Szenario | DB | BE-ROAS | Marge |
|---|---|---|---|
| 35,85 € (AliExpress heute) | 6,01 € | 8,31 ❌ | 12 % |
| 24,12 € (Ryan, dokumentiert) | 17,74 € | 2,82 ⚠️ | 36 % |
| **20,00 € (User-Angabe)** | **21,86 €** | **2,29** ✅ | **44 %** |

**Lesart:** Bei 20 € Einkauf wird die große Box vom Problemfall zum tragfähigen Produkt — der Break-even-ROAS fällt von 8,3 auf 2,3. Das bestätigt die Entscheidung, sie im Sortiment zu lassen und den Wechsel zum Lieferanten abzuwarten. **Bis dahin: im Shop führen, aber kein Werbebudget darauf.**

## Fixkosten-Gerüst (monatlich, Schätzungen — [Angebote eintragen])

| Posten | €/Monat | Status |
|---|---|---|
| Shopify Basic | ~27 (jährlich) / ~39 (monatlich) | Store erstellt (w1yc0q-6q), Plan [OFFEN] |
| IONOS Mail + Domains | ~5–10 | [prüfen] |
| Duales System | ~3–5 (≈ 39–50 €/Jahr bei Kleinstmengen, z. B. Lizenzero/Reclay) | [OFFEN: Anbieterwahl P1] |
| Deutsche Recycling (EAR/WEEE) | [OFFEN: Angebot — noch keine E-Mail, Stand 19.07.] | läuft |
| Rechtstexte | 0 (zurückgestellt) → später ~10–25 | ⚠️ vor Ads Pflicht (Gate 1) |
| Rechnungstool (P7, Empfehlung Lexware Office S) | ~8 | [OFFEN] |
| Apps (Reviews, Consent) | 0–15 | Free-Tiers anpeilen |
| ~~Klaviyo~~ | ⛔ entfällt | gekündigt und gelöscht 07.08.2026 — kostet nichts mehr, es gibt aber auch keinen Newsletter |
| ~~Netlify~~ | ⛔ entfällt | gekündigt und gelöscht 07.08.2026 — kein Hosting mehr, Shopify ist das Frontend |
| Werbebudget | 150 | fix |

**Break-even-Bestellungen/Monat:** Fixkosten ohne Ads (~45–90 €) ≈ 3–6 Bestellungen · inkl. 150 € Ads ≈ **11–15 Bestellungen/Monat** (bei Ø DB ~17–20 €). Der organische Content muss mittragen — so ist es in Teil 9 geplant.

## Nächste Schritte
1. [ ] LB01: Alternativ-Seller-Recherche + Entscheidung VK/Bewerben (siehe Lesart 2) — Claude, P3/P4
2. [ ] Versandkosten-Annahme (+2 € unter 10 €) im ersten DSers-Test-Checkout verifizieren — P3
3. [ ] VK final mit Research-Preisankern — P4
4. [ ] Nach ~50 Bestellungen: Puffer/Gebühren/AOV durch Ist-Daten ersetzen, Ziel-CPA in Meta nachziehen

*Quellen Gebühren: [we-site.de](https://www.we-site.de/blog/shopify-payments) · [brandeed.de](https://brandeed.de/blog/shopify-kosten-2026-alle-preise-plaene-versteckte-gebuehren) · [paypal.com](https://www.paypal.com/de/business/paypal-business-fees) · [shopify.com/de](https://www.shopify.com/de/blog/paypal-gebuhren) · Duales System: [verpackungslizenz-vergleich.de](https://www.verpackungslizenz-vergleich.de/anbieter/) · [lizenzero.de](https://www.lizenzero.de/en/packaging-licence-fees/) · [verpackungslizenz24.de](https://verpackungslizenz24.de/verpackungslizenz-2026-preise/) · Rechnungstool: [onlineshops.de](https://onlineshops.de/onlineshop-buchhaltung-software-2026-lexoffice-sevdesk-und-co-im-vergleich/) · [trusted.de](https://trusted.de/sevdesk-vs-lexware-lexoffice)*

---

## ⚠️ Werbebudget: 19 % kommen obendrauf (ergänzt 20.07.2026)

In allen Budgetzahlen dieses Projekts fehlte bisher die Umsatzsteuer nach § 13b UStG auf
Meta-Werbung. Als Kleinunternehmer ist sie **nicht abziehbar** — sie ist echte Ausgabe.

**Jeder Euro Media kostet 1,19 €.**

| gesetztes Tagesbudget | Media/Monat | + 19 % USt | **echte Kosten** |
|---|---|---|---|
| 20 € | 608 € | 116 € | **724 €** |
| 30 € | 912 € | 173 € | **1.085 €** |
| 40 € | 1.216 € | 231 € | **1.447 €** |

**Zwei Konsequenzen für die Kampagne:**

1. **Der Ziel-CPA, den du in Meta einträgst, muss Deckungsbeitrag ÷ 1,19 sein.** Sonst
   kalkulierst du dich in den Verlust. Beispiel Würfel: DB 17,15 € → in Meta 14,41 € ansetzen.
2. **Der Break-even-ROAS in den Tabellen oben ist zu niedrig.** Real: Würfel 1,68 statt 1,41,
   Ohrstöpsel 1,98 statt 1,66, Box klein 1,99 statt 1,67.

**Wenn 20 €/Tag deine harte Ausgabengrenze sind, darfst du nur 16,81 €/Tag Media buchen.**

Vollständige Herleitung und die Frage, ob sich ein Verzicht auf § 19 lohnt:
`legal/umsatzsteuer-entscheidung.md`. Budgetempfehlung: `plan/budget-entscheidung.md`.
