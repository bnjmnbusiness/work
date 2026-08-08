# Inventur 01 — Produkte

**Stand:** 07.08.2026 · **Zweck:** Letzte Bestandsaufnahme vor dem Löschen von `web/` und `website/`.
Alles hier ist aus den Dateien gelesen, nicht geschätzt. Was nicht belegbar war, steht als `[OFFEN: …]`.

**Gelesene Quellen**

| Datei | Was daraus stammt |
|---|---|
| `web/src/data/produkte.ts` (481 Z.) | alle Produktdaten, Preise, IDs, Farben, Staffeln, Datenblätter, Bilder |
| `web/src/pages/[produkt].astro` (249 Z.) | Seitenaufbau, JSON-LD, Meta-Angaben, Zusagen, Pinterest-Link, Ratgeber-Verweis |
| `web/src/components/*.astro` (17 Dateien) | Preis, Mengenstaffel, Farbwahl, Datenblatt, Galerie, GPSR, Countdown, Lieferdatum, Kaufweg, Kaufleiste, Video, Register, Aktionsband |
| `web/src/layouts/Basis.astro` | og-/Rich-Pin-Meta, canonical, Verifizierungs-Tags |
| `web/public/cart.js`, `_redirects`, `_headers` | Kaufweg-Vertrag, Weiterleitungen |
| `website/*.html` (alter Stand) | **die FAQ-Blöcke — sie existieren NUR dort** |
| Shopify Admin API (Live-Abfrage 07.08.2026) | Ist-Stand im Store, siehe § 7 |

---

## 1. Globale Werte aus `produkte.ts`

Diese Konstanten steuern die ganze Seite. In Shopify hat **keine** davon eine Entsprechung.

| Konstante | Wert | Wirkung |
|---|---|---|
| `SALE_BIS` | `'2026-08-31'` | nach diesem Tag verschwinden **alle** Streichpreise automatisch (§ 11 PAngV) |
| `saleLaeuft()` | Datumsvergleich | Schalter für Streichpreis, Countdown, Aktionsband, `priceValidUntil` |
| `ZOLL_JE_SENDUNG` | `3.00 €` | intern, Kalkulation |
| `GEBUEHR_FEST` | `0.25 €` | intern |
| `GEBUEHR_PROZENT` | `0.019` | intern |
| `BUNDLE_AB` | `2` | ab 2 Stück desselben Produkts |
| `BUNDLE_RABATT` | `0.20` | 20 %, entspricht dem Shopify-Code `BUNDLE20` |
| `maxNachlassProzent()` | gerechnet → derzeit **20 %** | speist „Bis zu 20 % auf alle Produkte" im Aktionsband |
| `spanne()` | 19,95 – 44,95 € | Kennzeile Startseite |
| `deckungsbeitrag()` | gerechnet | **rein intern, erscheint nie auf der Seite** |

> ⚠️ Der Automatismus „Streichpreis verschwindet am 31.08.2026 von selbst" ist die
> wichtigste Sicherung der ganzen Website. Shopifys `compareAtPrice` **läuft nicht ab**.
> Ohne Ersatz steht ab dem 01.09.2026 auf jedem Produkt ein Fake-Rabatt.

---

## 2. Die fünf bestellbaren Produkte

### 2.1 Organizer-Tasche

| Feld | Wert |
|---|---|
| `slug` / URL | `organizer-tasche` → `https://ordvik.de/organizer-tasche` |
| `name` | Organizer-Tasche |
| `kurz` | Organizer-Tasche |
| Shopify-Produkt-ID | `10989791150423` |
| Varianten-ID | `54012517089623` |
| `preis` | **44,95 €** |
| `bezugspreis` (Streichpreis) | 54,95 € |
| `ekNetto` (intern) | 14,78 € |
| `ekStaffel` (intern) | 1: 14,78 · 2: 24,68 · 3: 35,36 · 4: 45,53 · 5: 55,86 € |
| `bestellbar` | true |

**Problemsatz (steht vor der Beschreibung):**
> Die Tasche, in der du dreimal wühlst, bevor du den Schlüssel findest.

**Beschreibung:**
> Fünfzehn Fächer geben allem einen festen Platz — vom Laptop bis zum Lippenstift. Du greifst einmal rein und hast es.

**Merkmale:** `15 Fächer` · `Laptopfach bis 14 Zoll` · `gepolstert` · `2 Farben`

**Farben** (Warenkorb-Eigenschaft `Farbe`, **keine** Shopify-Variante):

| Name | Bild | Hex |
|---|---|---|
| Schwarz *(zuerst = vorbelegt, entspricht dem Hauptbild)* | `organizer-tasche.webp` | `#26241f` |
| Creme | `organizer-tasche-creme.webp` | `#ddd8d0` |

**Mengenstaffel:** 1 „Für dich" · 2 „Eine für die Arbeit, eine für die Reise"
(2 Stück → 71,92 € statt 89,90 €, 35,96 €/Stück, „Du sparst 17,98 €")

**Technische Daten** — `geprueft` entscheidet über das Etikett „Lieferantenangabe":

| Feld | Wert | geprüft |
|---|---|---|
| Fächer | 15, inkl. gepolstertem Laptopfach | ❌ |
| Laptopfach | bis 14 Zoll | ❌ |
| Maße (B × H × T) | 36 × 26 × 14 cm | ❌ |
| Gewicht | 0,65 kg | ❌ |
| Material | dicht gewebtes Nylon | ❌ |
| Farbe | Schwarz oder Creme | ✅ |
| Verschluss | Reißverschluss | ✅ |

**Bilder mit Alt-Texten**

| Datei | Rolle | Alt-Text |
|---|---|---|
| `organizer-tasche.webp` | Hauptbild | Schwarze Organizer-Tasche mit aufgeklapptem Fächereinsatz |
| `organizer-tasche-buero.webp` | Galerie 1 *(KI-Szene)* | Die Organizer-Tasche auf einem Schreibtisch, daneben Laptop und Kaffeetasse — Sonnenbrille und Telefon stecken in den Außenfächern |
| `organizer-tasche-faecher.webp` | Galerie 2 | Die fünfzehn Fächer der Tasche, leer und aufgeklappt |
| `organizer-tasche-faecher-gefuellt.webp` | Galerie 3 | Dieselben Fächer, gefüllt mit Kabeln, Notizbuch und Zubehör |
| `organizer-tasche-bepackt.webp` | Galerie 4 | Die Tasche geschlossen und bepackt, am Schultergurt getragen |
| `organizer-tasche-creme.webp` | Farbbild | *(kein eigener Alt — wird nur als Hauptbild eingeblendet)* |

**Kein Video.** **Ratgeber-Verweis:** „Was muss überhaupt mit?" → `/ratgeber/kofferpacken-checkliste`

---

### 2.2 Packwürfel-Set

| Feld | Wert |
|---|---|
| `slug` / URL | `packwuerfel` |
| `name` | Packwürfel-Set |
| Shopify-Produkt-ID | `10991521431895` |
| Varianten-ID | `54019063710039` |
| `preis` | **32,95 €** |
| `bezugspreis` | 34,95 € |
| `ekNetto` / `ekStaffel` (intern) | 8,91 € · 1: 8,91 · 2: 13,81 · 3: 18,81 · 4: 23,71 · 5: 28,62 |
| `bestellbar` | true |

**Problemsatz:**
> Der Koffer, auf den du dich setzen musst, damit er zugeht.

**Beschreibung:**
> Drei Würfel und ein Schuhbeutel teilen das Gepäck in Zonen — Oberteile, Hosen, Wäsche, Schuhe. Ein zweiter Reißverschluss drückt die Luft heraus und schafft Platz. Und am Ziel ist alles da, wo du es eingepackt hast.

> 🔴 **Zwei Korrekturen, die in der Datei ausdrücklich festgehalten sind und nicht rückgängig gemacht werden dürfen:**
> 1. **„Vier Würfel" ist falsch** — es sind **drei Würfel + ein Schuhbeutel**. „4-teilig" bleibt richtig.
> 2. **„Netz-Oberseite" ist widerlegt** (Inhaber, 07.08.2026: *„es gibt keine netzseite auf den packwürfeln"*). Stammte aus dem Lieferanten-Listing. ⛔ Nicht wieder eintragen.

