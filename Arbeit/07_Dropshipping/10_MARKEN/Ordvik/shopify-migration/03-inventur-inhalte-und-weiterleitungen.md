# Inventur 03 — Redaktionelle Inhalte & Weiterleitungen

Stand: 07.08.2026 · Quelle: `web\` und `website\` vor der Löschung, aus den Dateien gelesen.
Zweck: **Das ist die Rettungskopie.** Nach dem Löschen von `web\` und `website\` ist diese
Datei die einzige Quelle für die Ratgeber-Volltexte, die Startseiten-Texte und die
Weiterleitungstabelle.

**Shopify-Handles am 07.08.2026 live im Store `ordvik-store` abgefragt** (nicht geraten):
`organizer-tasche` · `packwuerfel` · `kulturbeutel` · `kabel-organizer` · `reise-spender` —
**alle fünf identisch mit den alten URL-Slugs.** Die Produkt-Weiterleitungen sind damit 1:1.

---

## 1. Weiterleitungstabelle — alte URL auf ordvik.de → Shopify-URL

⚠️ **Voraussetzung für ALLES hier: ordvik.de muss erst auf Shopify zeigen.**
`[OFFEN: Domainverbindung ordvik.de → Shopify noch nicht bestätigt — hing per DNS am
gelöschten Netlify-Konto]` Solange die Domain nirgends hinzeigt, läuft jede alte URL ins
Leere, egal was hier steht.

Eintragen unter: **Shopify-Admin → Onlineshop → Navigation → URL-Weiterleitungen anzeigen →
Weiterleitung erstellen.** Shopify-Weiterleitungen greifen nur auf Pfade, die sonst 404
wären, und **hängen Query-Parameter (z. B. `?utm_source=pinterest`) automatisch an das
Ziel an** — die UTM-Links brauchen deshalb keine eigenen Regeln.

### 1a. Produktseiten (kritisch — Kaufweg, veröffentlichte Links, Google-Index)

| Alte URL | Shopify-Ziel | Beleg alte URL |
|---|---|---|
| `/organizer-tasche` | `/products/organizer-tasche` | sitemap.xml.ts, _redirects Z. 20 |
| `/packwuerfel` | `/products/packwuerfel` | sitemap.xml.ts, _redirects Z. 21 |
| `/kulturbeutel` | `/products/kulturbeutel` | sitemap.xml.ts, _redirects Z. 22 |
| `/kabel-organizer` | `/products/kabel-organizer` | sitemap.xml.ts, _redirects Z. 23 |
| `/reise-spender` | `/products/reise-spender` | sitemap.xml.ts, _redirects Z. 24 |
| `/vakuum-reisebeutel` | `/` (Produkt existiert in Shopify noch nicht; war „Bald verfügbar") | produkte.ts Z. 419, _redirects Z. 25 |

Hinweis: Auf einer Shopify-Domain sind `/organizer-tasche` usw. keine gültigen Pfade —
ohne diese Weiterleitungen liefert jeder alte Link die Shopify-404.

### 1b. Alte .html-Fassungen (der Ur-Stand `website\` war unter diesen URLs live und indexiert)

| Alte URL | Shopify-Ziel |
|---|---|
| `/index.html` | `/` |
| `/organizer-tasche.html` | `/products/organizer-tasche` |
| `/packwuerfel.html` | `/products/packwuerfel` |
| `/kulturbeutel.html` | `/products/kulturbeutel` |
| `/kabel-organizer.html` | `/products/kabel-organizer` |
| `/reise-spender.html` | `/products/reise-spender` |
| `/vakuum-reisebeutel.html` | `/` |
| `/faltbare-reisetasche.html` | `/` (Produkt aufgegeben, so schon in _redirects Z. 34) |
| `/bordtasche.html` | `/` (Z. 35) |
| `/vakuum-koffer.html` | `/` (Z. 36) |
| `/impressum.html` | `/policies/legal-notice` |
| `/agb.html` | `/policies/terms-of-service` |
| `/datenschutz.html` | `/policies/privacy-policy` |
| `/widerruf.html` | `/policies/refund-policy` |
| `/versand.html` | `/policies/shipping-policy` |
| `/kontakt.html` | `/pages/kontakt` `[OFFEN: Seite in Shopify anlegen — sonst auf /policies/contact-information]` |

Zusätzlich standen in der alten `website/sitemap.xml` (Stand 20.07.) auch die endungslosen
`/bordtasche`, `/faltbare-reisetasche`, `/vakuum-koffer` — ebenfalls je eine Regel → `/`.

### 1c. Rechts- und Infoseiten (kritisch — Impressum muss erreichbar bleiben)

| Alte URL | Shopify-Ziel |
|---|---|
| `/impressum` | `/policies/legal-notice` |
| `/agb` | `/policies/terms-of-service` |
| `/datenschutz` | `/policies/privacy-policy` |
| `/widerruf` | `/policies/refund-policy` |
| `/versand` | `/policies/shipping-policy` |
| `/kontakt` | `/pages/kontakt` `[OFFEN: Kontaktseite mit Formular in Shopify anlegen]` |

Die Richtlinien sind laut Marken-CLAUDE.md in Shopify **befüllt und veröffentlicht** — die
`/policies/…`-Pfade existieren also. ⚠️ Vor dem Eintragen einmal im Browser gegenprüfen
(`https://ordvik-store.myshopify.com/policies/legal-notice` usw.) — Status nicht aus Doku glauben.

### 1d. Ratgeber (kritisch — 3 der 15 Pinterest-Pins zeigen hierauf)

