# Prompt: Ordvik-Shopify-Store fertig bauen

*Selbsttragend. Alles Nötige steht hier — Stand 07.08.2026, im Store gemessen, nicht aus der Doku
abgeschrieben. Einfach vollständig als Auftrag einfügen.*

---

## Der Auftrag

Bau den Shopify-Store `ordvik-store` (`jn0udw-04.myshopify.com`) zu einem fertigen, auf Conversion
optimierten Shop aus. Er ersetzt die aufgegebene Astro-Website vollständig. Erst wenn der Store
nachweislich alles trägt, werden die Ordner `web/` und `website/` gelöscht.

**Arbeite selbst über die Shopify-Admin-API. Frag nicht nach Geschmacksfragen — entscheide,
begründe in einem Satz, baue.** Frag nur, wo es ohne Antwort unsicher wäre.

---

## Die Marke

Ordvik, Reise-Organizer und Taschen, Zielmarkt **nur Deutschland**, alles auf Deutsch.
Slogan **„Ordnung reist mit."** Ton: ruhig, klar, selbstbewusst. Kein Marktschreier, keine
Ausrufezeichen-Ketten, keine KI-Floskeln.

Inhaber: **Benjamin Nino Zänker**, Einzelunternehmen, Kleinunternehmer nach § 19 UStG.
Firmenbezeichnung in Impressum und auf Rechnungen: **„Ordvik – Inh. Benjamin Nino Zänker"**
(ohne Handelsregistereintrag ist der Markenname allein abmahnfähig).
Anschrift: Hindenburgdamm 135, 12203 Berlin. Kundenkontakt: support@ordvik.de.

Farben: Tinte `#22201d`, Camel `#a6763f` **nur als Akzent**, Papier/Creme `#f2ede4` als Fläche.

---

## Was am 07.08.2026 im Store bereits steht — nicht noch einmal machen

| | |
|---|---|
| Plan | Basic, EUR, Zeitzone CEST, Land Deutschland |
| Theme | **Horizon** (`themeStoreId 2481`), Rolle MAIN. Shopifys aktuelles block-basiertes Flaggschiff — **kein Themekauf nötig** |
| Produkte | 5 aktiv, 3 alte Platzhalter auf DRAFT |
| Handles | `organizer-tasche` · `packwuerfel` · `kabel-organizer` · `kulturbeutel` · `reise-spender` |
| Weiterleitungen | 10 angelegt, inkl. aller fünf Produktziele und der drei Ratgeber-URLs |
| Blog | `Ratgeber` (`/blogs/ratgeber`), noch **ohne Artikel** |
| Kategorien | `reise-organizer` (4 Produkte), `taschen` (1) |
| Richtlinien | alle sechs vorhanden und befüllt |
| Rabattcodes | `WILLKOMMEN5`, `BUNDLE20`, `DANKE15` aktiv · `REISESET-ARCHIV-2607` EXPIRED |
| Seiten | nur „Contact". Blogartikel: keine |

**Produkt- und Varianten-IDs** (Preis / Streichpreis):

| Produkt | Produkt-ID | Varianten-ID | VK | compareAt |
|---|---|---|---|---|
| Organizer-Tasche | 10989791150423 | 54012517089623 | 44,95 | 54,95 |
| Packwürfel-Set | 10991521431895 | 54019063710039 | 32,95 | 34,95 |
| Kabel-Organizer | 10991525921111 | 54019075735895 | 26,95 | 29,95 |
| Kulturbeutel | 10991530672471 | 54019084714327 | 24,95 | 29,95 |
| Reise-Spender | 11014273302871 | 54111718015319 | 19,95 | 24,95 |

---

## Die Reihenfolge

### 1. Farben — der heikelste Schritt, deshalb zuerst

**Kein Produkt hat heute Farboptionen.** Alle haben nur `Title / Default Title`. Die Farbwahl
existierte ausschließlich in `cart.js` der alten Website und ging als Warenkorb-Eigenschaft mit.
Im Shopify-Frontend gibt es das nicht — Farbe muss eine **echte Produktoption** werden.

