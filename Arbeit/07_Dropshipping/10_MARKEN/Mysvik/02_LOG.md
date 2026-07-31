# LOG — Mysvik

*Nur Vergangenheit. Neueste oben. Jahresweise rotieren.*

> Diese Historie ist **aus der Root-`CLAUDE.md` und den Website-Dateien rekonstruiert**, nicht
> tagesaktuell mitgeschrieben. Einzelne Datumsangaben sind deshalb als `[OFFEN]` markiert.

---

## 2026-07-23 — GPSR-Rolle auf allen fünf Produktseiten korrigiert

- **„Verantwortlicher (EU)" → „Hersteller & Verantwortlicher (EU)"** auf `blanket-hoodie.html`,
  `hausschuhe.html`, `thermo-leggings.html`, `pluesch-pyjama.html`, `satin-pyjama.html`.
  Art. 13 GPSR: Wer unter eigener Marke verkauft, **gilt als Hersteller**. Übernommen wurde die
  Ordvik-Formulierung samt Erklärsatz, weil sie die beste im Portfolio ist.
- **Präzisierung:** Hersteller (Art. 13) und verantwortliche Person (Art. 16) schließen einander
  **nicht** aus — Art. 16 Abs. 2 lit. a nennt den in der Union niedergelassenen Hersteller
  ausdrücklich als taugliche verantwortliche Person. Deshalb bleibt der Doppeltitel stehen,
  obwohl ein Abnahmetest vorschlug, „& Verantwortlicher (EU)" zu streichen. Unvereinbar sind
  **„Hersteller" und „Importeur"** — das ist der Fokuwa-Etikettfehler, nicht dieser.
