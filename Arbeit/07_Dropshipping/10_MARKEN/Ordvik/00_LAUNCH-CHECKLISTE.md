# ORDVIK — Was fehlt bis zum Launch

Stand: 20.07.2026. Reihenfolge = sinnvolle Abarbeitung. **[DU]** = nur du (Login/Zahlung/Identität), **[CLAUDE]** = kann ich im neuen Chat erledigen.

---

## ✅ ERLEDIGT AM 20.07.

| Was | Ergebnis |
|---|---|
| **Store-Handle** | `ordna-store` → **`ordvik-store`**. In `cart.js`, `consent.js` und den drei PDP-Skripten nachgezogen, Kassenkette live getestet (2 Artikel, beide Farben korrekt, 64,90 €). |
| **Überverkauf-Schutz** | Alle 4 Produkte: Verfolgung **an**, „Verkaufen wenn nicht vorrätig: **Aus**", Bestand **20**. Damit wird auch blockiert, wer den Artikel schon im Korb hat — Shopify prüft beim Bezahlen. ⚠️ Die 20 ist eine Notbremse, kein echter Lieferantenbestand: **mitzählen und rechtzeitig hochsetzen**. |
| **Klaviyo** | Konto fertig eingerichtet (Adresse Deutschland, Absender Ordvik, nur E-Mail-Kanal), Shopify verbunden, **Double-Opt-In aktiv**. Key `Yq2ub6`, Liste `TpKBc7`. |
| **Newsletter auf der Website** | `website/newsletter.js` baut ein Anmeldeband vor den Footer, auf **allen 11 Seiten**. Anbindung gegen Klaviyo verifiziert (HTTP 202). Kein Klaviyo-Skript im Seitenaufruf → DSGVO-Linie von gestern bleibt intakt. |
| **Rabattcode** | **WILLKOMMEN5** — 5 % auf die Bestellung, eine Nutzung pro Kunde, aktiv. |
| **Datenschutzerklärung** | Eigene Abschnitte zu **Klaviyo**, **Meta-Pixel** und **Cookie-Hinweis** ergänzt. Die früher notierte Lücke („Shopify-Automatik nennt Pixel und Banner nicht") ist damit zu. |

| **Mehrere Pakete** | Geprüft: die 4 Produkte kommen von **4 verschiedenen AliExpress-Verkäufern** → jede Mehrfachbestellung wird zwangsläufig zu mehreren Paketen. Hinweis eingebaut in Versandseite, **Warenkorb** (erscheint ab 2 verschiedenen Produkten), Shopify-Versandrichtlinie und **Versandbestätigungsmail** (nur bei Teillieferung). |
| **Bestellbestätigung** | ✅ **geprüft — war schon rechtskonform.** Shopify hängt bei deutschen Bestellungen AGB + Widerrufsbelehrung als PDF an (§ 312f BGB). Inhalt vollständig: vierzehn Tage, Anschrift, Muster-Widerrufsformular, Wertersatz, Rücksendekosten. |
| **Retouren-Regeln** | ✅ `_Doku/retouren-regeln.md` — feste Entscheidung nach Warenwert, damit du nicht bei jeder Retoure neu rechnest. Kulturbeutel/Packwürfel: erstatten und behalten lassen. Tasche: zurückfordern. |
| **Buchhaltung** | ✅ zentral in `00_FIRMA/20_Finanzen/`: GoBD-Verfahrensdoku + Rechnungsnummern-System. **Eine Buchhaltung über alle Marken** — sie gehören derselben Person. |
| **§19-Grenze** | ⚠️ Geklärt: Webdesign (Dogmenti) ist **dasselbe** Unternehmen → zählt in dieselbe 25.000-€-Grenze. Auch Einnahmen von **vor** dem Shop-Start. |
| **LUCID** | ⚠️ Neu dokumentiert: **jede** Marke muss in der einen Registrierung einzeln eingetragen sein. Fehlt eine → Vertriebsverbot + Bußgeld. Als Pflichtschritt in `NEUE-MARKE.md`. |

**Daraus folgt sofort:**
- ⬜ **[DU] Netlify neu deployen** — der Stapel ist inzwischen groß: neuer Handle, Warenkorb-Fix, 29,95 €, Cloudflare, Video, Farbwechsel, Rechtstexte, Logo, **und jetzt das Newsletter-Band**. Ohne Deploy sieht der Kunde nichts davon.
- ~~**[DU] Willkommens-Flow in Klaviyo**~~ → **am 30.07. erledigt, aber anders als gedacht: es
  braucht überhaupt keinen Flow.** Der Code steht jetzt auf Klaviyos **Success page** (der Seite
  nach dem Bestätigungsklick). Damit bekommt ihn nur, wer bestätigt hat — und er hängt an keiner
  Marketing-Zustellung. Ein Flow lohnt erst, wenn echte Newsletter-Strecken kommen.
- ~~**[CLAUDE] Klaviyo-Bestätigungsseiten eindeutschen**~~ → **am 30.07. erledigt** für
  Opt-in-Mail (samt Betreff und Knopf) und Success page. **Offen bleibt nur die „Subscribe
  page"** — nur per Direktlink erreichbar, Block enthält eingebettetes `style` +
  Template-Variable, deshalb bewusst zurückgestellt.
  ⚠️ **Alles liegt als Entwurf — „Publish" in Klaviyo ist noch nicht gedrückt** (Anzeige
  **EDITING** statt **LIVE**). Ein Klick schaltet alle vier Stufen gemeinsam scharf.

---

> ✅ **„15 Fächer" geprüft und in Ordnung (19.07.).** Kurzzeitig bestand der Verdacht, die Zahl sei falsch (ein Lieferantenbild sagt „9 INTERIOR POCKETS"). Das Listing selbst nennt aber ausdrücklich **„15 Fächern … 15-teiliger Organisation"** — die 9 sind nur die *Innen*fächer. Kein Widerspruch, kein Blocker. Maße und Gewicht ebenfalls bestätigt. Einzige Nacharbeit: beim Auspacken einmal nachzählen und die Aufzählung auf der Produktseite so ergänzen, dass sie wirklich auf 15 kommt (aktuell listet sie nur 12–14 einzeln auf).

## 🔴 BLOCKER — ohne das kann niemand kaufen

