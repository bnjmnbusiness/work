# QA-Review — Fokuwa

*Laufendes Prüfprotokoll. Wird bis P8.5 (Gesamt-Durchsicht vor Launch) fortgeschrieben. Ampel: 🟢 ok · 🟡 zu tun · 🔴 Launch-Blocker.*

## Durchgang 1 — 19.07.2026 (Shopify-Fundament + erste Produktseite)

Geprüft im echten Storefront über die Admin-Vorschau (Produkt FW-PT01, Store `w1yc0q-6q`).

### 🟢 Bestätigt in Ordnung
| Punkt | Befund |
|---|---|
| Produktseite Sprache | Deutsch |
| **§ 19 auf der Produktseite** | Preis steht als **„€26,95" ohne „inkl. MwSt."** — genau richtig für Kleinunternehmer |
| Produkt-Einstellungen | „Steuern berechnen: **Nein**", Inventar wird **nicht** verfolgt (immer kaufbar), SKU **FW-PT01**, Anbieter Fokuwa, Kosten 5,79 € hinterlegt |
| Warenkorb | Deutsch, Menge/Löschen funktionieren, Zwischensumme 26,95 € |
| PayPal-Express | Button „Mit PayPal zahlen" erscheint direkt auf der Produktseite |
| Zahlungsarten | Shopify Payments aktiv (Karten, Apple Pay, Google Pay, Klarna, Shop Pay) + PayPal aktiv; Auszahlungskonto hinterlegt |
| Versand | nur Deutschland, „Kostenloser Versand · 8–14 Werktage" |
| Steuer-Grundeinstellung | Shopify rechnet 0 % (keine Steuerregistrierung), keine USt. auf Versand |
| Richtlinien | Impressum, Kontakt, Widerruf, AGB, Versand, Datenschutz alle gesetzt |