**Merkmale:** `4-teilig` · `komprimierbar` · `Schuhbeutel inklusive` · `4 Farben`

**Farben** (Eigenschaft `Farbe`):

| Name | Bild | Hex |
|---|---|---|
| Beige *(zuerst)* | `packwuerfel.webp` | `#d8cbb4` |
| Rosé | `packwuerfel-rose.webp` | `#d9b3ac` |
| Grau | `packwuerfel-grau.webp` | `#75777b` |
| Mint | `packwuerfel-mint.webp` | `#b0dbd1` |

**Mengenstaffel:** 1 „Für einen Koffer" · 2 „Zwei Koffer, beide sortiert" · 3 „Für die Familie"
(3 Stück → 79,08 € statt 98,85 €, 26,36 €/Stück)

**Technische Daten**

| Feld | Wert | geprüft |
|---|---|---|
| Teile | 4, in gestaffelten Größen | ❌ |
| Kompression | zweiter Reißverschluss | ❌ |
| Gewicht | ca. 0,28 kg | ❌ |
| Material | wasserabweisendes Gewebe | ❌ |

**Bilder mit Alt-Texten**

| Datei | Rolle | Alt-Text |
|---|---|---|
| `packwuerfel.webp` | Hauptbild | Vierteiliges Packwürfel-Set in Beige, gestapelt |
| `packwuerfel-koffer.webp` | Galerie 1 *(KI-Szene)* | Aufsicht in einen offenen Koffer: die drei Packwürfel gestapelt, daneben der Schuhbeutel |
| `packwuerfel-vorher-nachher.webp` | Galerie 2 | Vergleich: lose gestapelte Kleidung neben derselben Menge in Packwürfeln |
| `packwuerfel-4.webp` | Galerie 3 | Geöffneter Packwürfel mit gerollten Kleidungsstücken |
| `packwuerfel-5.webp` | Galerie 4 | Alle vier Größen des Sets nebeneinander |

**🎬 Produktvideo — das einzige im Sortiment**

| Feld | Wert |
|---|---|
| Datei | `packwuerfel-video.mp4` (2,9 MB) |
| Standbild | `packwuerfel-video-poster.webp` |
| Titel | So funktioniert die Kompression. |
| Text | Kleidung rein, zweiten Reißverschluss zuziehen — der Würfel wird flach gedrückt. Kein Trick, keine Pumpe: genau so sieht es aus. |

In der Datei bezeichnet als *„der stärkste Beleg im Sortiment"*. Ging bei der Astro-Migration
schon einmal verloren und wurde am 06.08.2026 wiederhergestellt — **also schon einmal fast weg.**

**Ratgeber-Verweis:** „Unsicher, ob Packwürfel etwas bringen?" → `/ratgeber/packwuerfel-was-sie-koennen`

---

### 2.3 Kulturbeutel

| Feld | Wert |
|---|---|
| `slug` / URL | `kulturbeutel` |
| `name` | Kulturbeutel |
| Shopify-Produkt-ID | `10991530672471` |
| Varianten-ID | `54019084714327` |
| `preis` | **24,95 €** |
| `bezugspreis` | 29,95 € |
| `ekNetto` / `ekStaffel` (intern) | 6,63 € · 1: 6,63 · 2: 9,08 · 3: 11,54 · 4: 14,16 · 5: 16,62 |
| `bestellbar` | true |

**Problemsatz:**
> Das Hotelbad, in dem es keine Ablage gibt.

**Beschreibung:**
> Aufklappen, Haken an die Tür, fertig. Alles steht aufrecht und sichtbar — die Ablage bleibt frei.

**Merkmale:** `hängend, mit Haken` · `wasserabweisende Außenseite` · `7 Farben`

**Farben** (7 — die meisten im Sortiment):

| Name | Bild | Hex |
|---|---|---|
| Dunkelblau *(zuerst = Hauptbild)* | `kulturbeutel-dunkelblau-offen.webp` | `#2f3a4c` |
| Grau | `kulturbeutel-grau.webp` | `#8d8b86` |
| Schwarz | `kulturbeutel-schwarz.webp` | `#26241f` |
| Weinrot | `kulturbeutel-weinrot.webp` | `#601e20` |
| Blau | `kulturbeutel-blau.webp` | `#377db5` |
| Lila | `kulturbeutel-lila.webp` | `#543249` |
| Beige | `kulturbeutel-beige.webp` | `#d5c6b0` |

> ⚠️ **Regel aus der Datei:** Hauptbild und erste Farbe müssen dieselbe Farbe zeigen.
> Sonst sieht der Kunde Dunkelblau und legt Grau in den Korb. Beim Kabel-Organizer ist
> genau das passiert (roter Launch-Befund, korrigiert 06.08.2026).

**Mengenstaffel:** 1 „Für eine Person" · 2 „Einer bleibt im Bad, einer im Koffer" · 3 „Für die Familie"
(3 Stück → 59,88 € statt 74,85 €, 19,96 €/Stück)

**Technische Daten**

| Feld | Wert | geprüft |
|---|---|---|
| Aufhängung | Haken | ❌ |
| Material | wasserabweisendes Oxford-Gewebe | ❌ |
| Gewicht | ca. 0,16 kg | ❌ |
| Maße (geschlossen) | ca. 23 × 19 cm, geöffnet ca. 40 cm hoch | ❌ *(aus Toms Katalogblatt 06.08.2026)* |

**Bilder mit Alt-Texten**

| Datei | Rolle | Alt-Text |
|---|---|---|
| `kulturbeutel-dunkelblau-offen.webp` | Hauptbild | Hängender Kulturbeutel in Dunkelblau: links aufgeklappt mit gefüllten Netzfächern, Zahnbürste und Zahnpasta, rechts zusammengeklappt mit Tragegriff |
| `kulturbeutel-bad.webp` | Galerie 1 *(KI-Szene)* | Der Kulturbeutel in Dunkelblau, aufgeklappt an einer Badezimmertür hängend, alle Fächer gefüllt |
| `kulturbeutel.webp` | Galerie 2 | Der Kulturbeutel in Grau, aufgehängt |

**Kein Video.** **Ratgeber-Verweis:** „Was muss überhaupt mit?" → `/ratgeber/kofferpacken-checkliste`

---

### 2.4 Kabel-Organizer

| Feld | Wert |
|---|---|
| `slug` / URL | `kabel-organizer` |
| `name` | Kabel-Organizer |
| Shopify-Produkt-ID | `10991525921111` |
| Varianten-ID | `54019075735895` |
| `preis` | **26,95 €** |
| `bezugspreis` | 29,95 € |
| `ekNetto` / `ekStaffel` (intern) | 7,86 € · 1: 7,86 · 2: 11,62 · 3: 15,30 · 4: 19,25 · 5: 23,01 |
| `bestellbar` | true |

**Problemsatz:**
> Der Knäuel im Rucksack, den du am Gate entwirren darfst.

**Beschreibung:**
> Doppellagig, mit Gummischlaufen und Netzfächern. Jedes Kabel sitzt einzeln, nichts verheddert sich unterwegs.

**Merkmale:** `doppellagig` · `Gummischlaufen` · `Doppel-Reißverschluss` · `3 Farben`

**Farben:**

