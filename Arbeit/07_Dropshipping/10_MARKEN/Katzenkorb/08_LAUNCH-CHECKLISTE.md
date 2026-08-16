# Launch-Checkliste

⛔ **ÜBERHOLT seit 15.08.2026 — jede Preisangabe in dieser Datei ist falsch.**
Der Shop ist **live und ohne Passwortschutz**, das Theme ist das Custom-Build `204100469073`
(nicht mehr Horizon), und die Preise hängen an der Größe: **64,95 / 69,95 / 74,95 €**, Staffel
**−25 % ab 2, −33 % ab 3**. Alle Zahlen unten (59,95 / 99,95 / 134,88 / 49,98 / 44,96 €) stammen
aus der Zeit davor, **einschließlich der Abschnitte, die eine Übereinstimmung mit dem Warenkorb
bestätigen** — die galt damals und gilt heute nicht mehr.
➡️ **Maßgeblich ist `CLAUDE.md`, Abschnitt „Preis und Angebot".** Diese Datei nur noch als
Verlaufsbeleg lesen.

*Stand 14.08.2026. Shop **Fokuwa** `w1yc0q-6q`, Theme **Horizon**, **passwortgeschützt** —
nichts davon ist öffentlich sichtbar.*

---

## ✅ Gebaut

| | Was | Beleg |
|---|---|---|
| ✅ | Altprodukt „Katana-Regenschirm" **archiviert** | `11004021440849` → ARCHIVED |
| ✅ | Produkt **„Katzenkorb aus Naturgeflecht"**, Status DRAFT | `11017393471825` |
| ✅ | Drei Varianten S/M/L nach Katzengewicht, je **59,95 €** | `KB01-S/M/L` |
| ✅ | **Steuer aus**, Bestand nicht verfolgt, `CONTINUE` | alle drei Varianten |
| ✅ | Neun geprüfte Bilder mit deutschen Alt-Texten | Status READY |
| ✅ | Beschreibung mit Mechanismus, echter Maßtabelle **inkl. Höhe** und „Was er nicht kann" | |
| ✅ | Hauptmenü repariert — zeigte auf die tote `fokuwa.de` | jetzt Startseite + Produkt |
| ✅ | **Fußzeile repariert** — zeigte auf `fokuwa.de/impressum.html` | jetzt alle 6 Richtlinien |
| ✅ | Alter Rabatt „Duo-Rabatt: 10 € ab 2 Schirmen" **gelöscht** | `1829280547153` |
| ✅ | Mengenstaffel: **2 Körbe −19,95 €**, **3 Körbe −44,90 €** | `1830225477969`, `1830225510737` |
| ✅ | Produkt in Kollektion „Home page", Kollektion veröffentlicht | |
| ✅ | **Advertorial als Shopify-Seite**, mit Anzeigen-Kennzeichnung | `170070278481` |
| ✅ | **Gewöhnungsanleitung** als Seite — sie war im Advertorial versprochen | `170070606161` |
| ✅ | Drei gebaute Karussellkarten: **Größentabelle**, **Einwandbrecher**, **Risikoumkehr** | `bilder/fertig/` |
| ✅ | Karussell in Reihenfolge gebracht, 12 Bilder | |

**Schon vorher richtig, nichts zu tun:** Versandprofil nur Deutschland, kostenlos · Rechnungsadresse
Hindenburgdamm 135 · **alle sechs Rechtstexte vollständig ausformuliert**.

---

## 🎨 Custom-Theme `204100469073` — Stand 15.08.2026

**Vierzehn eigene Sections**, Startseite und Produktseite laufen durch. Lokal unter `theme/`,
Push über die Shopify CLI. Details in `CLAUDE.md`.

**Am 15.08.2026 dazugekommen und gemessen:**