### 🟡 Gefunden, muss noch behoben werden
| # | Befund | Wo | Wann |
|---|---|---|---|
| 1 | ~~„Inkl. Zollgebühren und Steuern" im Warenkorb~~ | | ✅ **erledigt 19.07.** — in Theme-Inhalte → **Content** die komplette String-Familie (7 Varianten: mit/ohne Versandrichtlinie, mit/ohne Rabatte, „Duties included") ersetzt durch **„Keine Umsatzsteuer (§ 19 UStG). Der Versand innerhalb Deutschlands ist kostenlos."** Gegenprobe: Suche nach „Zollgebühren" liefert in der Gruppe *Content* keinen Treffer mehr. **Nicht angefasst:** die Treffer unter *Checkout & system* und *Customer accounts* — die rendern nur, wenn tatsächlich eine Steuer- oder Zollzeile existiert, was bei DE-Inland ohne Steuerregistrierung nie passiert. ⏸ Welche Variante der Warenkorb wirklich zieht, ist erst nach dem Passwortschutz sichtbar |
| 2 | **Theme-Inhalte Englisch** | Horizon-Theme | 🟡 **teilweise erledigt 19.07.** — Navigation umgebaut: Hauptmenü ist jetzt **ein** Punkt „Zurück zu Fokuwa" → `https://fokuwa.de/` (Home/Catalog/Contact gelöscht, führten auf leere Shopify-Seiten); Footer-Menü „Search" → **Impressum · Datenschutz · Widerruf**, alle auf unsere eigenen Seiten. **Offen, siehe #14** |
| 4 | Produktbild fehlt (Platzhalter) | Produkt FW-PT01 | P4/P5 — erst echte Fotos, sonst Lieferantenbild |
| 5 | Produkttext ist eine erste, ehrliche Fassung — **noch nicht aus dem Research abgeleitet** (8er-PDP-Struktur fehlt) | Produkt FW-PT01 | P4 nach Research |
| 6 | Exakte Timer-Zeiten des Würfels nicht verifiziert → Text sagt bewusst nur „vier voreingestellte Zeiten" ohne Minutenangaben | Produkttext | P4 — beim Lieferanten/Listing prüfen |
| 7 | ~~Wording-Abgleich Werktage vs. Tage~~ | | ✅ **erledigt + beide verifiziert 19.07.** — AGB serverseitig, Versandbedingungen im Editor gegengeprüft („Die Lieferzeit beträgt in der Regel 8–14 Werktage"). Überall einheitlich |
| 3 | ~~Passwortseite Englisch~~ | | ✅ **erledigt 19.07.** — Shop-Sprache ist Deutsch, zusätzlich eigene Nachricht gesetzt: „Fokuwa öffnet in Kürze. Bis dahin findest du alles zu den Produkten auf fokuwa.de." |

### ⏸️ Noch nicht prüfbar
| Punkt | Grund |
|---|---|
| **Checkout-Seite selbst** (Sprache, Steuerzeile, Versandanzeige, Rechtslinks in der Fußzeile) | Die Admin-Vorschau reicht nur bis zum Warenkorb; der Checkout läuft gegen den **Passwortschutz**. Prüfbar, sobald der Passwortschutz kurz aus ist oder eine echte Bestellung läuft |
| Bestellbestätigungs-Mail (Sprache, Absender) | braucht abgeschlossene Bestellung |
| Bestellung landet in DSers | braucht abgeschlossene Bestellung |
| Tracking-Events (PageView/ATC/Purchase) | Pixel kommen erst in P6 |
| Rechnung mit § 19-Satz | Rechnungstool kommt erst in P7 |

---

## Durchgang 2 — 19.07.2026 (nach Research und Ausbau)

### 🟢 Seit Durchgang 1 erledigt
| Punkt | Stand |
|---|---|
| Eigene Website statt Shopify-Storefront | 11 Seiten, alle Links geprüft, keine toten |
| Rechtstexte direkt auf der Seite | Impressum, Datenschutz, AGB, Widerruf, Versand — kein Shopify-Redirect mehr |
| Alle 4 Produkte | in Shopify (Steuer aus, Inventar aus, aktiv) + 4 Produktseiten |
| Compliance automatisch geprüft | kein unerlaubtes „Gehörschutz", keine dB-/SNR-Werte, keine Heilversprechen, § 19-Satz auf allen 11 Seiten |
| Notfall-Block auf beiden Box-Seiten | größte Marktlücke laut Teardown |
| Größen-Entscheidungshilfe Ohrstöpsel | Retouren-Treiber der Kategorie |
| Batterie-Dokumentation | LB01 ohne Batterie → BattG entfällt |
| Ads-Plan, CRO-Backlog, KPI-Dashboard, Support-Playbook, Klaviyo-Texte, Fristen-Kalender | fertig |
| **Warenkorb-Seite zum ersten Mal wirklich gesehen** (über die Warenkorb-Vorschau im Theme-Editor, ohne Passwortschutz) | Wichtig zu wissen: Ein Kauf-Klick landet **nicht direkt im Checkout**, sondern auf der Shopify-**Warenkorb-Seite** — die sieht also jeder Käufer. Sie ist deutsch („Dein Warenkorb ist leer", „Weiter einkaufen"), Kopfzeile zeigt „Fokuwa · Zurück zu Fokuwa", alle 4 Produkte mit deutschen Titeln. Verbleibende englische Reste dort: Befund #14 und #15 |

### 🟡 Neu aufgenommen
| # | Befund | Wann |
|---|---|---|
| 8 | ~~Ohrstöpsel-Preis 26,95 € liegt über Loop Quiet 2~~ | ✅ **erledigt 19.07.** — gesenkt auf **23,95 €** (User-Entscheid). Auf allen Seiten, im JSON-LD und in `cart.js` gegengeprüft 20.07. |
| 9 | ~~Zeiten des Würfels unbekannt~~ | ✅ **erledigt 19.07.** — User-Entscheid: nur Variante **A-White (F4 TIMER)**, Maße 44 × 44 × 64 mm, Weiß, Ladung über USB-C. **Auf der Seite stehen 5 · 30 · 60 Minuten** — nur die hat der User bestätigt. Der Hersteller führt für F4 zusätzlich 10 Minuten; das ist als Herstellerangabe gekennzeichnet und **bewusst nicht als Zusage** formuliert. In Datenblatt, GPSR, Fließtext, Meta-Beschreibung, JSON-LD und Startseite durchgezogen. Hero-Foto zeigt nachweislich F4 (großes schwarzes Displayfeld — CT01/CT02 haben ein kleines LCD, F6 ein rundes) |
| 10 | ⚠️ **Beim Bestellen zwingend Variante „A-White" wählen** — das Listing führt vier Modelle mit unterschiedlichen Zeiten (F4 5-10-30-60 · CT01 15-20-30-60 · CT02 5-15-25-45 · F6 fünf Zeiten). Nur **F4/A-White** passt zu dem, was auf der Seite steht. Falsche Variante = falsche Angaben beim Kunden. Auch im DSers-Mapping so hinterlegen | vor erster Bestellung |
| 11 | ~~Manrope wird nicht geladen~~ | ✅ **erledigt 19.07.** — selbst gehostet unter `web/fonts/` (variabler Schnitt 200–800, latin + latin-ext, 40 KB, OFL.txt dabei), `@font-face` in brand.css, `<link rel=preload>` auf allen 11 Seiten. Kein Google-Aufruf. Im Browser geprüft: `document.fonts.check` = true |
| 12 | ~~`og:url`, `canonical` fehlen~~ | ✅ **erledigt 19.07.** — beide auf allen 11 Seiten gesetzt (`https://fokuwa.de/…`). ⏸ **`og:image` bleibt offen**, bis echte Produktfotos da sind — ein Platzhalterbild wäre schlechter als keins |
| 13 | Research-Lücke: Reddit blockiert, kritische Amazon-Bewertungen hinter Login → schärfste Einwände ungesehen | optional, ~1 h |
| 14 | **Zwei englische Texte auf der Warenkorb-Seite** — im Theme-Editor an der echten Warenkorb-Vorschau gesehen: die Ankündigungsleiste ganz oben sagt **„Welcome to our store"**, die Empfehlungssektion darunter **„You may also like"**. Beides sind **Theme-Einstellungen, keine Sprachtexte** (Suche in Theme-Inhalte findet sie nicht). Der Kunde läuft auf dem Weg zur Kasse zwangsläufig daran vorbei. **Der Theme-Editor ließ sich nicht automatisieren** (Seitenleiste blieb im Ladezustand, Code-Editor rendert den Inhalt nicht). Von Hand: Onlineshop → Themes → *Anpassen* → oben Vorschau auf **Cart** stellen → Ankündigungsleiste anklicken und Text auf Deutsch ändern (oder Sektion ausblenden) → Empfehlungssektion anklicken, Überschrift auf **„Passt dazu"** ändern | vor Ads |
| 15 | **Newsletter-Block „Join our email list"** im Footer (Theme-Editor). Zwei Gründe zu entfernen: englisch mitten im Kauf, und er würde E-Mails ohne Einwilligungsgrundlage sammeln — unsere Datenschutzerklärung deckt das so nicht | vor Ads |

### 🔴 Launch-Blocker (Stand heute)
1. **WEEE-Bestätigung** von Deutsche Recycling steht aus → bestimmt den Launch-Termin (Gate 2)
2. **Lizenzvertrag duales System** fehlt (Gate 1)
3. **Testmodus-Kontrolle:** Falls für den Test der Shopify-Payments-Testmodus eingeschaltet wird, muss er vor dem Launch **wieder aus** — sonst werden echte Bestellungen nie bezahlt
4. Passwortschutz muss zum Launch aus

---

## Durchgang 3 — 19.07.2026 (Ordvik-Vergleich, 60-Agenten-Audit)

Vollständige Lückenanalyse in **`plan/ordvik-vergleich.md`**. Kurzfassung des Ergebnisses: Fokuwa ist im Code und rechtlich an mehreren Stellen **sauberer als die Referenz Ordvik** (selbst gehostete Schrift statt Google-CDN, canonical/og:url überall, ehrliche Copy). Der Rückstand liegt in drei Löchern: Produktfotos, GPSR, Tracking.

### 🟢 In dieser Runde gebaut
| Punkt | Stand |
|---|---|
| **Eigener Warenkorb** | `web/cart.js` — localStorage, Schiebe-Panel, Mengen, Zwischensumme, dann direkt in Shopifys `/checkout` (Kette `/cart/clear` → `/cart/add` → `return_to`). Der Kunde sieht Shopifys Warenkorbseite **gar nicht mehr** → Befund #14/#15 verlieren damit den größten Teil ihrer Wirkung. Zwei Dinge besser als Ordvik: `href` bleibt als Rückfallebene ohne JS, und ein `storage`-Listener hält zwei Tabs synchron |
| **GPSR / Produktsicherheit** | auf allen 4 Produktseiten, in Fokuwas Formensprache (Definitionsliste + Haarlinie, **kein** Drei-Spalten-Raster — das verbietet `plan/website-umbau.md` als KI-Merkmal). Je Seite: Verantwortlicher EU, Produkt + Modellcode, Warnhinweise, offene Angaben ehrlich benannt |
| Favicon + Apple-Touch-Icon | aus dem Brand-Kit, auf allen 11 Seiten (fehlte komplett) |
| Tracking-Fehler behoben | `app.js` meldete auf **jeder** Produktseite `FW-PT01`. Sobald ein Pixel eingetragen wäre, wären alle Produktzahlen unbrauchbar gewesen. Kauf-Tracking sitzt jetzt in `cart.js`, getrennt nach AddToCart und InitiateCheckout, mit korrekter SKU je Produkt |

### 🔴 Wichtigster neuer Befund
**GPSR fehlte auf allen vier Produktseiten** — bei einem batteriebetriebenen Zeitschloss **ohne Notentriegelung** die Produktklasse mit dem höchsten Abmahn- und Zahlungsdienstleister-Risiko. Jetzt behoben. Die Warnhinweise sind bewusst konkret: niemals Personen oder Tiere einschließen, nichts einschließen was kurzfristig gebraucht wird (Medikamente, Schlüssel, Ausweise).

### 🟡 Offen, nach Priorität
| # | Punkt | Blockiert durch |
|---|---|---|
| 16 | **Produktfotos** — 0 `<img>` auf der ganzen Seite. Widerspruch im Projekt: `TODO.md:39` erlaubt AliExpress-Bilder bis zum Sample, `plan/website-umbau.md:45` macht die SVG-Zeichnung zur bewussten Bildwelt | **Entscheidung des Inhabers** |
| 17 | **Bild-Audit anlegen** bevor ein Foto importiert wird — Ordvik hat die Fallen dokumentiert (eingebrannter englischer Text, NIVEA-Logo, chinesische Zeichen, falsche Farbnamen). `_Doku/bild-audit.md` als Vorlage | folgt aus #16 |
| 18 | **Farb-Picker Ohrstöpsel** — das Datenblatt verspricht „Schwarz oder Blau", alle Kaufflächen zeigen auf dieselbe Varianten-ID ohne Eigenschaft. Kunde bestellt blind. Alternative: Farbzeile streichen und ehrlich „Schwarz" schreiben | Entscheidung, welche Farbe der Lieferant liefert |
| 19 | **Cross-Sell** — die vier Produktseiten verlinken einander mit **null** Links. Der einzige Weg zum Sortiment ist `index.html#produkte`, und der ist mobil per `.nur-desktop` ausgeblendet — genau dort, wo Ads-Traffic landet | nichts |
| 20 | **Kontaktseite** — Fokuwa hat keine, der Footer verlinkt 15× direkt `mailto:`. Ohne konfiguriertes Mailprogramm eine Sackgasse | nichts |
| 21 | „So funktioniert's" fehlt bei den Ohrstöpseln (Pflichtpunkt 3 der Copy-Struktur; Timer-Box hat ihn) | nichts |
| 22 | `research/swipes/` leer, zwei DTC-Teardowns (loopearplugs, alpine) fehlen | nichts |

---

## Durchgang 4 — 19.07.2026 (PDP-Lücken + Layout-Messung)

### 🟢 Erledigt
| # | Punkt | Stand |
|---|---|---|
| 19 | **Cross-Sell** | ✅ Auf allen 4 Produktseiten eine `.plist`-Sektion mit den anderen drei. Bewusst **keine Lobtexte, sondern Abgrenzung**: „Wenn der Würfel nicht das Richtige ist", „Vielleicht ist es eine Nummer zu groß", „Wenn das Sichtfenster stört". Jede Zeile sagt, wann das andere Produkt besser passt. Damit ist auch das Mobil-Problem entschärft — vorher führte der einzige Weg zum Sortiment über `index.html#produkte`, und dieser Nav-Link ist per `.nur-desktop` unter 720 px ausgeblendet, also genau dort weg, wo Ads-Traffic landet |
| 20 | **Kontaktseite** | ✅ `web/kontakt.html` neu. Anschrift, Antwortzeit 24 h, was in die Mail gehört, Abgrenzung bei Gesundheitsfragen, Streitbeilegungs-Hinweis. **Die Fußzeile aller 12 Seiten verlinkt jetzt „Kontakt" statt roh `mailto:`** — ohne eingerichtetes Mailprogramm war das eine Sackgasse. Kontakt steht zusätzlich in der Rechts-Navigation aller Rechtsseiten |
| 21 | **„So funktioniert's" Ohrstöpsel** | ✅ Drei-Schritte-Block ergänzt (Größe wählen · Einsetzen · Prüfen), wie auf den Box-Seiten. Der Prüf-Schritt ist der wichtige: „Sprich einen Satz. Klingt die eigene Stimme dumpfer, sitzt er." Das adressiert den Retouren-Treiber der Kategorie |

### 🟢 Layout zum ersten Mal wirklich gemessen (P5, Teilstück)
Screenshots gehen im Vorschau-Kontext nicht (Renderer liefert 0×0 bzw. Zeitüberschreitung). Stattdessen **numerisch geprüft** über `getBoundingClientRect` bei 375 px und 1440 px.

**Ergebnis 375 px:** kein horizontaler Überlauf, Hero-Bild 347 × 347, mobile Kaufleiste vorhanden. Sauber.

**Ergebnis 1440 px — ein echter Fund:** `.voll` (das randabfallende grüne Band) war **15 px breiter als der Inhaltsbereich**. Ursache: `width: 100vw` schließt die Scrollleiste mit ein. Sichtbar war es nicht, weil `body { overflow-x: hidden }` den Überstand kappt — aber das Band saß dadurch **7 px außermittig**, und die Seite meldete horizontalen Überlauf.

**Zwei Korrekturen in `brand.css`:**
1. `.voll` nutzt jetzt `width: 100%` statt `100vw`. Alle fünf `.voll`-Abschnitte sind direkte Kinder von `<main>`, und main hat ohnehin die volle Inhaltsbreite — das `vw` war überflüssig. Nachgemessen: Band sitzt exakt von 0 bis Viewport-Breite, kein Überlauf mehr.
2. `body` bekommt `overflow-x: clip` (mit `hidden` als Rückfallebene für ältere Safari). `hidden` macht den Body zum Scroll-Container und kann `position: sticky` der Kopfzeile aushebeln; `clip` kappt genauso, ohne diesen Nebeneffekt.

### 🟡 Neu aufgenommen
| # | Befund | Wann |
|---|---|---|
| 23 | **Ohrstöpsel: Datenblatt verspricht „Schwarz oder Blau", der Warenkorb kann das nicht.** Alle Kaufflächen zeigen auf dieselbe Varianten-ID ohne Eigenschaft — der Kunde bestellt blind. Zwei Wege: entweder eine Farbe festlegen (wie beim Würfel „A-White") und die Zeile ehrlich machen, oder `cart.js` um Warenkorb-Eigenschaften erweitern und einen Picker bauen. **Braucht deine Entscheidung, welche Farbe du einkaufst** | vor Ads |
| 24 | Screenshots in 3 Breakpoints bleiben offen — der Vorschau-Renderer kann keine liefern. Braucht die In-App-Browser-Freigabe oder einen Blick von dir auf dem echten Handy | vor Launch |

