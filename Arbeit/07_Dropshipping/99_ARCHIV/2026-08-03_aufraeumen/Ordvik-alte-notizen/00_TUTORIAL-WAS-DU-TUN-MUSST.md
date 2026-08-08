# Launch-Checkliste Ordvik

*Stand 23.07.2026. Reihenfolge nach Wirkung. Alles unter „Fertig" ist live nachgeprüft.*

> **Entscheidung vom 23.07.: Nur Artikel OHNE Elektronik.**
> Kofferwaage, Vakuumpumpe und Vakuum-Rucksack (USB-Port) sind aus `website/` entfernt und
> liegen in `_spaeter-nach-WEEE/`. **Damit brauchst du für den Launch KEINE
> WEEE-Registrierung und keine Batteriegesetz-Anmeldung** — das war vorher der dickste
> Blocker. Die Seiten sind vollständig erhalten und kommen zurück, sobald du registriert bist.

---

## ✅ Was fertig ist

| | Stand |
|---|---|
| **Shop offen** | `ordvik-store.myshopify.com`, kein Passwortschutz |
| **Warenkorb → Kasse** | getestet, Farben kommen korrekt an |
| **Zahlarten** | Shop Pay · PayPal · Google Pay |
| **Rabattcode `WILLKOMMEN5`** | 5 %, aktiv (Newsletter) |
| **Rabattcode `REISESET`** | 15 € ab 3 Artikeln, aktiv — **live im Checkout getestet** |
| **Reise-Set** | Packwürfel + Kulturbeutel + Kabel-Organizer → **79,85 €** statt 94,85 € |
| **Komplett-Set** | Organizer-Tasche + Packwürfel + Kulturbeutel → **104,85 €** statt 119,85 € |
| **Slogan** | „Ordnung reist mit." — Titel, Startseite, Fußzeile aller Seiten |
| **Elektro entfernt** | 3 Seiten raus, Sitemap bereinigt, **keine toten Links** |
| **Preise korrigiert** | Bordtasche 34,95 → **44,95 €** (lief sonst in den Verlust), Vakuum-Beutel → **29,95 €** |
| **Falsche Angaben raus** | „Bestseller" bei nie verkauftem Produkt · „8 Beutel in 4 Größen" (unlieferbar) · „wasserdicht" → „wasserabweisend" |

**Sortiment jetzt:** 4 kaufbar (Organizer-Tasche · Packwürfel · Kabel-Organizer · Kulturbeutel)
+ 4 in Vorbereitung (Vakuum-Beutel · Faltbare Reisetasche · Bordtasche · Vakuum-Koffer).

---

# 🚦 GO-LIVE-GATE — Stand 24.07.2026: **das Tor ist offen**

**Der Supplier hat geantwortet. Die drei Fragen, die den Launch blockiert haben, sind geklärt:**

| Frage | Antwort | |
|---|---|---|
| Zahlt der Kunde bei Lieferung nach? | *„EU countries plus 3 euros … without paying any other fees. We have our own VAT number"* | ✅ **DDP** |
| Neutrales Paket? | *„completely neutral … no Chinese information"* | ✅ |
| GPSR-Etikett? | *„We can print it for you and paste it on the package. Send us the PDF"* | ✅ |
| Zahlungsweise? | Tagesrechnung je Bestellung; PayPal/Wise/Pingpong/Bank | ✅ **keine Vorkasse** |

➡️ Damit ist **„kostenloser Versand" endlich wahr** und der Endpreis nach § 19 hält.
Details + Zahlen: `_Doku/supplier-kalkulation.md`, Abschnitt 0.

## Was JETZT noch zwischen dir und Live steht