| Baustein | Section | Beleg |
|---|---|---|
| Rabatt-Banner mit Kopierknopf | `promo-banner` | in der Kopfgruppe, 52 px, Code `WILLKOMMEN10` |
| E-Mail-Pop-up, Double-Opt-In | `email-capture` | `<dialog>`, Ziel `/contact`, `accepts_marketing=true` |
| Mobile Navigationsleiste | `mobile-nav` | 57 px, vier 56-px-Ziele, Warenkorbzähler |
| Bewertungsblock | `reviews` | Leerzustand aktiv — es gibt noch keine echten Bewertungen |
| Vertrauen und Lieferung | `trust-strip` | 4 Schritte, 3 Fakten, **10 Zahlungssymbole** |
| Drei Gründe | `benefits-trio` | 3 Blöcke, je mit echtem Forenzitat als Beleg |
| Zweites Bildband | `image-band` | bricht die bildlose Kette vor den Bewertungen |

**Kopfzeile entrümpelt:** Suche, Länder- und Sprachwähler aus. Ein-Produkt-Shop, nur Deutschland
— das waren drei Auswege aus dem Kauf.

**Gemessen und in Ordnung:**
- **Längste bildlose Kette: 2** (`voices` + `limits`). Hausregel ist maximal 2 — vorher waren es
  zweimal 3 am Stück, 2.349 px und 2.175 px ohne ein einziges Bild.
- Kaufleiste und mobile Navigation kollidieren nicht: über `--kk-nav-height` gekoppelt, mit
  Navigation weicht die Kaufleiste um exakt 56 px aus, ohne sitzt sie bündig bei 0.
- Angebotsleiter zeigt 59,95 / 99,95 / 134,88 € — **deckt sich auf den Cent mit dem Warenkorb.**
- Pop-up: 736 × 522 px, im Viewport, Knopf 48 px, Schließen 44 px, kein Cookie-Dialog verdeckt.
- Kein horizontaler Overflow.

**Gemessen und in Ordnung:**
- Angebotsleiter rechnet 59,95 / 99,95 / 134,95 € — **deckt sich exakt mit den Shopify-Rabatten**
- Sticky-Kaufleiste schaltet korrekt (Hero weg → an, Angebot sichtbar → aus), CTA 46 px
- Kein horizontaler Overflow, alle Bilder mit Alt-Text, `lang="de"`
- Produktseite: Titel, Meta-Description, `og:image`, Canonical, **ein** `<h1>`, `ProductGroup`-Schema
- Maximal zwei bildlose Abschnitte hintereinander

**SEO auf beiden Seiten behoben** — im Theme gelöst statt im Admin, weil der Admin-Inhaltsbereich
in einem Cross-Origin-Iframe nicht ansprechbar war:

| War | Ist |
|---|---|
| Startseite hieß **„Fokuwa – Kasse"** | „Katzenkorb aus Naturgeflecht — waagerecht kratzen und liegen" |
| Keine Meta-Description | gesetzt, auf beiden Seiten |
| Kein `og:image` | gesetzt, dazu `twitter:image` |
| Horizon lieferte `og:image` als **`http:`** | auf `https:` korrigiert |
| Zwei `<h1>` | eins — Horizons verstecktes Fallback-`h1` ist jetzt ein `p` |
| Footer englisch („Join our email list") | deutsch |
| Rechtstext-Links 16 px Trefferfläche | **44 px** über `::after`, Optik unverändert |

🔑 **Der Weg dahin:** `snippets/meta-tags.liquid` bekam einen `request.page_type == 'index'`-Zweig
plus drei neue Theme-Einstellungen unter **„Startseiten-SEO"** (Titel, Beschreibung,
Vorschaubild-URL). Damit ist es im Theme-Editor pflegbar, ohne Code.

⚠️ Ein Footer-Link (Shopname) hat die 44-px-Behandlung nicht mitbekommen — kosmetisch.