---

## Durchgang 5 — 19.07.2026 (P6 Tracking, Teil 1)

### 🟢 Meta-Pixel angelegt und aktiviert
**Datensatz „Fokuwa", ID `1250952237031910`**, im Events Manager des Portfolios „Zänker Brands" (1391439959572545) — als vierter neben Ordvik, Kvistra und Mysvik. **Kein Werbekonto verknüpft:** es existiert nur das Ordvik-Konto, und Fokuwa-Daten gehören nicht dorthin.

Die Aktivierungsreihenfolge, die `consent.js` sich selbst vorschreibt, ist abgearbeitet:
1. Pixel-ID eingetragen
2. Datenschutz Abschnitt 9 durch die ausführliche Fassung ersetzt — Meta namentlich, mit Anschrift, Pixel-Kennung, `_fbp`-Cookie, USA-Transfer über das EU-US Data Privacy Framework und gemeinsamer Verantwortlichkeit nach Art. 26 DSGVO
3. `<script src="consent.js" defer>` auf allen 12 Seiten, **vor** cart.js und app.js
4. Im Browser gegengeprüft

### 🟢 Der Nachweis
| Zustand | Ergebnis |
|---|---|
| **Vor der Einwilligung** | `fbq` = undefined · **null** Facebook-Skripte im DOM · `fokuwaTrack` existiert nicht · nur das Banner ist da |
| **Nach „Einverstanden"** | `fbq` = function · zwei Skripte von `connect.facebook.net`, die Konfigurations-URL enthält **1250952237031910** · `fokuwaTrack` verfügbar · Einwilligung gespeichert |
| **Widerruf** | Banner öffnet erneut, „Nur das Nötige" vorhanden, Zustandsabfrage funktioniert |

### 🔴 Ein Fund, der ein Rechtsverstoß gewesen wäre
**`consent.js` hatte keinen Widerruf.** Einmal „Einverstanden" war endgültig — der Zustand lag in `localStorage` ohne jede Möglichkeit, ihn zu ändern. Gleichzeitig sagte die Datenschutzerklärung (auch die bereits in Shopify eingesetzte) zu, man könne „jederzeit widerrufen". Das ist ein Verstoß gegen **Art. 7 Abs. 3 DSGVO**: Der Widerruf muss so einfach sein wie die Einwilligung.

Gebaut: `window.fokuwaConsent.oeffnen()` plus ein Link **„Cookie-Einstellungen"**, den consent.js selbst in die Fußzeile jeder Seite hängt — so kann er auf keiner neuen Seite vergessen werden. Beim Widerruf werden `_fbp` und `_fbc` gelöscht und die Seite neu geladen, weil sich ein bereits initialisierter Pixel im laufenden Dokument nicht sauber entladen lässt.

Außerdem korrigiert: Abschnitt 4 der Datenschutzerklärung behauptete, die Seite lade **keine** fremden Skripte. Nach Einwilligung lädt sie Meta. Der Satz nennt die Ausnahme jetzt ausdrücklich.

### 🟡 P6 ist damit noch nicht fertig
| Fehlt | Warum |
|---|---|
| **Purchase-Event im Checkout** | Der Kauf passiert auf Shopify, nicht auf fokuwa.de. Dafür muss der Meta-Vertriebskanal in Shopify verbunden werden (OAuth) und dort der Pixel „Fokuwa" gewählt werden. **Ohne das kann Meta nicht auf Käufe optimieren** und die Kill-/Scale-Regeln aus `ads/meta/creative-matrix.md` sind nicht auswertbar |
| Conversions API | bewusst nicht mit angelegt — der reine Browser-Pixel reicht zum Start |
| GA4, UTM-Konvention | noch offen |
| Echter Testkauf mit Event-Nachweis | braucht Passwortschutz aus |

---

## Durchgang 6 — 19.07.2026 (P7 Buchhaltung, Teil 1)

### 🟢 Bestellbestätigung trägt jetzt die Pflichtangaben
Shopifys Bestellbestätigungs-Vorlage (Liquid, 160 KB) um einen Block am Ende ergänzt: **Fokuwa · Inhaber Benjamin Nino Zänker · Hindenburgdamm 135, 12203 Berlin · support@fokuwa.de**, dazu der § 19-Satz im exakt gleichen Wortlaut wie auf der Website, plus Lieferzeit, Versandkosten und der Hinweis auf die Berliner Rücksendeadresse.

