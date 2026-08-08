# LOG — KELNORA *(vormals NORDWOLKE, davor Mysvik)*

*Nur Vergangenheit. Neueste oben. Jahresweise rotieren.*

## 2026-08-07 — Klaviyo und Netlify gekündigt, beide Konten gelöscht

Der Inhaber hat **Klaviyo und Netlify gekündigt und beide Konten gelöscht** — die Dienste
existieren nicht mehr. Damit gibt es kein Hosting-Ziel und keinen Deploy mehr; die
selbstgebauten Websites sind aufgegeben, **Shopify ist das Frontend**. Für Kelnora heißt das:
`website/` (16 HTML-Seiten) kann nirgends mehr veröffentlicht werden — es war nie live — und
der frühere Plan „Klaviyo-Liste mit Double-Opt-In" ist gegenstandslos.
`[OFFEN: ob Kelnora einen Newsletter bekommt — Shopify hat eine eigene E-Mail-Funktion, ob sie
eingerichtet wird, ist nicht entschieden]`
*Die Einträge darunter bleiben unverändert stehen; wo dort Netlify oder Klaviyo vorkommen,
beschreiben sie den damaligen Stand.*

## 2026-08-03 (abends) — Warenkorb, Umbenennung fertig, Einkaufspreise erstmals belegt

Drei Dinge, jedes mit einem Fund, der sonst live gegangen wäre.

**1. `cart.js` von Ordvik portiert.** Der Skill sagt, dort sitze das meiste Lehrgeld — er hatte
recht. Vier Produktseiten verlinkten direkt auf `/cart/add?…` — **ohne vorheriges `/cart/clear`**.
`/cart/add` legt dazu, es ersetzt nicht, und der Shopify-Korb überlebt im Cookie: Zweimal
antippen hieß den Artikel doppelt im Checkout. Bei Ordvik war das live reproduziert worden
(69,90 € statt 34,95 €) — hier wäre derselbe Fehler ein zweites Mal in Betrieb gegangen.
Verallgemeinern musste ich Ordviks Fassung an einer Stelle: Sie kennt nur `properties[Farbe]`,
Kelnora braucht **`Größe` ODER `Farbe` je Produkt**, und beim Hoodie gar keine Eigenschaft
(echte Varianten). Der Feldname steht deshalb jetzt in `PRODUKTE`.
Kassen-Kette mit gemischtem Korb geprüft: `/cart/clear` → 2× `/cart/add` → `/checkout`, der
Umlaut in „Größe" korrekt dreifach kodiert, Rabatt und Beschriftung stimmen.

**2. Die `<picture>`-Falle war auf allen fünf Produktseiten aktiv.** Der Klick auf ein
Vorschaubild setzte nur `img.src`. Die `<source>` hat Vorrang — **sichtbar passierte nichts.**
Tückisch, weil der Code korrekt aussieht und das JPEG-Fallback richtig gesetzt wird; nur zeigt
der Browser es nie, solange er WebP kann. Genau davor warnt der Skill, und genau deshalb gibt es
`hauptbildSetzen()`.

**3. Auf sechs Rechtstextseiten stand Ordviks Cloudflare-Beacon** — mitsamt Ordviks Token
`b61f225d…`. Kelnoras Aufrufe wären in Ordviks Statistik gelandet, und es war der letzte externe
Host der Seite. Mitgekommen beim Kopieren der Rechtstexte, niemandem aufgefallen.
➡️ In den Skill `website-bauen` eingetragen.

**4. Einkaufspreise erstmals am Listing geprüft** — alle fünf, keiner war je verifiziert.
🔴 **Der Blanket Hoodie trägt zum regulären Lieferantenpreis nicht.** 34,58 € EK gegen 44,95 € VK
ergibt **−0,03 € Deckungsbeitrag**; das Duo liegt bei −0,33 €. Der dokumentierte EK von 16,89 €
war der **Aktions**preis — und vier von fünf Listings zeigen den „halbe Preis"-Anker, drei
Aktionen enden am 07.08. Ausgerechnet das Aushängeschild der Marke ist das einzige Produkt, das
ohne Preis- oder Lieferantenentscheidung nicht funktioniert.
Die Unit Economics sind neu gerechnet, **jetzt inklusive Reverse Charge** — der fehlte bisher und
machte jede Zahl um 19 % zu optimistisch. Empfehlung als Startprodukt: **Cloud-Hausschuhe**
(BE-ROAS 2,05 / 2,64, als Duo 1,77).