Voraussetzung: In Shopify einen **Blog mit Handle `ratgeber`** anlegen
(Onlineshop → Blogbeiträge → Blogs verwalten) und die drei Artikel aus § 3 dieser Datei
mit **exakt den alten Slugs als Handle** einstellen. Dann:

| Alte URL | Shopify-Ziel |
|---|---|
| `/ratgeber` | `/blogs/ratgeber` |
| `/ratgeber/packwuerfel-was-sie-koennen` | `/blogs/ratgeber/packwuerfel-was-sie-koennen` |
| `/ratgeber/fluessigkeiten-handgepaeck` | `/blogs/ratgeber/fluessigkeiten-handgepaeck` |
| `/ratgeber/kofferpacken-checkliste` | `/blogs/ratgeber/kofferpacken-checkliste` |

Werden die Blogartikel mit gleichem Handle angelegt, sind die Weiterleitungen trotzdem
nötig — die alte URL hat kein `/blogs/ratgeber/`-Präfix.

### 1e. Die 15 Pinterest-Pins — jede Ziel-URL einzeln (aus `assets\pinterest\pinterest-massenupload.csv`)

Alle Pin-Links tragen `?utm_source=pinterest`; Shopify reicht den Parameter durch die
Weiterleitung weiter. **Abgedeckt sind alle 15 Pins durch die Regeln aus 1a und 1d** —
hier der Einzelnachweis:

| Pin (CSV-Zeile) | Titel | Ziel-URL im Pin | Greift über Regel |
|---|---|---|---|
| 1 | Koffer packen mit Packwürfeln | `https://ordvik.de/packwuerfel?utm_source=pinterest` | `/packwuerfel` → `/products/packwuerfel` |
| 2 | Packwürfel mit Kompression: in 3 Schritten flach | `https://ordvik.de/packwuerfel?utm_source=pinterest` | dito |
| 3 | Packwürfel-Set 4-teilig | `https://ordvik.de/packwuerfel?utm_source=pinterest` | dito |
| 4 | Familienkoffer: jedem seine Farbe | `https://ordvik.de/packwuerfel?utm_source=pinterest` | dito |
| 5 | Kulturbeutel zum Aufhängen | `https://ordvik.de/kulturbeutel?utm_source=pinterest` | `/kulturbeutel` → `/products/kulturbeutel` |
| 6 | Kulturbeutel offen und zusammengeklappt | `https://ordvik.de/kulturbeutel?utm_source=pinterest` | dito |
| 7 | Reiseflaschen nachfüllen statt Mini-Größen | `https://ordvik.de/reise-spender?utm_source=pinterest` | `/reise-spender` → `/products/reise-spender` |
| 8 | 4-in-1 Reise-Spender mit Messskala | `https://ordvik.de/reise-spender?utm_source=pinterest` | dito |
| 9 | Handtasche mit Fächern | `https://ordvik.de/organizer-tasche?utm_source=pinterest` | `/organizer-tasche` → `/products/organizer-tasche` |
| 10 | 15 Fächer, alles griffbereit | `https://ordvik.de/organizer-tasche?utm_source=pinterest` | dito |
| 11 | Kabel-Organizer: Schluss mit dem Kabelsalat | `https://ordvik.de/kabel-organizer?utm_source=pinterest` | `/kabel-organizer` → `/products/kabel-organizer` |
| 12 | Kabel-Organizer innen | `https://ordvik.de/kabel-organizer?utm_source=pinterest` | dito |
| 13 | Kofferpacken-Checkliste zum Ausdrucken | `https://ordvik.de/ratgeber/kofferpacken-checkliste?utm_source=pinterest` | Regel 1d |
| 14 | Flüssigkeiten im Handgepäck: 100-ml-Regel | `https://ordvik.de/ratgeber/fluessigkeiten-handgepaeck?utm_source=pinterest` | Regel 1d |
| 15 | Packwürfel: was sie wirklich können | `https://ordvik.de/ratgeber/packwuerfel-was-sie-koennen?utm_source=pinterest` | Regel 1d |