Das macht die Bestätigung **nicht** zur Rechnung — dafür fehlen Steuernummer und fortlaufende Rechnungsnummer. Aber die Anbieterangaben und der Steuerhinweis erreichen den Kunden jetzt dort, wo er sie liest, statt nur im Impressum zu stehen. Textbaustein und Begründung: `buchhaltung/bestellbestaetigung-baustein.md`.

**Nebenbefund, positiv:** Shopify hängt bei deutschen Rechnungsadressen **AGB und Widerrufsbelehrung automatisch als PDF** an die Bestätigung. Das war schon so und ist gut.

### ⚠️ Zwei Funde am Shopify-Versand
| Fund | Bedeutung |
|---|---|
| **Absender ist eine Gmail-Adresse** | Shopify verschickt deshalb sichtbar über `store+106330587473@shopifyemail.com`. Für eine Marke, die mit „nichts geht nach China" wirbt, ist das in der Bestellbestätigung ein unnötiger Vertrauensbruch. Sobald fokuwa.de eingerichtet ist: Absender auf `support@fokuwa.de` umstellen und die von Shopify genannten DNS-Einträge bei IONOS setzen |
| **Steuernummer fehlt** | Ohne sie ist keine vollständige Rechnung möglich. Hängt am Fragebogen zur steuerlichen Erfassung, der noch nicht eingereicht ist |

### 🔧 Werkzeug-Lehre, die fast Schaden angerichtet hätte
Beim Bearbeiten der Liquid-Vorlage meldete das Browser-Werkzeug zweimal **„BLOCKED: Cookie/query string data"**. Ich hielt das für „Aktion verhindert" und wiederholte sie. Tatsächlich war nur die **Antwort** gefiltert — die Änderung war jedes Mal durchgelaufen. Ergebnis: derselbe Block stand **dreimal** in der Vorlage.

Gerettet über **„Verwerfen"** statt „Auf Standard zurücksetzen" — dadurch blieb eine eventuelle frühere Anpassung erhalten. Gegenprobe: Vorlage war danach wieder exakt **160.381 Zeichen**, bitgleich mit dem Stand vor meinem ersten Eingriff.

**Regel für künftige Arbeit an Shopify-Vorlagen:**
1. Vor dem ersten Eingriff die Zeichenlänge notieren — das ist der Referenzwert zum Zurückfinden.
2. „BLOCKED" heißt **nicht** „nichts passiert". Erst den Zustand lesen, dann entscheiden.
3. Style-Attribute und HTML-Entities im eingefügten Code lösen den Filter aus. Einfaches Markup nehmen.
4. Nach dem Speichern **neu laden** und gegenprüfen, nicht der Meldung glauben.

### 🟢 Rechnungssystem entschieden (13-Agenten-Recherche mit Gegenprüfung)
Vollständige Fassung: **`buchhaltung/rechnungssystem.md`** (201 Zeilen, mit Quellen und Abrufdatum).

**Ergebnis: erstmal kein Tool, 0 €/Monat.** Grund ist keine Sparsamkeit, sondern § 14 Abs. 2 UStG: **Im B2C besteht überhaupt keine Rechnungspflicht.** Sie greift nur bei Unternehmern, juristischen Personen und Grundstücksleistungen. Jede Rechnungs-App löst also ein Problem, das Fokuwa nicht hat — bei 12–46 €/Monat wären das ein bis zwei Werbetage im Monat für nichts.

Was stattdessen gilt: Die Shopify-Bestellbestätigung erfüllt § 312f Abs. 2 BGB (Vertragsbestätigung auf dauerhaftem Datenträger). Für den seltenen Geschäftskunden gibt es eine manuelle Vorlage. Falls doch eine App gewünscht ist: Order Printer Pro hat einen Gratis-Tarif bis 50 Bestellungen/Monat — ob der automatische Mailversand darin enthalten ist, ist **unbelegt** und muss per Testbestellung geprüft werden.

Angelegt: **`buchhaltung/rechnungen/rechnungsnummern.md`** — Schema `FW-RE-JJJJ-NNNN`, Regeln für Storno und Gutschrift, Register noch leer.

**Serverseitig gegengeprüft:** alle vier Produkte stehen auf `taxable: false`, aktiv, mit korrekten Preisen. Damit ist Punkt „keine USt. ausweisen" belegt, nicht nur behauptet.

### 🔴 Der teuerste Fund dieser Runde: Reverse Charge auf Meta-Werbung
Meta rechnet über **Meta Platforms Ireland** ab — eine sonstige Leistung aus dem EU-Ausland an einen inländischen Unternehmer. Die § 19-Kleinunternehmerregelung schützt davor **nicht**: Fokuwa schuldet die deutsche Umsatzsteuer auf die Werbekosten selbst (§ 13b UStG), braucht dafür eine **USt-IdNr.** und muss sie anmelden.

Bei 20 €/Tag ≈ 600 €/Monat sind das **≈ 114 €/Monat echte Zusatzkosten ohne Vorsteuerabzug**. Betrifft ebenso kostenpflichtige Auslands-Apps und Shopify selbst (irische Gesellschaft).

**Folge: Die Ads-Kalkulation in `plan/unit-economics.md` stimmt nicht, solange das offen ist.** Frage ausformuliert in `legal/steuerberater-fragen.md` als Punkt 0, in `TODO.md` als Punkt 0 vor allem anderen. Die exakte Norm-Fundstelle im neuen § 19 UStG ist nicht im Volltext verifiziert — die Rechtsfolge gilt aber als Standard, und der Betrag rechtfertigt einen Anruf beim Finanzamt.

---

## Durchgang 7 — 20.07.2026 (P7 abgeschlossen, Korrekturen an eigener Arbeit)

### 🟢 P7 Buchhaltung ist fertig, soweit ohne Konten möglich
| Datei | Inhalt |
|---|---|
| `buchhaltung/rechnungssystem.md` | Entscheidung: kein Tool. Im B2C keine Rechnungspflicht (§ 14 Abs. 2 UStG) |
| `buchhaltung/rechnungen/rechnungsnummern.md` | Register `FW-RE-JJJJ-NNNN`, Regeln für Storno und Gutschrift |
| `buchhaltung/belege/README.md` | Dateinamensschema, welcher Ordner wofür, Monatsroutine in 6 Schritten |
| `buchhaltung/verfahrensdokumentation.md` | GoBD-Dokumentation: Systeme, Ablauf eines Geschäftsvorfalls, Unveränderbarkeit, Aufbewahrung |
| `buchhaltung/bestellbestaetigung-baustein.md` | Der § 19-Block, der in Shopify bereits eingebaut ist |

**Offen bleibt nur, was ein Konto braucht:** Klaviyo-Flows, Review-App, Post-Purchase-Survey.

### 🔴 Ein Backup fehlt
Alle Belege liegen ausschließlich auf einem Rechner. Bei zehn Jahren Aufbewahrungspflicht
(§ 147 AO) ist das zu wenig. In der Verfahrensdokumentation als offener Punkt vermerkt —
**vor dem ersten Verkauf** ein zweiter Speicherort, extern oder EU-Cloud.

### 🟢 Zwei Korrekturen an meiner eigenen Arbeit
**1. Falsche Produktangabe entschärft.** Auf der Ohrstöpsel-Seite stand als Tatsache
„Elektronik: keine — kein Akku, keine Batterien", dazu im Fließtext „Kein Akku. Nichts zum
Laden. Nichts, das sich verbindet." Genau diese Angabe ist laut `_Doku/bild-audit.md`
fraglich — die Lieferantenbilder zeigen Lochgitter und Metallplatte.

Eine unbelegte Behauptung auf einer Verkaufsseite ist ein UWG-Risiko. Jetzt steht dort
„nach Herstellerangabe keine — ich lasse das gerade schriftlich bestätigen", und der
Fließtext wurde auf eine Aussage umgestellt, die unabhängig vom Innenleben stimmt:
„Keine Musik, kein Podcast, keine Benachrichtigung. Nur weniger Lärm."