**5. Und ein Fund, der Retouren gekostet hätte:** Der Hausschuh-Hersteller ordnet dem Label
„36-37" die Größe **EU 34** zu — die Seite behauptete „für EU 36–37" und riet zusätzlich, im
Zweifel die *kleinere* Zahl zu nehmen. Bei Schuhen ist die Größe der Hauptretourengrund. Alle
Größenangaben auf `[OFFEN]` gesetzt, bis am Muster nachgemessen ist.

**6. Umbenennung abgeschlossen** — `10_marke.md`, `20_produkte.md`, `30_shop.md`, `50_recht.md`,
`00_FAKTEN.md`, `CLAUDE.md`. Gezielt, nicht per Massenersetzung: „aus der Mysvik-Zeit", der
Shopify-Anzeigename NORDWOLKE und die Namensprüfungs-Historie sind stehen geblieben.
⚠️ Eine Stelle hätte eine Massenersetzung ohnehin übersehen: In `10_marke.md` stand die Wortmarke
gesperrt als `M y s v i k` — mit Leerzeichen zwischen jedem Buchstaben.

**7. Danach zwei Richtungsentscheidungen des Inhabers, beide mit Folgen für die Zahlen.**

**KELNORA läuft rein organisch** — kein Meta, kein Google. Damit fallen BE-ROAS, CPA und der
Reverse Charge auf Werbung ersatzlos weg; es zählt nur noch der Gewinn je Bestellung. Die
Fixkosten sinken ab 15.10. von 214,50 € auf **36,00 €**, der Break-even von 7–25 auf **1–5
Bestellungen**. Zwei Produkte werden dadurch besser: Die Thermo-Leggings galten als „einzeln
nicht bewerbbar" (7,25 € CPA), organisch sind 8,63 € einfach Gewinn — und der Satin-Pyjama
steigt über sie, weil nicht mehr Effizienz zählt, sondern der absolute Betrag.
⚠️ Der Blanket Hoodie bleibt tot. Das hängt an keinem Kanal.
Beim Nachrechnen fiel auf, dass auch die Begründung des Mengenrabatts nicht mehr trägt: Gegen
zwei getrennte Bestellungen kostet das Duo **0,26 €** — der 10-€-Rabatt frisst die gesparten
9,55 € Versand/Zoll/Grundgebühr fast genau auf. Er bleibt trotzdem richtig, aber als
**Kaufanreiz**, nicht als Margengewinn. Und er darf nicht erhöht werden: Bei 12 € läge das Duo
bereits im Minus.
🟢 Nebeneffekt: Ohne Werbung braucht Kelnora keinen Meta-Pixel — und der Platzhalter war der
einzige Deploy-Blocker.

**Und: Die Seite ist auf Kaufweg optimiert.** Der teuerste Fund war gemessen, nicht vermutet:
Zwischen Hero und erster kaufbarer Kachel lagen **1402 px**, davon 1040 px Statement-Sektion
„Die Idee". Genau das Muster, das der Skill verbietet — Marken-Statements gehören **hinter** das
Raster, wo sie den Preis begründen. Jetzt sind es **362 px**.
Der zweite Fund: Der Kaufknopf war bis zur Größenwahl ausgegraut und hieß „Bitte Größe wählen".
Grau plus Bedingung liest sich wie *nicht verfügbar* — in der festen Kaufleiste am Handy ist das
das Erste, was man sieht. Jetzt heißt er immer „In den Warenkorb", und wer ohne Auswahl tippt,
wird zum Picker **geführt** statt abgewiesen.
Dritter Fund: `blanket-hoodie.html` verwies unter „Passt dazu" auf **drei** Produkte, die niemand
kaufen kann. Die wichtigste Seite des Shops verkaufte ausschließlich in Sackgassen weiter.

`deploy.ps1` meldet weiterhin STOPP, einziger Grund: der Pixel-Platzhalter — der jetzt nur noch
aufgeräumt werden muss.