| # | Was | Wer |
|---|---|---|
| ~~A~~ | ✅ **ERLEDIGT 20.07. — Weg 1 gewählt (Eigenmarke).** Der GPSR-Block aller 4 Produktseiten nennt jetzt **„Hersteller & Verantwortlicher (EU): Ordvik – Benjamin Nino Zänker"** mit Anschrift und E-Mail, plus einem Satz, warum Ordvik Hersteller ist. Auf 412 px und 1280 px gegengeprüft, Layout unverändert.<br>⚠️ **Damit hängt an dir:** volle Herstellerhaftung · **eigene Risikobewertung und technische Unterlagen** (Art. 9 GPSR, gibt es noch nicht) · **Art. 11: Name und Anschrift müssen auch auf Produkt oder Verpackung stehen** — beim ersten Wareneingang kontrollieren, das löst keine Website.<br>⬜ Rest: Shopify-Produkttexte nennen die Herstellerangabe noch nicht (nur relevant, wenn jemand direkt auf die Shopify-Storefront geht). | ✅ |
| ~~A-alt~~ | 🆕 **GPSR Art. 19: Herstellerangabe fehlt auf allen 4 Produktseiten. → DEINE ENTSCHEIDUNG, ich setze sie dann um.** Aktuell steht dort nur „Verantwortlicher (EU): Benjamin Nino Zänker". Das Gesetz verlangt **zusätzlich** Name, Postanschrift und E-Mail des **Herstellers**. Die Händlerangabe ersetzt das nicht. Das ist **ohne Testkauf von jeder Seite ablesbar** — also genau die Sorte Mangel, die abgemahnt wird (belegter Fall: 357 €, Verband Sozialer Wettbewerb).<br><br>**Weg 1 — Eigenmarke (meine Empfehlung):** Die Produkte heißen bereits „Ordvik Packwürfel-Set" usw. Wer unter eigenem Namen verkauft, **gilt nach Art. 13 GPSR ohnehin schon als Hersteller** — diese Rolle ist durch die Produktbenennung faktisch bereits gewählt, die Angabe macht sie nur sichtbar. Ich ergänze dann eine Zeile „Hersteller: Ordvik, Benjamin Nino Zänker, Hindenburgdamm 135, 12203 Berlin, bnjmn.business0@gmail.com". ⚠️ **Der Preis ist real:** volle Herstellerhaftung samt eigener Risikobewertung und technischer Unterlagen.<br>**Weg 2 — neutral verkaufen:** Markennamen aus Produkttiteln und GPSR-Block entfernen, dann bei allen vier AliExpress-Verkäufern Herstellername, vollständige Anschrift und E-Mail **schriftlich** anfordern. Wer nicht liefert, dessen Produkt darf nicht verkauft werden. Bedeutet: Die Marke verschwindet aus den Produktnamen.<br><br>**Warum ich das nicht selbst entschieden habe:** Weg 1 begründet eine Haftung, die dich persönlich trifft. Das ist keine Textänderung, die nebenbei passieren darf. Sag mir den Weg, dann ist es in zehn Minuten umgesetzt.<br>➕ **Unabhängig davon:** Art. 11 GPSR verlangt Name und Anschrift des **Einführers auf dem Produkt oder der Verpackung**. Beim ersten Wareneingang kontrollieren. | **[DU]** entscheiden · **[CLAUDE]** umsetzen |
| **B** | 🆕 **LUCID/Verpackungsregister — erledigen statt klären.** Grundsätzlich ist der *Versender* registrierungspflichtig. Sitzt der außerhalb der EU und ist nicht registriert — und vier chinesische AliExpress-Verkäufer sind das mit sehr hoher Wahrscheinlichkeit nicht — greift **§ 9 Abs. 5 VerpackG: Vertriebsverbot für dich**. **Konkret:** selbst bei LUCID registrieren (kostenlos, ~15 Minuten) und die Versandverpackung bei einem dualen System lizenzieren (Kleinstmenge, grob 18–150 €/Jahr). Das beseitigt das Risiko unabhängig davon, wie die Zuständigkeitsfrage juristisch ausginge — und ist billiger als jede Klärung. ⚠️ Vor dem 12.08.2026 gegenprüfen, ob die neue EU-Verpackungsverordnung daran etwas ändert. | **[DU]** |