| Name | Bild | Hex |
|---|---|---|
| Grau *(zuerst — Hauptbild zeigt Grau)* | `kabel-organizer.webp` | `#8d8b86` |
| Schwarz | `kabel-organizer-schwarz.webp` | `#26241f` |
| Blau | `kabel-organizer-blau.webp` | `#33455e` |

**Mengenstaffel:** 1 „Für eine Tasche" · 2 „Einer für den Rucksack, einer für den Koffer" · 3 „Rucksack, Koffer und Büro"

> Der Stufentext bei 3 hieß bis 06.08.2026 „Rechnerisch günstigster Stückpreis" — **falsch**,
> weil der Rabatt ab 2 Stück pauschal 20 % ist und der Stückpreis bei 3 derselbe ist wie bei 2.

**Technische Daten** — mit **nur zwei Zeilen das dünnste Datenblatt:**

| Feld | Wert | geprüft |
|---|---|---|
| Aufbau | doppellagig, Gummischlaufen und Netzfächer | ❌ |
| Verschluss | Doppel-Reißverschluss | ❌ |

> ⚠️ Weder Maße noch Gewicht noch Material sind erfasst. Genau dieses Produkt steht laut
> `CLAUDE.md` unter Preisdruck (tomtoc: 16,99 € mit 4,8 ★ aus 3.221 Bewertungen).

**Bilder mit Alt-Texten**

| Datei | Rolle | Alt-Text |
|---|---|---|
| `kabel-organizer.webp` | Hauptbild | Geöffneter Kabel-Organizer mit Gummischlaufen und Netzfach |
| `kabel-organizer-rucksack.webp` | Galerie 1 *(KI-Szene, 2 Referenzen)* | Der geöffnete Kabel-Organizer in Grau auf einem Rucksack: Kabel in den Gummischlaufen, Netzfächer im Deckel |
| `kabel-organizer-lifestyle.webp` | Galerie 2 | Kabel-Organizer mit einsortierten Kabeln und Adaptern |
| `kabel-organizer-2.webp` | Galerie 3 | Nahaufnahme der Gummischlaufen mit Ladekabeln |
| `kabel-organizer-3.webp` | Galerie 4 | Die zweite Lage mit Netzfach für Powerbank |

**Kein Video.** **Ratgeber-Verweis:** `/ratgeber/kofferpacken-checkliste`

---

### 2.5 Reise-Spender 4-in-1

| Feld | Wert |
|---|---|
| `slug` / URL | `reise-spender` |
| `name` | Reise-Spender 4-in-1 |
| `kurz` | Reise-Spender |
| Shopify-Produkt-ID | `11014273302871` |
| Varianten-ID | `54111718015319` |
| `preis` | **19,95 €** |
| `bezugspreis` | 24,95 € |
| `ekNetto` / `ekStaffel` (intern) | 8,38 € · 1: 8,38 · 2: 12,59 · 3: 16,88 · 4: 21,17 · 5: 25,64 |
| `bestellbar` | true |

**Problemsatz:**
> Vier Fläschchen im Beutel, von denen eines immer ausläuft.

**Beschreibung (Fassung nach der Korrektur vom 07.08.2026):**
> Vier nachfüllbare Druckflaschen in einem Gehäuse. Oben vier Viertelsegmente, auf jedem eine eigene Drucklasche — herunterdrücken wie einen Seifenspender. Statt vier loser Fläschchen, die Platz fressen, ein Griff — und alles ist dabei.

> 🔴 **Die teuerste Produktkorrektur des Projekts — vollständig übernehmen:**
> „Sprühflaschen" war **durchgehend falsch**. Es gab nie eine Sprühfunktion. Belegt durch
> Makro-Screenshots aus drei echten Produktvideos
> (`_BILD-AUFTRAEGE\spender-referenzen\31-alle-vier-laschen-makro.png`):
> cremefarbene Drucklasche, kurze Ausgusstülle, geriffelter Schraubkragen.
> **Der geriffelte Kragen war der Irrtum** — er sieht auf kleinen Bildern wie ein Pumpkopf aus,
> ist aber das Gewinde des Flaschenoberteils.
> ⚠️ „Verschraubt" gilt **nur für die Flaschenoberteile**, nie für das Gehäuse. Das Gehäuse wird
> nicht zugeschraubt; die Flaschen werden oben herausgezogen.
> ⛔ Kein „Sprühflasche", kein „Pumpkopf", kein „Drehverschluss" — und **kein „auslaufsicher"**.

**Merkmale:** `4 Druckflaschen` · `4 einzelne Drucklaschen` · `nachfüllbar` · `handgepäcktauglich`

**Farben:**

| Name | Bild | Hex |
|---|---|---|
| Grün *(zuerst)* | `reise-spender.webp` | `#9aa88c` |
| Weiß | `reise-spender-2.webp` | `#e8e5df` |

**Mengenstaffel — vier Stufen, die einzige mit einer 5er-Stufe:**
1 „Für eine Person" · 2 „Zwei Reisende, zwei Spender" · 3 „Für die Familie" · **5 „Rechnerisch einer geschenkt"**
(5 × 19,95 € = 99,75 € → 79,80 € mit −20 %, also 15,96 €/Stück — die Stufe stimmt rechnerisch)

**Technische Daten — das einzige Produkt mit ausschließlich geprüften Werten:**

| Feld | Wert | geprüft |
|---|---|---|
| Druckflaschen | 4, getrennt befüllbar | ✅ |
| Dosierung | Drucklasche je Flasche | ✅ |
| Nachfüllbar | ja | ✅ |

> Folge: Auf dieser Seite erscheint **kein** „Lieferantenangabe"-Etikett und **kein** Datenblatt-Hinweis.

**Bilder mit Alt-Texten**

| Datei | Rolle | Alt-Text |
|---|---|---|
| `reise-spender.webp` | Hauptbild | Reise-Spender mit vier Drucklaschen auf der Oberseite |
| `reise-spender-bad.webp` | Galerie 1 *(KI-Szene)* | Der grüne Reise-Spender auf einer Badablage, daneben die vier Innenflaschen mit Messskala und ein Handtuch |
| `reise-spender-2.webp` | Galerie 2 *(= Farbbild Weiß)* | Der Spender von oben, die vier Innenflaschen sichtbar |
| `reise-spender-3.webp` | Galerie 3 | Nahaufnahme einer Drucklasche |
| `reise-spender-4.webp` | Galerie 4 | Der geschlossene Spender in der Hand, Größenvergleich |

**Kein Video.** **Ratgeber-Verweis:** „Was darf ins Handgepäck?" → `/ratgeber/fluessigkeiten-handgepaeck`

---

### 2.6 Vakuum-Reisebeutel — **nicht bestellbar**

| Feld | Wert |
|---|---|
| `slug` | `vakuum-reisebeutel` |
| Produkt-ID / Varianten-ID | **beide leer** — bewusst |
| `preis` | 29,95 € |
| `bezugspreis` | keiner |
| `bestellbar` | **false** |
| Bild | `hero.webp` (Platzhalter), Alt: „Vakuum-Reisebeutel — Produktfoto folgt" |
| Merkmale | `ohne Pumpe` · `wiederverwendbar` |
| Daten / Galerie / Farben | leer |