---

## 2026-08-03 — Technik-Grundausstattung nachgezogen

Nach den Bildern die Dinge, die eine Seite braucht, um überhaupt gefunden und geteilt zu werden.
Alles gegengeprüft, keine Mojibake.

| Was | vorher | nachher |
|---|---|---|
| `<picture>` mit WebP-Fallback | 0 | **60 Blöcke** — die 27 WebP-Dateien werden jetzt tatsächlich genutzt, ~30 % je Bild |
| `og:image` | **relativ** (`img/…`) | **absolut** (`https://kelnora.de/img/…`), 6 Seiten |
| `canonical` + `og:url` | nur auf den 6 Rechtsseiten | **alle 15 Inhaltsseiten** |
| `favicon.svg` | fehlte | angelegt + auf **allen 16 Seiten** verlinkt |
| `sitemap.xml` | fehlte | 15 URLs, endungslos, in `robots.txt` verlinkt |

### 🔴 Der Fund mit der größten Wirkung: og:image war relativ
`<meta property="og:image" content="img/index-1.jpg">` — **relative Pfade kann kein
Social-Crawler auflösen.** Beim Teilen per WhatsApp oder Facebook wäre **kein Vorschaubild**
erschienen. Das fällt beim Ansehen der Seite nie auf, weil es nur beim Teilen sichtbar wird.

### Weitere Funde
- **Die 9 ursprünglichen Kelnora-Seiten hatten kein `canonical` und kein `og:url`.** Nur die aus
  Ordvik kopierten Rechtsseiten hatten sie. Ohne canonical entscheidet Google selbst, welche
  URL-Variante zählt.
- **Kein einziges Favicon** war verlinkt, auf keiner Seite.
- **Eigener Fehler beim Anlegen der Sitemap:** Namespace als `www.sitemap.org` geschrieben,
  richtig ist `www.sitemaps.org` (Plural). Sofort korrigiert — ein falscher Namespace macht die
  Sitemap für Google unlesbar, ohne dass eine Fehlermeldung erscheint.

### ⚖️ Textilkennzeichnung: 7 Materialangaben entfernt

Die Datentabellen nannten: `100 % Polyester-Fleece` · `weicher Baumwoll-/Polyester-Plüsch` ·
`weiches Chenille-Polyester` · `weicher Polyester-Mix` · `Korallfleece (Plüsch)` ·
`Polyester im Satin-Look` · `Polyester / Elasthan`.

**Sechs von sieben nennen keine Prozentangabe**, und „Korallfleece", „Plüsch", „Satin" und
„Chenille" sind **keine Faserbezeichnungen** nach Anhang I VO (EU) 1007/2011, sondern Waren- oder
Webartbezeichnungen. Keine der sieben ist vom Hersteller bestätigt.

➡️ Alle sieben ersetzt durch
`[OFFEN: Faserzusammensetzung in % — vom Hersteller schriftlich bestätigen]`.
Damit ist die Stelle sichtbar, auffindbar über die `[OFFEN`-Suche, und die Seite kann nicht
unbemerkt mit einer falschen Angabe live gehen.

✅ **Die beschreibende Sprache bleibt** — „Teddy-gefüttert", „Satin-Look", „doppelseitig
gebürstet", „dick und weich". Das beschreibt Aussehen und Haptik und ist zulässig; verboten ist
die unbelegte **Faserangabe**, nicht das Adjektiv.

### ⬜ Bewusst NICHT gemacht: `cart.js`

Der Warenkorb ist der letzte große Baustein — und ich habe ihn absichtlich nicht portiert.
**Grund:** Der Store `pnucva-jn` ist **passwortgeschützt**, die Kassenkette lässt sich also nicht
live durchklicken. Genau dort sitzt laut Doku das meiste Lehrgeld: `/cart/clear` zuerst,
Kodierungsebenen in `kasseUrl()`, `properties[Farbe]`, Rabatt pro Produkt statt pro Position.
Einen Warenkorb einzubauen, den man nicht testen kann, ist die Sorte Arbeit, die später als
stiller Fehler zurückkommt.
➡️ **Reihenfolge: erst Passwortschutz aus (nach Gate 2), dann `cart.js`, dann Kaufweg testen.**