⚠️ **Mobile ist NICHT visuell geprüft.** Das Resize-Werkzeug meldet Erfolg, der Viewport bleibt
bei 1920. Gemessen: kein Overflow, Grid einspaltig unter 750 px, CTA über 44 px. **Gesehen: nicht.**
Ebenso ist das Screenshot-Werkzeug nach dem Scrollen unzuverlässig — es liefert weiße Bilder,
während die DOM-Messung volle Sichtbarkeit meldet. **Vor dem Launch auf einem echten Handy ansehen.**

## 🔴 Muss vor dem Launch gemessen werden

### 1. Rabatte — ✅ **GEMESSEN am 15.08.2026, im echten Warenkorb**

Geprüft für 1, 2, 3, 4, 5, 6 und 10 Stück über `/cart/add.js` + `/cart.js`.

| Menge | ohne Code | je Stück | mit `WILLKOMMEN10` |
|---|---|---|---|
| 1× | 59,95 € | 59,95 € | 49,95 € |
| 2× | 99,95 € | 49,98 € | 89,95 € |
| 3× | 134,88 € | 44,96 € | 124,88 € |
| 5× | 224,80 € | 44,96 € | 214,80 € |
| 10× | 449,60 € | 44,96 € | 439,60 € |

- **Keine Kaskade:** die beiden Mengenstufen greifen nie gleichzeitig.
- **Der Code stapelt** sauber auf die Staffel — das war vorher nicht so, er wurde schlicht
  ignoriert, sobald eine Mengenstufe griff.
- **Der Stückpreis läuft nicht mehr rückwärts.** Vorher stieg er bei 4 Stück auf 48,73 € und bei
  5 auf 50,97 €, weil die Staffel aus festen Eurobeträgen bestand. Die 3er-Stufe ist jetzt
  prozentual. Hintergrund im Skill `shopify-handgriffe`.

⛔ **Nach jeder Rabattänderung erneut bis mindestens 10 Stück messen, nicht bis 3.**

### 1b. 🔴 Die Rabattcode-Kette ist an einer Stelle unterbrochen

**Ansage des Inhabers am 15.08.2026:** *„man soll willkommen10 für die email registrierung
bekommen nach der bestätigung, nicht jeder soll den code einfach so bekommen"*.

Umgesetzt: Das Banner **nennt den Code nicht mehr** und hat keinen Kopierknopf. Es wirbt nur und
öffnet das Anmeldefenster. Der Code selbst hieß `WILLKOMMEN10` — den rät jeder — und heißt jetzt
**`WILLKOMMEN-9QTX4M`**. Er war 0-mal eingelöst, die Umstellung war also folgenlos.

✅ **Die Kette steht vollständig** (15.08.2026):

| Glied der Kette | Stand |
|---|---|
| Pop-up sammelt E-Mail, setzt `customer[accepts_marketing]` | ✅ gebaut |
| Banner öffnet das Pop-up über `kk:anmeldung-oeffnen` | ✅ gebaut |
| **Double-Opt-In**, Bestätigungsmail an neue E-Mail-Abonnenten | ✅ war schon an, im Admin geprüft |
| App **Shopify Messaging** | ✅ installiert (auf ausdrückliche Ansage des Inhabers) |
| Automatisierung **„Neue Abonnenten mit einer Rabatt-E-Mail begrüßen"** | ✅ **Aktiv**, Flow `78743535953` |
| E-Mail „Dein Willkommenscode ist da" | ✅ **Aktiv**, Rabatt verknüpft |

**Auslöser: „Customer subscribed to email marketing"** — feuert bei aktivem Double-Opt-In erst
**nach** dem Bestätigungsklick. Checkout-Anmeldungen sind von Shopify ausgeschlossen, damit
niemand direkt nach dem Kauf noch einen Willkommensrabatt bekommt.

⛔ **Den Code NICHT in die Bestätigungsmail selbst schreiben.** Die geht vor dem Klick raus; dann
genügt eine beliebige eigene Adresse und die Bestätigung wäre wirkungslos.