🔴 **Zweites Pinterest-Problem, das KEINE Weiterleitung löst: die Media-URLs.**
Die Spalte „Media URL" der CSV zeigt auf `https://ordvik.de/pin/pin-01…jpg` bis
`pin-15…jpg` — Bilder, die die **alte Website** unter `web\public\pin\` auslieferte.
Pinterest lädt das Bild **beim CSV-Upload** von dieser URL. Nach Abschaltung der Seite
schlägt der Upload fehl (eine Weiterleitung auf eine Bilddatei ist über Shopifys
URL-Weiterleitungen nicht vorgesehen und für den Upload-Zeitpunkt unzuverlässig).
➡️ **Vor dem CSV-Upload:** die 15 JPGs (Backup liegt in `assets\pinterest\pin-01…15.jpg`)
in Shopify unter **Inhalte → Dateien** hochladen und die Media-URL-Spalte der CSV auf die
`cdn.shopify.com`-URLs umschreiben. Alternativ die Pins von Hand anlegen
(`assets\pinterest\00-PIN-ABTIPPEN.md`).

### 1f. Sonstige Verweise von außen

| Verweis | Ziel | Handlung |
|---|---|---|
| YouTube-Kanal-Link `https://ordvik.de/?utm_source=youtube` | Startseite | keine — funktioniert, sobald die Domain auf Shopify zeigt |
| Instagram-Bio-Link | Startseite | prüfen, ob er auf `https://ordvik.de/` zeigt (nur in der App änderbar) |
| 11 bereits veröffentlichte Pins der Instagram-Automatik (Pinnwand „Soziales") | ordvik.de-Produktseiten | abgedeckt durch Regeln 1a |
| `ordvik.netlify.app` | war 301 auf ordvik.de | **tot mit dem Netlify-Konto — kein Ersatz möglich.** Verlinkungen darauf sind verloren `[OFFEN: unbekannt, ob externe Links auf *.netlify.app existieren]` |

### 1g. Was KEINE Weiterleitung braucht

| Alte Datei/URL | Warum nicht |
|---|---|
| `/sitemap.xml` | Shopify erzeugt automatisch eine eigene unter derselben Adresse |
| `/robots.txt` | Shopify erzeugt automatisch eine eigene (verweist auf die Shopify-Sitemap) |
| `/404` bzw. `404.html` | Shopify hat eine eigene 404-Seite |
| `web\public\_headers` | Netlify-Format (Security-Header); Shopify setzt eigene Header |
| `mess.js`, `cart.js`, `consent.js`, Fonts, `/img/…` | interne Technik/Assets der alten Seite; niemand Externes verlinkt sie. Consent löst künftig eine Shopify-Cookie-App `[OFFEN: Consent Mode v2 in Shopify — anderes Arbeitspaket]` |

---

## 2. Auffindbarkeit — was die alte Seite an Suchmaschinen meldete

- **robots.txt** (`web\public\robots.txt`): alles erlaubt, Verweis auf
  `https://ordvik.de/sitemap.xml`. In Shopify: nichts zu tun.
- **sitemap.xml** (erzeugt aus `web\src\pages\sitemap.xml.ts`): Startseite (1.0),
  Ratgeber-Übersicht + 3 Artikel (0.8), 5 Produkte (0.9), vakuum-reisebeutel (0.4),
  versand/kontakt (0.5), Rechtstexte (0.3). In Shopify: automatisch — **aber die drei
  Ratgeber-Artikel stehen erst wieder in einer Sitemap, wenn sie als Blogartikel angelegt sind.**
- **Strukturdaten:** Startseite sendete `Organization`-JSON-LD (Name, support@ordvik.de,
  Hindenburgdamm 135, 12203 Berlin); jeder Ratgeber-Artikel ein `Article`-JSON-LD
  (datePublished/dateModified 2026-08-06, Author/Publisher „Ordvik"). In Shopify liefert
  das Theme eigenes JSON-LD `[OFFEN: prüfen, was das Theme tatsächlich sendet — nicht annehmen]`.
- **Canonical-Konvention** der alten Seite: endungslose URLs (Umstellung 30.07.2026).
  Deshalb sind die endungslosen Pfade die wichtigen Weiterleitungen, die .html-Fassungen
  die zweite Reihe.

---

## 3. VOLLTEXT-RETTUNG: die drei Ratgeber-Artikel

Ziel in Shopify: Blog `ratgeber`, Artikel-Handles = alte Slugs (§ 1d). Autor als
Organisation „Ordvik", nicht als Person. Veröffentlichungsdatum der Artikel: 06.08.2026.

### 3.1 „Packwürfel: was sie wirklich können — und was nicht"

- Alte URL: `/ratgeber/packwuerfel-was-sie-koennen` · Quelle: `web\src\pages\ratgeber\packwuerfel-was-sie-koennen.astro`
- SEO-Titel: `Packwürfel: was sie wirklich können — und was nicht | Ordvik`
- Meta-Description: `Packwürfel schaffen keinen zusätzlichen Platz — ein Verbrauchertest zeigt sogar das Gegenteil. Was sie wirklich leisten, wann sie sich lohnen und wann nicht.`
- Titelbild: `packwuerfel-koffer.webp` (liegt in `web\public\img\` — mitretten!)
- Eyebrow: Ratgeber · Kofferpacken

> **Redaktionsregeln, die im Quelltext standen und weitergelten:** Keine Zahl ohne Quelle.
> Kein Satz, der ein Produktversprechen macht, das die Produktseite nicht hält. Das eigene
> Produkt kommt erst, wenn die Frage beantwortet ist.

**Lede:** Fast jede Werbung für Packwürfel verspricht „bis zu 50 % mehr Platz". Wir verkaufen Packwürfel — und schreiben trotzdem hin: Dieses Versprechen hält nicht, was es sagt. Was Packwürfel wirklich leisten, ist etwas anderes, und das ist unbestritten.

**Die kurze Antwort**

**Packwürfel schaffen keinen zusätzlichen Platz im Koffer.** Ein Verbrauchertest der britischen Organisation Which? kam zu dem Ergebnis, dass in Packwürfel und Vakuumbeutel sogar *weniger* hineinpasst als bei sauberem Falten — weil die Würfel selbst Stoff und Reißverschlüsse mitbringen und ihre feste Form Zwischenräume im Koffer ungenutzt lässt (berichtet unter anderem im [Bristol Post](https://www.bristolpost.co.uk/news/uk-world-news/ryanair-passengers-should-forget-packing-9252203)).

Dieselbe Beobachtung machen erfahrene Reisende selbst. Im Reise-Forum r/onebag ist der meistbeachtete Kommentar zur Frage „sind Packwürfel es wert" genau dieser: [„yes they help organize. No they generally don't save space"](https://old.reddit.com/r/onebag/comments/1ntqa88/are_packing_cubes_worth_it/) — über 300 Zustimmungen.

**Warum wir das schreiben, obwohl wir Packwürfel verkaufen:** Weil die Enttäuschung sonst beim Auspacken kommt. „Kleiner als auf dem Bild" und „hat nichts gebracht" sind die häufigsten Rückgabegründe der ganzen Produktkategorie. Ein Versprechen, das das Produkt nicht hält, kostet uns mehr als es einbringt.

**Was Packwürfel wirklich leisten**

Der Nutzen liegt nicht im Volumen, sondern in der **Einteilung** — und der ist real:

- **Du findest etwas, ohne den Koffer auszuräumen.** Das ist der eigentliche Punkt. Ein Würfel für Oberteile, einer für Hosen, einer für Wäsche: Du ziehst einen heraus, statt in einer Höhle zu wühlen.
- **Auspacken dauert eine Minute statt zwanzig.** Im Hotel wandern drei Würfel in die Schublade — fertig. Beim Rückflug genauso.
- **Es bleibt ordentlich, auch nach dem dritten Tag.** Ohne Einteilung ist der Koffer nach zweimal Suchen wieder Chaos.
- **Im Familienkoffer: jedem seine Farbe.** Der einfachste Trick gegen die Suchaktion im Hotelzimmer — jede Person bekommt eine Farbe, und niemand räumt für andere aus.
- **Schmutzige Wäsche bleibt getrennt.** Ein leerer Würfel wird unterwegs zum Wäschesack.

**Was der zweite Reißverschluss tatsächlich macht**

Kompressions-Packwürfel haben einen zweiten Reißverschluss, der rundherum läuft. Zieht man ihn zu, drückt er die Luft aus dem Würfel und macht ihn flacher. Das ist kein Trick und keine Pumpe — es ist genau das, was du auch mit den Händen machen würdest, nur dass der Würfel es hält.

**Was das bringt und was nicht:** Der Stapel wird flacher und rutscht nicht wieder auseinander. Die Kleidung wird dadurch nicht kleiner — Stoff lässt sich zusammendrücken, aber nicht verringern. Rechne also mit einem flacheren, stabileren Paket, nicht mit einem halben Koffer.

Und ein ehrlicher Nachteil: **Kompression knittert.** Wer ein Hemd faltenfrei braucht, packt es nicht in einen zusammengedrückten Würfel. Für T-Shirts, Wäsche, Pullover und Hosen ist das kein Thema.

**Wann Packwürfel sich nicht lohnen**

- **Wenn du nur mit Handgepäck für zwei Nächte reist.** Bei fünf Teilen im Rucksack ist die Einteilung Selbstzweck.
- **Wenn dein Koffer schon zu klein ist.** Packwürfel lösen ein Ordnungsproblem, kein Platzproblem. Wer mehr mitnehmen will, braucht mehr Koffer — oder weniger Gepäck.
- **Wenn du empfindliche Kleidung trägst.** Anzug, Kleid, Hemd: Kleidersack statt Würfel.

**Worauf du beim Kauf achten solltest**

Zwei Dinge entscheiden über Freude oder Ärger, und beide stehen selten in den Produkttexten:

- **Der Reißverschluss.** Er ist die Schwachstelle jedes Packwürfels. Bei den günstigsten Sets ist es der Teil, der zuerst aufgibt — vor allem am Kompressions-Zug, der unter Spannung läuft. Achte auf breite Zähne und einen Zug, der sich ohne Ruckeln bewegt.
- **Die echten Maße in Zentimetern.** „Groß", „mittel" und „Set" sagen nichts. Miss den Innenraum deines Koffers und vergleiche mit den Angaben — „kleiner als erwartet" ist der häufigste Rückgabegrund dieser Produktgruppe, und er entsteht fast immer aus fehlenden Maßen.

**Unsere Position**

Wir verkaufen ein vierteiliges Set — drei Würfel in gestaffelten Größen und einen separaten Schuhbeutel. Wir bewerben es mit **Ordnung und schnellerem Ein- und Auspacken**, nicht mit gewonnenem Platz. Die Maße und Gewichte stehen auf der Produktseite; solange sie aus der Angabe unseres Vorlieferanten stammen und wir nicht selbst nachgemessen haben, steht das ausdrücklich daneben.

*Produktkasten (im Artikel):* **Das Produkt zu diesem Artikel — Packwürfel-Set.** Merkmale-Aufzählung aus der Produktseite · 32,95 €, Versand innerhalb Deutschlands kostenlos. Ab 2 Stück desselben Produkts automatisch 20 % günstiger. → Link auf `/products/packwuerfel`.

**Häufige Fragen**

*Sparen Packwürfel Platz im Koffer?* — Nein. Ein Verbrauchertest kam zu dem Ergebnis, dass sauberes Falten mindestens genauso viel Platz nutzt. Packwürfel sparen keinen Platz, sie schaffen Ordnung.

*Was ist der Unterschied zwischen normalen und Kompressions-Würfeln?* — Kompressions-Würfel haben einen zweiten Reißverschluss, der die Luft herausdrückt. Das Ergebnis ist ein flacheres, stabileres Paket — nicht weniger Kleidung.

*Wie viele Packwürfel brauche ich?* — Für eine Person und eine Woche reichen drei Größen plus Schuhbeutel. Für eine Familie lohnt sich ein Set pro Person, am besten in verschiedenen Farben.

*Kann ich Packwürfel waschen?* — Bei Textilwürfeln in der Regel ja, von Hand oder im Schonwaschgang. Prüfe vorher das Pflegeetikett deines Sets — wir tragen die geprüfte Angabe für unser Set nach, sobald die erste Lieferung vorliegt.

**Fußnote:** Stand: 6. August 2026. Verlinkte Quellen sind fremde Veröffentlichungen, wir geben sie als Quelle an und nicht als eigene Messung aus.

### 3.2 „Flüssigkeiten im Handgepäck: die 100-ml-Regel 2026 erklärt"

- Alte URL: `/ratgeber/fluessigkeiten-handgepaeck` · Quelle: `web\src\pages\ratgeber\fluessigkeiten-handgepaeck.astro`
- SEO-Titel: `Flüssigkeiten im Handgepäck: die 100-ml-Regel 2026 erklärt | Ordvik`
- Meta-Description: `Die 100-ml-Regel gilt weiter — an Flughäfen mit neuen CT-Scannern sind bis zu 2 Liter erlaubt. Warum du trotzdem bei 100 ml packen solltest.`
- Titelbild: `reise-spender-bad.webp` · Eyebrow: Ratgeber · Handgepäck
- ⏰ **Einziger Artikel mit Verfallsdatum:** Die Flughafenliste ändert sich mit jeder
  CT-Scanner-Umrüstung. Bei jeder Bearbeitung Standdatum im Text mitziehen.

**Lede:** Die Regel ist gerade im Umbruch: An einzelnen Flughäfen sind seit 2026 bis zu zwei Liter erlaubt, an den meisten weiterhin nur 100 Milliliter. Wir haben zusammengetragen, was gilt — und warum du trotzdem so packen solltest, als gäbe es die Ausnahme nicht.

**Die Regel, die fast überall gilt**

In der EU darf jeder Behälter im Handgepäck höchstens **100 Milliliter** fassen. Alle Behälter zusammen kommen in **einen durchsichtigen, wiederverschließbaren Beutel mit einem Liter** Fassungsvermögen — ein Beutel pro Person, und der muss an der Kontrolle separat aufs Band.

Entscheidend ist die **Größe des Behälters, nicht die Füllmenge.** Eine halb leere 200-ml-Flasche ist nicht erlaubt, eine randvolle 100-ml-Flasche schon. Das ist der Punkt, an dem die meisten an der Kontrolle hängen bleiben.

**Was 2026 neu ist: die CT-Scanner**

Die EU hat 2025 eine neue Generation von Gepäckscannern zugelassen (Computertomografie, kurz CT). Sie durchleuchten das Handgepäck dreidimensional, wodurch Flüssigkeiten nicht mehr einzeln geprüft werden müssen. **An Kontrollspuren mit CT-Scanner sind Behälter bis zu zwei Litern erlaubt** — und der Beutel entfällt.

Umgerüstet wird aber Flughafen für Flughafen und teilweise Terminal für Terminal. Beispiele mit Stand August 2026: In **Berlin (BER)** gilt die 2-Liter-Regel im Terminal 2 und in den Pavillons von Terminal 1, im restlichen Terminal 1 weiterhin 100 ml. **Nürnberg** hat im Mai 2026 umgestellt, **Wien** im Juli 2026 (Quellen: [Hauptstadtkoffer](https://hauptstadtkoffer.de/de/news/post/handgepaeck-2026-fluessigkeiten-100-ml-regel-2-liter), [fliegen.de](https://www.fliegen.de/reisetipps/fluessigkeiten-im-handgepaeck-2026-neue-ct-scanner-regeln-100ml-limit)).

**Warum du trotzdem bei 100 ml packen solltest**

**Weil du dir die Kontrollspur nicht aussuchen kannst.** Auch an umgerüsteten Flughäfen laufen oft noch alte Spuren parallel, und in welche du geschickt wirst, entscheidet nicht du. Die Flughäfen selbst empfehlen deshalb weiterhin, sich an die 100 ml zu halten.

Dazu zwei praktische Gründe: Du fliegst meist auch **zurück**, und der Rückflughafen kann eine andere Ausstattung haben. Und außerhalb der EU gilt die CT-Ausnahme ohnehin nicht überall.

**Unser Rat, so einfach wie möglich:** Pack so, dass du an jeder Kontrolle durchkommst — dann brauchst du dich nie zu informieren. Wenn du am Gate feststellst, dass mehr erlaubt gewesen wäre, hast du nichts verloren.

**Was zählt als Flüssigkeit — und was überrascht**

- **Cremes, Gele, Pasten:** Zahnpasta, Handcreme, Haargel, Sonnencreme — alles Flüssigkeit im Sinne der Regel.
- **Mascara, flüssiger Lidstrich, Nagellack:** ja, auch wenn die Menge winzig ist.
- **Deo:** Spray und Roll-on ja, ein Deostick nein.
- **Joghurt, Frischkäse, Honig:** zählen ebenfalls dazu.
- **Nicht betroffen:** feste Seife, Shampoo-Bar, Zahnputztabletten, Parfum-Stift, Puder-Kosmetik. Wer auf feste Varianten umsteigt, spart Platz im Beutel.

**Ausnahmen, die vom Beutel befreit sind:** Medikamente in benötigter Menge und Babynahrung. Beides muss man an der Kontrolle allerdings vorzeigen und begründen können — Medikamente am besten mit Rezept oder Beipackzettel.

**Der praktische Teil: 100 ml sind kein Problem, wenn du umfüllst**

Reisegrößen im Drogeriemarkt sind teuer und nach zwei Tagen leer. Wer stattdessen die eigene Pflege in nachfüllbare Behälter umfüllt, hat drei Dinge gelöst: Er bleibt unter der Grenze, nimmt die Produkte mit, die er wirklich benutzt, und zahlt nicht den Reisegrößen-Aufschlag.

Zwei Tipps aus der Praxis: **Behälter mit Skala** nehmen — dann siehst du, ob du unter 100 ml bist, ohne zu schätzen. Und **vor dem Einpacken einmal kopfüber halten**: Was auf dem Waschbecken tropft, tropft auch im Koffer.

*Produktkasten (im Artikel):* **Das Produkt zu diesem Artikel — Reise-Spender 4-in-1.** Vier nachfüllbare Druckflaschen mit ml-Skala in einem Gehäuse, jede mit eigener Drucklasche — statt vier loser Fläschchen im Beutel. 19,95 €, Versand innerhalb Deutschlands kostenlos. → Link auf `/products/reise-spender`. *(Formulierung entspricht der korrigierten Produktwahrheit vom 07.08.2026: Druckflaschen mit Drucklasche, kein Pumpkopf, kein „auslaufsicher".)*

**Häufige Fragen**

*Wie viele 100-ml-Behälter darf ich mitnehmen?* — So viele, wie in einen Ein-Liter-Beutel passen — in der Praxis etwa acht bis zehn. Der Beutel muss sich schließen lassen, ohne zu spannen.

*Zählt eine halb leere 200-ml-Flasche?* — Ja, und sie ist nicht erlaubt. Es geht um das Fassungsvermögen des Behälters, nicht um den Inhalt.

*Was passiert, wenn ich zu viel dabeihabe?* — Du musst es an der Kontrolle abgeben. Das ist ärgerlich, aber kein Beinbruch — plane nur Zeit ein, wenn du unsicher bist.

*Gilt die 2-Liter-Regel auch für den Rückflug?* — Nur, wenn der Rückflughafen ebenfalls CT-Scanner hat. Genau deshalb ist die 100-ml-Packung der ruhigere Weg.

**Fußnote:** Stand: 6. August 2026. Die Ausstattung der Flughäfen ändert sich laufend — **prüfe vor dem Flug die Seite deines Abflug- und Rückflughafens.** Verlinkte Quellen sind fremde Veröffentlichungen; wir geben sie als Quelle an und nicht als eigene Prüfung aus. Dieser Artikel ist keine Rechtsauskunft.

### 3.3 „Kofferpacken-Checkliste zum Ausdrucken"

- Alte URL: `/ratgeber/kofferpacken-checkliste` · Quelle: `web\src\pages\ratgeber\kofferpacken-checkliste.astro`
- SEO-Titel: `Kofferpacken-Checkliste zum Ausdrucken | Ordvik`
- Meta-Description: `Checkliste fürs Kofferpacken: nach Zonen sortiert, mit Faustregel für die Kleidungsmenge und den Dingen, die am häufigsten vergessen werden. Zum Ausdrucken.`
- Titelbild: `hero-ordnung.webp` · Eyebrow: Ratgeber · Kofferpacken
- 🖨️ **Besonderheit, die verloren geht:** Die alte Seite hatte ein Druck-Stylesheet
  (Ausdruck ohne Kopfzeile, Fuß und Produktkasten) und einen „Checkliste drucken"-Knopf
  (`window.print()`). Im Shopify-Blog gibt es das nicht von selbst. Ersatzidee: die
  Checkliste zusätzlich als PDF unter Inhalte → Dateien anbieten. `[OFFEN: Entscheidung]`

**Lede:** Sortiert nach Zonen statt alphabetisch — so packst du in der Reihenfolge, in der du auch einpackst. Mit den Dingen, die man am häufigsten vergisst, und einer Faustregel für die Kleidungsmenge.

**Dokumente und Geld** *(Kommt ins Handgepäck, nie in den aufgegebenen Koffer.)*
☐ Ausweis oder Pass (Gültigkeit prüfen) · ☐ Tickets, Buchungsbestätigungen (auch offline gespeichert) · ☐ Bank- und Kreditkarte, etwas Bargeld · ☐ Versicherungskarte, ggf. Auslandskrankenschein · ☐ Führerschein, wenn ein Mietwagen geplant ist

**Kleidung** *(Faustregel, keine Wissenschaft: Oberteile = Nächte, Hosen = Nächte geteilt durch drei, Wäsche = Nächte plus eins.)*
☐ Oberteile · ☐ Hosen oder Röcke · ☐ Unterwäsche und Socken · ☐ Pullover oder Jacke für den Abend · ☐ Schlafsachen · ☐ Badesachen (auch bei Städtereisen — Hotels haben oft einen Pool) · ☐ Ein Paar Schuhe zusätzlich, nicht drei · ☐ Regenjacke oder Schirm

**Bad und Pflege** *(Alles Flüssige unter 100 ml, wenn es ins Handgepäck soll.)*
☐ Zahnbürste und Zahnpasta · ☐ Duschgel und Shampoo (umgefüllt) · ☐ Deo · ☐ Bürste oder Kamm · ☐ Sonnencreme · ☐ Medikamente in benötigter Menge, dazu Kopfschmerz- und Durchfallmittel · ☐ Pflaster · ☐ Rasierer, Kontaktlinsen samt Flüssigkeit, Make-up

**Technik**
☐ Handy und Ladekabel · ☐ Powerbank (muss ins Handgepäck, nie in den Koffer) · ☐ Kopfhörer · ☐ Reiseadapter, wenn das Ziel andere Steckdosen hat · ☐ Mehrfachstecker — löst das Problem, dass im Hotelzimmer eine Dose frei ist · ☐ Kamera samt Speicherkarte und Ladegerät

**Ins Handgepäck, nicht in den Koffer** *(Falls der Koffer nicht ankommt, überbrückt das die ersten 24 Stunden.)*
☐ Dokumente, Geld, Schlüssel · ☐ Medikamente · ☐ Powerbank und Ersatzakkus · ☐ Ein Wechselshirt und Unterwäsche · ☐ Zahnbürste und das Nötigste zum Frischmachen · ☐ Wertsachen und Technik

**Zum Schluss, direkt vor der Tür**
☐ Heizung runter, Fenster zu · ☐ Müll raus, Kühlschrank durchsehen · ☐ Geräte vom Strom, Wasserhahn zu · ☐ Pflanzen gießen oder abgeben, Tiere versorgt · ☐ Koffergewicht prüfen — Nachzahlen am Schalter ist der teuerste Teil der Reise · ☐ Adressanhänger am Koffer, außen und innen

**Die drei Zonen, die das Packen wirklich schneller machen**

Die Liste allein hilft gegen das Vergessen. Gegen das Suchen am Ziel hilft etwas anderes: **immer dieselbe Einteilung.** Wer jedes Mal gleich packt, muss nicht nachdenken und findet blind, was er braucht.

- **Unten:** Schuhe am Rand, Sohlen nach außen, Socken hinein. Sie sind das Sperrigste und stützen den Rest.
- **Mitte:** Kleidung, gerollt oder gefaltet — je nach Vorliebe, der Unterschied ist kleiner als das Internet behauptet.
- **Oben und in die Ritzen:** Bad, Technik, alles Kleine. Was du zuerst brauchst, liegt oben.

Und der Punkt, der beim Rückflug zählt: **ein leeres Fach für schmutzige Wäsche** von Anfang an. Sonst wird der Rückweg das Chaos, das der Hinweg nicht war.

*Produktkasten (im Artikel):* **Womit wir selbst packen — Ordnung im Koffer, ohne Nachdenken.** Wir verkaufen die Teile, die diese Zonen fest machen: Packwürfel für Kleidung, einen hängenden Kulturbeutel fürs Bad und nachfüllbare Reiseflaschen unter 100 ml. Fünf Teile, Versand innerhalb Deutschlands kostenlos. → Link auf die Startseite/Produktübersicht.

**Fußnote:** Stand: 6. August 2026. Die Mengenangaben sind eine Faustregel aus der Praxis, keine Messung — pack nach deinem eigenen Bedarf. Regeln zu Flüssigkeiten und Akkus im Handgepäck können sich ändern; prüfe vor dem Flug die Seite deines Flughafens. Mehr dazu in unserem Artikel zur [100-ml-Regel](/blogs/ratgeber/fluessigkeiten-handgepaeck). *(Interner Link beim Einstellen auf die Blog-URL umstellen!)*

### 3.4 Ratgeber-Übersichtsseite (`/ratgeber`)

Quelle: `web\src\pages\ratgeber\index.astro`. In Shopify entspricht das der Blog-Übersicht
`/blogs/ratgeber` — die Teaser erzeugt Shopify selbst. Zu retten sind nur die Texte:

- SEO-Titel: `Ratgeber: Packtipps und Reise-Wissen | Ordvik`
- Meta-Description: `Ehrliche Antworten zum Kofferpacken: was Packwürfel leisten, wie die 100-ml-Regel funktioniert, was in den Kulturbeutel muss.`
- H1: **Packtipps, die keine Werbung sind**
- Lede: „Wir verkaufen Reise-Organizer — und schreiben hier trotzdem hin, was sie nicht können. Jeder Artikel nennt seine Quellen, und wo wir etwas nicht selbst geprüft haben, steht das dabei."
- Teasertexte je Artikel (für Blog-Auszüge nutzbar):
  - Checkliste: „Nach Zonen sortiert statt alphabetisch, mit Faustregel für die Kleidungsmenge und den Dingen, die man am häufigsten vergisst."
  - 100-ml: „An einzelnen Flughäfen sind seit 2026 zwei Liter erlaubt, an den meisten weiterhin 100 ml. Warum du trotzdem bei 100 ml packen solltest."
  - Packwürfel: „Fast jede Werbung verspricht ‚mehr Platz'. Ein Verbrauchertest zeigt das Gegenteil. Was Packwürfel wirklich leisten — und wann sie sich nicht lohnen."
- Fußzeile (Ausblick): „Weitere Artikel sind in Arbeit: … was in den Kulturbeutel gehört."

---

## 4. VOLLTEXT-RETTUNG: Startseite (`/`, `web\src\pages\index.astro`)

In Shopify wird das zu Theme-Sektionen der Startseite. Die Gestaltungslogik der alten
Seite („Register": sichtbares Raster, Haarlinien, Preise rechtsbündig, kein Produkt
hervorgehoben, erste Produktkachel ohne Scrollen sichtbar) ist eine Theme-Frage und hier
nur dokumentiert. Die Texte:

- SEO-Titel: `Ordvik – Reise-Organizer & Taschen | Ordnung reist mit`
- Meta-Description: `Reise-Organizer, die das Packen leichter machen: Packwürfel, Kulturbeutel, Kabel-Organizer und Taschen mit festen Fächern. Versand innerhalb Deutschlands kostenlos, 14 Tage Widerruf.`

**Aufmacher (H1):** Jedes Ding hat ein *Fach*.
**Lede:** „Packwürfel, Kulturbeutel und Organizer mit festen Einteilungen — fünf Teile, die das Packen leichter machen und das Reisen ruhiger."
**Drei Zusagen direkt am Einstieg:** Versand kostenlos innerhalb Deutschlands · Lieferung in 10–15 Werktagen · 14 Tage Widerruf

**Unter dem Produktregister (dauerhaft, NICHT ans Sale-Ende gekoppelt):**
„**Ab 2 Stück desselben Produkts automatisch 20 % günstiger** — der Rabatt wird an der Kasse abgezogen, du brauchst keinen Code."

**Ordnungs-Band (Bild + Bildunterschrift):** Bild `hero-ordnung.webp` (Aufsicht: offener Koffer, lückenlos gefüllt mit dem 4-teiligen Set; KI-Szene im Referenzbild-Verfahren, Herkunft `assets`-Doku). Caption: „So sieht der Koffer mit System aus: vier Teile, jede Zone hat ihren Platz."

**Beweisabschnitt (Bild `packwuerfel-vorher-nachher.webp` + Text):**
Mark: „Der Gedanke dahinter" · H2: „Ordnung ist kein Stauraum. Sie macht *den Kopf frei*." · Text: „Wer weiß, wo alles liegt, packt schneller, sucht nicht am Gate und kommt ruhiger an. Deshalb hat bei uns jedes Teil ein Fach — und jedes Fach eine Aufgabe." · Signatur: „Ordnung reist mit"

**Abschnitt „Über Ordvik" (der stärkste Text des Projekts — vollständig):**

H2: **Reisen ist schöner, wenn du nichts suchen musst.**

Bild: `organizer-tasche-faecher-gefuellt.webp`, Caption: „Jedes Teil an seinem Platz — nicht in einer großen Höhle."

„Ordvik ist ein Einzelunternehmen aus Berlin, gestartet 2026. Kein Konzern, kein Lager voller Restposten — eine Person, die genau fünf Dinge ausgesucht hat, die das Reisen leichter machen.

Der Anlass war banal: ein Koffer, in dem nichts wiederzufinden war, und ein Ladekabel-Knäuel am Gate. Beides sind keine Materialprobleme, sondern **Einteilungsprobleme**. Deshalb hat bei uns jedes Teil feste Einteilungen — und auf jeder Produktseite steht, wie es eingeteilt ist."

**Warum bei uns und nicht beim Großen Marktplatz**

- **Fünf Teile statt fünfhundert.** Kein Sortiment auf Verdacht. Was hier steht, löst ein Problem, das beim Packen wirklich auftritt.
- **Du erreichst einen Menschen.** Deine Mail landet bei der Person, der der Laden gehört — nicht in einem Ticketsystem. Antwort in 24–48 Stunden, Mo–Fr.
- **Wir schreiben hin, was wir nicht wissen.** Unbestätigte Maße sind als „Lieferantenangabe" gekennzeichnet, bis wir selbst nachgemessen haben.
- **Preise ohne Spielchen.** Keine Fantasie-Streichpreise, keine Rabatte, die jede Woche neu erfunden werden.

„**Und das Offensichtliche:** Wir sind neu, deshalb stehen hier keine Bewertungen. Wir könnten Sterne kaufen — machen wir nicht. Nachprüfbar ist, was hier steht: Anschrift, Lieferzeit, Rückgaberecht. Wenn dein erstes Paket ankommt und etwas nicht stimmt, schreib uns."

**Tabelle „Was wir uns selbst verbieten":**

| | |
|---|---|
| Keine erfundenen Bewertungen | Lieber gar keine als gekaufte. |
| Keine erfundene Knappheit | Kein „nur noch 3 auf Lager". Wir führen keinen Bestand — wir wüssten die Zahl gar nicht, also behaupten wir sie nicht. |
| Keine Fantasie-Streichpreise | Der durchgestrichene Preis ist der, den wir vorher wirklich verlangt haben. Die Aktion hat ein Enddatum, und daran halten wir uns. |
| Ehrliche Lieferzeit | 10–15 Werktage stehen oben, nicht im Kleingedruckten. Die Ware kommt aus Asien, und das schreiben wir hin. |
| Nur belegte Angaben | „wasserabweisend", nicht „wasserdicht". Maße erst, wenn wir sie selbst gemessen haben — bis dahin steht „Lieferantenangabe" daneben. |

**Organization-JSON-LD der Startseite:** Name Ordvik · url https://ordvik.de ·
email support@ordvik.de · Hindenburgdamm 135, 12203 Berlin, DE.

---

## 5. Nebenbefund (außerhalb dieses Arbeitspakets, aber beim Abfragen gesehen)

🔴 Die **Shopify-Produktbeschreibung des Reise-Spenders** (live abgefragt 07.08.2026)
behauptet „vier Flaschen … in einem **auslaufsicheren** Behälter". Das verstößt gegen die
Regel „auslaufsicher NICHT behaupten" (Korrektur vom 07.08.2026: Druckflaschen mit
Drucklasche). Gehört zum Arbeitspaket Produkttexte, nicht zu diesem — **aber vor Launch fixen.**

---

## 6. Verlustliste — was ersatzlos wegfällt, wenn niemand handelt

1. **Media-URLs der 15 Pinterest-Pins** (`https://ordvik.de/pin/…jpg`) — tot nach Abschaltung; Backup `assets\pinterest\`, CSV vor Upload auf Shopify-CDN-URLs umschreiben (§ 1e).
2. **Druck-Stylesheet + Druckknopf der Checkliste** — kein Shopify-Gegenstück ohne Theme-Arbeit oder PDF-Ersatz (§ 3.3).
3. **`ordvik.netlify.app`-Weiterleitung** — mit dem Netlify-Konto unwiederbringlich weg (§ 1f).
4. **Article-/Organization-JSON-LD in der alten Form** — Theme liefert eigenes; ungeprüft (§ 2).
5. **og:product/Rich-Pin-Meta der Produktseiten** — bereits als `[OFFEN]` in der Marken-CLAUDE.md geführt.
6. **Security-Header aus `_headers`** — Netlify-Format, entfällt; Shopify setzt eigene.
7. **Bilder der Ratgeber-Artikel** (`hero-ordnung.webp`, `reise-spender-bad.webp`, `packwuerfel-koffer.webp`, `packwuerfel-vorher-nachher.webp`, `organizer-tasche-faecher-gefuellt.webp` u. a. in `web\public\img\`) — **vor dem Löschen von `web\` nach `assets\` sichern oder direkt in Shopify hochladen.**