### Stand
`deploy.ps1 -Marke Kelnora` → **STOPP**, weiterhin nur wegen des Pixel-Platzhalters.
Das ist der letzte technische Blocker, den ich nicht selbst lösen kann.

## 2026-08-03 — Alle Bilder lokal, Google und AliExpress raus

**75 Bildverweise auf `ae01.alicdn.com` und 3 auf `images.pexels.com` sind ersetzt.** Die Seite
lädt jetzt kein einziges Bild mehr von einem fremden Server.

| | vorher | nachher |
|---|---|---|
| Externe Bild-Hosts | alicdn (75 Verweise) + pexels (3) | **0** |
| Lokale Bilder | **0** | 27 JPEG + 27 WebP |
| Handy-Hero | 416 KB | **150 KB** |

### Was dabei aufgefallen ist

🔴 **alicdn liefert WebP-Dateien mit `.jpg`-Endung.** Alle 25 heruntergeladenen Dateien waren
laut `file` „RIFF … WebP image", hießen aber `.jpg`. Ungeprüft ausgeliefert wäre das ein Dateityp,
der nicht zum Content-Type passt — je nach Browser und Server ein kaputtes Bild.
➡️ **Nach jedem Download den echten Dateityp prüfen, nicht der Endung glauben.** Konvertiert mit
ImageMagick in echte JPEGs, dazu saubere WebP-Fassungen.

🟡 **Das Hero steckte inline im HTML** (`style="background-image:url(...)"`). Damit ist keine
Handy-Fassung möglich — genau der Grund, aus dem Ordviks `brand.css` einen Kommentar dazu hat.
Verschoben nach `.hero-img .bg` in `brand.css`, plus `@media(max-width:900px)` mit `hero-m`.
**Ergebnis: Das Handy lädt 150 KB statt 416 KB.**

🟢 **Fehlalarm Cloudflare.** `static.cloudflareinsights.com` tauchte 6× auf — es ist aber nur
**Text in der Datenschutzerklärung**, kein geladenes Skript.
⚠️ Daraus folgt allerdings ein echter Punkt: Die aus Ordvik übernommene Datenschutzerklärung
**beschreibt Dienste** (Cloudflare Analytics, Klaviyo, Meta-Pixel). `[OFFEN: prüfen, dass die
beschriebenen Dienste zu Kelnoras tatsächlichem Stack passen — sonst beschreibt der Rechtstext
etwas, das es nicht gibt]`

### Bildbenennung
Jedes Bild heißt nach der Seite, auf der es zuerst vorkommt: `index-1…6`, `blanket-hoodie-1…3`,
`hausschuhe-1…4`, `thermo-leggings-1…4`, `pluesch-pyjama-1…4`, `satin-pyjama-1…4`, dazu `hero`,
`hero-m`, `story`. Mehrfach genutzte Bilder behalten **einen** Namen — 25 Dateien für 75 Verweise.

### Stand
`deploy.ps1 -Marke Kelnora` meldet weiterhin **STOPP**, jetzt nur noch wegen des
**Pixel-Platzhalters** in `consent.js`. Die alicdn-Warnung ist weg.
Gegengeprüft: 0 externe Bild-Hosts, alle 75 Verweise zeigen auf existierende Dateien,
keine Mojibake.

## 2026-08-03 — Website auf Kelnora umgebaut, Rechtstexte erstmals lokal

Erster Einsatz des neuen Skills **`website-bauen`**. Ergebnis vorweg: Der Skill hat getragen, aber
die Ausgangslage war eine andere als angenommen — **die Seite war keine fertige Website, der nur
ein Name fehlte.** Es fehlte die Hälfte.

### Was der Bestandsvergleich gegen Ordvik ergab

| | Ordvik | Kelnora vorher |
|---|---|---|
| Rechtstext-Seiten | 6 lokal | **0** — alle sechs Fußzeilen-Links zeigten auf `pnucva-jn.myshopify.com/policies/…` |
| `cart.js` (Warenkorb) | ja | **fehlte ganz** |
| Bilder | lokal, WebP | **59 alicdn-Hotlinks, 0 lokal** |
| Schriften | lokal | **Google Fonts per CDN** |
| `favicon`, `sitemap.xml`, `newsletter.js`, `404.html` | ja | fehlten |
| Hero-Höhe | 82svh | 100svh |