Belegte Farben (Stand 06.08.2026, Reihenfolge ist die Anzeigereihenfolge):

| Produkt | Farben |
|---|---|
| Packwürfel-Set | Beige · Rosé · Grau · Mint |
| Kabel-Organizer | **Grau** · Schwarz · Blau |
| Kulturbeutel | Dunkelblau · Grau · Schwarz · Weinrot · Blau · Lila · Beige |
| Organizer-Tasche | Schwarz · Creme |
| Reise-Spender | Grün · Weiß |

⛔ **Die dokumentierte Katastrophe:** Am 13.07.2026 hat ein Vorgang alle Varianten-IDs neu vergeben
und damit jeden Kauf-Link getötet. **Die in der Tabelle oben genannte Varianten-ID muss die erste
Farbe behalten.** Neue Farben kommen als zusätzliche Varianten dazu, die bestehende wird
umbenannt, nicht ersetzt. Nach dem Umbau: alle fünf IDs erneut abfragen und gegen die Tabelle
halten. Weicht eine ab, ist der Schritt fehlgeschlagen.

⚠️ **Beim Kabel-Organizer steht Grau vorn**, weil das Hauptbild Grau zeigt. Hauptbild und
vorbelegte Farbe gehören zusammen — bis zum 06.08. stand Schwarz vorn, das war ein roter
Launch-Befund.

⬜ **Toms schriftliche Bestätigung, dass er jede gelistete Farbe liefert, steht aus.** Vor der
ersten Bestellung einer neuen Farbe einholen. Bis dahin ist es zulässig, sie zu listen, weil sie
aus seinem Katalog stammen — aber es ist ein offener Punkt, kein erledigter.

Jede Variante: **`taxable: false`**, **Bestandsverfolgung AUS** (`inventoryPolicy: CONTINUE`,
kein Tracking). Mit Verfolgung schaltet Shopify nach dem gesetzten Bestand still auf
„ausverkauft", obwohl beliebig nachbestellt werden kann.

### 2. Produktbeschreibungen

Fertiges HTML je Produkt, in dieser Reihenfolge:

1. **Ein bis zwei Sätze zum Problem**, nicht zum Produkt. „Der Knäuel am Boden des Rucksacks, den
   du am Gate entwirren darfst." — nicht „Hochwertiger Kabel-Organizer".
2. Die belegbaren Merkmale als kurze Liste.
3. **Tabelle der technischen Daten.** Alles, was in `web/src/data/produkte.ts` `geprueft: false`
   trägt, wird als **Lieferantenangabe** gekennzeichnet: „Lieferantenangabe, beim Wareneingang
   nachgemessen." Das ist keine Formalie — die Maße stammen aus Lieferanten-Listings, und sieben
   von acht dokumentierten Kundeneinwänden sind Warenprobleme, keine Textprobleme.
4. **Mengenstaffel-Hinweis**: `BUNDLE20`, −20 % ab 2 Stück **derselben** Sorte. Sachlich, ohne Druck.
5. Versand: nur Deutschland, kostenlos, **10–15 Werktage**.
6. **GPSR-Herstellerblock**, vollständig: Ordvik ist Hersteller, Name + Anschrift + elektronische
   Adresse, Produktart und Modellbezeichnung, Warnhinweise auf Deutsch.
7. Der § 19-Hinweis.

Die Quelle für alle Inhalte ist `web/src/data/produkte.ts` und `web/src/pages/[produkt].astro`.
**Nichts hinzuerfinden, was dort nicht steht.**

⚠️ **Der Reise-Spender hat Druckflaschen**, vier Viertelsegmente mit je einer Drucklasche, die wie
ein Seifenspender arbeitet. **Keine Sprühflaschen, kein Drehverschluss, kein Pumpkopf, kein
abnehmbarer Deckel.** Das war bis zum 07.08.2026 überall falsch beschrieben.