**Problemsatz:** Der Koffer, der beim Rückflug nicht mehr zugeht.
**Beschreibung:** Drückt die Luft aus der Kleidung — ohne Pumpe.
*(„Halbiert das Volumen" wurde am 06.08.2026 gestrichen — unbelegte Zahlbehauptung.)*

> ⛔ **Die Warnung in der Datei, wörtlich sinngemäß:** Keine Varianten-ID eintragen, solange
> `bestellbar:false`. Die alten HTML-Seiten trugen hier die **ID des Kulturbeutels** aus der
> Vorlage — ein eingebauter Kaufknopf hätte dem Kunden stillschweigend einen Kulturbeutel verkauft.

Die Seite zeigt statt Preis/Kaufknopf: *„Dieses Produkt ist noch nicht bestellbar. Sobald es so
weit ist, schalten wir es frei — trag dich unten in den Newsletter ein, wenn du Bescheid bekommen willst."*

**Weitere in Vorbereitung, aber NICHT in `produkte.ts`** (nur in `CLAUDE.md` genannt):
Faltbare Reisetasche 27,95 € · Bordtasche 44,95 € · Vakuum-Koffer 119,95 €.
Alte HTML-Seiten dazu existieren noch in `website/` und werden per `_redirects` auf `/` geleitet.

---

## 3. Was die Seitenvorlage zusätzlich erzeugt

Alles aus `[produkt].astro` und den Komponenten — **pro Produktseite, immer gleich.**

### 3.1 Zusagen-Liste (unter dem Kaufbereich, jede Produktseite)
- Kostenloser Versand innerhalb Deutschlands
- Lieferung in 10–15 Werktagen
- 14 Tage Widerruf, ohne Begründung

### 3.2 Preis-Hinweis (§ 6 PAngV, direkt am Preis — Langform auf der Produktseite)
> Endpreis · kostenloser Versand · Lieferung in 10–15 Werktagen · 14 Tage Widerruf · Aktionspreis bis 31.08.2026 · Streichpreis: niedrigster Gesamtpreis der letzten 30 Tage

Kurzform (Kachel, Kaufleiste): `Endpreis · Versand kostenlos`
Raster-Fußnote: `Durchgestrichene Preise: niedrigster Gesamtpreis der letzten 30 Tage. Aktion bis 31.08.2026.`

### 3.3 Mengenstaffel-Fußtext (erscheint, sobald eine Stufe ≥ 2 existiert)
> Der Mengenrabatt wird an der Kasse automatisch abgezogen — du brauchst keinen Code. Er gilt ab 2 Stück desselben Produkts, auch wenn du verschiedene Farben wählst.

### 3.4 Datenblatt-Hinweis (nur wenn mindestens ein Wert `geprueft:false` ist)
> Als **Lieferantenangabe** gekennzeichnete Werte haben wir noch nicht selbst nachgemessen. Wir schreiben lieber hin, was wir wissen und was nicht, als eine Zahl zu behaupten.

Etikett am einzelnen Wert: `Lieferantenangabe` (Tooltip: „Angabe des Vorlieferanten, von uns noch nicht nachgemessen").

### 3.5 GPSR-Herstellerblock (`GpsrBlock.astro`) — **wortgleich auf jeder Produktseite**

Überschrift: **Hersteller und Produktsicherheit**

| Feld | Inhalt |
|---|---|
| Hersteller im Sinne der GPSR | Ordvik – Inh. Benjamin Nino Zänker · Hindenburgdamm 135, 12203 Berlin, Deutschland |
| Elektronische Adresse | support@ordvik.de (als `mailto:`-Link) |
| Produktart | Reise- und Ordnungszubehör |
| Modellbezeichnung | *(Produktname)* · Artikel *(Varianten-ID)* |

**Warnhinweise und Sicherheitsinformationen** (vier Punkte, deutsch):
1. Kein Kinderspielzeug. Von Kindern unter 3 Jahren fernhalten — Kleinteile und Verpackungsmaterial können verschluckt werden.
2. Nicht zum Transport von Flüssigkeiten vorgesehen, sofern das Produkt nicht ausdrücklich dafür gebaut ist — wie der Reise-Spender.
3. Nur für den bestimmungsgemäßen Gebrauch als Reise- und Ordnungszubehör verwenden.
4. Bei Beschädigung von Nähten, Reißverschlüssen oder Verschlüssen nicht weiter belasten.

**Schlussabsatz:**
> Als „Lieferantenangabe" gekennzeichnete Maß-, Gewichts- und Materialangaben im Datenblatt stammen vom Vorlieferanten und wurden von uns noch nicht selbst nachgemessen. Wir tragen die geprüften Werte nach, sobald die erste Lieferung vorliegt.

> ⚠️ Der Block ist **eine Komponente** — deshalb kann er auf keiner Seite fehlen. Vorher stand
> er in 9 von 17 HTML-Dateien. **In Shopify gibt es dafür keinen Automatismus.**

### 3.6 Countdown (nur solange `saleLaeuft()`)
`Aktion endet am 31. August` + `noch N Tage H Std.` — rechnet gegen ein **festes** Datum im
Markup, kann sich nicht selbst verlängern, entfernt sich bei Ablauf selbst.
⛔ Ausdrücklich verboten laut Kopfkommentar: Neustart bei 0, Zähler ohne Anlass, „nur noch 4 verfügbar".

### 3.7 Lieferdatum
`Voraussichtliche Lieferung` · *(Datum + 10 Werktage) – (Datum + 15 Werktage)* · `bei Bestellung heute · kostenloser Versand`
Gerechnet in echten Werktagen (Sa/So zählen nicht), Feiertage bewusst **nicht** abgezogen.
Wird beim Bauen gerendert und im Browser nachgerechnet.

### 3.8 Aktionsband (Kopfzeile, alle Seiten, nur während des Sale)
> **Bis zu 20 % auf alle Produkte** · bis zu 10 € gespart — *(beide Werte gerechnet, nicht getippt)*

### 3.9 Pinterest-Merkknopf (nur bestellbare Produkte)
Reiner Link, kein Fremdskript, kein Cookie, keine Einwilligung nötig:
`https://pinterest.com/pin/create/button/?url=https://ordvik.de/<slug>?utm_source=pinterest&media=…&description=<Name> von Ordvik — <Merkmal1> · <Merkmal2> · <Merkmal3>. <Problemsatz>`

### 3.10 Sparabzeichen auf der Produktkachel
`−20 %` / `10 € gespart` — gerechnet aus Preis und Bezugspreis, verschwindet mit dem Sale.
Dazu Farbpunkte auf der Kachel + Screenreader-Text „N Farben: …".

---

## 4. JSON-LD und Meta-Angaben

### 4.1 JSON-LD je Produktseite (aus `[produkt].astro`)

```
@context  https://schema.org
@type     Product
name      <Produktname>
description <Beschreibung>
image     https://ordvik.de/img/<Hauptbild>
brand     { @type: Brand, name: "Ordvik" }
offers    (nur bei bestellbar:true)
  @type            Offer
  price            <Preis, 2 Nachkommastellen, Punkt>
  priceCurrency    EUR
  priceValidUntil  2026-08-31   ← nur solange Sale läuft UND Bezugspreis existiert
  availability     https://schema.org/InStock
  url              https://ordvik.de/<slug>
  shippingDetails  OfferShippingDetails, shippingRate 0 EUR, DE
```

> ⛔ **Kein `aggregateRating`** — es gibt keine Bewertungen, erfundene wären § 5 UWG.
> Der Verzicht ist im Code als Kommentar begründet und muss in Shopify bewusst weitergelten
> (Bewertungs-Apps setzen so etwas gern automatisch).

### 4.2 Meta-Angaben je Produktseite (`Basis.astro`)

| Tag | Wert |
|---|---|
| `<title>` | `<Produktname> – Ordvik` |
| `description` | `<Beschreibung> <Preis> €, kostenloser Versand innerhalb Deutschlands.` (bei nicht bestellbar: `… Bald verfügbar.`) |
| `canonical` / `og:url` | `https://ordvik.de/<slug>` — **absolut, Pflicht** |
| `og:type` | **`product`** (nur bestellbare Seiten) sonst `website` |
| `og:site_name` | Ordvik |
| `og:title` / `og:description` | wie oben |
| `og:image` | `https://ordvik.de/img/<Hauptbild>` |
| `twitter:card` | summary_large_image |
| `product:price:amount` / `og:price:amount` | Preis mit **Punkt** als Trenner |
| `product:price:currency` / `og:price:currency` | EUR |
| `product:availability` | in stock |
| `theme-color` | `#1c1a17` |

Diese vier `product:`/`og:price`-Tags sind der Schalter für **Pinterest Rich Pins** — der Preis
steht damit direkt auf jedem Pin. Sie stehen **nur** auf bestellbaren Produktseiten.

⛔ Kein „inkl. MwSt."-Feld, keine MwSt-Angabe — § 19 UStG, ausdrücklich als Kommentar im Code.

### 4.3 Seitenweite Verifizierungs-Tags (nicht produktspezifisch, aber sie hängen im Layout)
- `p:domain_verify` = `459b0e89a157114df01d16ca755376a8` (Pinterest)
- `google-site-verification` = `nsyKj9OMZ-ljBoioDIYDDKPTnv12zrfazdT7DK72bvI` (+ Datei `public/googlece274cdb4e67d655.html`)

---

## 5. Der Kaufweg — technisch

**Farbe ist KEINE Shopify-Variante, sondern eine Warenkorb-Eigenschaft.**

```
1. https://ordvik-store.myshopify.com/cart/clear?return_to=<Ziel>
2. /cart/add?id=<VARIANTEN-ID>&quantity=<N>
        &properties[Farbe]=<Farbname>        ← hängt an der POSITION
        &attributes[Herkunft]=<utm_source>   ← hängt am WARENKORB
3. /checkout
```

- `SHOP` in `cart.js` = `https://ordvik-store.myshopify.com`
- `utm_source` wird beim ersten Seitenaufruf in `localStorage` gemerkt und überlebt so den
  Domainwechsel zur Kasse (live verifiziert 06.08.2026: `attributes {Herkunft: pinterest}`).
- ⛔ Der kurze Sammel-Link `/cart/<ID>:1,<ID>:1` kann `properties` **nicht** übertragen —
  deshalb gibt es keine Bündel aus verschiedenen Produkten.
- DOM-Vertrag: `[data-cart-add]` = Varianten-ID · `data-cart-farbe` · `data-cart-menge`.
  **Zwei Kaufknöpfe je Seite** (Inhalt + feste Kaufleiste am Handy), beide müssen gepflegt werden.
- `cart.js` hält eine **zweite Preisliste** (`PRODUKTE`-Objekt, Zeile 79–85) mit Name, Preis,
  `alt`-Preis, Bild und URL je Varianten-ID — für Mini-Warenkorb und Zwischensumme.
  Sie rechnet BUNDLE20 selbst nach (`≥ 2 pro Produkt → 20 %`).

---

## 6. FAQ — existiert NUR im alten HTML-Stand

🔴 **Der wichtigste Fund dieser Inventur.** Die Astro-Fassung hat die FAQ-Blöcke **ersatzlos
verloren**. Sie stehen nur noch in `website/*.html` als `<details>`-Blöcke unter der Überschrift
„Häufige Fragen". Kein `FAQPage`-JSON-LD — reine Seiteninhalte.

Beim Löschen von `website/` sind sie **weg**. Wortlaut vollständig gesichert:

### 6.1 Organizer-Tasche (5 Fragen)
| Frage | Antwort |
|---|---|
| Wie groß und schwer ist die Tasche? | 36 × 26 × 14 cm, Volumen ca. 12 Liter, Eigengewicht nur 0,65 kg – groß genug für den Alltag, leicht genug für den ganzen Tag auf der Schulter. |
| Passt sie unter den Flugzeugsitz? | Ja – mit 36 × 26 × 14 cm ist die Tasche als Personal Item bei den meisten Airlines zugelassen und ideal als Zweittasche zum Koffer. |
| Aus welchem Material ist sie? | Robustes, dicht gewebtes Nylon mit stabilen Reißverschlüssen – unempfindlich im Alltag und einfach feucht abwischbar. |
| Riecht die Tasche neu? Und kommt sie zerknittert an? | Ja, gut möglich beides. Die Tasche ist aus beschichtetem Nylon und reist zusammengefaltet in einem Folienbeutel zu dir. Frisch ausgepackt kann sie deshalb nach „neu" riechen und Falten haben. Einen Tag befüllt stehen lassen und offen lüften – dann gibt sich beides. Wir sagen das lieber vorher, als dass du dich beim Öffnen wunderst. |
| Was, wenn sie mir nicht gefällt? | Du hast 14 Tage gesetzliches Widerrufsrecht – Tasche zurück, Geld zurück, ohne Angabe von Gründen. |

### 6.2 Packwürfel-Set (6 Fragen)
| Frage | Antwort |
|---|---|
| Wie viele Teile hat das Set? | ⚠️ **Alt-Antwort ist FALSCH:** „Vier Packwürfel in gestaffelten Größen – vom großen für Oberteile bis zum kleinen für Wäsche und Socken." → korrekt sind **drei Würfel + ein Schuhbeutel**. |
| Wie funktioniert die Kompression? | Jeder Würfel hat einen zweiten Reißverschluss. Ziehst du ihn zu, wird die Luft herausgepresst und der Inhalt flacher – so passt mehr in den Koffer. |
| Passen die in jeden Koffer? | Ja. Durch die gestaffelten Größen lässt sich das Set flexibel packen – für Handgepäck genauso wie für den großen Koffer. |
| Welche Farbe soll ich wählen? | ⚠️ nennt nur Beige und Rosé — inzwischen **4 Farben**. Kern der Antwort bleibt gut: „Die Farbfelder oben zeigen den Ton, den wir am Produktfoto gemessen haben – nicht eine schön gerechnete Wunschfarbe." |
| **Hält der Reißverschluss die Kompression aus?** | **Der Kompressions-Reißverschluss ist das Bauteil, das bei Packwürfeln am ehesten aufgibt – bei jedem Hersteller. Deshalb zwei ehrliche Hinweise statt eines Versprechens: Zieh ihn gleichmäßig zu statt ruckartig, und pack den Würfel nicht bis zum Anschlag voll, bevor du komprimierst. Geht trotzdem etwas kaputt, melde dich – das regeln wir.** |
| Riecht das neu? Und kommt es zerknittert an? | Ja, gut möglich beides. Die Würfel sind aus beschichtetem Gewebe und reisen platzsparend zusammengefaltet in einem Folienbeutel zu dir. Direkt nach dem Auspacken kann es deshalb nach „neu" riechen und Falten haben. Einen Tag ausgebreitet an der Luft liegen lassen – dann ist beides weg. Wir sagen das lieber vorher, als dass du dich beim Öffnen wunderst. |

> 🔑 Die fett markierte Reißverschluss-Antwort ist inhaltlich der stärkste Text im ganzen Bestand:
> Sie benennt die bekannte Schwachstelle offen und gibt zwei Handhabungstipps. Genau der
> „Reißverschluss-Qualität + Ehrlichkeit"-Claim, den `research/creative-strategie.md` als
> **unbesetzten Vertrauens-Claim der Nische** bezeichnet. **Nicht verlieren.**

### 6.3 Kulturbeutel (5 Fragen)
| Frage | Antwort |
|---|---|
| Wo kann ich ihn aufhängen? | Der stabile Metallhaken passt an Tür, Spiegel, Handtuchhaken oder Duschstange – überall dort, wo im Hotelbad oder zu Hause Platz ist. ⚠️ „Metallhaken" ist in `produkte.ts` **nicht** belegt (dort nur „Haken", ungeprüft). |
| Wie viel passt rein? | Genug Kosmetik, Pflege und Rasur für etwa eine Woche unterwegs. Trotzdem faltet der Beutel flach zusammen und nimmt im Koffer kaum Platz. |
| Ist er wirklich wasserabweisend? | Ja. Das Oxford-Gewebe hält Spritzern und Feuchtigkeit im Bad stand und lässt sich einfach feucht abwischen. |
| Welche Farbe soll ich wählen? | ⚠️ nennt nur Grau/Dunkelblau/Schwarz — inzwischen **7 Farben**. |
| Riecht das neu? Und kommt es zerknittert an? | Ja, gut möglich beides. Der Beutel ist aus beschichtetem Oxford-Gewebe und reist flach gefaltet in einem Folienbeutel zu dir. Frisch ausgepackt kann er deshalb nach „neu" riechen und Falten haben. Einen Tag offen aufhängen – dann ist beides weg. Wir sagen das lieber vorher. |

### 6.4 Kabel-Organizer (5 Fragen)
| Frage | Antwort |
|---|---|
| Was passt alles rein? | Ladekabel, Powerbank, Netzteil, Adapter, Kopfhörer, SD-Karten und eine kleine externe Festplatte – alles an seinem festen Platz. |
| Wie groß ist sie? | Kompakt und handlich – passt in die Laptoptasche, den Rucksack oder das Handgepäck. ⚠️ **Keine Maßangabe** — die fehlt im ganzen Bestand. |
| Ist meine Technik geschützt? | Ja. Die Hülle ist innen gepolstert und mit einem stabilen Doppel-Reißverschluss verschlossen, damit nichts drückt oder herausfällt. ⚠️ „gepolstert" steht **nicht** in `produkte.ts`. |
| Welche Farbe soll ich wählen? | Schwarz und Grau sind die zurückhaltenden Klassiker, Blau der ruhige Akzent. … die Farbfelder zeigen den am Produkt gemessenen Ton. ⚠️ Reihenfolge veraltet — Grau steht seit 06.08. zuerst. |
| Riecht das neu? Und kommt es zerknittert an? | Ja, gut möglich beides. Die Tasche ist aus beschichtetem Gewebe und reist flach gepresst in einem Folienbeutel zu dir. Frisch ausgepackt kann sie deshalb nach „neu" riechen und Falten haben. Einen Tag offen liegen lassen – dann ist beides weg. |

### 6.5 Reise-Spender (4 Fragen)
| Frage | Antwort |
|---|---|
| Wie befülle ich die Kammern? | Öffnen, aus deiner großen Flasche einfüllen, zuklappen. Jede Kammer ist einzeln zugänglich – du kannst also auch nur eine nachfüllen, wenn der Rest noch voll ist. ⚠️ „Kammern"/„zuklappen" passt nicht zur korrigierten Bauweise: die **Flaschen werden oben herausgezogen**, nicht aufgeklappt. Muss umgeschrieben werden. |
| **Darf der Spender ins Handgepäck?** | **Im Handgepäck gilt die 100-ml-Regel pro Behältnis plus der wiederverschließbare 1-Liter-Beutel. Ob der befüllte Spender durchgeht, entscheidet die Kontrolle vor Ort – im aufgegebenen Koffer gibt es keine Beschränkung. Dort spielt er seine Stärke ohnehin am besten aus.** |
| Wie reinige ich ihn? | Kammern mit warmem Wasser ausspülen und offen trocknen lassen. Vor einem Wechsel des Inhalts (z. B. von Shampoo zu Lotion) gründlich ausspülen. |
| Für welche Produkte ist er gedacht? | Für flüssige Kosmetik- und Pflegeprodukte wie Shampoo, Duschgel, Conditioner und Lotion. Nicht geeignet für Lebensmittel oder ölbasierte, sehr dünnflüssige Produkte. |

> 🔑 Die Handgepäck-Antwort ist rechtlich vorbildlich: Sie **verspricht nichts**, sondern nennt
> die Regel und wer entscheidet. Genau so muss es bleiben.

> ⛔ **Warnung zum alten HTML:** `website/reise-spender.html` enthält **10×** das Wort
> „auslaufsicher", zusätzlich steht es als Zusagen-Punkt auf `index.html`, `kabel-organizer.html`,
> `kulturbeutel.html`, `organizer-tasche.html`, `packwuerfel.html` und `vakuum-reisebeutel.html`.
> **Nichts davon darf beim Kopieren mitwandern.**

---

## 7. Ist-Stand in Shopify (Live-Abfrage 07.08.2026)

Damit die Migration weiß, was schon da ist — und was dort **falsch** steht.

| Produkt | Handle | Status | Preis / compareAt | taxable | tracked | Optionen | Medien | Alt-Texte |
|---|---|---|---|---|---|---|---|---|
| Organizer-Tasche | `ordna-organizer-tasche-…` | ACTIVE | 44,95 / 54,95 | false ✅ | false ✅ | nur `Title/Default Title` | 7 | **alle leer** |
| Packwürfel-Set | `ordvik-packwurfel-set-4-teilig-kompression-wasserabweisend` | ACTIVE | 32,95 / 34,95 | false ✅ | false ✅ | nur `Title` | 6 | **alle leer** |
| Kabel-Organizer | `ordvik-kabel-organizer-tech-tasche-doppellagig` | ACTIVE | 26,95 / 29,95 | false ✅ | false ✅ | nur `Title` | 6 | **alle leer** |
| Kulturbeutel | `ordvik-kulturbeutel-hangend-**wasserdicht**-mit-haken` | ACTIVE | 24,95 / 29,95 | false ✅ | false ✅ | nur `Title` | 6 | **alle leer** |
| Reise-Spender | `ordvik-reise-spender-4-in-1-**auslaufsicher**-nachfullbar` | ACTIVE | 19,95 / 24,95 | false ✅ | false ✅ | nur `Title` | 6 | **alle leer** |

**Drei Entwurfs-Platzhalter (DRAFT), leer, `taxable: true`:**
`10990891893079` Kompressions-Packwürfel Set (6-teilig) · `10990896218455` Kabel- & Tech-Organizer ·
`10990897791319` Hängender Kulturbeutel — alle „· bald verfügbar".
⚠️ Ihre Preise (32,95 / 26,95 / **27,95**) weichen teils ab, und `taxable:true` verstößt gegen die Firmenregel.

**SEO-Metafelder** sind gesetzt (`global.title_tag`, `global.description_tag`).
Kulturbeutel und Reise-Spender haben zusätzlich `mc-facebook.google_product_category = 108`.

### 🔴 Rote Befunde im Shopify-Ist-Stand — vor dem Umzug zu korrigieren

| Nr. | Produkt | Befund |
|---|---|---|
| 1 | Reise-Spender | **Produkttitel, SEO-Titel, SEO-Beschreibung, Handle und Beschreibungstext behaupten „auslaufsicher"** — laut Vorgabe verboten. Zusätzlich „4 Kammern" statt 4 Druckflaschen, „Auslaufsicher verschlossen – auch im Handgepäck". |
| 2 | Kulturbeutel | **Handle enthält `wasserdicht`** (`ordvik-kulturbeutel-hangend-wasserdicht-mit-haken`) — nur „wasserabweisend" ist belegt. |
| 3 | Packwürfel | Beschreibung sagt **„Vier Kompressions-Packwürfel"** und **„Netz-Oberseite für Übersicht"** — beides widerlegt. Auch der SEO-Text: „Vier Packwürfel teilen den Koffer …". |
| 4 | Kabel-Organizer | Beschreibung sagt **„gepolsterte Doppellage-Hülle"** / „Gepolstert und robust" — in `produkte.ts` nicht belegt. |
| 5 | Organizer-Tasche | Handle beginnt mit **`ordna-`** (alter Markenname). Beschreibung enthält viele ungeprüfte Werte (12 Liter Volumen, Riemen abnehmbar, „Personal Item zugelassen") **ohne jede Lieferantenangabe-Kennzeichnung**. Farbe steht dort als „Schwarz" — Creme fehlt. |
| 6 | alle | **Kein einziger Alt-Text an den Medien.** Die guten Alt-Texte existieren nur in `produkte.ts`. |
| 7 | alle | **Kein GPSR-Block** in irgendeiner Beschreibung. |
| 8 | alle | Farben existieren in Shopify **gar nicht** — jedes Produkt hat nur `Default Title`. |
| 9 | alle | `compareAtPrice` gesetzt, **ohne Ablaufmechanik** zum 31.08.2026. |
| 10 | Drafts | `taxable: true` bei den drei Platzhaltern. |

### 7.1 Nachtrag — zweite Live-Abfrage 07.08.2026, ca. 19:10 Uhr

🔴 **Der Store wurde HEUTE um 19:06–19:07 Uhr geändert** (`updatedAt` aller fünf Produkte).
Die Tabelle oben und mehrere rote Befunde sind damit **überholt**. Neuer Ist-Stand:

| Produkt | Handle (neu) | Titel (neu) | Varianten |
|---|---|---|---|
| Organizer-Tasche | `organizer-tasche` | Ordvik Organizer-Tasche – 15 Fächer & gepolstertes Laptopfach (bis 14 Zoll) | **2**: Schwarz `54012517089623` · Creme `54287845196119` |
| Packwürfel-Set | `packwuerfel` | Ordvik Packwürfel-Set – 4-teilig, Kompression, wasserabweisend | **4**: Beige `54019063710039` · Rosé `54287846441303` · Grau `54287846474071` · Mint `54287846506839` |
| Kabel-Organizer | `kabel-organizer` | Ordvik Kabel-Organizer – Tech-Tasche, doppellagig | **3**: Grau `54019075735895` · Schwarz `54287846539607` · Blau `54287846572375` |
| Kulturbeutel | `kulturbeutel` | Ordvik Kulturbeutel – hängend, **wasserabweisend**, mit Haken | **7**: Dunkelblau `54019084714327` · Grau `54287846605143` · Schwarz `54287846637911` · Weinrot `54287846670679` · Blau `54287846703447` · *(Lila, Beige — IDs in der Abfrage nicht mit ausgegeben)* |
| Reise-Spender | `reise-spender` | Ordvik Reise-Spender 4-in-1 – **vier nachfüllbare Druckflaschen** | **2**: Grün `54111718015319` · Weiß `54287846801751` |

**Was sich damit erledigt hat:**
- ✅ Handles = Astro-Slugs (`ordvik.de/products/kulturbeutel` statt `…-wasserdicht-…`). Befunde 2 und 5 (Handle-Teil) erledigt; Weiterleitungsplanung in § 10 wird dadurch einfacher.
- ✅ **Farben sind jetzt ECHTE Shopify-Varianten** — das `[OFFEN: wie die Farbwahl in Shopify abgebildet wird]` aus `CLAUDE.md` ist im Store beantwortet. Befund 8 erledigt.
- ✅ Die alten Varianten-IDs blieben erhalten und sind jeweils die **erste Farbe** (= Hauptbild-Farbe). Alte Permalinks `…/cart/<ID>:1` verkaufen also weiterhin die vorbelegte Farbe.
- ✅ Titel Reise-Spender („Druckflaschen") und Kulturbeutel („wasserabweisend") korrigiert.

**Was BLEIBT (aus der Abfrage belegt, Beschreibungen nur als Anfang sichtbar):**
- 🔴 Reise-Spender-Beschreibung sagt weiterhin **„auslaufsicheren Behälter"** — verboten (Befund 1 teilweise offen).
- 🔴 Packwürfel-Beschreibung sagt weiterhin **„Vier Kompressions-Packwürfel"** — falsch, es sind drei + Schuhbeutel (Befund 3 offen).
- 🔴 Kabel-Organizer-Beschreibung sagt weiterhin **„gepolsterte Doppellage-Hülle"** — unbelegt (Befund 4 offen).
- ⚠️ Befunde 6 (Alt-Texte), 7 (GPSR-Block), 9 (compareAtPrice ohne Ablauf) in dieser Abfrage nicht prüfbar — als offen behandeln, bis gegengeprüft.
- ⚠️ Die neuen Farb-Varianten zeigen `inventoryQuantity: 0` (nur die jeweils erste Farbe hat 20). `[OFFEN: prüfen, ob die neuen Varianten `tracked:false` haben — sonst sind alle neuen Farben still „ausverkauft", genau die bekannte Falle]`
- ⚠️ SKUs aller Varianten sind `null` — Modellcode-Regel (`[KÜRZEL]-[Typ][Nr.]`) ist nicht umgesetzt.

---

## 8. Was in Shopify KEINE natürliche Entsprechung hat

Das ist der Kern des Auftrags. Sortiert nach Schwere.

### 8.1 Rechtlich oder für den Kaufweg zwingend

| Inhalt | Warum kritisch | Was Shopify von Haus aus bietet |
|---|---|---|
| **GPSR-Herstellerblock je Produkt** | seit 19.02.2026 bußgeldbewehrt, bis 10.000 €/Verstoß; Ordvik ist Hersteller | **nichts Automatisches.** Nur: in jede Beschreibung kopieren, oder Metafelder + Theme-Block. Beim Kopieren kann er fehlen — genau die Fehlerklasse, die die Komponente abgeschafft hatte |
| **Automatischer Streichpreis-Ablauf am 31.08.2026** | § 11 PAngV; ein stehen gebliebener Streichpreis ist ein Fake-Rabatt | `compareAtPrice` **läuft nie ab**. Nur manuell oder per geplanter Aufgabe |
| **Omnibus-Hinweis** („Streichpreis: niedrigster Gesamtpreis der letzten 30 Tage") | § 11 PAngV | kein Feld. Muss in Beschreibung/Theme |
| **Preis-Hinweis unmittelbar am Preis** („Endpreis · Versand kostenlos") | § 6 PAngV — muss **am** Preis stehen, nicht weiter unten | Themes zeigen meist „inkl. MwSt." — **das ist bei § 19 UStG falsch und muss raus** |
| **`geprueft: false` → Etikett „Lieferantenangabe"** | GPSR-Haftung; unterscheidet Wissen von Lieferantenbehauptung | **gibt es nicht.** Kein Feld, kein Konzept. Nur als Metafeld + Theme-Logik nachbaubar |
| **Farbwahl als `properties[Farbe]`** | ohne sie kommt die Bestellung ohne Farbe beim Lieferanten an | ✅ **seit 07.08.2026 abends gelöst:** echte Varianten sind angelegt (§ 7.1). Die alten IDs blieben als erste Farbe erhalten; nur die NEUEN Farben haben neue IDs |
| **`attributes[Herkunft]` aus `utm_source`** | einzige Verbindung Kanal → Bestellung | im Shopify-Theme über Cart-Attribute machbar, aber **nicht** von selbst da |
| **Kein `aggregateRating`** (bewusste Leerstelle) | § 5 UWG | Bewertungs-Apps setzen so etwas gern automatisch — aktiv verhindern |
| **`bestellbar:false` = strukturell kein Kaufknopf und keine Varianten-ID** | verhindert den Fehler „Kunde kauft stillschweigend ein anderes Produkt" | Shopify: `DRAFT` erfüllt das, aber **die drei bestehenden Drafts tragen bereits Preise und IDs** |

### 8.2 Verkaufswirksam, aber ohne Entsprechung

| Inhalt | Shopify-Entsprechung |
|---|---|
| **Mengenstaffel-Bedienelement** (Stufen mit Hinweistext, Ersparnis-Abzeichen, Stückpreis, empfohlene Stufe) | **keine.** Shopify hat Mengenrabatte (Funktion/Code), aber **keine gerechnete Staffelanzeige**. Die Stufentexte („Einer bleibt im Bad, einer im Koffer") sind reiner Text ohne Feld |
| **Staffel-Fußtext** („wird an der Kasse automatisch abgezogen, auch bei verschiedenen Farben") | kein Feld |
| **Countdown auf ein echtes Datum**, der sich bei Ablauf selbst entfernt | nur per App — und Apps machen genau das, was hier verboten ist (Neustart bei 0) |
| **Lieferdatum-Rechner** (10–15 Werktage, Sa/So ausgenommen, im Browser nachgerechnet) | kein Standardfeld; App oder Theme-Code |
| **Aktionsband mit gerechnetem „Bis zu 20 %"** | Theme-Ankündigungsleiste — Wert muss **von Hand** gepflegt werden und veraltet damit |
| **Problemsatz** als eigenes Feld vor der Beschreibung | kein Feld — geht in die Beschreibung oder ein Metafeld |
| **Merkmale-Liste** als strukturiertes Feld | kein Feld — Beschreibung oder Metafeld |
| **Sparabzeichen `−20 % / 10 € gespart` auf der Kachel** | Themes zeigen meist nur Prozent, nicht den Euro-Betrag |
| **Zweitbild-Überblendung beim Überfahren der Kachel** | viele Themes können das (Hover-Bild) — Reihenfolge muss stimmen |
| **Alt-Texte** (fein ausformuliert, teils Szenenbeschreibungen) | Shopify **kann** Alt-Texte je Bild — sie sind heute nur **alle leer** |
| **Produktvideo mit Klick-zum-Laden und doppeltem Rückfall** | Shopify-Medien können Video — der Performance-Vertrag (2,9 MB erst bei Klick) entfällt |
| **Pinterest-Merkknopf ohne Fremdskript** | Themes binden meist Pinterests Skript ein → **einwilligungspflichtig** nach § 25 TDDDG |
| **Rich-Pin-Meta** (`product:price:*`) | Shopify-Themes setzen `og:type=product` in der Regel selbst — **prüfen, nicht annehmen** |
| **Ratgeber-Verweis je Produkt** | Shopify-Blog + manuelle Verlinkung in der Beschreibung |
| **FAQ-Blöcke** (§ 6) | kein Feld — Beschreibung, Metafeld oder App |
| **Feste Kaufleiste am Handy** (Preis + Kaufknopf immer sichtbar) | themeabhängig; war hier ein gemessener Conversion-Fund (Kaufknopf lag bei y=1505) |

### 8.3 Rein intern — darf NICHT nach Shopify

`ekNetto`, `ekStaffel`, `deckungsbeitrag()`, `ZOLL_JE_SENDUNG`, `GEBUEHR_*`.
Diese Werte stehen in `produkte.ts` und sind Einkaufspreise. **Nie in ein Produktfeld, nie in ein
Metafeld mit Storefront-Zugriff.** Sichern nach `_Doku\unit-economics.md`, dann verschwinden lassen.

---

## 9. Bilder-Inventar

96 Dateien in `web/public/img/`, dazu 15 fertige Pinterest-Bilder in `web/public/pin/`.

**Für jedes Produktbild existieren bis zu drei Größen:** `<name>.webp` (800), `-600.webp`, `-400.webp`.
Beim Umzug zu Shopify sind **nur die 800er-Originale** nötig — Shopify skaliert selbst.

**Referenziert in `produkte.ts` (das sind die, die gebraucht werden):** 31 Bilder + 1 Video + 1 Poster.

**Farbbilder ohne `-400`-Variante** (aus Toms WhatsApp-Katalog, nur ~500 px, auf Creme freigestellt):
`organizer-tasche-creme` · `packwuerfel-grau` · `kulturbeutel-beige` · `kulturbeutel-blau` ·
`kulturbeutel-lila` · `kulturbeutel-weinrot`.
⬜ Originalauflösung bei Tom anfordern — steht schon in `CLAUDE.md` offen.

**Vorhanden, aber nirgends verwendet:** `kabel-organizer-4`, `kabel-organizer-5`,
`kabel-organizer-grau`, `kulturbeutel-dunkelblau` (die geschlossene Variante),
`reise-spender-6`, `11-flaschenkopf-nahaufnahme.jpg`, `hero-ordnung*`, `story*`, `hero-m`.
→ Vor dem Löschen sichten: `11-flaschenkopf-nahaufnahme.jpg` ist vermutlich ein **Beleg** für die
Druckflaschen-Korrektur und gehört zu den Referenzen, nicht in den Papierkorb.

**Pinterest-Pins** (`public/pin/`, 15 Stück, 1000×1500): 01 Koffer gepackt · 02 Kompressions-Beweis ·
03 Set 4-teilig · 04 Farben Mint · 05 Kulturbeutel Bad · 06 Kulturbeutel offen · 07 Spender Bad ·
08 Spender 4 Flaschen · 09 Tasche Schreibtisch · 10 Tasche Fächer · 11 Kabel Rucksack ·
12 Kabel innen · 13 Checkliste · 14 100-ml-Regel · 15 Packwürfel ehrlich.
Sie zeigen auf `ordvik.de/<slug>` — **die Ziel-URLs müssen nach dem Umzug weiterleiten.**

---

## 10. Weiterleitungen, die produktbezogen sind

Aus `web/public/_redirects` (Drag&Drop-Fassung; `netlify.toml` muss identisch sein):

```
/organizer-tasche.html      /organizer-tasche      301!
/packwuerfel.html           /packwuerfel           301!
/kulturbeutel.html          /kulturbeutel          301!
/kabel-organizer.html       /kabel-organizer       301!
/reise-spender.html         /reise-spender         301!
/vakuum-reisebeutel.html    /vakuum-reisebeutel    301!
/faltbare-reisetasche.html  /                      301!
/bordtasche.html            /                      301!
/vakuum-koffer.html         /                      301!
```

⚠️ Beim Wechsel auf Shopify entsteht eine **zweite** Weiterleitungsebene:
`ordvik.de/kulturbeutel` → `ordvik.de/products/<neuer-handle>`.
Das betrifft alle Pinterest-Pins, alle Google-Treffer und den YouTube-Kanal-Link
(`https://ordvik.de/?utm_source=youtube`).

---

## 11. Offene Punkte

- `[OFFEN: Shopify-Produkttexte nennen teils noch alte Farben]` — steht schon in `CLAUDE.md`, ist durch § 7 jetzt belegt.
- `[OFFEN: Kabel-Organizer hat keine Maß-, Gewichts- und Materialangaben]` — weder in `produkte.ts` noch im alten HTML noch in Shopify.
- `[OFFEN: Toms schriftliche Bestätigung, dass er jede gelistete Farbe liefert]` — 4 Packwürfel-, 7 Kulturbeutel-, 2 Organizer-Farben sind aus dem Katalog übernommen, nicht bestellt.
- `[OFFEN: Volumen der Organizer-Tasche „ca. 12 Liter"]` — steht in Shopify und im alten FAQ, aber **nicht** in `produkte.ts`. Herkunft unbelegt.
- `[OFFEN: Kulturbeutel-„Metallhaken"]` — nur im alten FAQ; `produkte.ts` sagt nur „Haken", ungeprüft.
- `[OFFEN: Preis des Draft-Platzhalters „Hängender Kulturbeutel" ist 27,95 €]` — passt zu keinem aktuellen Wert.
- `[OFFEN: ob ein Shopify-Theme die feste Kaufleiste mitbringt]` — war hier ein gemessener Fund, nicht nur Kosmetik.