🔴 **Der schwerwiegendste Fund: Alle Rechtstexte lagen hinter dem Passwortschutz.** Die sechs
Links zeigten auf die Shopify-Richtlinien von `pnucva-jn` — und dieser Store ist passwortgeschützt.
Impressum, AGB und Widerruf waren für Besucher also **nicht erreichbar**. § 5 DDG verlangt
„leicht erkennbar, unmittelbar erreichbar und ständig verfügbar" — hinter einer Passwortwand ist
keines davon erfüllt. Zusätzlich verlinkte der **Consent-Banner** seine Datenschutzerklärung
dorthin: Die nach Art. 13 DSGVO und § 25 TDDDG **vor** der Einwilligung geschuldete Information
lief ins Leere.

🔴 **Zweiter Fund: Google Fonts per CDN eingebunden** (`fonts.googleapis.com`, `fonts.gstatic.com`)
— und zwar **vor** jeder Einwilligung. Das ist der Fall, den das LG München 2022 entschieden hat.

### Was gemacht wurde

1. **Umbenannt:** 101× Mysvik → Kelnora in allen HTML, CSS und JS. Umlaute gegengeprüft, 0 Mojibake.
2. **Rechtstexte lokal:** `impressum` · `agb` · `widerruf` · `versand` · `kontakt` · `datenschutz`
   · `404` aus Ordvik übernommen und angepasst (Marke, Domain, Store-Handle, E-Mail, Fußzeile).
   Ordviks Datenschutzerklärung nennt Meta-Pixel, Klaviyo und Cloudflare **namentlich** — genau
   das, was der Rechtstext-Master als Grund nennt, warum Shopifys Automatik hier nicht mehr reicht.
   Firmenbezeichnung jetzt korrekt: **Benjamin Nino Zänker · Kelnora (Einzelunternehmen)**.
3. **Fußzeilen-Links auf die lokalen Seiten** umgestellt — über alle 15 Seiten.
   **Gegengeprüft: 0 tote interne Links.**
4. **Google Fonts entfernt.** Figtree und Newsreader liegen jetzt lokal in `fonts/`.
   ⚠️ **Design-Entscheidung dabei:** Kelnora nutzte **Cormorant Garamond**, die es lokal nicht gibt.
   Ersetzt durch **Newsreader** (lokal vorhanden). Das ist ein sichtbarer Wechsel der Serifenschrift.
   Wer Cormorant behalten will, legt die `woff2` in `fonts/` und ändert zwei Zeilen in `brand.css` —
   **aber nicht wieder per Google-CDN.**
5. **`consent.js`:** Datenschutz-Link auf die lokale Seite, Pixel auf **Platzhalter** gesetzt.
   Der alte Wert war Mysviks Pixel `1266409428757505` aus dem fremden Portfolio — dieselbe Falle,
   die Ordvik wochenlang gekostet hat. Der Platzhalter wird von `consent.js` abgefangen und lädt nie.
6. **Hero 100svh → 82svh**, tote Verweise auf `cart.js` und `newsletter.js` entfernt,
   `robots.txt` und `_headers` übernommen und angepasst.

### ⛔ Was fehlt — die Seite ist NICHT launchfähig

`deploy.ps1 -Marke Kelnora` meldet **STOPP** wegen des Pixel-Platzhalters. Das ist richtig: So kann
die Seite nicht versehentlich ohne Datensatz live gehen.

| Offen | Warum es blockiert |
|---|---|
| **141 unbestätigte Materialangaben** | Textilkennzeichnung. Faserzusammensetzung in Prozent vom Supplier, sonst müssen die Angaben raus |
| **59 alicdn-Hotlinks, 0 lokale Bilder** | vom Lieferanten abschaltbar, langsam, und jeder Besucher verbindet sich nach China |
| **kein `cart.js`** | kein Warenkorb, kein sichtbarer Rabatt. Produktseiten nutzen Direktlinks `/cart/<VAR>:1` |
| **kein Meta-Datensatz für Kelnora** | eigener Pixel je Marke, nie der einer anderen |
| **keine Domain** | `kelnora.de` ist frei, aber nicht gekauft |
| kein `favicon.svg`, keine `sitemap.xml` | Ordviks Favicon trägt Ordviks Bildmarke — nicht übernehmbar |