### 3. Seiten und Blog

- Die drei Ratgeber-Artikel aus `web/src/pages/ratgeber/` als Blogartikel in `Ratgeber`, mit den
  Handles, auf die die Weiterleitungen schon zeigen: `kofferpacken-checkliste`,
  `fluessigkeiten-handgepaeck`, `packwuerfel-was-sie-koennen`.
- Eine Über-uns-Seite, die den Preis begründet, ohne etwas zu behaupten: neue Marke, keine
  gekauften Bewertungen, deshalb wird gezeigt statt versprochen.
- Hauptmenü: Reise-Organizer · Taschen · Ratgeber · Kontakt.
  Fußmenü: Impressum · AGB · Widerruf · Datenschutz · Versand · Kontakt.

### 4. Theme Horizon auf Conversion einstellen

**Der Hebel dieses Shops ist die Mengenstaffel, nicht der Einzelverkauf.** Aus der eigenen
Rechnung: Weil der Lieferant staffelt und der Zoll nur einmal je Sendung anfällt, halbieren sich
die Stückkosten fast, wenn ein Kunde mehrere nimmt. Drei Kulturbeutel für 59,88 € bringen
**43,95 €** Deckungsbeitrag — das Dreifache eines Einzelverkaufs. Der Kunde zahlt pro Stück
deutlich weniger, und die Marge steigt. **Das muss die Produktseite zeigen, nicht verstecken.**

Über 90 % des Verkehrs kommt mobil aus TikTok, Instagram, Pinterest und YouTube Shorts. Es läuft
**nur organische Reichweite**, kein bezahlter Traffic.

Daraus folgt, in dieser Reihenfolge:

1. **Mengenstaffel sichtbar auf der Produktseite**, direkt am Kaufknopf — 1 / 2 / 3 Stück mit
   Preis je Stück. Nicht als Fußnote.
2. **Preis und Kaufknopf oberhalb der Falz am Handy.** Gemessen bei 375×812 testen, nicht schätzen.
3. **Hero kürzer als 100 % Bildschirmhöhe.** Bei genau `100svh` ist über der Falz garantiert null
   Produkt zu sehen. Die Oberkante des Produktbereichs muss ins Bild lugen.
4. **Produktraster direkt nach dem Hero.** Marken-Statements gehören dahinter — dort begründen sie
   den Preis, den der Kunde gerade gesehen hat, statt den Weg zur Ware zu verstellen.
5. **Versandhinweis am Kaufknopf**: „Kostenloser Versand, 10–15 Werktage."
6. **Vertrauen ohne erfundene Belege**: Zahlungsarten, Widerrufsrecht, Impressum, echte
   Kontaktadresse. ⛔ Keine Bewertungssterne, keine „Bekannt aus", keine Verkaufszähler.
7. Bilder im gleichen Zuschnitt, freigestellt auf Creme `#f2ede4`.

⛔ **Theme-Dateien der MAIN-Rolle lassen sich über die API nicht schreiben.** Wenn Liquid geändert
werden muss: Horizon **duplizieren**, die Kopie bearbeiten (`themeFilesCopy`, `themeFilesUpsert`
sind auf unveröffentlichten Themes erlaubt) und den Inhaber veröffentlichen lassen. Alles, was
über die Theme-Editor-Einstellungen geht, braucht das nicht.

### 5. Messung

Es gibt kein eigenes Frontend mehr, also auch keine Zwischenstation für UTM-Parameter.
`utm_source` landet jetzt direkt beim Shopify-Storefront. Prüfen, was davon in der Bestellung
ankommt, und die Konvention `https://ordvik.de/?utm_source=<kanal>` entsprechend nachziehen.
🔴 **Nichts über die Messung behaupten, was nicht nachgewiesen ist.** Am 03.08.2026 wurde genau
hier falsch geantwortet, weil die Standardantwort für einen Shopify-Shop gegeben wurde, statt vom
tatsächlichen Aufbau auszugehen.