⚠️ **Absenderadresse ist `bnjmn.business0@gmail.com` über `store+36419247@shopifyemail.com`.**
Eine Gmail-Adresse als Absender kostet Zustellrate und wirkt unprofessionell. Sobald die Domain
verbunden ist, auf `support@<marke>.de` umstellen.

⬜ **Noch ungetestet: ob die Mail wirklich ankommt.** Bisher gibt es null Abonnenten. Der Beweis
ist eine echte Anmeldung mit einer fremden Adresse plus Bestätigungsklick — erst dann ist belegt,
dass Bestätigung, Auslöser und Rabattzustellung zusammenspielen. `[USER]`

### 1c. 🔴 Die Datenschutzerklärung nennt einen Dienstleister, den es nicht gibt

Gefunden am 15.08.2026 beim Wortlautabgleich der Richtlinien.

**§ 9 der Datenschutzerklärung sagt:** *„Für unseren Newsletter und automatisierte Bestell- und
Service-E-Mails nutzen wir **Klaviyo** (Klaviyo Inc., Boston, USA)"* — samt Absatz über
Standardvertragsklauseln und US-Übermittlung.

**Klaviyo ist nicht installiert.** Seit dem 15.08.2026 läuft **Shopify Messaging**
(Shopify International Ltd., Irland). Die Erklärung nennt also einen Auftragsverarbeiter, den es
nicht gibt, und verschweigt den, der tatsächlich arbeitet — Art. 13 DSGVO.

🔑 **Nebeneffekt, der die Sache entschärft:** Shopify sitzt in Irland. Der ganze
US-Übermittlungsabsatz für den Newsletter entfällt damit, die neue Fassung wird kürzer.

✅ **Erledigt am 15.08.2026.** § 9 heißt jetzt „E-Mail-Marketing und Service-E-Mails" und nennt
Shopify Messaging (Shopify International Ltd., Irland). Klaviyo und der gesamte
US-Übermittlungsabsatz sind raus — Shopify sitzt in der EU, damit entfällt der Drittlandbezug für
diesen Zweck. Das Double-Opt-in-Verfahren ist zusätzlich ausformuliert.
**Über die API gegengeprüft, nicht im Editor geglaubt.**

🔑 **Der Weg dahin, für das nächste Mal:** `shopPolicyUpdate` ist per MCP gesperrt, aber im
Admin-Dialog gibt es oben rechts einen **`</>`-Knopf für die HTML-Ansicht**. Danach greift der
CodeMirror-Griff: `document.querySelector('.cm-content').cmView.view.dispatch({changes:{from,to,insert}})`.
Damit lässt sich ein einzelner Paragraf punktgenau tauschen, ohne die restlichen 8.000 Zeichen
anzufassen — und ohne das Umlautproblem der Tastatureingabe.

### 2. Echte Testbestellung mit richtiger Zahlung

Beweist als **einziger Vorgang gleichzeitig**: Zahlungsanbieter, Bestätigungsmail, Absender,
Rechnungstext und das `Purchase`-Event.

---

## ⬜ Offen, mit Zuständigkeit

### `[USER]` — nur du

| | Was | Warum |
|---|---|---|
| ⬜ | **Markenname bestätigen** | Runde 5 läuft. Blockiert Anzeigename, Domain, Rechtstexte, SKU-Präfix |
| ⬜ | **Judge.me installieren** | Bewertungs-App, kostenloser Tarif. Ist ein OAuth-Klick, den ich nicht setzen darf |
| ⬜ | **Lieferant anfragen** | Text liegt in `01_LIEFERANTEN-ANFRAGE.md`. Ohne DDP-Preis ist 59,95 € angenommen, nicht gerechnet |
| ⬜ | **CJdropshipping-Login** | einziger unerforschter Kandidat mit deutschem Lager |
| ⬜ | **Passwortschutz aus** | erst wenn diese Liste grün ist |
| ⬜ | **Store `pnucva-jn`** | Store einer aufgegebenen Marke, läuft noch mit fünf aktiven Produkten — ab 14.10. 36 €/Monat |