Backup vor dem Umbau: `_backup_website_vor-kelnora-umbau_2026-08-03` (11 Dateien).

### Was der Skill-Test gezeigt hat

Der Skill beschreibt den Neubau einer Marke aus dem Ordvik-Muster. **Hier lag ein Umbau vor**, und
dafür fehlte ihm ein Abschnitt: „Bestandsvergleich zuerst". Ohne den hätte ich die Rechtstext-Lücke
und die Google-Fonts-Einbindung nicht gefunden — beides stand in keiner Datei als offener Punkt.
➡️ **In den Skill nachgetragen.**

## 2026-08-02 — ✅ Gate 0 bestanden: Die Marke heißt **KELNORA**

Nach zwei gescheiterten Namen ist der dritte durch. **KELNORA**, vom Inhaber gewählt und nach
voller Prüfung freigegeben: DPMA **0 Treffer über alle Klassen** inklusive anhängiger Anmeldungen,
Buchstabentausch-Suche innerhalb des Wortes ergibt nur zwei warenferne Nachbarn
(`DE 3020262158587 „Kelora"`, Kl. 3 Kosmetik, und `EM 019010765 „ELNORA AI"`, Kl. 9/42), TMview
weltweit 0 mit Kontrolltest validiert, kein Handelsregistereintrag, **`kelnora.de` und
`kelnora.eu` frei** (DENIC `404`), **Instagram `@kelnora` frei**, TikTok `@kelnora` belegt aber
leer. `kelnora.com` und `.shop` sind gehalten, aber ohne A- und MX-Record, also nicht in Betrieb —
kein Unternehmenskennzeichen.

Die naheliegendste Sorge, das US-Arzneimittel **„Kelnor"** von Teva, ist entkräftet: `WM=Kelnor?`
über alle Klassen und Datenbestände liefert **0 Treffer**, die Marke ist in DE und der EU nicht
eingetragen.