| # | Wer | Was | Status |
|---|---|---|---|
| 1 | Claude | Bestandsverfolgung abschalten (Shop hätte nach 20 Stück dichtgemacht) | ✅ **24.07. erledigt, alle 5** |
| 2 | Claude | DANKE15 auf 1× pro Kunde begrenzen | ✅ **24.07. erledigt** |
| 3 | Claude | Reise-Spender mit echten Supplier-Preisen durchrechnen | ✅ **24.07.: 12,74 € DB** |
| 4 | Claude | SEO-Titel der 5 Produkte korrigieren (alle trugen „… \| ORDNA") | ✅ **24.07., live geprüft** |
| 5 | Claude | Fehler-Audit der ganzen Website + alle Funde beheben | ✅ **24.07. — siehe unten** |
| 6 | Claude | **Große Optimierungsrunde** — Conversion, Vertrauen, Ladezeit, Abmahnrisiken | ✅ **25.07. erledigt** |
| 7 | **Du** | **GPSR-PDF an den Supplier schicken** (`_Doku/gpsr-etikett-druckvorlage.html` → drucken → als PDF) | ⬜ **du** |
| 8 | **Du** | **Netlify-Upload** von `website/` | ⬜ **du** |
| 9 | **Du** | Erste Bestellungen an den Supplier statt AliExpress | ⬜ **du** |

## 🔧 Was am 25.07. am Shop gemacht wurde (Kurzfassung)

Grundlage: Audit mit 8 Prüfdimensionen, 64 Vorschläge, **51 nach Gegenprobe bestätigt**.
Ausführlich in `CLAUDE.md` unter „GROSSE OPTIMIERUNGSRUNDE 25.07.".

**Drei echte Fehler behoben:**
1. **GPSR fehlte auf 3 von 5 kaufbaren Produktseiten** (Packwürfel, Kabel-Organizer,
   Kulturbeutel) — während alle vier *nicht* kaufbaren ihn hatten. Echter Abmahngrund.
2. **Der Kaufknopf war auf 4 von 5 Seiten tot**, bis eine Farbe gewählt war
   (`pointer-events:none`). Antippen → keine Reaktion, keine Erklärung.
3. **Der Warenkorb zeigte bei 1× Beige + 1× Rosé keinen Rabatt** — 69,90 € statt 55,92 €.
   Also genau bei dem Kauf, zu dem die Seite einlädt.

**Mengenstaffel** (dein Wunsch): jetzt Angebotskarten mit „Du sparst 13,98 €",
ausgeschriebenem Streichpreis, Stückpreis und einer Empfehlung.

**Ladezeit: ~620 KB weniger** beim ersten Aufruf — Schriften 502 → 77 KB, Hero 473 → 277 KB,
plus `width`/`height` an allen 72 Bildern gegen den Layout-Sprung.

**Vertrauen:** Kontaktseite klickbar, Lieferzeit im Kaufbereich, Story mit Namen und Gesicht,
Footer mit Zusagen und Kontakt auf allen 17 Seiten, Widerrufsseite mit Klartext-Vorspann.

**Handy:** Der Cookie-Banner verdeckte beim ersten Besuch die **einzige Kauffläche**.

⚠️ **Alles nur lokal.** Online steht bis zum Upload der Stand vom 24.07.

## 🔍 Fehler-Audit 24.07.2026 — 98 Funde geprüft, 66 bestätigt, alle behoben

Acht Prüfer haben die Website unabhängig durchgesehen (Preise, Kaufwege, Links, Recht,
Produktangaben, Technik, Konsistenz, Bedienbarkeit), jeder Fund wurde von einem zweiten
Agenten zu widerlegen versucht. 32 Funde hielten dieser Gegenprobe **nicht** stand und
wurden verworfen. Die wichtigsten Reparaturen:

| Was war kaputt | Warum es weh getan hätte |
|---|---|
| **Der Warenkorb hängte nie einen Rabattcode an** | Wer die Menge in der Warenkorb-Schublade über „+" auf 2 erhöhte statt über den Mengen-Picker, ging **ohne Rabatt** zur Kasse — bei 2 Packwürfeln 13,98 € zu viel, obwohl jede Seite „ab 2 Stück automatisch 20 % günstiger" verspricht. Jetzt rechnet der Warenkorb BUNDLE20 und REISESET durch und hängt den **für dich günstigeren** an; der Abzug steht sichtbar im Warenkorb. |
| **Vier Seiten zeigten mobil 29,95 €** | Kopiert von der Kulturbeutel-Vorlage. Die Bordtasche kostet 44,95 €, der Vakuum-Koffer 119,95 € — auf dem Handy stand dauerhaft ein um bis zu **90 € falscher Preis** am unteren Rand. |
| **Vier Seiten trugen eine fremde Varianten-ID** | Der tote Picker-Code auf den „bald verfügbar"-Seiten hielt `54019084714327` — den **Kulturbeutel**. Wer dort später einen Farbwähler eingebaut hätte, hätte dem Kunden stillschweigend das falsche Produkt in den Warenkorb gelegt. Code entfernt, Warnung als Kommentar hinterlassen. |
| **Widerrufsbelehrung ohne Telefonnummer** | Das gesetzliche Muster (Anlage 1 zu Art. 246a EGBGB) verlangt Name, Anschrift, **Telefon** und E-Mail. Fehlt eins, ist die Belehrung formal fehlerhaft — und die Widerrufsfrist kann sich auf **12 Monate + 14 Tage** verlängern. |
| **„inkl. MwSt.-frei (§19)"** auf vier Seiten | In sich widersprüchlich: beginnt mit „inkl. MwSt.", obwohl als Kleinunternehmer gerade keine ausgewiesen wird. Jetzt überall „Endpreis". |
| **Datenschutzerklärung sagte die Unwahrheit** | Sie versprach, es werde nichts von fremden CDNs geladen — dabei bindet jede Seite das Cloudflare-Beacon ein. Jetzt ausdrücklich benannt. Außerdem fehlte der **Name** des Verantwortlichen (Art. 13 DSGVO). |
| **Cookie-Banner verlinkte die falsche Erklärung** | Der Link zeigte auf die Shopify-Auto-Policy, die den Meta-Pixel gar nicht erwähnt — die Information vor der Einwilligung lief also ins Leere. Zeigt jetzt auf `datenschutz.html`. |
| **AGB ohne § 312i-Pflichtangaben** | Eingabefehler-Korrektur, Speicherung des Vertragstexts, Vertragssprache fehlten komplett. Als § 2a ergänzt. |
| **„Vier Stücke" bei fünf Produkten** | Startseite (2×) und 404-Seite zählten den Reise-Spender nicht mit. |
| **„Drei Töne" bei zwei Farben + ein Schuhbeutel, den es nicht gibt** | Packwürfel-Seite versprach im Lieferumfang einen Schuhbeutel, den weder Specs noch FAQ noch das Produkt selbst kennen. |
| **„Neu"/„Hero" auf nicht bestellbaren Produkten** | Cross-Sell-Kacheln suggerierten Verfügbarkeit; „Hero" war internes Planungsvokabular. Die CSS-Klasse `.pcard-tag.new` existierte nicht einmal. |
| **Einkaufspreise im Quelltext** | Deckungsbeiträge standen als HTML-Kommentar in der ausgelieferten Startseite — daraus ließen sich die Einkaufspreise zurückrechnen. Entfernt. |
| **FAQ schickte Kunden auf falsche Fährte** | „Die Auswahl triffst du direkt im Warenkorb" — dort ist die Farbe aber gar nicht mehr änderbar. |

**Gegengeprüft nach den Reparaturen:** alle 9 Produktseiten Preis = Kaufleiste ✓ ·
keine toten internen Links ✓ · kein Mojibake ✓ · `<div>`-Bilanz aller 17 Seiten ausgeglichen ✓ ·
Klammerbilanz aller JS-Dateien ✓ · Rabattlogik gegen alle 9 Warenkorb-Fälle gerechnet ✓

### Bewusst NICHT geändert (zwei Funde waren Fehlalarm)
- **„10–15 Werktage" bleibt vorerst stehen.** Der neue Supplier verspricht 6–11 Tage — aber
  bis du wirklich bei ihm bestellst, läuft es über AliExpress. Eine Lieferzeit zu versprechen,
  die der aktuelle Weg nicht hält, wäre schlechter als eine vorsichtige Angabe.
  ➡️ **Mit dem Umstellen auf den Supplier auf „6–11 Tage" ändern** — in `versand.html`,
  den FAQ-Blöcken aller Produktseiten, den Specs-Tabellen und der Shopify-Versandrichtlinie.
  Das ist ein echter Conversion-Hebel: kürzere Lieferzeit verkauft besser.
- **Der Hinweis auf mögliche Teilsendungen bleibt.** Solange nicht bestätigt ist, dass der
  Supplier alles aus einem Lager verschickt, ist der Satz die ehrlichere Variante.

⚠️ **Bis zum Upload gilt:** Der LIVE-Shop läuft auf dem Stand vom 23.07. — **inklusive
Packwürfel „Mint", das nicht beschaffbar ist.** Risiko bei ~0 Besuchern klein, aber real:
Kommt eine Mint-Bestellung rein, Kunde anschreiben und Beige/Rosé anbieten oder erstatten.

## ⚠️ Sein GPSR-Satz stimmt nicht — nicht darauf verlassen
Er schrieb *„If you are a shopify store, GPSR does not seem to be mandatory."* **Falsch.**
GPSR hängt am Inverkehrbringen in der EU, nicht an der Verkaufsplattform. Als Importeur aus
China bist du der Hersteller im Rechtssinn; Art. 11 verlangt deinen Namen und deine Anschrift
auf Produkt oder Verpackung. Sein Angebot, ein Etikett zu drucken, ist die Lösung — **nimm es an.**

# 1️⃣ Netlify neu hochladen — 5 Minuten ⬅️ NACH SUPPLIER-BESTÄTIGUNG

Es liegen **viele** Änderungen lokal, die noch nicht online sind: Bundles, Slogan, Elektro-Entfernung,
Preiskorrekturen, entfernte Falschaussagen. **Solange du nicht hochlädst, steht online noch die alte
Fassung — inklusive der Preise, die Verlust machen.**

➡️ Nur den Ordner **`website/`** hochladen. Nichts daneben (dort stehen Einkaufspreise!).

---

# ✅ 2️⃣ Verpackung (LUCID) — KOMPLETT ERLEDIGT 23.07.2026

Die Lizenzero-Rechnung nennt drei Bedingungen, damit die Verpackungen „ordnungsgemäß
entpflichtet" sind. **Alle drei sind erfüllt:**

| Bedingung | Stand |
|---|---|
| Rechnungsbetrag bezahlt | ✅ 43,26 € netto / 51,48 € brutto, Mastercard |
| LUCID-Registrierung (§ 9 VerpackG) | ✅ Bescheid vom 17.07.2026 |
| Datenmeldung in LUCID | ✅ **23.07.2026** |

➡️ **Das Vertriebsverbot nach § 9 Abs. 5 VerpackG ist damit vom Tisch.**

## 📌 Stammdaten (jedes Jahr wieder gebraucht)
| | |
|---|---|
| **Duales System** | **Interzero Recycling Alliance GmbH** *(Lizenzero ist nur die Vertriebsmarke)* |
| Lizenzero-Kundennummer | **123652** |
| Meldenummer | 938536 |
| Lizenzvertrag | **LZV-2026** → Meldezeitraum Kalenderjahr **2026** |
| Gemeldet auf | Benjamin Nino Zänker, Hindenburgdamm 135, 12203 Berlin · Marke **Ordvik** |

## 🔁 Wiederkehrende Pflichten — nicht vergessen
- **Jedes Jahr neu lizenzieren.** Der Vertrag gilt nur für 2026. Ohne Verlängerung für 2027
  bist du ab 01.01.2027 wieder unlizenziert.
- **Jahresabschlussmengenmeldung bis 15. Mai 2027** in LUCID für das Jahr 2026 — dort meldest
  du die *tatsächlich* verschickten Mengen nach.
- Weichen die echten Mengen unterjährig stark ab, per **„Unterjährige Mengenmeldung"** nachziehen.
- ⚠️ Bei neuen Marken (nicht nur Ordvik): **jede Marke muss in LUCID eingetragen sein.**

---

# 3️⃣ Gewerbe + Steuernummer

Ohne Gewerbeanmeldung darfst du nicht verkaufen.
1. **Gewerbeanmeldung** Berlin, online. Tätigkeit: *Online-Einzelhandel mit Taschen und Reisezubehör*
2. **Fragebogen zur steuerlichen Erfassung** über ELSTER
   → ⚠️ **Kleinunternehmerregelung § 19 UStG ankreuzen.** Darauf ist die ganze Preisgestaltung gebaut.

---

# 4️⃣ Newsletter reparieren — eigene Domain nötig

Klaviyo nimmt die Anmeldung an (HTTP 202), aber **die Bestätigungsmail geht nicht raus**, weil der
Absender `@gmail.com` ist. Seit 2024 (DMARC) blockt Google das — bei **jedem** Newsletter-Anbieter.

1. Domain **`ordvik.de`** kaufen (~10 €/Jahr)
2. Postfach `hallo@ordvik.de` anlegen
3. Klaviyo → Settings → Email → **Sending domains → Add domain**
4. DNS-Einträge (CNAME/DKIM) beim Anbieter eintragen, warten bis „Verified"

*Bis dahin nicht kaputt, nur unvollständig:* Der Rabattcode steht direkt in der Erfolgsmeldung
auf der Seite, nicht in einer Mail.

---

# 5️⃣ Facebook-Seite + Meta verbinden

✅ **Dieser ganze Abschnitt ist erledigt — Stand 01.08.2026, im eingeloggten Konto geprüft.**

- Die **Ordvik-Seite existiert** (ID `1154690714401976`) und steht im Portfolio.
- Der **Shopify↔Meta-Kanal ist verbunden**, Datenfreigabe **Maximal**, Katalog **5 Produkte**.
- Es gibt genau **einen** Datensatz: „Ordvik" **`2475060593004232`**.

⛔ **Nichts davon neu anlegen oder neu verbinden.** Die alte Anleitung nannte hier den Pixel
`1695156551761856` — der ist **tot und im Konto nicht mehr vorhanden**. Wer ihn heute zuordnet
oder den Kanal deswegen neu verbindet, zerstört ein funktionierendes Setup.

⚠️ **Was hier noch offen ist:** Die **Conversions API** steht auf „Connection pending", und es sind
bisher nur **3 `PageView`** angekommen — kein `Purchase`. **Die Testbestellung ist der
Funktionsnachweis.**

---

# 6️⃣ Kleinigkeiten

- **DSers:** Setting → Account → *Link AliExpress* (Voraussetzung fürs automatische Bestellen)
- **Leeren Ordner löschen:** `Desktop\Arbeit\07_Dropshipping\Ordvik` (enthält nur `BITTE-LOESCHEN.txt`)
- **Kabel-Organizer-Lieferant wechseln** (spart Geld): neuer Lieferant `1005006722737044`,
  Variante **„Double layer"** in Grey/Black/Blue — **8,18 € statt 11,85 €**.
  Deckungsbeitrag steigt von 7,87 € auf **11,54 €**. Details in `_Doku/sourcing-neue-produkte.md`.

---

# 7️⃣ Testbestellung — wichtig, aber du hast sie zurückgestellt

2× Organizer-Tasche (`1005011812226310`, Schwarz) über **AliExpress Standard Shipping**.
Sie beantwortet auf einen Schlag: echte Maße, Gewicht, Fächerzahl, ob **Name + Anschrift nach
Art. 11 GPSR** auf dem Produkt stehen — und vor allem:

> **Wer zahlt die 3-€-Zollpauschale?** Ist sie im AliExpress-Checkout eingepreist, trifft sie
> unsere Marge (alles wie kalkuliert). Kassiert sie der **Zusteller beim Kunden**, kollidiert das
> mit „kostenloser Versand" und dem Endpreis-Versprechen nach § 19 — dann muss ein Hinweis auf
> die Versandseite.

⏱ 10 Min bestellen, 2–3 Wochen warten. **Je später du sie auslöst, desto später weißt du es.**

---

# ⛔ Noch keine Werbung schalten

- Klickpreis DE im Mittel **0,91 €** → 20 €/Tag ≈ 22 Besucher
- Nötige Kaufquote, damit es aufgeht: **~4,7 %**. Üblich bei kalter Werbung: **0,5–2,1 %**
- Erwartbar: **420–530 € Verlust im ersten Monat**

**Der eigentliche Grund zu warten sind die Fotos.** Deine Produktbilder sind Lieferantenbilder —
dieselben stehen unter anderem Namen bei Amazon für 29 €. Eine Rückwärts-Bildersuche führt vom
54,95-€-Angebot direkt zum billigeren Original. Solange das so ist, ist jeder Aufschlag einen
Bildklick weit tragfähig.

➡️ **Erst Ware und eigene Fotos. Dann kauft derselbe Euro deutlich mehr.**

---

# 📋 Auf einen Blick

| # | Was | Dauer | Kosten |
|---|---|---|---|
| 1 | **Netlify neu hochladen** | 5 Min | – |
| ~~2~~ | ~~Verpackung / LUCID~~ | ✅ **erledigt 23.07.** | 51,48 € |
| 3 | Gewerbe + ELSTER (§19!) | 30 Min | 15–60 € |
| 4 | Domain → Klaviyo-Absender | 45 Min | ~10 €/J |
| 5 | FB-Seite + Meta verbinden | 15 Min | – |
| 6 | DSers · leerer Ordner · Lieferantenwechsel | 20 Min | – |
| 7 | Testbestellung | 10 Min | < 100 € |

**1 und 2 sind die dringendsten.** Der Upload, weil online sonst falsche Preise stehen.
LUCID, weil ein Vertriebsverbot im Raum steht.