**2. Stiller Fehler in `consent.js` behoben.** Der Widerrufs-Link („Cookie-Einstellungen")
wurde nur bei `DOMContentLoaded` eingehängt. Läuft das Skript einmal später — etwa weil es
nicht mehr als `defer` im Kopf steht — fehlt der Link **stillschweigend**, und damit die
technische Grundlage für die Widerrufszusage in der Datenschutzerklärung. Jetzt mit
`readyState`-Prüfung, im Browser gegengeprüft.

### 🟢 `.voll`-Fix live bestätigt
Nach dem Neuladen: `scrollWidth` = Viewport-Breite, kein Überlauf mehr. Vorher 1433 gegen 1425.

### 🟡 Weiterhin offen
| Punkt | Grund |
|---|---|
| QA-Screenshots in 3 Breakpoints | Der Vorschau-Renderer liefert keine Screenshots und wechselt die Seite nicht. Nur `fokus-wuerfel.html` ist wirklich vermessen — dort sauber bei 375 und 1440 px |
| Lighthouse | dito |
| `og:image` Ohrstöpsel | kein verwendbares Foto |

---

## Durchgang 8 — 20.07.2026 (DTC-Teardowns + eine echte Kauf-Falle)

### 🟢 P2-Lücke geschlossen
`research/teardowns-loop-alpine.md` — loopearplugs.com/de-de und alpine-gehoerschutz.de
vollständig auseinandergenommen: PDP-Aufbau, erster Bildschirm, Einwandbehandlung, Social
Proof, Preislogik. Beide live abgerufen, Bewertungsverteilungen nachgerechnet. Am Ende eine
Tabelle, was davon auf unsere vier Seiten übergeht.

Zwei Funde, die den Ton bestätigen: Loop nennt den günstigen Dämpfungswert (24 dB SNR) sichtbar,
den ungünstigen (14 dB NRR) **nur in eingeklappten FAQ-Antworten**. Und Alpines Zertifizierungs-
sowie Dämpfungsangaben stehen **ohne Prüfstelle, ohne Norm, ohne Bericht** da. Beides Belege
dafür, dass „Zahlen zeigen und belegen" freies Feld ist.

### 🔴 Gefunden und behoben: Farbe war nicht wählbar
Auf `timer-box-klein.html` stand im Datenblatt **„Farbe: Weiß oder Blau"** — es gab aber
**nirgends eine Auswahl**, und die Kasse kannte nur eine einzige Variante. Der Kunde hätte
eine Farbe gelesen, keine gewählt und irgendeine bekommen. Dieselbe Klasse Fehler wie bei den
Ohrstöpseln („Schwarz oder Blau" bei einer Variante), nur hier noch nicht gefunden gewesen.

**Behoben** über den Weg, den die Schwestermarken produktiv fahren: Farbwahl im Kaufpanel,
Auswahl geht als `properties[Farbe]` in die Bestellung.

| Geprüft im Browser | Ergebnis |
|---|---|
| Weiß + Blau ergeben **zwei getrennte Warenkorb-Zeilen** | ✅ |
| Kette enthält `properties[Farbe]=Wei%C3%9F` bzw. `=Blau` an der richtigen Verschachtelungsebene | ✅ |
| Produkte **ohne** Farbwahl bekommen kein `properties` angehängt | ✅ (Ohrstöpsel + Box groß gegengeprüft) |
| Gewählte Farbe steht sichtbar im Warenkorb (`.ci-var`) | ✅ „Timer-Box klein · Blau · 39,95 €" |
| Unbekannter Wert im Feld fällt auf die erste gültige Farbe zurück | ✅ per Whitelist in `cart.js` |
| Tastaturbedienung sichtbar (`:focus-visible`) | ✅ Gold-Outline |

⚠️ **Folge für die Abwicklung:** Die Farbe steht in der Bestellung, **nicht** in der Variante.
Bei DSers muss sie pro Bestellung von Hand gewählt werden. Vermerkt in `plan/sourcing-produkte.md`.

### 🟢 Lieferumfang ergänzt, wo er fehlte
Zwei von vier PDPs hatten keine Lieferumfang-Zeile — laut Teardown eine der häufigsten stillen
Kaufhürden. Beide ergänzt, und zwar ehrlich statt geraten:
- **Würfel:** „Würfel. Ob ein USB-C-Kabel beiliegt, ist noch nicht bestätigt — jedes gängige Kabel passt."
- **Box klein:** „Box mit Deckel. Batterien oder Ladekabel: noch nicht bestätigt."

Das ist zugleich die offene BattG-Frage zu FW-LB02 aus `legal/produkt-doku/lieferumfang-batterien.md`
— sie steht jetzt auch dort, wo der Kunde sie liest.

### 🟡 Aus dem Teardown übernommen, noch offen
| Punkt | Warum |
|---|---|
| Vergleichstabelle der vier Produkte, inkl. „wann du dieses **nicht** brauchst" | Loops Abwahl-FAQ; bei 4 Produkten ohne Quiz lösbar |
| Trust-Zeilen direkt unter dem Kaufknopf | beide Wettbewerber platzieren sie dort |
| Bewertungs-Widget mit voller Sterneverteilung **leer** installieren | Struktur zeigt die Haltung, bevor Volumen da ist |
| Startseite: „Was wir noch nicht wissen" | bei beiden Wettbewerbern unbesetzter Raum |
| Zahlen-Abgleich über alle Seiten | Loop (55.000 vs. 64.000) und Alpine (14,95 vs. 19,95) scheitern beide daran |

### 🟡 Weiterhin nicht messbar
Die Überlauf-Messung nach dem neuen Farbwahl-Block lief ins Leere — der Vorschau-Renderer
meldete Viewport-Breite 0. Der Block ist Flexbox mit `flex-wrap`, ein Überlauf ist
unwahrscheinlich, **geprüft ist er aber nicht**.

---

## Durchgang 8 — 20.07.2026 (Fünf-Dimensionen-Prüfung, teilweise abgebrochen)

**Aufbau:** 5 Prüfer (Faktenkonsistenz · Versprechen-vs-Wirklichkeit · Rechtstexte ·
Technik/Barrierefreiheit · Warenkorb-Logik), jeder Fund danach von 3 Skeptikern angegriffen
(Faktenprüfer, Anwalt des Status quo, Kunde). Nur was 2 von 3 überstand, gilt.

⚠️ **Ehrlich zum Umfang: die Prüfung lief nicht durch.** 32 Funde wurden gemeldet, aber
86 von 102 Prüfagenten brachen mit „session limit" ab. Bestätigt sind 3 Funde, 29 wurden
verworfen — bei einem Teil davon fehlte die vollständige Gegenprobe. **Die Prüfung ist zu
wiederholen**, insbesondere für `datenschutz.html`, `agb.html`, `challenge.html`, `index.html`
und `cart.js`, deren Verifikation fast vollständig ausfiel.

### 🔴→🟢 Bestätigt und behoben

| Fund | Datei | Was war falsch | Behoben |
|---|---|---|---|
| **Widerrufsbelehrung deckt Teillieferungen nicht ab** | `web/widerruf.html` | Die Belehrung nannte nur „die Waren in Besitz genommen". Versandseite und AGB § 5 (2) kündigen getrennte Pakete aber ausdrücklich an. Für diesen Fall verlangt die amtliche Musterbelehrung die Variante „**letzte** Ware". Eine unvollständige Belehrung ist abmahnfähig und verlängert die Widerrufsfrist auf 12 Monate + 14 Tage | ✅ Absatz für Mehrfach- und Teilsendungen ergänzt, im Browser gegengeprüft |
| **GPSR nennt keinen Hersteller** | alle 4 PDPs | Es stand nur „Verantwortlicher in der EU". Wer unter eigener Marke und eigenem Modellcode verkauft, ist nach Art. 3 Nr. 8 GPSR selbst **Hersteller** | ✅ auf „Hersteller und Verantwortlicher in der EU" geändert |
| **Cookie-Banner holt Einwilligung für TikTok** | `web/consent.js` | Der Text nannte fest „Meta und TikTok", `TIKTOK_PIXEL` ist aber leer — es wurde also Einwilligung für einen Dienst geholt, der nie startet | ✅ Text wird jetzt aus den konfigurierten IDs gebaut. Trägt jemand später TikTok ein, nennt der Banner ihn von selbst |

### 🟢 Selbst nachgerechnet: drei Kontrastfehler

Die Palette wurde nach WCAG durchgerechnet, statt sie zu schätzen. Ergebnis: **Gold `#C4995B`
auf hellem Grund ergibt nur 2,50:1.** Erforderlich sind 4,5:1 für Text und 3:1 für Fokusrahmen.

Betroffen waren `.klaerung .offen` (das „?" auf vier Seiten), `.ci-txt a:hover` im Warenkorb —
und der Fokusrahmen der Farbwahl, den ich **am selben Tag selbst eingebaut hatte**.

Neuer Token **`--gold-tief: #8A6B3B`** (4,74:1, gleicher Farbton) für alles, was auf hellem
Grund vorne liegt. `--gold` bleibt für Flächen — dort steht dunkle Schrift darauf, das trägt.

### 🟢 Farbwahl kleine Box — und der Fehler darin

Die Seite versprach „Weiß oder Blau", ohne dass man wählen konnte, und die Kasse kannte nur
eine Variante. Jetzt: Auswahl im Kaufpanel, Farbe geht als Warenkorb-Eigenschaft mit
(`properties[Farbe]`), zwei Farben werden zwei getrennte Positionen.

**Der Fehler in der ersten Fassung:** Ohne JavaScript fällt der Kauf-Knopf auf seinen normalen
`href` zurück — und der trägt die Farbe **nicht** mit. Der Kunde hätte Blau geklickt und Weiß
bekommen, ohne es zu merken. Jetzt ist die Wahl ohne JavaScript ausgeblendet. Lieber keine
Wahl als eine, die still verloren geht.

Im Browser gegengeprüft: `properties%5BFarbe%5D%3DBlau` steht in der Kassenkette, das
Warenkorb-Panel zeigt „Blau", ohne `js`-Klasse ist die Auswahl `display: none`.

### 🟢 QA-Messung nachgeholt (war seit Durchgang 2 offen)

| Breite | Ergebnis |
|---|---|
| 390 px | kein Überlauf, `scrollWidth` = Viewport, keine zu kleinen Tippziele außer Inline-Links (erlaubt) |
| 768 px | kein Überlauf, Kaufkopf stapelt korrekt einspaltig |
| 1440 px | kein Überlauf, `.voll` sitzt exakt 0–1440, mobile Kaufleiste ausgeblendet |

Der Überlauf-Melder schlägt bei geschlossenem Warenkorb-Panel an — das parkt per `transform`
rechts außerhalb. Kein Fehler, `scrollWidth` bleibt gleich.

**Strukturprüfung über alle 12 Seiten:** keine Bilder ohne `alt`, kein `img` ohne
`width`/`height`, genau ein `h1` je Seite, keine doppelten IDs, keine toten internen Links,
keine toten Anker, `title`/`description`/`canonical`/`og:url` überall vorhanden.

### 🟢 Vorschaubilder — alle 12 Seiten haben jetzt eins

Vorher hatten nur 4 Seiten ein `og:image`. Geteilte Links zeigten sonst eine leere Kachel.

- `img/ohrstoepsel-og.jpg` — die **Zeichnung von der Seite selbst** auf Markenfläche. Bewusst
  kein Foto: es gibt kein Lieferantenbild ohne eingebrannten Text oder fragliche
  Produktdarstellung (`_Doku/bild-audit.md`). Eine Zeichnung behauptet nichts Falsches.
- `img/challenge-og.jpg` — für die 7-Tage-Challenge, die Seite, die tatsächlich geteilt wird.
- `img/fokuwa-og.jpg` — Wortmarke plus Claim, für Impressum, AGB, Widerruf, Versand,
  Datenschutz und Kontakt.

Alle drei mit der echten Manrope-Datei gesetzt, Umlaute geprüft, Gold genau zweimal je Bild.

### 🟡 Bestätigt, aber bewusst NICHT von mir entschieden

**Impressum bietet nur E-Mail.** § 5 DDG verlangt einen zweiten Weg für unmittelbare
Kommunikation. Es steht bereits eine Reaktionszusage da („Antwort in der Regel innerhalb von
24 Stunden"), was verbreitet als ausreichend gilt — ein Skeptiker hat den Fund deshalb
abgelehnt. Sauber wäre eine Telefonnummer. **Das ist deine Entscheidung**, ich trage keine
Nummer ein, die du nicht freigegeben hast.

### 🟡 Korrektur an meiner eigenen Einschätzung aus Durchgang 7

Ich hatte notiert, eine Produktvergleichstabelle fehle. **Falsch** — jede Produktseite hat
bereits eine Abwahl-Sektion („Wenn nicht der Lärm das Problem ist", „Wenn das Sichtfenster
stört"), die die anderen drei Produkte mit Preis und ehrlicher Einordnung zeigt. Das ist
genau das, was der Teardown empfiehlt, nur besser verteilt als eine Tabelle.

### 🔴 Widerspruch in den Planungsdokumenten behoben

`plan/unit-economics.md` rechnete oben mit Ohrstöpsel 26,95 € und großer Box 44,95 €, unten
mit den heutigen 23,95 € und 49,95 €. Wer von oben las, bekam falsche BE-ROAS-Werte für eine
Werbeentscheidung. Der veraltete Abschnitt ist jetzt als überholt markiert.
`plan/sourcing-produkte.md` führte in der ID-Tabelle noch 26,95 € — korrigiert.

**Preise auf der Website selbst waren korrekt:** 23,95 / 26,95 / 39,95 / 49,95 € stimmen auf
allen Seiten, im JSON-LD und in `cart.js` überein.

### 🟡 Offen

| Punkt | Warum |
|---|---|
| **Prüfung wiederholen** | 86 von 102 Agenten abgebrochen, siehe oben |
| Widerrufstext in Shopify spiegeln | Die Shopify-Richtlinie im Store `w1yc0q-6q` hat die Teillieferungs-Ergänzung **noch nicht** — sonst weichen Landingpage und Checkout voneinander ab |
| Shopify-Preise gegenprüfen | Der Zugang hängt seit dem Umschalten von Ordvik an einer neuen Anmeldung |
| Zweiter Kontaktweg im Impressum | User-Entscheidung |
| Lieferzeit direkt am Kaufknopf | Beide Wettbewerber setzen sie dorthin; bei uns steht dort nur Widerruf und Zahlarten |

---

## Durchgang 9 — 20.07.2026 (Nachprüfung, diesmal vollständig durchgelaufen)

Die abgebrochene Prüfung aus Durchgang 8 wurde kleiner geschnitten wiederholt: 5 Prüfer auf
genau den Dateien, deren Verifikation ausgefallen war. **29 von 29 Agenten fertig**, keine
Abbrüche. 24 Funde gemeldet, **6 halten der Gegenprobe stand** — alle behoben.

### 🔴→🟢 Blocker: Gesperrter Speicher legte den Kauf still

`web/cart.js` verschluckte den Fehler beim Schreiben in `localStorage` (`catch (e) {}`) und
las danach denselben Speicher wieder aus. Ergebnis für den Kunden: Er klickt „In den
Warenkorb", die Schublade geht auf und ist **leer**. Er klickt nochmal — wieder leer. Keine
Meldung, kein Grund, kein Ausweg. Und weil der Klick-Handler immer `preventDefault()` rief,
war auch der normale Link zum Shopify-Warenkorb abgeschaltet — genau der Ausweg, der
funktioniert hätte. Zusätzlich feuerte `AddToCart` trotzdem: Meta hätte auf Warenkorb-
Ereignisse optimiert, die es nie gab.

Betroffen sind Browser mit „alle Website-Daten blockieren" (Firefox, Safari streng),
Unternehmens- und Kioskprofile sowie ein volles Speicherkontingent. Der Prüfer schätzte den
Anteil zunächst höher (In-App-Browser von Instagram), die Gegenprobe hat das korrigiert —
die laufen normal. Die Gruppe ist klein, **der Ausfall aber vollständig und stumm.**

**Behoben:** Der Warenkorb liegt jetzt primär im Arbeitsspeicher, `localStorage` ist nur noch
die Kopie für den Seitenwechsel. Ohne Speicher funktioniert der Kauf innerhalb der Seite
weiter, im Panel steht ein Klartext-Hinweis, `AddToCart` feuert nur bei tatsächlich gefülltem
Korb, und bleibt der Korb wider Erwarten leer, greift der echte Link zum Shopify-Warenkorb.

**Im Browser gegengeprüft mit hart blockiertem `setItem`:** Menge zählt, Panel zeigt das
Produkt, Warnung erscheint, Kassenkette wird korrekt gebaut.

### 🔴→🟢 Datenschutzerklärung behauptete das Gegenteil der Wirklichkeit

Abschnitt 4 sagte fett: **„Allein durch den Seitenaufruf wird deine IP-Adresse an niemanden
übermittelt."** Zwei Sätze darüber stand, dass Server-Logfiles inklusive IP erfasst werden —
ein Selbstwiderspruch im selben Abschnitt. Ein Hoster wurde nirgends genannt, obwohl er bei
jedem Aufruf die volle IP bekommt (Art. 13 Abs. 1 lit. e DSGVO).

**Behoben:** Netlify mit Anschrift, Auftragsverarbeitung nach Art. 28, US-Übermittlung über
Data Privacy Framework plus Standardvertragsklauseln, Löschfrist 30 Tage. Die falsche Aussage
ist auf „außer an unseren Hoster" korrigiert. Auch die zwei Stellen, die von „unserem eigenen
Server" sprachen, sind bereinigt — das stimmte nicht mehr.

> ⚠️ **Vor dem Livegang prüfen:** Steht dort wirklich Netlify? Wird woanders gehostet, muss
> der Name in Abschnitt 4 getauscht werden.

### 🔴→🟢 AGB: Pflichtangaben zum elektronischen Vertragsschluss fehlten komplett

§ 312i BGB und Art. 246c EGBGB verlangen die technischen Schritte bis zum Vertragsschluss,
die Korrekturmöglichkeit für Eingabefehler, die Vertragssprache und ob der Vertragstext
gespeichert wird. Davon stand **nichts** auf irgendeiner der 12 Seiten.

**Behoben:** § 2 hat drei neue Absätze — Ablauf vom Warenkorb bis zum Bezahlvorgang,
Korrektur von Eingabefehlern, Vertragssprache Deutsch und Speicherung des Vertragstextes.

### 🟢 Drei weitere Datenschutz-Lücken geschlossen

| Was fehlte | Jetzt |
|---|---|
| `_fbc` war nicht genannt, obwohl `consent.js` es beim Widerruf löscht; für beide Cookies fehlte die Laufzeit | Beide Cookies benannt, Laufzeit 90 Tage, Löschung beim Widerruf |
| Art. 26 DSGVO nur behauptet — das Wesentliche der Vereinbarung fehlte | Zusatzvereinbarung verlinkt, Kernaussage genannt (Meta trägt Art. 13/14 und 15–20), Hinweis dass Rechte auch bei uns geltend gemacht werden können |
| DSers nicht benannt, Drittlandübermittlung auf falsche Grundlage gestützt | Anbieter mit Sitz benannt, als Auftragsverarbeiter gekennzeichnet, auf **Standardvertragsklauseln** gestützt. Art. 49 Abs. 1 lit. b steht jetzt nur noch dort, wo er hingehört: bei der Weitergabe an den konkreten Versender |

### 🟢 Nach allen Änderungen gegengeprüft
Keine Doppelkodierung der Umlaute, keine toten Links oder Anker, keine „eigener Server"-Reste.

---

## Durchgang 10 — 22.07.2026 (Herstellerangaben eingearbeitet)

Ryans Team hat die Produktdaten geliefert (Screenshots vom 22.07., gesichert in
`legal/produkt-doku/lieferantenangaben-2026-07-22.md`). Damit fallen mehrere „noch offen"-
Vermerke weg — und ein Fehler wird sichtbar, der live teuer geworden wäre.

### 🔴→🟢 Die Seite bot eine Farbe an, die es nicht gibt

> „Polymer battery, supporting multiple languages, net weight 203g,
> **currently no white version available**"

`web/timer-box-klein.html` hatte seit dem 20.07. eine Farbwahl mit **Weiß als Voreinstellung**.
Wer gekauft hätte, hätte Weiß bestellt und Blau bekommen.

**Behoben:** Farbwahl entfernt, Datenblatt sagt „Blau (Weiß ist derzeit nicht lieferbar)",
`FARBEN` in `cart.js` geleert, Startseite auf das blaue Foto und den blauen Text umgestellt.

### 🔴→🟢 Der Fehler dahinter: alte Warenkörbe schleppen tote Farben mit

Beim Nachprüfen im Browser meldete der Warenkorb **weiterhin „Weiß"** an die Kasse, obwohl
die Auswahl längst weg war. Grund: Der Korb liegt in `localStorage`. Wer die Seite vorher
besucht hat, trägt seine alte Wahl mit sich — und bestellt eine Farbe, die es nicht mehr gibt.

Das wäre bei jeder künftigen Sortimentsänderung wieder passiert. `saeubern()` in `cart.js`
verwirft jetzt Farben, die nicht mehr in `FARBEN` stehen; der Artikel bleibt im Korb, nur die
tote Farbe fällt weg. Gegengeprüft: Kassen-URL enthält weder `properties` noch „Weiß".

> ⚠️ **Werkzeug-Hinweis:** Der Vorschau-Renderer hatte die alte `cart.js` gecached und führte
> sie weiter aus, obwohl die Datei auf der Platte schon korrigiert war. Der erste Testlauf
> zeigte deshalb einen Fehler, den es nicht mehr gab. Erst ein `fetch` mit Zufallsparameter
> plus `eval` der frischen Datei brachte das echte Ergebnis. **Bei künftigen JS-Tests in der
> Vorschau: immer prüfen, welche Fassung wirklich läuft.**

### 🟢 Ohrstöpsel: die größte offene Frage des Projekts ist beantwortet

> „Made of only silicone and ABS materials, with CE certification"

Kein Elektronikbauteil. Damit **kein ElektroG und kein BattG** für FW-EP01 — nur GPSR und
Verpackungsregister. Die Seite sagte bisher „nach Herstellerangabe keine — ich lasse das
gerade schriftlich bestätigen". Jetzt steht dort die belegte Angabe, dazu Material, Gewicht
21,8 g, vier Größen (XS/S/M/L) und die CE-Kennzeichnung. Auch im GPSR-Block ersetzt.

### 🟢 Große Box: „Batterie leer" ist beantwortet, ein Maß war falsch

Aus der beiliegenden Anleitung: Werden die Batterien während des Countdowns entfernt,
**friert der Timer ein** und läuft nach dem Wechsel weiter. Die Box springt nicht auf. Aus
dem Fragezeichen auf der Produktseite wurde ein Häkchen — plus der praktische Rat,
Ersatzbatterien bereitzulegen.

**Nebenbei ein Zahlendreher gefunden:** Die Seite nannte „23,9 × 13,1 × **9,6** cm",
Herstellerangabe ist **19,6 cm**. Die Box ist doppelt so hoch wie angegeben. Korrigiert,
dazu Gewicht 440 g, 30-Tage-Maximum, Sofortverriegelung und englische Anleitung ergänzt.

### 🟡 Was daraus noch folgt, aber nicht die Website betrifft

| Punkt | Folge |
|---|---|
| **Ryan ist Zollanmelder** („registration of filed importers is on our side") | Einfuhrumsatzsteuer läuft **nicht** auf Benjamin → auch bei Regelbesteuerung nicht abziehbar. Schwächt den Fall für den § 19-Verzicht, `legal/umsatzsteuer-entscheidung.md` neu bewerten |
| **3 € EU-Steuer pro HS-Code** | Unklar, ob je Bestellung oder je Produktart. Bei Einzelversand kippt das die Kalkulation bei Würfel und Ohrstöpseln |
| **Preisvergleich** | Ryan besser bei der großen Box (24,12 statt 35,85 €), **schlechter beim Würfel** (11,12 statt 5,79 €) |
| **Deutsche Anleitung erst ab 1.000 Stück** | Für den Start liegt nur eine englische bei |
| **QC bleibt Sichtprüfung** | „obvious defects", weiterhin keine Funktionsprüfung von Schloss oder Timer |

### 🟡 Weiterhin offen beim Hersteller

Akkuchemie und -gewicht (Würfel und kleine Box), Verpackungsgewichte für drei der vier
Produkte, CE-Konformitätserklärungen als Dokument.

---

## Durchgang 11 — 22.07.2026 (Bilder auf allen Seiten, Startseite neu)

### 🟢 Die Startseite hat jetzt Bilder

Vorher: **null Fotos**, drei von vier Produkten als Textliste. Jetzt bekommt jedes Gerät
Bild und Text nebeneinander, mit wechselnder Seite (`.geraet`, `:nth-child(even)`). Kein
Karten-Raster — der Rhythmus entsteht aus dem Seitenwechsel und daraus, dass die vier Bilder
verschiedene Formate haben (1:1, 10:7, 19:9, Zeichnung).

Dazu: die Fußzeile verlinkte nur **ein** Produkt, jetzt alle vier. Und die Seite kippte
zweimal die Farbfläche, obwohl die Marke genau **eine** Kippung erlaubt — jetzt kippt sie
einmal und bleibt bis zum Fuß grün.

### 🔴→🟢 Der Hero konnte dauerhaft schief stehen

Die erste Fassung setzte die Schräglage per CSS fest und ließ `app.js` die Klasse
`.gerastet` nachreichen. Bleibt dieser Schritt aus, steht das Foto **für immer schief**.

Genau das ist im Test passiert: Der Vorschau-Tab lag im Hintergrund, `requestAnimationFrame`
feuert dort nicht, die Klasse kam nie an. Dasselbe passiert bei jedem Besucher, der die Seite
in einem Hintergrund-Tab öffnet — oder wenn `app.js` aus irgendeinem Grund nicht lädt.

**Jetzt eine CSS-Animation mit `both`.** Die Ruhelage ist der Endzustand: Läuft die Animation
nicht, liegt das Bild einfach gerade. Fehlerfall = Normalfall, ganz ohne JavaScript.

### 🔴→🟢 Die kleine Box zeigte überall die falsche Farbe

Nachdem der Hersteller bestätigt hat, dass **Weiß nicht lieferbar** ist, zeigten weiterhin
die weiße Variante: das Hauptbild der Produktseite, das `og:image` und das Bild im JSON-LD —
also das, was Google und WhatsApp anzeigen.

Neues Bild `lb02-blau.webp` aus dem blauen Lieferantenfoto gebaut. Der Zuschnitt endet
oberhalb des Handy-Displays, damit **kein chinesischer Text** ins Bild kommt; der weiße
Hintergrund wurde per Flood-Fill auf Creme gezogen (Toleranz 6), sonst hätte sich ein heller
Kasten von der Markenfläche abgehoben.

### 🟢 Galerien statt Einzelbild

Alle drei Produktseiten mit Foto haben jetzt eine kleine Galerie: großes Bild plus Thumbnails,
harter Wechsel ohne Fade (sonst wäre es die zweite Bewegung). Ohne JavaScript liegen die
Bilder nebeneinander statt tote Knöpfe zu zeigen.

Die Ohrstöpsel behalten die Zeichnung — begründet direkt darunter, nicht als Platzhalter.

### 🟢 Vorschaubilder als JPEG

`og:image` war bei den Produktseiten auf 1200×1200-Dateien gesetzt, die aus 800 px
hochgerechnet und sichtbar weich waren. Jetzt drei echte 1200×630-JPEGs. **Bewusst JPEG und
nicht WebP** — WhatsApp und einige Crawler zeigen WebP nicht zuverlässig.

### 🟢 Aufgeräumt

Sechs nicht mehr verwendete Bilder nach `produktbilder/_ausgemustert/` verschoben —
**außerhalb von `web/`**, weil beim Netlify-Deploy alles im Ordner öffentlich abrufbar wird.
`web/img/` enthält jetzt 13 Dateien, zusammen 304 KB.

### 🟡 Was ich NICHT verifizieren konnte

**Die Vorschau liefert gecachte Dateien.** Sowohl bei `cart.js` als auch bei `brand.css` lief
im Browser eine ältere Fassung, während die Datei auf der Platte längst korrigiert war. Der
erste Testlauf zeigte deshalb Fehler, die es nicht mehr gab.

Geprüft ist daher: Struktur, alle Bildverweise, Zeilenreihenfolge, keine doppelten IDs, keine
toten Links. **Nicht geprüft: wie die neue Startseite tatsächlich aussieht.** Das braucht
einen Blick von außen — oder einen Browser, der nicht cached.

---

## Durchgang 12 — 22.07.2026 (Startseite als Laden, Ohrstöpsel bekommen Bilder)

Zwei Rückmeldungen des Inhabers: *„für die ohrstöpsel sind immernoch keine bilder da"* und
*„ich will nicht dass oben so fett dieser fokus würfel ist, es soll ein shop sein."*

### 🟢 Die Startseite ist jetzt ein Laden

Vorher führte die Seite mit einem großen Würfel-Foto und einem Markensatz — das las sich wie
eine Einzelprodukt-Kampagne. Jetzt: kurze Überschrift, dann sofort **vier gleich große
Produktkacheln** mit Bild, Kurzbeschreibung und Preis (`.regal` / `.ware`).

Die Reihenfolge folgt dem Preis von günstig nach teuer, nicht der Sympathie. Vier Spalten auf
großen Schirmen, zwei auf Tablets, eine auf dem Handy.

Die Markenteile — Kippung, Entscheidungshilfe, Challenge, Notiz — stehen weiterhin darunter.
Erst der Laden, dann die Haltung.

### 🟢 Die Ohrstöpsel haben Bilder

Möglich wurde das durch die Herstellerauskunft vom 22.07.: **nur Silikon und ABS, keine
Elektronik.** Genau deshalb waren die Bilder vorher verworfen — das sichtbare Gitter sah nach
Lautsprecher aus, während die Seite „keine Elektronik" behauptete. Der Widerspruch ist weg.

Zwei Bilder, bewusst unterschiedlich ehrlich:
- **`ep01-render.webp`** — die schöne Herstellergrafik. In der Bildunterschrift steht
  ausdrücklich, dass es **kein Foto** ist, sondern am Computer erzeugt.
- **`ep01-echt.webp`** — eine echte Aufnahme aus der Verpackung: Stöpsel im Etui plus vier
  Ersatzaufsätze. Belegt sichtbar die Angabe „vier Größen".

Dazu `og-ep01.jpg` als Vorschaubild. Die Seite hatte als einzige Produktseite **gar kein
Bildfeld im JSON-LD** — jetzt mit Bild, Material und Gewicht.

### 🔴→🟢 Derselbe Schief-Fehler steckte noch in allen Zeichnungen

In Durchgang 11 hatte ich das Hero-Foto von JavaScript auf CSS-Animation umgestellt, weil es
sonst dauerhaft schief stehen bleibt. **Die `.kippt`-Zeichnungen auf den Produktseiten hatten
denselben Fehler** — ich hatte nur das Hero repariert, nicht die Ursache.

Jetzt beide über `@keyframes einrasten` mit `both`: Läuft die Animation nicht, steht die
Zeichnung gerade. Betrifft drei Produktseiten.

### 🟢 Aufgeräumt
`.heroBild`, `.geraet` und `.preisrand` sind nicht mehr in Gebrauch und aus `brand.css`
entfernt. `ohrstoepsel-og.jpg` nach `produktbilder/_ausgemustert/` verschoben.

### 🟡 Offen bei den Ohrstöpseln
Die Herstellergrafik zeigt eine **dunkelblaue** Ausführung, das Datenblatt sagt **Schwarz**;
das echte Foto zeigt Schwarz. Beim Lieferanten nachfragen, welche Farbe tatsächlich geliefert
wird — und ob es mehrere gibt.