⚡ **Offen und dringend:** `kelnora.de` ist frei und noch nicht gekauft. Instagram-Handle ebenso.
📁 Der Ordner heißt weiterhin `Nordwolke\`, die Umbenennung steht aus.

**Am selben Tag: QA-Prüfbericht über den lokalen Bestand + erste Korrekturen.**
Vollbericht in `qa-pruefbericht.md`. Kernbefund: **Datenintegrität einwandfrei** — alle 9
Varianten-IDs und alle 8 Preise im HTML stimmen exakt mit `00_FAKTEN.md`; keine MwSt-Angabe, kein
Streichpreis, keine erfundenen Bewertungen, Lieferzeit konsistent, `consent.js` technisch sauber,
GPSR-Block auf allen 5 echten Produktseiten.

**Behoben (sortimentsunabhängig, deshalb sofort gemacht):**
„Bestseller" (11×) und „Beliebt" (3×) ersatzlos entfernt — der Store hat nie verkauft, das waren
erfundene Verkaufszahlen. Heizkosten-Claim „Für Abende, an denen die Heizung ausbleiben darf."
(10×, alle 9 Seiten) und „Wärmequelle" (1×) auf Beschreibung umgestellt. „atmungsaktiv" und
„hautfreundlich" entfernt. Alle Kontrollen auf 0, Regressionsprüfung sauber (Varianten-IDs,
Preise und Umlaute unverändert).

**Offen und ernst:** Die **Materialangaben** verstoßen gegen `50_recht.md` §1 (u. a.
„Baumwoll-/Polyester-Plüsch" im GPSR-Block) **und** die gesetzlich vorgeschriebene
Faserzusammensetzung in Prozent fehlt komplett — auflösbar nur über eine schriftliche
Lieferantenbestätigung. Dazu 102× „Mysvik", 44 eindeutige alicdn-Bilder, fehlende Modellcodes.
⬜ **Shopify konnte nicht geprüft werden — Connector-Verbindung ungültig.**

## 2026-08-02 — Gate 0 durchgeführt: Name NORDWOLKE ist 🔴 ROT

**Namensprüfung nach der Lyftra-Methode abgeschlossen, Ergebnis in `namensrecherche.md`.** Der
Name selbst ist nirgends eingetragen — 0 Treffer bei DPMA, EUIPO und TMview weltweit. Verworfen
hat ihn wie bei Lyftra die **Ähnlichkeit**: **DE 30 2016 018983 „Nordwolle"**, eingetragene
Wortmarke seit 18.01.2017, Klassen 23/24/25, Inhaber Lukas Nahrgang (Berlin) und Marco Scheel
(Rügen). Ein Buchstabe Unterschied, und das Klasse-25-Verzeichnis nennt wörtlich **„Hoodies"**,
Schuhwaren, Hosen und Socken, Klasse 24 Bettdecken, Bettwäsche und Kissenbezüge — identische
Waren zu allen fünf geerbten Produkten. Dahinter steht die aktive **M.S. Nordwolle GmbH**
(HRB 14179 AG Schwerin) mit eigenem Shop und über 150.000 YouTube-Abonnenten, also zusätzlich ein
Unternehmenskennzeichen nach § 5 MarkenG, das kein Registerauszug findet. Drei unabhängige
Skeptiker-Agenten haben den Befund bestätigt.

**Zwei Methodenfehler entdeckt und dokumentiert.** Erstens: **`*` ist nicht der DPMA-Platzhalter,
`?` ist es.** `marke="Nordwol*"` lieferte 0 Treffer ohne Fehlermeldung, `marke="Nordwol?"` lieferte
7 — darunter die Sperrmarke. Ein Kontrolltest mit `Nordwind*` (46 Treffer) täuschte zusätzlich vor,
das Sternchen funktioniere. Zweitens: Der Deep-Link `…/trefferliste?queryString=…` führt seine
Suche **nicht aus** — mit laufender Sitzung liefert er das Ergebnis der *vorherigen* Abfrage
zurück, was besonders gefährlich ist, weil es plausibel aussieht. ➡️ Beides steht als Warnung in
`namensrecherche.md` § 8 und in `07_Dropshipping\CLAUDE.md`.

**Nebenbefunde:** `nordwolke.de` ist vergeben, aber vollständig tot (kein A-, kein MX-Record) —
rechtlich kein Hindernis, praktisch nur über Zukauf zu bekommen. `.com`, `.eu` und `.shop` sind
frei. Eine Google-Suche nach „Nordwolke" liefert Nordwolle-Ergebnisse: Jeder Werbeeuro würde
Suchanfragen zu einem direkten Wettbewerber tragen. Zusätzlich unabhängig vom Markenrecht: „Wolke"
liegt an der Faserbezeichnung „Wolle" (Anhang I VO (EU) 1007/2011), das geerbte Sortiment enthält
null Wolle — Irreführungsrisiko nach § 5 UWG.

➡️ **Gate 0 bleibt offen, neuer Namenskandidat nötig.** Der Store `pnucva-jn` bleibt unberührt.

**Nachtrag desselben Tages — Kandidatensuche und ein eigener Filterfehler.** 31 Namen vorgefiltert,
**OVANDA** empfohlen und vom Inhaber gewählt. Das volle Gate 0 hat den Namen dann **verworfen**:
identische Unionsmarke `EM 019018673` (Kl. 28), **identische laufende DE-Anmeldung
`3020261148979` in Kl. 24** (16.07.2026, Shenzhen Yangkun, Düsseldorfer Kanzlei) und
`DE 30065206 OVANTI` der Home Shopping Europe GmbH (Kl. 14/18/25, Bird & Bird, bis 2030) mit
„Haushaltswäsche", „Schuhwaren" und „Nachtwäsche" im Verzeichnis.

**Drei Fehler der Vorfilterung, die sich wiederholen könnten** — stehen jetzt in
`namensrecherche.md` § 11: (1) Der Klassenfilter versteckt identische Zeichen in anderen Klassen —
Identität immer **ohne** Klassenfilter suchen. (2) „Anmeldung eingegangen" ist kein toter Treffer,
sondern ein künftiges älteres Recht. (3) Trunkierung `Ovand?` findet `Ovanti` nicht — zusätzlich
mit Platzhaltern **im** Wort suchen und die Trefferliste über den Levenshtein-Abstand filtern.
`ovanda.de` wurde **nicht** gekauft.

**Zweite Kandidatenrunde, korrigierte Methode.** Zwölf neue Namen, Reihenfolge diesmal:
Identität ohne Klassenfilter über alle Datenbestände → Ähnlichkeit in den Zielklassen mit
Platzhaltern im Wort → Google → Handelsregister → Domain → zweite Registerquelle.
Ergebnis: **TOLVENN** — DPMA 0 über alle Klassen inklusive anhängiger Anmeldungen, TMview
weltweit 0 (mit Kontrolltest „ordvik" = 25 Treffer validiert), kein Handelsregistereintrag,
**`.de`, `.com`, `.eu` und `.shop` alle frei**, kein Faser-Anklang. Alternative **KELNORA**
(gleich sauber, `.com`/`.shop` vergeben, „Kelnor" ist ein Arzneimittel in Kl. 5).
Gescheitert u. a.: Kestra, Solmira, Belvora (identisches Zeichen bereits eingetragen),
Sanmira ↔ SANMINA und Tavinia ↔ Tavini (ein Buchstabe), Marnika (enthält **MARNI**),
Ristal (`ristal.co`, schwedische Wohndeko).

## 2026-08-01 — Ordner angelegt, Marke kehrt zu NORDWOLKE zurück

Der Inhaber hat entschieden: **Die Marke Mysvik wird eingestellt, der Store bleibt und startet
als NORDWOLKE.** Es ist derselbe Shopify-Store `pnucva-jn` — der Anzeigename lautete im Admin
ohnehin durchgehend NORDWOLKE, die Umbenennung zu „Mysvik" hatte nur in der Doku stattgefunden.

**Wie es aufgefallen ist:** Weil die Doku `pnucva-jn` als „Mysvik" führte, stand nach der
Einstellungs-Entscheidung bereits die **Kündigung des Shopify-Plans** offen. Der Inhaber hat
gestoppt: *„das ist nordwolke den shop will ich bald öffnen"*. Es wurde nichts gekündigt.
➡️ **Regel daraus:** Vor jeder Aktion an einem Store **Handle und Anzeigename** gegen die
Absicht prüfen — nie den Namen aus der Doku genügen lassen.

**Am selben Tag im Admin verifiziert:**
- Anzeigename **NORDWOLKE**, Handle `pnucva-jn` (nie umbenannt, bleibt so)
- Plan **Basic, 1 €/Monat bis 14.10.2026, danach 36 €**
- Kommende Rechnung **0,00 €**, SEPA-Lastschrift ····1901
- **DSers:** Ordvik hängt **nicht** an diesem Store — Ordvik hat eine eigene DSers-Installation.
  Kein bezahltes Abo. Der Store kann unabhängig entwickelt werden.
- **LUCID:** Registrierung `DE1283151979821` führt als Markennamen nur **Fokuwa, Ordvik,
  Sipra**. **NORDWOLKE fehlt** → muss vor dem ersten Verkauf ergänzt werden (§ 9 Abs. 5 VerpackG).

**Ordner entstanden als Kopie von `..\Mysvik\`.** Neu geschrieben: `CLAUDE.md`, `00_FAKTEN.md`,
`01_TODO.md`, `namensrecherche.md`. Die übrigen Dateien tragen noch den Namen „Mysvik" und sind
bis zur Umarbeitung Quelle, nicht Wahrheit. `..\Mysvik\CLAUDE.md` hat einen Stopp-Hinweis
bekommen, damit niemand in der toten Kopie weiterarbeitet.

**Nächster Schritt: Gate 0 — Namensprüfung NORDWOLKE.** Bis dahin wird nichts gebaut, was den
Namen trägt.

---

*Ab hier: Historie aus der Mysvik-Zeit. Gilt technisch weiter (derselbe Store), die
Markenaussagen sind überholt.*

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