- **Zwei weitere Befunde des Abnahmetests abgearbeitet:** Die **Zollpauschale 3,00 €** in
  `20_produkte.md` war quellenlos mit erfundener Präzision („seit 01.07.2026, befristet bis
  30.06.2028") — jetzt als ungeprüfte Annahme markiert, mit Hinweis, dass sie in alle fünf
  Deckungsbeiträge eingeht und firmenweit nach `00_FIRMA\` gehört. Und der Startkandidaten-
  Schluss behauptete einen ROAS-Vorteil des Feierabend-Pyjamas, den die eigene Tabelle
  widerlegt (2,73 gegen 2,55 beim Hoodie) — neu geschrieben, beide gleichauf.
- ⚠️ **Live wirkt das erst nach dem Netlify-Deploy.**
- Der GPSR-Punkt im TODO ist damit erledigt; Verbot 3 in `CLAUDE.md` entsprechend umgeschrieben.

## 2026-07-23 — Markenordner nach dem Ordner-Standard angelegt

- **Stufe 1 und 2 auf einmal gebaut:** `CLAUDE.md`, `00_FAKTEN.md`, `01_TODO.md`, `02_LOG.md`,
  `10_marke.md`, `20_produkte.md`, `30_shop.md`, `50_recht.md`. Vorher enthielt der Ordner
  ausschließlich `assets/` und `website/` — keine einzige Doku-Datei.
- **Alle 5 Varianten-IDs gegen den Code der Produktseiten geprüft** und übereinstimmend
  gefunden. Das ist **keine** Live-Prüfung: Es beweist nur, dass Doku und HTML dasselbe sagen,
  nicht dass Shopify dasselbe sagt. Der Warnhinweis oben in `00_FAKTEN.md` steht deshalb dort.

### Drei Befunde, die beim Lesen des Codes aufgefallen sind

1. **Der GPSR-Block ist auf allen fünf Produktseiten falsch beschriftet.** Dort steht
   „Verantwortlicher (EU)" — das ist die Händlerangabe. Wer unter eigener Marke verkauft, ist
   nach Art. 13 GPSR **Quasi-Hersteller** und muss so auftreten. Der Fehler wurde bei Sipra am
   23.07. gefunden und dort als firmenweit vermutet; für Mysvik ist er hiermit **bestätigt**.
2. **Die Produktseiten machen sieben Materialaussagen, die niemand bestätigt hat** — von
   „100 % Polyester-Fleece" bis „Polyester / Elasthan". Die Textilkennzeichnungsverordnung
   verlangt exakte Angaben, und gehaftet wird als Inverkehrbringer, nicht vom Lieferanten.
   Vollständige Liste in `50_recht.md` §1.
3. **Die Site lädt Schriften und Fotos von fremden Servern, bevor das Consent-Banner greift.**
   Google Fonts auf allen neun Seiten, dazu zwei Pexels-Bilder und sämtliche Produktfotos als
   alicdn-Hotlink. Genau dafür hat Ordvik am 19.07. seine Einbindungen entfernt — mit Urteil
   als Begründung (LG München I, 20.01.2022, Az. 3 O 17493/20).

**Lehre:** Die drei Funde stammen alle aus dem Vergleich mit den Schwestermarken, nicht aus dem
Markenordner selbst. Eine Marke ohne eigene Doku erbt Fehler, die anderswo längst behoben sind —
und niemand merkt es, weil es keine Stelle gibt, an der es auffallen könnte.

---

## 2026-07-19 — Ordner-Standard eingeführt, Mysvik zunächst nur verschoben

- **`00_FIRMA/` entstand** mit Cockpit, Stammdaten, Fristen, Kontenregister, Arbeitsregeln
  R1–R14, Rechtstext-Master und Ausrollstand. Das Wurzelverzeichnis wurde aufgeräumt, Backup
  als ZIP außerhalb des Projekts.
- **Mysvik wanderte nach `10_MARKEN/Mysvik/`**, die Site in den Unterordner `website/`.
  Die Doku-Dateien wurden dabei **nicht** angelegt — der Umbau blieb auf halbem Weg stehen.
- **Umbaureihenfolge festgelegt:** Kvistra → **Mysvik** → Lyftra → Ordvik zuletzt, weil Ordvik
  funktioniert und als Nächstes live geht.
- **Grund für den `website/`-Schnitt:** Beim Netlify-Deploy wird ein Ordner hochgeladen und
  alles darin ist öffentlich abrufbar. Lägen Notizen neben der `index.html`, wären
  Einkaufspreise und Lieferanten-IDs unter `mysvik.de/…` für jeden lesbar.

---

## 2026-07-15 — Aus NORDWOLKE wird Mysvik, Sortiment auf fünf Produkte erweitert

- **Die Marke heißt ab hier Mysvik.** `[OFFEN: Ein Umbenennungsdatum und eine Begründung sind
  nirgends dokumentiert — ab diesem Abschnitt trägt die Marke durchgehend den neuen Namen.]`
  Kundenseitig ist die Umstellung vollzogen: Titel, Hero, Footer und alle Produktseiten sagen
  „Mysvik". Nicht mitgezogen sind **Store-Handle** (`pnucva-jn`), **Rabattcode**
  (`KUSCHELDUO`), **Bilderordner** (`nordwolke-*`) und möglicherweise der **Shopify-Anzeigename**.
  ⚠️ Ein Auslöser wie bei Kvistra (Markenkonflikt „LunaLocks") ist für NORDWOLKE nicht
  festgehalten — der dokumentierte Konflikt mit „Nordwolle" (DE, Kleidung, gleiche Klasse)
  ist der naheliegende Grund, aber das ist eine Vermutung, kein Beleg.
- **Aus einer Landingpage wurde eine Multipage-Website:** Startseite, Produktseiten,
  Platzhalterseiten, geteiltes `brand.css`, eigenes `consent.js`.
- **Vier neue Produkte angelegt** (Cloud-Hausschuhe, Winterhaut-Thermo-Leggings, Feierabend-
  Plüsch-Pyjama, Streiflicht-Satin-Pyjama) — je Einzelvariante, Steuer aus, Inventar aus,
  6 echte Bilder auf dem Shopify-CDN. Der Store führt damit fünf echte Produkte.
- **Automatikrabatt „Winter-Duo"** auf die Leggings: Kaufe 1, erhalte 1 zu 40 % Rabatt.
- **Meta-Pixel `1266409428757505`** im Events-Manager angelegt und in `consent.js` eingetragen.
- **Meta-Portfolios konsolidiert:** Der Inhaber hatte drei Portfolios angelegt, eines je Marke.
  Richtig ist ein Dach mit den Marken als Assets. Keeper ist `1391439959572545`.

### Warum Farbe und Größe keine echten Shopify-Varianten wurden

Die vier neuen Produkte haben **eine** Variante; die Auswahl läuft als Warenkorb-Eigenschaft
(`properties[Farbe]` / `properties[Größe]`). Das war keine Designentscheidung, sondern das
Ergebnis einer Sackgasse: Bei Produkten mit **zwei** AliExpress-Achsen blockte das
Basic-Mapping in DSers auf einer Varianten-Pflichtauswahl, die sich nicht automatisieren ließ;
das Advanced-Panel öffnete die Lieferantenauswahl nicht sauber.

➡️ Praktisch fällt es nicht ins Gewicht, weil ohne verbundenes AliExpress-Konto ohnehin manuell
gefulfillt wird und die Farbe pro Bestellung von Hand gewählt werden muss. **Der Preis ist ein
zweites Cart-Link-Muster** und die Notwendigkeit, den Umlaut in „Größe" zu kodieren.

### ⛔ DSers-Mapping der neuen Produkte bewusst abgebrochen

Die vier Produkte wurden importiert und stehen im Tab „Unmapped". Zwei Wege, beide gestoppt:

| Weg | Was passiert |
|---|---|
| Lieferant per AliExpress-Link importieren | Erzwingt die **DSers-Chrome-Extension**. Eine Erweiterung zu installieren ist eine Entscheidung des Inhabers, keine Automatisierungsaufgabe |
| Über die DSers-Empfehlungsliste | Das exakte Item war wählbar (Hausschuhe-Supplier gefunden und gewählt), das Speichern blockte an der Zwei-Achsen-Pflichtauswahl |

➡️ Ohne verbundenes AliExpress-Konto ist das Mapping ohnehin nicht nutzbar. Kein Verlust.

---

## 2026-07-14 — Ehrlichkeit statt Fake-Proof, Versand auf DE-only

- **Erfundene Bewertungen entfernt** und durch ein „Ehrlich statt erfunden"-Versprechen ersetzt.
  Der Navigationspunkt „Stimmen" wurde zu „Versprechen". Grund ist nicht nur Anstand, sondern
  Abmahnschutz — erfundene Bewertungen sind ein klassischer Fall.
- **GPSR-Block „Produktsicherheit" eingefügt** (in der damaligen, inzwischen als falsch
  erkannten Fassung „Verantwortlicher (EU)").
- **Cookie-Banner freundlicher gefasst** („Kurz zu Cookies"), prominenter, in der Akzentfarbe.
- **Versand auf DE-only gestellt:** EU- und International-Zone gelöscht. Grund: EU-weiter
  Versand zieht OSS-Pflichten ab 10.000 € sowie GPSR- und Verpackungspflichten je Land nach sich.

---

## 2026-07-13 — Der Tag, an dem DSers alles überschrieb

Der wichtigste Tag der Markenhistorie, und der Grund für Arbeitsregel **R13**.

### ⛔ Was passiert ist

Gegen **00:01 Uhr** überschrieb ein manuell ausgelöster **„Replace Product"-Push aus DSers**
das NORDWOLKE-Produkt im Store. Der Schaden war vollständig:

| Was | Nachher |
|---|---|
| Preise | **Einkaufspreise** 12,29–15,94 € statt 44,95 € |
| Streichpreis | 2× EK — ein Preis, den es nie gab |
| Varianten-IDs | **komplett neu** → jeder Kauf-Link in der Landingpage war tot |
| Titel und Optionen | wieder englisch („2024 Winter Women Double-faced Fleece…") |
| Inventar-Verfolgung | wieder **an** → Grau stand auf 0, Braun auf 3 = praktisch unverkäuflich |

Erhalten blieben nur die deutsche Beschreibung, das Steuer-Flag, die Bilder und der
Veröffentlichungsstatus. **Kvistra traf es identisch, Ordvik nicht** — dort war nichts gemappt.

### Wie repariert wurde

- Titel wieder deutsch, alle fünf Varianten auf 44,95 €, Streichpreis auf 0,00 entfernt.
- **Inventar-Verfolgung ausgeschaltet.** Das ist der eigentliche Schutz: Ein künftiger
  Auto-Sync kann die Kaufbarkeit nicht mehr kaputtmachen, weil es keinen Bestand gibt, den er
  auf 0 setzen könnte.
- Die **fünf neuen Varianten-IDs** in den Farb-Picker der Landingpage übertragen. Die
  Optionswerte blieben englisch (Navy/Black/Grey/Wine red/Coffee) — kosmetisch, ohne Wirkung.
- **Rabattcode `KUSCHELDUO`** erstellt: 10,00 € Bestellrabatt ab Mindestartikelmenge 2.

⚠️ **Die Lehre steht seitdem als R13 in den Firmenregeln:** kein „Push to Shopify", und die
automatische Preisaktualisierung in DSers bleibt auf **„Nichts tun"**. Ein Push kostet nicht
Zeit, sondern jeden funktionierenden Kauf-Link im Netz.

### Am selben Tag zusätzlich erledigt

- **Alle Richtlinien eingefügt und veröffentlicht:** Impressum, Kontakt, Versand, Widerruf,
  AGB §1–10 mit § 19-Klausel bei §3. Shopifys AGB-Automatik wurde bewusst **nicht** benutzt,
  sie erzeugt US-Recht.
- **Freiwillige 30-Tage-Rückgabe überall entfernt** → nur noch die gesetzlichen **14 Tage**.
  Betroffen waren drei Stellen: Widerrufsrichtlinie, AGB §7 und die Produktbeschreibung.
- **Landingpage editorial neu gebaut** — Vollbild-Hero, Magazin-Kapitel, Zitatband. Raus:
  Marquee, Emoji, animierte Fake-Statistiken. Schrift und Farbwelt wie heute: Cormorant plus
  Clay/Cocoa/Cream.
- **Plan gewählt:** Basic, 1,00 €/Monat bis 2026-10-14, danach ~36,00 €.
- **Markenrechts-Warnung notiert:** NORDWOLKE gegen die eingetragene Marke **„Nordwolle"**
  (DE, Kleidung, gleiche Klasse) — damals als größtes Namensrisiko im Portfolio bewertet.

### Technik, die funktioniert hat

- **Richtlinien einfügen:** Die Zwischenablage-API war blockiert („Document not focused", weil
  der Nutzer parallel im Browser arbeitete). Was ging: Modal öffnen, in den Editor klicken,
  Fokus prüfen, Text in **~800-Zeichen-Stücken tippen**. Am Stück eingefügt fror der Tab ein.
- **Produktbeschreibung ändern:** über die `</>`-Quellansicht (CodeMirror 6) per
  `document.querySelector('.cm-content').cmView.view.dispatch(...)`.
- **Preisfeld in Shopify:** dreifach klicken → tippen → **Tab**. Ohne Tab übernimmt das
  Speichern den alten Wert.

---

## 2026-07-12 — Ausgangspunkt

Der Setup-Fahrplan hält den Blanket Hoodie fest: AliExpress-Item `1005007938112431`,
Einkauf ~16,89 €, Verkauf 44,95 €. Die Marke heißt zu diesem Zeitpunkt **NORDWOLKE** und hat
ein einziges Produkt.