---

## Nicht verhandelbar

- **§ 19 UStG:** Preise sind Endpreise. **Kein „inkl. MwSt."**, keine MwSt-Ausweisung, je Produkt
  `taxable: false`.
- **GPSR auf jeder Produktseite.** Seit 19.02.2026 bußgeldbewehrt, bis 10.000 € je Verstoß,
  § 6 ProdSG schreibt Deutsch fest.
- ⛔ **Keine erfundenen Bewertungen, kein „Bekannt aus", keine Fake-Knappheit, kein Countdown,
  keine erfundenen Statistiken.** Auch nicht auf Wunsch.
- ⛔ **Keine technische Zusage ohne Beleg.** „wasserabweisend" ja, „wasserdicht" nein,
  **„auslaufsicher" nicht behaupten.** Der Claim stand bis heute im Produkttitel und ist entfernt.
- ⛔ **Kein „Versand aus Deutschland"** — es ist Dropshipping aus China.
- ⛔ **Keine Zusage, die die Lieferzeit bricht** („noch vor deinem Urlaub").
- ⛔ **„bis zu 60 % mehr Platz" ist durch einen Verbrauchertest widerlegt und tabu.**
- ⏰ **Der Sale endet am 31.08.2026.** Danach müssen **alle `compareAtPrice` in Shopify geleert
  werden**. Ein stehengebliebener Streichpreis ist ein Fake-Rabatt nach § 11 PAngV.
  ✅ Zulässig ist er bis dahin, weil auf keinen der fünf Artikel je ein Rabatt lief — der alte
  Normalpreis *ist* damit der niedrigste Preis der letzten 30 Tage.

---

## Was der Assistent nicht kann

| Aufgabe | Warum |
|---|---|
| **Domain ordvik.de auf Shopify umhängen** | DNS beim Registrar. Bis dahin sieht kein Besucher den Store |
| **Rechtstexte in die Richtlinien schreiben** | dem Connector fehlt `write_legal_policies` — lesen geht, schreiben nicht |
| **Theme veröffentlichen** | `themePublish` ist für den Connector gesperrt |
| **Geschäftsadresse in Shopify** | Pflichtdialog, blockiert Teile der Einstellungen |
| Zahlung, Abo, OAuth, Kampagnen | Sicherheitsgrenze R7 |

---

## Abnahme — vor dem Löschen von `web/` und `website/`

Kein Punkt gilt als erfüllt, weil er in einer Datei steht. **Jeder braucht einen Nachweis.**

1. Alle fünf Produkte liefern unter `/products/<handle>` HTTP 200 und zeigen Beschreibung,
   technische Daten, GPSR-Block und Mengenstaffel.
2. Die fünf **Varianten-IDs aus der Tabelle oben** existieren unverändert. Abgefragt, nicht geglaubt.
3. Jede Farbe je Produkt ist im Frontend wählbar und landet als Variante im Warenkorb.
4. Kaufweg live durchgeklickt: **2 Artikel derselben Sorte, Farbe gewählt, Summe geprüft,
   `BUNDLE20` greift.**
5. Die drei Ratgeber-Artikel sind erreichbar, und die drei alten `/ratgeber/…`-URLs leiten dorthin.
6. Alle sechs Rechtstexte sind aus der Fußzeile erreichbar und zeigen
   „Ordvik – Inh. Benjamin Nino Zänker".
7. Kein Text enthält „auslaufsicher", „wasserdicht", „Sprühflaschen", „verschraubtes Gehäuse"
   oder „Pumpkopf". Per Suche nachgewiesen.
8. `grep` über den Store-Inhalt findet **kein** „inkl. MwSt.".
9. **Der Stand liegt im Git**, bevor gelöscht wird. Sonst sind die Änderungen unwiederbringlich.

⚠️ **Und die Gegenprobe zum Schluss:** Was habe ich für erledigt erklärt, ohne es gesehen zu haben?