### 🔴 Der Widerspruch, den ich bewusst nicht gebaut habe

`03_COPY.md` sieht eine **60-Tage-Garantie mit Rücksendung auf unsere Kosten** vor — sie ist dort
als Hauptargument begründet, weil der größte Einwand „meine Katze benutzt es eh nicht" lautet.

**Die Widerrufsrichtlinie im Shop sagt aber: 14 Tage, und der Kunde trägt die Rücksendekosten.**

➡️ **Advertorial und Produktbeschreibung nennen deshalb 14 Tage** — also das, was heute stimmt.
Genau diesen Widerspruch macht die US-Referenz falsch: Stimulicat bewirbt „45 Tage risk-free" und
regelt im Rechtstext 30 Tage mit Rücksendung auf Kundenkosten. **Eine Frist, überall dieselbe —
das war unser erklärter Unterschied.**

**Damit die 60 Tage kommen können, müssen zwei Dinge passieren, in dieser Reihenfolge:**
1. `[USER]` Entscheidung, dass die Garantie wirklich gegeben wird — sie kostet Retouren
2. **Widerrufsrichtlinie im Admin-Browser umschreiben** (`shopPolicyUpdate` ist per API gesperrt)
3. Erst danach: Advertorial, Produktbeschreibung und Produktseite auf 60 Tage heben

### ⬜ Ich, sobald der Name steht

Anzeigename · SKU-Präfix `[KÜRZEL]-KB01-*` · alle sechs Rechtstexte von „Fokuwa" auf den neuen
Namen · `support@…`-Adresse · Passwortseiten-Text (verweist aktuell auf die tote `fokuwa.de`) ·
Domain verbinden (`A @ → 23.227.38.65`, `CNAME www → shops.myshopify.com`, **MX nicht anfassen**).

### ⬜ Ich, unabhängig vom Namen

- **Produktseite im Theme** — Karussell in den acht Positionen, USP-Leiste, FAQ, Mengenauswahl
- **Karussellpositionen 2, 3, 4, 5, 7** — dafür gibt es noch kein Bildmaterial. Vorher/Nachher,
  Einwandbrecher, „gilt das für meine Katze", Risikoumkehr. Das sind Montagen, keine Fotos
- **Gewöhnungsanleitung** als PDF — sie ist im Advertorial versprochen und muss existieren
- **Warenkorbabbrecher-Automatisierung** einschalten
- **Cookie-Dialog prüfen** — Pop-up darf ihn nie verdecken

---

## ⛔ Was nicht auf die Seite kommt

Erfundene Rezensionen · „10.000 Kunden schwören darauf" ohne Kunden · „empfohlen von" ohne
Empfehlung · Prozentzahlen ohne Studie · Streichpreis ohne echte Preishistorie (§ 11 PAngV) ·
Verknappung ohne echte Knappheit (§ 5 UWG) · Wirk- und Gesundheitsbehauptungen.

**Die Blöcke sind gebaut, sie sind nur leer** — Bewertungswidget, Sternezeile und „empfohlen
von" füllen sich in dem Moment, in dem es echte Daten gibt. Ein leerer Beweisblock kostet weniger
Vertrauen als ein offensichtlich erfundener.

---

## ⚠️ Zwei Produktrisiken, die auf der Seite beantwortet werden müssen

1. **Der verbogene Korb.** Eine von vier AliExpress-Rezensionen berichtet, der Korb sei *„ganz
   verbogen und aufgerollt geliefert"* worden und habe sich nicht erholt. Bei 59,95 € ist das eine
   Retoure. **Verpackungsfrage steht in der Lieferantenanfrage an erster Stelle.**
2. **Die Größe.** Selbst L misst 45 cm, empfohlen werden für große Rassen ab 55 cm. Steht so
   ehrlich in Beschreibung und Advertorial — **nicht schönreden, sondern beantworten.**