| # | Was | Wer | Wo |
|---|---|---|---|
| ~~1~~ | ✅ **ERLEDIGT (nachgeprüft 19.07.).** Shopify Payments ist **aktiv**: „Zahlungen werden akzeptiert", „Auszahlungen werden erhalten", Auszahlungskonto **N26 ****6946 (EUR)**. Die alte Notiz „Setup unvollständig" war veraltet. | — | — |
| ~~3~~ | ✅ **ERLEDIGT (nachgeprüft 19.07.).** Plan ist **Basic** — 1 €/Monat bis **14.10.2026**, danach 36 €. **Nicht** der teure Advanced. Kartengebühren 2,1 % + 0,30 €. | — | — |
| **1neu** | ⛔ **GESCHÄFTSADRESSE FEHLT — das ist der eigentliche Blocker.** Shopify blockt mit: *„Um deinen Shop zu eröffnen, zu verkaufen und bezahlt zu werden, musst du deine Geschäftsadresse angeben."* Die Abfrage erscheint als Pflicht-Dialog und versperrt auch die Onlineshop-Einstellungen. **Muss ich dir überlassen** — es ist ein Formular mit Personendaten im Abo-/Abrechnungsablauf. Einzutragen: Benjamin Nino Zänker · Hindenburgdamm 135 · 12203 Berlin · +49 1590 6809155. | **[DU]** | Der Dialog erscheint automatisch bei Einstellungen → Onlineshop |
| ~~2a~~ | ✅ **WARENKORB GETESTET UND FUNKTIONIERT (19.07., live gegen den offenen Shop).** Zwei Artikel über die verkettete Weiterleitung gelegt → Shopify-Warenkorb enthielt **beide Positionen mit korrekter Farbe** (Kabel-Organizer „Blau", Packwürfel „Beige"), Summe 57,90 €, Checkout öffnete sich. Kein Handlungsbedarf. | ✅ |
| ~~2b~~ | ✅ **Passwortschutz ist AUS** (bestätigt: „Onlineshop ist für alle geöffnet"). Netlify neu deployed. | ✅ |
| ~~2c~~ | ✅ **SEO/Teilen-Vorschau gesetzt:** Startseiten-Titel „Ordvik – Taschen und Organizer für Ordnung im Gepäck" (52/70) + Meta-Beschreibung (175/320), gespeichert. ⬜ **Offen: Teilen-Bild hochladen.** Fertig gebaut in `assets/social/ordvik-social.jpg` (1200×628, Markenlook). Shopify → Onlineshop → Konfigurationen → „Bild hinzufügen". **Muss von Hand** — das Feld liegt in einem fremden Rahmen, den ich nicht bedienen kann. | **[DU]** 1 Klick |
| ~~2a-alt~~ | ✅ **ERLEDIGT — am 30.07.2026 von mir durchgeklickt, Test bestanden.** Zwei verschiedene Artikel mit unterschiedlicher Farbe in den Warenkorb (Packwürfel „Beige" + Kulturbeutel „Dunkelblau"), „Zur Kasse" geklickt. Im Shopify-Checkout kamen an: **„Ordvik Kulturbeutel … Farbe: Dunkelblau" 29,95 €** und **„Ordvik Packwürfel-Set … Farbe: Beige" 34,95 €**, „Zwischensumme · 2 Artikel · 64,90 €", Gesamt EUR 64,90 €. Die verkettete `/cart/add`-Weiterleitung trägt die Farbwahl also zuverlässig durch — **kein Umbau auf den Sammel-Link nötig.** Der Warenkorb wurde dabei über den echten `cart.js` gefüllt (`OrdvikCart.add`), nicht über eine nachgebaute URL. | ✅ |
| ~~2~~ | ✅ **Passwortschutz ist AUS — am 30.07. nachgeprüft.** `ordvik-store.myshopify.com` liefert den echten Storefront aus (Titel „Ordvik – Taschen und Organizer für Ordnung im Gepäck"), kein `/password`-Redirect. Die Zeile „Shop ist weiter dicht" vom 19.07. widersprach schon damals Punkt 2b und ist erledigt.<br>**Dabei ebenfalls bestätigt: die Zahlarten sind live** — Shop Pay, PayPal, Google Pay, Kreditkarte, Klarna erscheinen im Checkout. Die alte Notiz „keine aktive Zahlungsmethode" ist überholt. | ✅ |
| 4 | **Gewerbe angemeldet?** Ohne Gewerbeanmeldung darfst du nicht verkaufen. Dazu: **LUCID / Verpackungsregister** (Pflicht, sonst Abmahnung + Bußgeld), Steuernummer beim Finanzamt. | **[DU]** | Gewerbeamt Berlin online, `lucid.verpackungsregister.org` |

---

## 🖼️ OFFEN AUS DEM 2. BILD-AUDIT (19.07.)

| # | Was | Dringlichkeit |
|---|---|---|
| ~~E~~ | ✅ **ERLEDIGT.** Der Sneaker ist weg — Bild auf den oberen Ausschnitt beschnitten, Würfel/Koffer/Sonnenbrille bleiben. | ✅ |
| ~~J~~ | ✅ **Bildwechsel bei Farbauswahl läuft bei allen drei Produkten mit Farben** (Kulturbeutel, Kabel-Organizer, Packwürfel). | ✅ |
| ~~L~~ | ✅ **Gelöst durch Entfernen.** „Grau" ist raus aus Picker, Specs und FAQ — wir hatten kein Bild dafür, und eine Farbe ohne Vorschau ist schlechter als keine Farbe. **Der Lieferant bietet Grau weiterhin an**: sobald ein Bild da ist, in zwei Minuten wieder drin. |  ✅ |
| ~~Galerie~~ | ✅ **Packwürfel-Galerie zeigt jetzt durchgehend Beige.** Vorher stand ein rosa Bild zwischen drei beigen — verwirrend. Farbe wechselt nur noch über den Picker. Neu: **Abschnitt „Drei Töne, ein Set"** am Seitenende zeigt alle Farben nebeneinander mit Farbpunkt und Namen. | ✅ |
| L-alt | ⚠️ ~~**Packwürfel „Grau" hat kein Bild.**~~ Klick auf Grau lässt das beige Hauptbild stehen → wirkt, als sei Grau = Beige. **Entweder Bild beschaffen oder die Farbe aus dem Picker nehmen.** | **hoch** |
| ~~F~~ | ✅ **ERLEDIGT.** Die zwei unscharfen Makros sind gelöscht. Beim Lieferanten lagen **saubere Fotos aller drei Farben** (Grau/Dunkelblau/Schwarz), textfrei, gleicher Aufbau → als `kulturbeutel-grau/-dunkelblau/-schwarz.jpg` aufbereitet, in Galerie, Feature-Reihen und JSON-LD eingesetzt. | ✅ |
| ~~J-Kulturbeutel~~ | ✅ **Bildwechsel bei Farbauswahl läuft** (Kulturbeutel): Klick auf eine Farbe tauscht das Hauptbild gegen das echte Foto dieser Farbe. Farbfelder auf die **gemessenen** Werte gesetzt (Grau `#67696D`, Dunkelblau `#314461`, Schwarz `#1D1F23`). | ✅ |
| G-neu | ⛔ **Organizer-Tasche: Lieferant hat KEINE weiteren Fotos.** Am 19.07. das AliExpress-Listing (1005011812226310) direkt geprüft — es enthält **exakt dieselben 7 Bilder**, die wir schon haben. Davon brauchbar: nur 2 (beide dieselbe Außenansicht). Das Innenraum-Foto zeigt die **cremefarbene** Tasche mit dem Vermerk „The color inside the black bag is black" — ein Innenbild der schwarzen Tasche existiert nicht. ➡️ **Nur zwei Auswege: eigene Fotos (du bestellst ohnehin) oder anderer Lieferant mit besseren Bildern.** Bildbearbeitung hilft hier nicht, es fehlt schlicht das Material. | **[DU]** entscheiden |
| ~~Tab~~ | ✅ **Behoben:** Impressum/AGB/Widerruf usw. öffneten in einem **neuen Tab** (`target="_blank"` stammte noch aus der Zeit, als die Links zu Shopify führten). Jetzt bleiben alle im selben Tab. | ✅ |
| M | **Checkout-Konfiguration heißt „Konfiguration für My Store 4"** — Altlast aus dem gelöschten Duplikat-Store. Kosmetisch, aber unsauber. Umbenennen unter Einstellungen → Checkout. | niedrig |
| G | ~~**Organizer-Tasche hat faktisch nur EIN Foto**~~ in drei Zoomstufen — Galerie *und* alle drei Feature-Reihen. Beim 54,95-€-Bestseller. Löst nur ein eigenes Foto. | mittel |
| H | **`packwuerfel-2` und `-5` sind Zwillinge** (gleiches Setting, benachbarte Miniaturen). Eines tauschen. | mittel |
| I | **Farben der anderen Produkte gegenprüfen** — beim Packwürfel war „Blau" in Wahrheit Mintgrün (korrigiert). Kabel-Organizer und Kulturbeutel sind noch nicht geprüft. | mittel |
| J | **Bild pro Farbe anzeigen** — Quellbilder sind gefunden (`ae-pic-a1.aliexpress-media.com`), tragen aber eingebrannten Text. Sauberer Zuschnitt steht noch aus. | mittel |
| K | Uneinheitliche Hintergründe je Galerie (weiß vs. creme); `kabel-organizer-5` sitzt zu klein in der Fläche; Hero hotlinkt ein externes Pexels-Bild. | niedrig |

---

## 🔵 NEU 19.07. — Designbruch zwischen den zwei Schaufenstern

| # | Was | Wer |
|---|---|---|
| ~~A~~ | ✅ **Rechtstexte laufen jetzt über eigene Seiten** (`impressum/kontakt/versand/widerruf/agb.html`) im Ordvik-Design. Vorher führten 30 Footer-Links auf Shopifys englisches Demo-Theme. Inhalt unverändert aus den Shopify-Richtlinien übernommen. | ✅ |
| B | ⚠️ **Rechtstexte in Shopify nennen noch „MARLO·ORDNA".** Auf unseren Seiten korrigiert, in Shopify **nicht**. Das Impressum nennt dort also einen anderen Firmennamen als der Shop heißt. → Einstellungen → Richtlinien, „MARLO·ORDNA" durch „Ordvik" ersetzen (5 Stellen). | **[CLAUDE]** kann ich machen |
| C | **Checkout-Branding setzen** — Logo + Markenfarben unter Einstellungen → Checkout. Das ist die Seite, auf der bezahlt wird, und der letzte verbliebene Designbruch. | **[CLAUDE]** vorbereiten · **[DU]** ggf. bestätigen |
| D | **Shopify-Startseite** trägt weiter Shopifys englischen Demo-Inhalt („Browse our latest products"). Entweder auf die Netlify-Site weiterleiten oder das Theme in Markenfarben bringen. | offen |

---

## 🟠 WICHTIG — beeinflusst direkt, ob Werbung sich lohnt

| # | Was | Wer |
|---|---|---|
| 5 | **Website neu deployen (Netlify)** — der Meta-Pixel `1695156551761856` steht zwar in `website/consent.js`, ist aber **erst nach dem Redeploy live**. Ohne das misst du nichts. **Jetzt zusätzlich drin: das neue Logo + Favicon auf allen 5 Seiten.** Netlify-Site „ordvik" öffnen → Deploys → Ordner `website/` per Drag & Drop hochladen. | **[DU]** (Datei-Upload) |
| ~~6b~~ | ✅ **SEO-Technik nachgeholt (20.07.)** — die Punkte, die als „geht erst mit Domain" galten, gehen mit der Netlify-Adresse genauso: `canonical` + `og:url` + `og:site_name` + `twitter:card` auf allen 11 Seiten, dazu **`robots.txt`** und **`sitemap.xml`**. 🔴 **Dabei ein echter Fehler gefunden:** `og:image` war **relativ** — geteilte Links hätten überall eine Textkarte **ohne Bild** ergeben, auch in Anzeigen. Jetzt absolut. ⚠️ Bei Domainwechsel: 11 HTML-Dateien + sitemap.xml + robots.txt nachziehen. | ✅ |
| ~~6~~ | ⏸️ **ZURÜCKGESTELLT (User-Entscheid 19.07.): erstmal Netlify-Subdomain bis zu den ersten Verkäufen.** Kein Domainkauf nötig zum Start. `og:url` + `canonical` bleiben deshalb offen — die setze ich, sobald eine feste Adresse steht. **Gut zu wissen:** `ordvik.de` ist frei (geprüft 19.07.) und kostet ~10 €/Jahr; falls dir jemand zuvorkommt, wäre das ärgerlich. Reservieren kostet wenig, drängt aber nicht. **Domain kaufen + verbinden** (`ordvik.de`). Danach in allen Seiten `og:url` + `canonical` ergänzen. ✅ **Markencheck erledigt 19.07.** (TMview = DPMA + EUIPO + intl.): **kein einziges „Ordvik" eingetragen**, weltweit nicht. Alle 25 Treffer waren Nordvik/Njordvik/Nördvik/Fjordvik. ⚠️ Einziges Risiko: **„Fjordvik" (DE-Marke, Klasse 18/21/25/35)** — Klasse 18 = Taschen, also unsere Klasse. Unterschied liegt am Wortanfang (Fj- vs. O-), Verwechslungsgefahr daher gering, aber vor einer eigenen Anmeldung kurz anwaltlich gegenchecken. `ordvik.com` ist belegt (geparkt), `ordvik.shop` frei. | **[DU]** kaufen · **[CLAUDE]** einbauen |
| 7 | **Echte Produktfotos** — größter Hebel für die Conversion. Aktuell nur Lieferantenbilder von AliExpress (sieht jeder Konkurrent auch so). Ein Produkt selbst bestellen und 6–8 eigene Fotos machen bringt mehr als jede Textänderung. ⚠️ **Aufgewertet 20.07.: Das ist keine Optik-, sondern eine Margenfrage.** Der Amazon-Vergleich zeigt, dass dieselben Lieferantenbilder dort unter fremdem Markennamen für 25–33 € stehen — eine **Rückwärts-Bildersuche führt vom 54,95-€-Angebot direkt zum billigeren**. Solange die Fotos fremd sind, ist unser Preisaufschlag einen Bildklick weit tragfähig. | **[DU]** fotografieren · **[CLAUDE]** einbauen |
| **15** | 🆕 **Beim ersten Wareneingang: nachmessen, nachwiegen, beriechen.** Unsere Specs (36 × 26 × 14 cm, 0,65 kg usw.) stammen aus **Lieferanten-Listings**, nicht aus eigener Messung. Falsche Maß- und Gewichtsangaben sind ein belegter 3-Sterne-Grund in dieser Warengruppe (ASIN B07QPV9JSG: 1 cm Abweichung im Innenmaß · B09Y88QB9C: 100 g angegeben, 159 g gewogen). Außerdem: **Teile zählen** (fehlender Lieferumfang ist ebenfalls belegt) und **Farbe gegen unsere Swatches halten**. Ergebnisse an mich → ich ziehe Specs, FAQ und Tabellen nach. | **[DU]** messen · **[CLAUDE]** einpflegen |
| **17** | 🆕🔴 **DIE ERSTE TESTBESTELLUNG — vorziehen, nicht aufschieben.** Die Marktrecherche kam an fünf Stellen unabhängig voneinander zum selben Schluss: **Eine einzige Bestellung klärt mehr offene Fragen als jede weitere Recherche.** Sie beantwortet auf einmal: (1) Sind die **6,30 € Lieferantenversand** im Einkaufspreis schon enthalten? — das ist die folgenreichste ungeprüfte Zahl im ganzen Projekt und entscheidet über alle vier Deckungsbeiträge. (2) Wer trägt die **neuen 3 € Zoll** — eingepreist oder wird der Kunde beim Zusteller zur Kasse gebeten? (3) Stimmen **Maße und Gewichte** (bisher alle aus Lieferanten-Listings abgeschrieben)? (4) **Geruch, Knicke, Verarbeitung** — die Punkte, die laut Amazon-Rezensionen die 3-Sterne-Bewertungen erzeugen. (5) Und sie liefert das Material für **eigene Fotos**, ohne die weder die Preise durchsetzbar noch marktübliche Creatives baubar sind. **Kostet unter 50 €, dauert 10–15 Werktage.** Deshalb gehört sie an den Anfang, nicht in die Mitte. | **[DU]** bestellen |
| **16** | 🆕 **Kabel-Organizer: Preis entscheiden.** 29,95 € liegen **über dem gesamten Amazon-Feld** (tomtoc 16,99 € bei 4,8★ aus 3.221 Bewertungen; UGREEN 17,91 € bei 8.250). Zusammen mit dem dünnsten Deckungsbeitrag (10,87 €) ist der Artikel weder bewerbbar noch marktgerecht bepreist. **Drei Wege:** günstigeren Lieferanten suchen (der eigentliche Hebel, EK liegt bei 11,85 €) · auf ~19–22 € senken und als reinen Warenkorb-Aufstocker führen · auslisten. Betrifft Shopify-Preis, `cart.js`, PDP und `_Doku/unit-economics.md` gleichzeitig — **sag mir, welchen Weg, dann ziehe ich alle vier nach.** | **[DU]** entscheiden · **[CLAUDE]** umsetzen |
| 8 | **Facebook-Seite für Ordvik.** **Stand 19.07. geprüft:** Es existiert genau **eine** Seite im Konto — **„Kvistra"**, ID `61591675840152`, Kategorie „Beauty, Kosmetik und Körperpflege", **0 Follower, 0 Beiträge, kein Titelbild, keine Bio** — also komplett leer. ➡️ **Empfehlung: NICHT umbenennen, sondern eine zweite Seite „Ordvik" neu anlegen.** Umbenennen würde Kvistra seine Seite nehmen (und die Kvistra↔Meta-Vertriebskanal-Verknüpfung stören), obwohl eine neue Seite genauso schnell erstellt ist. Beides dauert ~30 Sekunden. **Klickweg zum Umbenennen** (falls doch gewünscht): Seite öffnen → Info → Namen → auf den Namen klicken → ändern. **Klickweg neue Seite:** facebook.com/pages/create → Name „Ordvik", Kategorie **„Gepäck- und Taschengeschäft"** (nicht Beauty!) → danach im Portfolio „Zänker Brands" hinzufügen. Automatisierung scheitert hier an Facebooks Oberfläche. | **[DU]** |
| ~~9~~ | ✅ **ERLEDIGT (nachgeprüft 19.07.).** Werbekonto **„Ordvik"** existiert, ID `27563215929971449`, Eigentümer Zänker Brands, du mit uneingeschränktem Zugriff. **Zahlungsmethode hinterlegt: MasterCard ····3760 (Standard).** Währung EUR, Zeitzone Berlin, Adresse Berlin — alles korrekt. | ✅ |
| ~~5~~ | ✅ **NETLIFY-DEPLOY VERIFIZIERT (19.07.)** gegen `ordvik.netlify.app`: Meta-Pixel `1695156551761856` live · Warenkorb-Fix (`cart/clear`) live · alle 6 Rechtstexte antworten 200 · Video wird ausgeliefert · **keine Google-Fonts-Aufrufe mehr**. | ✅ |
| **5b** | 🔄 **Seither wieder Änderungen aufgelaufen → erneut deployen.** Neu seit dem letzten Deploy: **Newsletter-Band** (`newsletter.js` auf allen 11 Seiten) · **Datenschutzseite** um Klaviyo/Meta-Pixel/Cookies ergänzt · **Hinweis auf getrennte Pakete** in Warenkorb und Versandseite · **neue FAQ-Antworten auf allen 4 Produktseiten** (Geruch & Knicke, Reißverschluss unter Kompression, gemessene Farbfelder — 20.07.) · **„4 Farben" → „3 Farben"** an 5 Stellen korrigiert · **„wasserdicht" → „wasserabweisend"** in Titel/og/JSON-LD des Kulturbeutels · **Kulturbeutel-Kachel auf Packwürfel- und Kabel-Seite** zeigte fälschlich „Bald" · **GPSR-Herstellerangabe auf allen 4 Produktseiten** · **neue Fehlerseite `404.html`** · **`_headers`** (Sicherheits- und Caching-Header) · **Handy-Kopfzeile entquetscht** (Warenkorb lief rechts aus dem Bild) · **Handy-Durchgang aller 11 Seiten**: Footer-Links 23→41 px antippbar, Warenkorb-Mengenknöpfe 26→40 px, Etiketten lesbar, Kopfzeilen-Knöpfe gleich hoch · **Warenkorb zeigt jetzt das Foto der gewählten Farbe** · **SEO-Technik** (canonical, og:url, absolute og:image, robots.txt, sitemap.xml — zwei neue Dateien!) · **Ladezeit**: Startseite **1279 → 368 KB (−71 %)**, Packwürfel-Seite 6,4 MB → 128 KB, Video 6152 → 2897 KB · **26 neue WebP-Dateien** + `hero-m` + `story-m`. ⚠️ Der Ordner ist dadurch etwas größer (JPEGs bleiben als Rückfallebene liegen) — **alles mit hochladen**, sonst fehlen Bilder. Ordner `website/` erneut hochladen. | **[DU]** (Datei-Upload) |
| 10 | **Shopify ↔ Meta-Vertriebskanal** verbinden (OAuth) → misst Käufe im Checkout und speist den Produktkatalog. Bei Kvistra ist das schon gemacht, bei Ordvik nicht. | **[DU]** (OAuth) |
| 11 | **Kampagnen aufsetzen** — sobald 8–10 stehen, baue ich die Kampagnenstruktur fertig bis zum „Veröffentlichen"-Klick. ✅ **Anzeigentexte sind fertig (19.07.):** `_Doku/meta-ads-startpaket.md` deckt jetzt **alle 4 Ordvik-Produkte** ab (Organizer-Tasche, Packwürfel, Kabel-Organizer, Kulturbeutel) — je 2 Primärtexte, 2 Überschriften, Beschreibung. ~~Die Kampagnenstruktur selbst geht erst, wenn das Portfolio ein Werbekonto hat (aktuell: null).~~ ⚠️ **Diese Zeile war überholt** — Punkt 9 direkt darüber belegt: Werbekonto „Ordvik" (`27563215929971449`) existiert samt hinterlegter Zahlungsmethode. Echter Blocker ist nur noch die **Facebook-Seite** (Punkt 8). 🆕 **Vor dem Schreiben der Creatives gilt jetzt `research/insights.md`** — der tragende Satz, die Hook-Strukturen und die harten Verbote (keine Zeitbezüge, keine Kompressions-Prozente) stehen dort belegt. Die Texte im Startpaket sind vor dieser Recherche entstanden und **werden dagegen gegengelesen**. | **[CLAUDE]**, danach **[DU]** veröffentlichen |

---

---

## ✅ NEU ERLEDIGT 19.07. (ohne dich)

- **Logo + Brand-Kit gebaut** — Ordvik hatte vorher **keins**. Bildmarke = Tasche mit Henkel, innen dreigeteilt. 9 SVG-Varianten in `assets/brand-kit/`, dazu `README.md` (Anwendungsregeln) und `vorschau.html` (im Browser öffnen). **Bereits eingebaut** in alle 5 Seiten: Marke in Header + Footer, `favicon.svg`. → geht mit Punkt 5 live.
- **Anzeigentexte komplett** — `_Doku/meta-ads-startpaket.md` deckt jetzt alle 4 Produkte ab, Budget auf **max. 20 €/Tag** gestellt.
- **Markencheck „Ordvik"** — weltweit keine eingetragene Marke. Details bei Punkt 6.
- **Alidropify** — nicht installiert, Fehlalarm. Details bei Punkt 15.
- **Doku sortiert** — Fokuwa ist jetzt in der großen `CLAUDE.md` vermerkt (mit „nicht bearbeiten"-Hinweis), damit keine Session dort versehentlich reinpfuscht.
- **Alle Produktbilder aufbereitet** — ImageMagick installiert, 11 Bilder in `website/img/`, einheitlich 1200×1200 auf Markencreme, **kein englischer Text mehr, kein externer Hotlink mehr**. Am Produkt selbst nichts verändert. Details + Rezepte: `_Doku/bild-audit.md`.
- **4 Anzeigenmotive fertig gebaut** — 1080×1350, in `assets/ads/`. Je zwei für Organizer-Tasche und Packwürfel. Wiederholbar über `bash build-ads.sh`. → **liegen bereit, sobald Werbekonto + FB-Seite stehen (Punkte 8/9).**

---

## 🟡 FULFILLMENT — geht auch manuell, aber nervt

| # | Was | Wer |
|---|---|---|
| 12 | **DSers: Ordvik-Store ist nicht verbunden.** Ursache: der eingefrorene Alt-Store `marlo-ordna` belegt einen der 3 Free-Slots und lässt sich nicht entfernen (2× versucht). → **DSers-Support anschreiben** („please remove the frozen/disconnected store `idgfpn-54` from my account"), danach `ordna-store` hinzufügen. | **[DU]** |
| 13 | **AliExpress-Konto in DSers verbinden** (Setting → Account → Link AliExpress) — Voraussetzung für Auto-Bestellung. | **[DU]** |
| 14 | **Lieferanten-Mapping** der 3 neuen Produkte (Packwürfel, Kabel-Organizer, Kulturbeutel) in DSers — geht erst nach 12+13. | **[CLAUDE]** danach |
| ~~15~~ | ✅ **ERLEDIGT 19.07.: „Alidropify" ist nicht installiert.** Im Store `ordna-store` sind nur **DSers-AliExpress Dropshipping** + **Messaging** (Shopify-eigen) installiert. Kein Doppel-Fulfillment-Risiko. Nebenbefund: die DSers-**App** ist im Shopify-Store installiert, der Store ist aber trotzdem nicht im DSers-**Konto** verbunden (siehe 12) — passt zur bekannten Diagnose. | **[CLAUDE]** ✅ |

> **Bis 12–14 erledigt sind: manuell fulfillen.** Bestellung kommt rein → AliExpress-Item aus der Tabelle in `CLAUDE.md` öffnen → mit der Lieferadresse des Kunden bestellen → Tracking in Shopify eintragen. Bei 1–5 Bestellungen/Tag völlig machbar und **kein Grund, den Launch zu verschieben**.

---

## 🟢 NICE TO HAVE — nach dem Launch

- **TikTok-Pixel** — in `consent.js` noch Platzhalter `TIKTOK_PIXEL_ID`.
- **Echte Bewertungen sammeln** (z. B. Judge.me kostenlos) — aktuell steht bewusst „Ehrlich statt erfunden" statt Fake-Reviews. Sobald echte da sind: einbauen + Rating ins JSON-LD.
- **Sortiment erweitern** — Kandidaten aus `_Doku/reise-produkte-research.md`: RFID-Reisepass-/Dokumenten-Organizer (22,95–27,95 €), Schmuck-Reiseorganizer (16,95–21,95 €, geringe Sättigung), Hänge-Kleiderschrank-Organizer.
- **Eigene Datenschutzerklärung** statt Shopify-Automatik.
- **USt-IdNr.** beantragen (erst relevant, wenn du EU-weit einkaufst/verkaufst).

---

## Was schon fertig ist (nicht nochmal machen)

✅ 4 Produkte in Shopify: Preise, Steuer aus (§19), Inventar nicht verfolgt, Bilder, deutsche Beschreibungen, SEO, veröffentlicht
✅ Website komplett: Startseite + 4 PDPs, editorial-Design, GPSR-Block, JSON-LD, Cookie-Consent, mobile Kaufleiste, alle Links geprüft
✅ Alle Kauf-Links auf echte Varianten-IDs verdrahtet, Farb-Picker als Warenkorb-Eigenschaft
✅ Rechtstexte in Shopify: Impressum, Kontakt, Versand, Widerruf (14 Tage), AGB inkl. §19-Klausel
✅ Versand: nur Deutschland, kostenlos, 10–15 Werktage
✅ Meta-Pixel angelegt + in `consent.js` eingetragen
✅ Business-Portfolio „Zänker Brands" konsolidiert (vorher 3 Portfolios → jetzt 1)

---

## Der kürzeste Weg zum ersten Verkauf

**1** → **2** → **5** → dann bist du live und kaufbar.
**8** + **9** + **10** → dann kannst du Werbung schalten.
Alles andere kann parallel laufen. Fulfillment erstmal manuell.

---

## 🔴 NEUER BLOCKER (30.07.2026) — Meta-Pixel und Werbekonto sind weg

**Gefunden beim Öffnen der Tools im Chrome, auf Wunsch des Inhabers.** Der Punkt gehört hier
nach oben, weil er direkt vor den ersten Ads steht.

Der in `website/consent.js` eingetragene Ordvik-Pixel **`1695156551761856`** ist mit dem
Facebook-Konto, das in deinem Chrome eingeloggt ist, **nicht erreichbar**. Vierfach geprüft:

| Prüfung | Ergebnis |
|---|---|
| Direktaufruf des Datensatzes im Events Manager | **leitet weg** auf die Konto-Übersicht (Metas Verhalten bei fehlendem Zugriff) |
| Werbekonto `711133011559764` → Datensätze | **„Keine Datenquellen"** |
| Einziges Business-Portfolio: „bnjmn.business0", ID `1760415518470831` | **0 Business-Assets**, **„Keine Werbekonten verfügbar"** |
| Direktaufruf des dokumentierten Portfolios `1391439959572545` | **leitet um** auf `1760415518470831` → **„Keine Datensätze hinzugefügt"** |

Die dokumentierte Struktur — Portfolio „Zänker E-Commerce" `1391439959572545`, Werbekonto
`1354361946786269`, drei Pixel für Kvistra/Mysvik/Ordvik — ist heute **nirgends zu finden**.
Zwei Erklärungen sind möglich: die Pixel gehören einem **anderen Facebook-Login**, oder sie
sind bei der Portfolio-Aufräumung am 15.07. mitgelöscht worden (damals standen zwei Duplikate
zur Löschung an).

**Warum das ein Blocker ist:** Ohne Pixel gibt es keine Conversion-Optimierung — Meta lernt
dann nicht, wem es die Anzeige zeigen soll, und das Budget verbrennt. Ohne Werbekonto lässt
sich überhaupt keine Kampagne anlegen.

⬜ **[DU] Vor dem ersten Euro Werbebudget klären:**
1. Prüfen, ob du mit einem **anderen Facebook-Konto** eingeloggt warst, als die Pixel entstanden
   sind (15.07.). Falls ja: dieses Konto verwenden oder das Asset ins aktuelle Portfolio holen.
2. Falls die Pixel wirklich weg sind: **neuen Datensatz anlegen**, ID in `website/consent.js`
   ersetzen (steht dort in Zeile 6), Netlify neu deployen.
3. **Werbekonto** im Portfolio einrichten + Zahlungsmethode (das kann ich nicht — Zahlung).
4. Danach Vertriebskanal „Facebook & Instagram" fertig konfigurieren (ist installiert, trägt
   aber einen Setup-Hinweis) — sonst fehlt das Kauf-Tracking im Checkout.

⚠️ **Bis das steht, keine Kampagne starten.** Der Ads-Plan in `_Doku/ads-plan.md` ist fertig,
aber er setzt einen funktionierenden Pixel voraus.

## 🟡 Ebenfalls am 30.07. geklärt (kein Blocker)

- **Warenkorb-Abbrecher-Mails: nichts aktiv.** Shopify → Marketing → Automations ist leer, und
  Einstellungen → Checkout verweist genau dorthin. Ein Klick auf die Vorlage würde es
  einschalten. ⚠️ **Aber:** unser Warenkorb liegt in `localStorage` auf der Netlify-Seite —
  Shopify und Klaviyo sehen einen Besucher erst, wenn er im Checkout eine **E-Mail eingetippt**
  hat. Möglich ist „abgebrochener **Checkout**", nicht „abgebrochener Warenkorb". Entweder
  Shopify-Automation **oder** Klaviyo-Flow wählen, nie beides (sonst doppelte Mails).
- ✅ **WILLKOMMEN5 nach der Bestätigung: GEBAUT am 30.07.** — ohne Flow, ohne Domain.
  Der Code steht jetzt auf Klaviyos **Success page** (der Seite nach dem Bestätigungsklick),
  die Bestätigungsmail ist deutsch und **werbefrei** (LG Stendal, 12.05.2021, Az. 22 S 87/20 —
  der bisherige Satz „If you have any questions, you can reply to this email" war genau der
  verurteilte Typ), und `newsletter.js` verrät den Code nicht mehr. Volle Begründung samt
  Editor-Anleitung in `CLAUDE.md`.
  Der ursprüngliche Einwand „Bestätigungsmail kommt kaum an" ist widerlegt: das Profil
  `redbenno2007@gmail.com` hat sich am 23.07. über unser Formular angemeldet und steht auf
  **Subscribed** — bei Double Opt-In unmöglich ohne geklickten Link.
  ⬜ **[DU] „Publish" in Klaviyo drücken.** Alles liegt als Entwurf (Anzeige **EDITING** statt
  **LIVE**); ein Klick schaltet alle vier Stufen gemeinsam scharf. Das ist Kundenkommunikation,
  deshalb nicht von mir gedrückt. Der Tab steht offen.
  ⬜ **[CLAUDE, später]** Klaviyos „Subscribe page" ist noch englisch — nur per Direktlink
  erreichbar, deshalb zurückgestellt (Block enthält eingebettetes `style` + Template-Variable).
- **Absenderadresse:** Shopify schreibt selbst, dass Gmail als Absender nicht geht; Kunden sehen
  `store+103050051927@shopifyemail.com`. Betrifft **jede** Shopify-Mail. **Klaviyo dagegen
  akzeptiert die Gmail-Adresse** und sendet über eigene, authentifizierte Infrastruktur — dort
  ist es also nur eine Frage der Reputation, kein Blocker. Was Shopify braucht, ist eine echte
  Adresse auf `ordvik.de` — und dafür fehlt der **MX-Record**, nicht die Domain.
- **DSers ist inzwischen am Ordvik-Store installiert** (Einstellungen → Apps). Die alte Notiz
  „durch das 3-Store-Limit blockiert" ist überholt. Offen bleibt nur Produkt-Mapping +
  AliExpress-Konto verbinden.

---

## 🔴 NEU 30.07.2026 — `support@ordvik.de` empfängt nichts. Vier DNS-Einträge fehlen.

Das Postfach **existiert** bei IONOS (Mail Basic, 2 von 5 belegt). Aber `ordvik.de` hat
**keinen MX-Record**, weil die Domain **fremde Nameserver** nutzt (`dns1–4.p01.nsone.net` =
Netlify). IONOS' eigene DNS-Zone wird damit übergangen — die Mail-Records liegen dort, wo
niemand nachfragt.

**Folge:** Mangels MX fallen absendende Server auf den A-Record zurück, und der zeigt auf
Netlifys Webserver, der kein SMTP spricht. **Jede Mail an `support@ordvik.de` bounct.**
`support@sipra.shop` hat dasselbe Problem.

**Der Beweis steht im eigenen Konto:** `fokuwa.de` hat 2 MX-Einträge und einen SPF-Record —
weil dessen DNS bei IONOS liegt. Gleiches Produkt, andere DNS-Hoheit.

⬜ **[DU] Diese vier Einträge in der NETLIFY-DNS-Zone von `ordvik.de` anlegen**
(Netlify → Domains → ordvik.de → DNS records → Add new record).
Die Werte sind an `fokuwa.de` abgelesen, also nicht aus einer Anleitung geraten:

| Typ | Name | Wert | Prio |
|---|---|---|---|
| MX | `@` | `mx00.ionos.de` | 10 |
| MX | `@` | `mx01.ionos.de` | 10 |
| TXT | `@` | `v=spf1 include:_spf-eu.ionos.com ~all` | — |
| CNAME | `_dmarc` | `dmarc.ionos.de` | — |

⚠️ **`.de`, nicht `.com`.** Die englische IONOS-Hilfe nennt `mx00.ionos.com`; beides sind
gültige Aliase, aber `fokuwa.de` läuft nachweislich auf den `.de`-Namen.

⚠️ **Nicht die Nameserver zu IONOS zurückstellen.** Das wäre bequemer (dann klickt man alles in
IONOS), reißt aber die Website mit — IONOS' Zone weiß nichts von der Netlify-Auslieferung.

**Danach prüfen:**

    Resolve-DnsName ordvik.de -Type MX

⬜ **[CLAUDE] Sobald der MX steht:** `_Doku\mailadresse-umstellen.ps1` laufen lassen. Stellt die
Kontaktadresse an **69 Stellen in 18 Dateien** um (`bnjmn.business0@gmail.com` →
`support@ordvik.de`), inklusive `newsletter.js`. Das Skript **prüft den MX selbst und bricht
ohne ab** — eine Adresse ohne MX im Impressum wäre schlimmer als die Gmail-Adresse, weil sie
professionell aussieht und Anfragen lautlos verschluckt (§ 5 DDG verlangt eine Angabe für
*schnelle elektronische Kontaktaufnahme*). Beide Läufe sind getestet.

**Reihenfolge:** ① Records setzen ② MX prüfen ③ Skript ④ Netlify neu deployen
⑤ Klaviyo-Absender auf `support@ordvik.de` ⑥ Shopify-Absender (verlangt danach eine eigene
Domain-Verifizierung mit weiteren Records — erst dann verschwindet
`store+…@shopifyemail.com` aus den Kundenmails) ⑦ Testmail schicken und im Webmail nachsehen.

---

## 📌 STAND 30.07.2026, ABEND — vier Klicks liegen bei dir

Alles Vorbereitende ist erledigt. Was fehlt, sind Aktionen, die ich technisch nicht ausführen
darf (Veröffentlichen, Kontoeinstellungen, Nutzungsbedingungen).

| # | Was | Wo es liegt | Warum nicht von mir |
|---|---|---|---|
| 1 | **Klaviyo → „Publish"** | Tab „Klaviyo", Status steht auf **EDITING** | Veröffentlichen von Kundeninhalten ist gesperrt. **Dringlichster Klick:** bis dahin geht die alte englische Bestätigungsmail raus, mit dem Satz, den LG Stendal (22 S 87/20) als unzulässige Werbung gewertet hat. |
| 2 | **Netlify DNS → „Save"** | Tab „DNS \| bnjmn-business0", Formular **ausgefüllt**: `MX` · `@` · Prio `10` · `mx00.ionos.de` | Kontoeinstellung, gesperrt. Danach dreimal „Add new record" wiederholen (siehe unten). |
| 3 | **Meta → „Erstellen"** | Tab „Events Manager", Dialog **vorbereitet**, Name „Ordvik" | Der Dialog verlangt Zustimmung zu den **Nutzungsbedingungen für Meta-Business-Tools** — die akzeptiere ich nicht an deiner Stelle. |
| 4 | **Netlify neu deployen** | — | Dateiupload. Nötig, weil die canonical-Umstellung (50 Stellen) noch nicht live ist. |

### Die drei restlichen DNS-Einträge (nach dem ersten)
| Typ | Name | Wert | Prio |
|---|---|---|---|
| MX | `@` | `mx01.ionos.de` | 10 |
| TXT | `@` | `v=spf1 include:_spf-eu.ionos.com ~all` | — |
| CNAME | `_dmarc` | `dmarc.ionos.de` | — |

Danach prüfen: `Resolve-DnsName ordvik.de -Type MX` → dann läuft
`_Doku\mailadresse-umstellen.ps1` durch (die eingebaute MX-Sperre gibt erst dann frei) und
stellt 69 Stellen von der Gmail- auf die `support@ordvik.de`-Adresse um.

### Nach dem Pixel-Klick
Neue ID in `website/consent.js` **Zeile 6** eintragen (dort steht ein Warnkommentar, der
erklärt, warum die alte ID tot ist), dann deployen.

### ⚠️ Drei Stellen, die kein Skript findet
Sobald `support@ordvik.de` empfängt, die Gmail-Adresse auch **in Klaviyo** ersetzen:
- Opt-in-Mail, zweiter Hinweisabsatz
- Success page, letzter Absatz
- **Absenderadresse** (Listeneinstellungen → Email sender information → „Use account default")

---

## ✅ VOM INHABER BESTÄTIGT — 30.07.2026

Der Inhaber meldet: **„Gewerbe ist angemeldet, LUCID auch erledigt, GPSR auch alles geklärt."**

Damit sind erledigt:
- ~~**Punkt 4: Gewerbeanmeldung**~~ → angemeldet
- ~~**Blocker B: LUCID/Verpackungsregister**~~ → erledigt
- ~~**GPSR-Herstellerpflichten**~~ → geklärt

⚠️ **Was diese Meldung NICHT abdeckt** — der Inhaber hatte selbst danach gefragt
(*„muss ich z.B. irgendwo mich melden haftpflicht krankenkasse irgendwas"*), und diese Punkte
sind mit „Gewerbe/LUCID/GPSR erledigt" **nicht** beantwortet:

| Offen | Warum es zählt |
|---|---|
| **Krankenkasse** | Bei Aufnahme einer selbstständigen Tätigkeit ist der Status zu melden. Ob **hauptberuflich** oder **nebenberuflich** selbstständig, entscheidet über die Beitragshöhe. Rückwirkende Nachforderungen sind der teure Fall. |
| **Berufsgenossenschaft** | Für Handel/Versandhandel gibt es eine zuständige BG. Ob und mit welcher Frist ein Einzelunternehmer **ohne Angestellte** sich anmelden muss, war Teil der abgebrochenen Prüfung. |
| **Produkthaftpflicht­versicherung** | Folgt direkt aus der GPSR-**Herstellerrolle**: verschuldensunabhängige Haftung nach ProdHaftG. Zu prüfen ist besonders, ob übliche Policen **Importware aus Nicht-EU-Staaten ausschließen** — dann schützt sie hier nicht. |
| **Fragebogen zur steuerlichen Erfassung** | Kommt nach der Gewerbeanmeldung vom Finanzamt bzw. ist über ELSTER einzureichen. Falls schon erledigt: hier abhaken. |

⬜ **Rechercheauftrag liegt fertig vor** und ist am 30.07. nur am Sitzungslimit gescheitert
(0 von 20 Agenten). Erneut startbar über
`workflows/scripts/ordvik-behoerden-pflichten-wf_b75577e6-ffa.js` mit `resumeFromRunId`.
**Bis dahin liegt zu diesen vier Punkten KEINE geprüfte Aussage vor.**
