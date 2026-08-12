# ORDVIK — was gilt

Reise-Organizer und Taschen, Zielmarkt Deutschland, alles auf Deutsch.
Slogan **„Ordnung reist mit."** · Ziel: **Launch**, Arbeitsliste in `00_LAUNCH-CHECKLISTE.md`.

Firmenrahmen und Arbeitsregeln stehen in `work\CLAUDE.md`. Warum etwas so ist, steht in
**`LOG.md`** — dort nachsehen, wenn ein „warum" fehlt.

## Marke und Recht

- **Name Ordvik ist geprüft sauber** — 0 Treffer DPMA und TMview weltweit (19.07.2026). Eine
  Umbenennung zu „Lyftra" wurde geprüft und **verworfen** (`EUTM 019340040 „LIFTA"` deckt „Bags;
  Backpacks"). **Ordvik ist der einzige geprüft saubere Name im Portfolio — nicht leichtfertig
  aufgeben.**
- **Herstellerangabe** steht auf allen Produktseiten in einem `<details>`-Aufklapper „Hersteller
  und Kontakt", die Warnhinweise offen darüber.
- **Im Impressum und auf Rechnungen: „Ordvik – Inh. Benjamin Nino Zänker".**
- **LUCID erledigt und verifiziert:** Registrierung `DE1283151979821`, Markenname Ordvik seit
  22.07.2026. Damit ist das Vertriebsverbot nach § 9 Abs. 5 VerpackG abgewendet.
- Behördenpflichten vollständig geprüft: **`_Doku\behoerden-und-pflichten.md`**. Ausdrücklich
  **nicht** einschlägig: WEEE, Batterierecht, CE, Textilkennzeichnung, OSS, IOSS,
  Handelsregister, Gewerbesteuer.

## 🔑 Der Aufbau — vor jeder Werkzeug- oder Messfrage lesen

🆕 **Seit 07.08.2026: Ordvik läuft direkt in Shopify. Es gibt keine eigene Website mehr.**

Die selbstgebaute Astro-Seite ist aufgegeben, **Netlify ist gekündigt und das Konto gelöscht**.
Damit gibt es **keinen Hosting-Anbieter, keinen Deploy und keinen Upload-Ordner mehr** — Shopify
ist Storefront, Warenkorb und Kasse in einem.

| | |
|---|---|
| Frontend | **Shopify-Theme im Store `ordvik-store`** — Seiten werden im Shopify-Admin gepflegt, nicht in Dateien |
| Logo | **`ordvik-marke-2026.png`** — das Zeichen vom 06.08.2026 (offenes O, darin der Würfel, darum der Ring) plus „Ordvik" in Newsreader. Quelle des Zeichens: `web\public\favicon.svg`. ⛔ **Nicht das Koffer-Symbol aus `assets\brand-kit\` nehmen — das ist der abgelöste Vorgänger.** ⚠️ ImageMagick rendert diese SVG falsch (füllt die Pfade); das Zeichen ist mit `-draw`-Vektorbefehlen nachgebaut, die Wortmarke aus `brand-kit\png\ordvik-logo-hell.png` freigestellt |
| Produktdaten | **Shopify ist ab jetzt die Wahrheit** (Produkt, Preis, Varianten, Beschreibung, Bilder) |
| Deploy | **entfällt.** Kein `deploy.ps1`, kein `_NETLIFY-UPLOAD`, kein Drag&Drop |
| Weiterleitungen | **entfallen.** `_redirects`/`netlify.toml` waren Netlify-Formate und wirken nirgends mehr. Weiterleitungen gehen künftig über **Shopify → Weiterleitungen für URLs** |
| Migrationsstand | `shopify-migration\01-inventur-produkte.md` — die letzte Bestandsaufnahme aus `web\`/`website\`, aus den Dateien gelesen. **Das ist die Übergabequelle, solange die Inhalte noch nicht in Shopify stehen.** |
| alter Code | `web\` und `website\` werden gelöscht. Nichts Neues mehr dort eintragen |

🔴 **Was aus der alten Seite verloren geht, wenn es nicht in Shopify nachgebaut wird:**
Die Astro-Seite hatte einen Automatismus `SALE_BIS = 2026-08-31`, nach dem **alle Streichpreise
von selbst verschwanden**. Shopifys `compareAtPrice` **läuft nicht ab**. Ohne Handgriff steht ab
dem **01.09.2026** auf jedem Produkt ein Fake-Rabatt (§ 11 PAngV).
➡️ **Am 31.08.2026 `compareAtPrice` in Shopify bei allen fünf Produkten leeren.**

🔴 **Die Domain hing per DNS an Netlify.** Mit dem gelöschten Konto ist dieser Weg tot.
`[OFFEN: ordvik.de auf Shopify umstellen — DNS/Domainverbindung noch nicht bestätigt]`

➡️ **Was sich dadurch umkehrt — hier wurde monatelang das Gegenteil gesagt:**
- **Shopify sieht jetzt den ganzen Besuch**, nicht erst den Warenkorbklick. Die frühere Warnung
  „Shopify sieht den Besucher erst ab dem Warenkorbklick" galt für den alten Aufbau und ist
  **hinfällig**.
- **Shopifys „Conversion-Rate" misst damit wieder Besuch → Kauf** und ist mit Branchenwerten
  vergleichbar. Vorher war sie es nicht.
- **Die Herkunft geht nicht mehr beim Domainwechsel verloren**, weil es keinen Domainwechsel mehr
  gibt. UTM-Parameter landen in Shopifys eigener Zuordnung.
- Anleitungen im Netz, die einen Shopify-Shop mit Theme beschreiben, **gelten hier ab jetzt**.

Einzelheiten und was von der Messung übrig bleibt: `_Doku\analytics.md`.

## Shopify und Domain

| | |
|---|---|
| Store-Handle | **`ordvik-store`** (alter `ordna-store` leitet per 301 weiter) |
| Domain | **ordvik.de** — liegt bei **IONOS** (`ns1017.ui-dns.biz` u. a.), **nicht** bei Netlify. Am 08.08.2026 gemessen: **MX intakt** (`mx00/mx01.ionos.de`), `support@ordvik.de` empfängt Mail; **es fehlt allein der A-Eintrag.** `[OFFEN: im IONOS-DNS `A @ → 23.227.38.65` und `CNAME www → shops.myshopify.com` setzen, MX nicht anfassen]` |
| Plan | Basic, 1 €/Monat bis **14.10.2026**, danach 36 € |
| Zahlungen | Shopify Payments aktiv, Auszahlung N26 |
| Versand | nur Deutschland, kostenlos, **6–13 Tage** (geändert 08.08.2026; Zone auf `DE` beschränkt, Methode heißt „Kostenloser Versand (6–13 Tage)"). Versandrichtlinie **und** AGB § 5 sind nachgezogen. ⚠️ Rest-Widerspruch: die **Ankündigungsleiste des veröffentlichten Themes v2** sagt noch 10–15 Werktage — behoben, sobald v3 veröffentlicht ist |
| Rechtstexte | ✅ **überarbeitet 08.08.2026:** überall `support@ordvik.de` statt der Gmail-Adresse, Telefon **+49 1590 6809144**, Firmenbezeichnung „Ordvik – Inh. Benjamin Nino Zänker". Der alte Ur-Store-Name **MARLO·ORDNA** stand bis dahin in der Kontaktrichtlinie |
| Richtlinien | befüllt und veröffentlicht, Widerruf 14 Tage, § 19-Klausel |
| Meta-Pixel | **2475060593004232** — empfängt Events, Datenfreigabe Maximal, Katalog 5 Produkte |
| Meta-Werbekonto | **1059216810416062**, EUR, Zahlungsmethode hinterlegt |
| Facebook-Seite | `1154690714401976`, im Portfolio `bnjmn.business0` |
| Newsletter | **keiner.** Klaviyo ist am 07.08.2026 gekündigt und das Konto gelöscht. `[OFFEN: ob Shopify E-Mail als Ersatz eingerichtet wird — nicht entschieden]` |
| Warenkorbabbrecher | Shopify-Automatisierung **aktiv** |

⚠️ **Der Ur-Store `marlo-ordna` / `idgfpn-54` ist eingefroren** (war Advanced, 384 €/Monat).
Nicht anfassen, nicht reaktivieren.

⛔ **Geschäftsadresse fehlt in Shopify** — Pflichtdialog, blockiert Teile der Einstellungen.
User-Aufgabe.

## Die Produkte

**5 aktiv, 3 alte Platzhalter auf Entwurf** (30.07., reversibel).

| Produkt | Produkt-ID | Varianten-ID | **VK** | Bezugspreis | **EK Supplier** *(inkl. Versand)* | AliExpress-Item |
|---|---|---|---|---|---|---|
| Organizer-Tasche (15 Fächer, 14″) | 10989791150423 | **54012517089623** | **44,95 €** | 54,95 € | **14,78 €** | 1005011812226310 |
| Packwürfel-Set (4-teilig) | 10991521431895 | **54019063710039** | **32,95 €** | 34,95 € | **8,91 €** | 1005008530707168 |
| Kabel-Organizer (doppellagig) | 10991525921111 | **54019075735895** | **26,95 €** | 29,95 € | **7,86 €** | 1005006648158094 |
| Kulturbeutel (hängend) | 10991530672471 | **54019084714327** | **24,95 €** | 29,95 € | **6,63 €** | 1005005281703085 |
| Reise-Spender 4-in-1 | 11014273302871 | **54111718015319** | **22,95 €** *(erhöht 08.08.2026 von 19,95 €)* | 24,95 € | **8,38 €** | 1005012172875118 |

*EK-Basis: Supplier-Preisliste 05.08.2026, Kurs USD × 0,876. Dieselben Werte stehen abgesichert
in `shopify-migration\01-inventur-produkte.md`. Die ältere `supplier-kalkulation.md`
(Kurs 0,8765) weicht um 1 Cent ab — nicht die Quelle.*

🔴 **Preise am 05.08.2026 gesenkt, belegt durch Marktrecherche** (10 Agenten, adversarisch
gegengeprüft, Amazon-Preise ohne DOM-Beleg verworfen). Zwei Befunde, die ältere Annahmen
widerlegen: Beim **Packwürfel-Set war Ordvik schon konkurrenzfähig** — geprüfte deutsche
Marken-4er-Sets kosten regulär 34,99 € **plus** Versand. Und bei der **Organizer-Tasche lag der
alte Preis exakt auf Samsonite-Niveau** (54,96 €, bestätigt, 14″, Gratisversand, 4,5 ★) — für eine
Marke ohne eine einzige Bewertung nicht verteidigbar.

⏰ **Der Sale endet am 31.08.2026.** Dann `compareAtPrice` in Shopify bei allen fünf Produkten
leeren, dazu jede Aktionsauszeichnung im Theme. Ab dann ist der gesenkte Preis der Normalpreis.
🔴 **Der Automatismus, der das bisher von selbst erledigt hätte, ist weg.** Er saß als `SALE_BIS`
im Code der eigenen Website, die es seit dem 07.08.2026 nicht mehr gibt. **Shopify lässt
`compareAtPrice` nicht ablaufen — das ist ab jetzt reine Handarbeit am 31.08.2026.**

✅ **Zulässig ist der Streichpreis, weil auf keinen der fünf Artikel je ein Rabatt lief** — der
alte Normalpreis *ist* damit der niedrigste Preis der letzten 30 Tage. `WILLKOMMEN5` ändert daran
nichts: Ein an eine Anmeldung gebundener Einmalcode ist ein **bedingter, individueller** Nachlass
und nicht der allgemeine Preis.

⛔ **Der Supplier ist nicht identifiziert.** Kontaktname: **Tom** (Inhaber, 06.08.2026 — in
älterer Doku lief er als „Ryan"). `[OFFEN: Firmenname, Anschrift und Kontakt-E-Mail]`
Der Kontakt läuft seit dem 24.07. nur über WhatsApp. Am 03.08. kam eine Shopify-Zugriffsanfrage von
**„圳强科技" / `16689929@qq.com`** — die niemand zuordnen konnte, weil nirgends steht, wie sein
Unternehmen heißt. **Lieferantendaten hier festhalten**, sonst ist keine Anfrage prüfbar und kein
AV-Vertrag abschließbar.

✅ **Beschaffungsweg entschieden (Inhaber, 03.08.2026): der Supplier macht das Fulfillment** — Weg A.
Preise am **24.07.2026 per WhatsApp bestätigt** (DDP, Versand inklusive, 6–11 Tage, neutrales Paket,
GPSR-Etikett, **alles in einem Paket**). **Damit gelten die Zahlen in `_Doku\unit-economics.md`
ohne Vorbehalt** — die Spalte „EK Supplier" ist die maßgebliche, nicht „EK AliExpress".
⚠️ DSers zeigt weiterhin auf AliExpress. Das ist kein Widerspruch, sondern eine Altlast: Es wird
**nicht über DSers bestellt**. ⛔ Und weiterhin gilt: **niemals „Push to Shopify"** klicken.

Alle: Steuer aus · **Inventar wird nicht verfolgt** · aktiv und veröffentlicht.

**Kaufweg:** läuft ab dem 07.08.2026 über den **normalen Shopify-Warenkorb**. Die selbstgebaute
`cart.js`-Kette (`/cart/clear` → `/cart/add` → `/checkout`) ist mit der eigenen Website weggefallen.
⚠️ Das kurze Permalink-Muster `…/cart/<VARIANTEN-ID>:1` funktioniert bei Shopify weiter (z. B. für
manuell verschickte Links), kann aber **keine Farbe übertragen**. Wer danach baut, verliert die
Farbwahl.
✅ **Die Farbwahl ist seit dem 07.08.2026 eine echte Shopify-Variante** (vorher
Warenkorb-Eigenschaft). Option heißt bei allen fünf Produkten **`Farbe`**.
🔑 **Die alte Varianten-ID ist jeweils die ERSTE Farbe geblieben** — Schwarz · Beige · Grau ·
Dunkelblau · Grün. Damit sind alle bestehenden Kauf-Links intakt; nachgeprüft, nicht angenommen.
⚠️ **Erste Farbe und Hauptbild müssen zusammenbleiben.** Wer die Reihenfolge ändert, erzeugt den
Fehler, den die Launch-Prüfung beim Kabel-Organizer gefunden hat: Kunde sieht Grau, im Warenkorb
liegt Schwarz.
⚠️ Alle Varianten stehen auf `inventoryPolicy: CONTINUE` und `tracked: false`. **So lassen** —
sonst schaltet Shopify still auf „ausverkauft".

Farben (Stand 06.08.2026 abends, erweitert um Toms Katalog auf Anweisung des Inhabers):
Packwürfel **Beige/Rosé/Grau/Mint** · Kabel-Organizer **Grau**/Schwarz/Blau (Grau zuerst —
das Hauptbild zeigt Grau, Hauptbild und vorbelegte Farbe gehören zusammen; bis 06.08. stand
Schwarz vorn = roter Launch-Befund) · Kulturbeutel
**Dunkelblau/Grau/Schwarz/Weinrot/Blau/Lila/Beige** · Organizer-Tasche **Schwarz/Creme** ·
Reise-Spender Grün/Weiß.
✅ **Alle Farbbilder sind seit dem 08.08.2026 gleich scharf und gleich aufgebaut.** Toms
WhatsApp-Katalogbilder (~500 px, hochskaliert) waren **Faktor 4 unschärfer** als die Studiobilder
und zeigten eine **andere Komposition** — beim Farbwechsel brach also Qualität und Bildaufbau
gleichzeitig ein. Ersetzt durch Umfärbungen des scharfen Originals, Farbe jeweils aus Toms
eigenem Foto gemessen. **Verfahren, Grenzen und die Geisterbild-Falle: Skill `bilder-freistellen`.**
⬜ Toms schriftliche Bestätigung, dass er JEDE gelistete Farbe liefert, steht noch aus — vor der
ersten Bestellung einer neuen Farbe einholen.
`[OFFEN: Shopify-Produkttexte nennen teils noch alte Farben]`

🔴 **Beim Kabel-Organizer lagen am 08.08. noch 10 Bilder, davon 4 dieselbe Komposition und 4 mit
englischem Einbrenn-Text** — eines mit „Cationic Oxford woven fabric" und Wasser über der Tasche,
also einer technischen Zusage ohne Beleg. Alle sieben gelöscht. Das war **nach** der Aufräumaktion,
bei der schon 11 solcher Collagen entfernt wurden.
➡️ **Bilder nie an Dateinamen oder Alt-Text beurteilen — Kontaktbogen bauen und ansehen.**

**In Vorbereitung, alle ohne Elektronik:** Vakuum-Reisebeutel 29,95 € · Faltbare Reisetasche
27,95 € · Bordtasche 44,95 € · Vakuum-Koffer 119,95 €. Auf „Bald verfügbar", weil Lieferant und
Fotos fehlen.

## Rabattcodes

| Code | Wirkung | Status |
|---|---|---|
| `WILLKOMMEN5` | 5 % auf die Bestellung, einmal je Kunde | aktiv — **Ausgabe seit 08.08.2026 über Double-Opt-In:** Pop-up → Bestätigungsmail → Klick → Code per Mail. Kein Code mehr im Fenster. ⚠️ Wirkt erst, wenn **Theme v3 veröffentlicht** UND die Automatisierung **aktiviert** ist |
| ~~`BUNDLE20`~~ | ersetzt durch eine **Staffel aus drei automatischen Rabatten** (08.08.2026) | **ab 2 Stück 20 % · ab 3 Stück 22 % · ab 5 Stück 25 %**, ohne Code. ✅ Im echten Warenkorb gegengeprüft: 3× Kulturbeutel = 58,39 €, 5× = 93,57 € — **Shopify wählt selbst die beste Stufe**. ⚠️ **Die Prozente stehen an zwei Orten**: hier/in Shopify und in der Theme-Einstellung `stufen` der Mengen-Auswahl (`1:0,2:20,3:22,5:25`). Wer nur eine Seite ändert, lässt den Shop einen Rabatt zeigen, den die Kasse nicht gibt |

## 🔑 Die Rabattarchitektur — die eine Sache, die man hier verstehen muss

**Es zählt die KLASSE, nicht das `combinesWith`-Flag.** Shopify kennt drei Rabattklassen —
PRODUCT, ORDER, SHIPPING. `combinesWith.orderDiscounts` heißt wörtlich *„kombiniert mit der
ORDER-Klasse"*. Wer das bei einem ORDER-Rabatt einschaltet, öffnet ihn damit zwangsläufig auch
für **alle anderen ORDER-Rabatte** — also für seinesgleichen.

🔴 **Genau daran ist der 47-%-Unfall vom 08.08.2026 entstanden:** Alle drei Staffelstufen *und*
`WILLKOMMEN5` waren ORDER. Sobald `orderDiscounts: true` gesetzt war, stapelten sich die Stufen
gegenseitig — 22 % + 20 % + 5 %, 74,85 € auf 39,68 €.

✅ **Gelöst am 08.08.2026 durch Klassentrennung statt offener Flags:**

| Rabatt | Klasse | `productDiscounts` | `orderDiscounts` |
|---|---|---|---|
| Staffel 20 / 22 / 25 % | **PRODUCT** | ⛔ **false** | ✅ true |
| `WILLKOMMEN5` | **ORDER** | ✅ true | ⛔ **false** |

⚠️ **`discountClasses` ist kein Eingabefeld.** Shopify leitet die Klasse aus `customerGets.items`
ab: `all: true` → ORDER, eine Kollektion oder Produktliste → PRODUCT. Die Staffel hängt deshalb
an der Kollektion **`gid://shopify/Collection/687733801303`** (Katalog). Wer `items` zurück auf
„alle Artikel" stellt, kippt die Klasse und der 47-%-Unfall ist zurück.

⛔ **`productDiscounts: false` bei den drei Stufen ist die eigentliche Sperre. Nie auf true.**

🔑 **Die Staffel zählt die GESAMTZAHL DER ARTIKEL im Warenkorb — nicht je Produkt, nicht je
Farbe.** Am 08.08.2026 in echten Warenkörben gemessen:

| Warenkorb | Ergebnis |
|---|---|
| 1× Kulturbeutel + 1× Packwürfel | **beide 20 %** |
| 2× Kulturbeutel + 1× Packwürfel | **alle 22 %** |
| 2 verschiedene Farben desselben Produkts | 20 % |

🔴 **Der Shop hat bis dahin überall „ab 2 Stück DERSELBEN SORTE" behauptet** — in FAQ,
Kollektionen, Mengenauswahl, Staffel-Abschnitt und Ankündigungsleiste. Das war sachlich falsch
und hat das eigene Angebot unter Wert verkauft: Wer einen Kulturbeutel und ein Packwürfel-Set
kauft, bekommt den Rabatt genauso. Alle Texte sind nachgezogen auf **„ab 2 Artikeln, frei
kombinierbar"**.
➡️ **Wer diese Formulierung ändert, misst vorher im echten Warenkorb nach.** Die Zählung hängt
daran, dass alle Produkte in der Kollektion `687733801303` (Katalog) liegen — kommt ein Produkt
außerhalb dazu, stimmt die Aussage nicht mehr.

**Ergebnis, im echten Warenkorb gemessen (08.08.2026), Kulturbeutel à 24,95 €:**

| Warenkorb | Staffel | dann Code | Endpreis |
|---|---|---|---|
| **1 ×** | — | −1,24 € | **23,71 €** |
| **3 ×** | −16,46 € (22 %) | −2,91 € | **55,48 €** |
| **5 ×** | −31,18 € (25 %) | −4,67 € | **88,90 €** |

🔑 **Der Code rechnet auf den bereits reduzierten Betrag** (5 % von 58,39 €, nicht von 74,85 €) —
so gewollt. Und es greift immer nur **eine** Staffelstufe.

⚠️ **Nach jeder Rabattänderung im echten Warenkorb messen**, nie in der Oberfläche glauben:
`/cart/clear`, dann `/cart/<VARIANTEN-ID>:<Menge>`, dann `fetch('/cart.js')` lesen und
`items[].discounts` prüfen — dort steht, welcher Rabatt auf welcher Ebene greift.

⚠️ **`BUNDLE20` stand bis zum 08.08.2026 auf ACTIVE**, obwohl diese Datei ihn seit Wochen als
„ersetzt" führte — gefunden nur durch Abfrage. Jetzt deaktiviert.
➡️ **Rabattstatus nie aus dieser Tabelle glauben, sondern abfragen.**
| `DANKE15` | 15 % auf die nächste Bestellung, Beilagenkarte | aktiv |
| `REISESET-ARCHIV-2607` | war das 3er-Set | ✅ **wirklich stillgelegt am 05.08.2026** |

⚠️ **`REISESET-ARCHIV-2607` stand hier vier Wochen als „stillgelegt", war in Shopify aber
`ACTIVE`** — auffindbar erst durch Abfrage, nicht durch Lesen der Doku. Ein Betragsrabatt für ein
Produkt, das es nicht mehr gibt, wäre von jedem einlösbar gewesen, der den Code kennt.
➡️ **Status von Rabattcodes nie aus dieser Tabelle glauben, sondern abfragen.**

## Entscheidungen des Inhabers — nicht ohne Rückfrage ändern

- 🆕 **Nur organische Reichweite, keine bezahlten Anzeigen** (03.08.2026). Wörtlich: *„ich schalte
  ja keine paid ads sondern nur organic"*.
  ➡️ **Was damit entfällt:** die USt-IdNr. als *Startsperre* (sie bleibt steuerlich Pflicht, blockiert
  aber nichts mehr), das `Purchase`-Event als Optimierungsvoraussetzung, und **die gesamte
  Break-even-ROAS-Rechnung**. Ohne Klickkosten gibt es keine nötige Kaufquote von 3–8,6 %.
  ➡️ **Was dadurch NICHT entfällt:** Produkthaftpflicht (kein rückwirkender Schutz),
  Krankenkassenmeldung, LUCID, GPSR, KI-Kennzeichnung nach AI Act Art. 50 (gilt für organische
  Posts genauso), und das Verbot erfundener Bewertungen (§ 5 UWG gilt für jede geschäftliche
  Kommunikation, nicht nur für Werbung).
  ⚠️ **Der Ads-Skill `ordvik-ads` beschreibt damit einen Kanal, der nicht bespielt wird.** Er bleibt
  als Rechengrundlage gültig (Deckungsbeitrag, Zoll, Reverse Charge), aber seine Kampagnen-,
  Budget- und Kill-Regeln sind derzeit **nicht einschlägig**.
- **Keine Elektronik im Sortiment** (23.07.). Kein Akku, keine Batterie, kein Display, kein USB,
  kein Motor. Damit braucht der Launch keine WEEE-Registrierung. Gesperrte Artikel liegen in
  `_spaeter-nach-WEEE\`. **Bei jedem neuen Produkt zuerst fragen: steckt Elektronik drin?**
- **Keine Bundles aus verschiedenen Produkten** (24.07.). Der Sammel-Link kann die
  Warenkorb-Eigenschaft nicht übertragen, die Farbe ging verloren. Mengenstaffel auf **dasselbe**
  Produkt hat das Problem nicht und trägt die bessere Marge.
- **Kein Abo, keine Zahlung, keine Kampagne durch den Assistenten.** Vorbereiten bis zum letzten
  Klick, dann übergeben.

## Preise und Unit Economics

Einzige Quelle: **`_Doku\unit-economics.md`**. Nie schätzen.

**Der Fixkostenboden je Bestellung: 3,00 € Zoll + 0,25 € + 1,9 % vom Preis.** Die
150-€-Zollfreigrenze ist seit 01.07.2026 weg; der Ersatz sind 3 € je Warenkategorie, **einmal je
Sendung**. Dieser Boden schrumpft nicht mit dem Preis — deshalb wirkt jede Senkung
überproportional und jede Mengenstaffel überproportional gut.

**Stand 05.08.2026, nach der Preissenkung:**

| Produkt | VK | EK inkl. Zoll (1 Stk) | **DB einzeln** | DB im Bündel |
|---|---|---|---|---|
| Organizer-Tasche | 44,95 € | 17,78 € | **26,07 €** | 2× → 13,84 €/Stk EK, **~43 €** |
| Packwürfel-Set | 32,95 € | 11,91 € | **20,16 €** | 3× → 7,27 €/Stk EK, **~55 €** |
| Kabel-Organizer | 26,95 € | 10,86 € | **15,33 €** | 3× → 6,10 €/Stk EK, **~46 €** |
| Kulturbeutel | 24,95 € | 9,63 € | **14,60 €** | 3× → 4,85 €/Stk EK, **~45 €** |
| Reise-Spender | 19,95 € | 11,38 € | **7,94 €** | 3× → 6,63 €/Stk EK, **~28 €** |

🔑 **Der eigentliche Hebel sind die Staffelpreise des Lieferanten — nicht der Verkaufspreis.**
Weil der Lieferant staffelt **und** der Zoll nur einmal je Sendung anfällt, **halbieren sich die
Stückkosten fast**, wenn ein Kunde mehrere nimmt: Kulturbeutel 9,63 € → 3,92 € bei 5 Stück
(−59 %), Kabel-Organizer −52 %, Reise-Spender −50 %, Packwürfel −47 %, Organizer-Tasche −34 %.

**Was das konkret heißt:** 3 Kulturbeutel für 59,88 € (19,96 €/Stück, ein Fünftel unter
Einzelpreis, BUNDLE20 automatisch) bringen **43,95 €** Deckungsbeitrag — das Dreifache eines
Einzelverkaufs (14,60 €). Der Kunde zahlt pro Stück deutlich weniger und du verdienst mehr.
**Das ist der Weg, günstig zu sein.** *(Alle Bündelwerte inkl. −20 %: `_Doku\unit-economics.md` § 2.)*

⚠️ **Untergrenze: rund 15 € Einzelpreis.** Bei 19,95 € sind die Fixkosten 3,63 € — schon 18 %
vom Umsatz. Bei 12,95 € wären es 28 %. Darunter trägt kein Rabatt mehr.

✅ **Der Reise-Spender war strukturell die schwächste Position** — deshalb am 08.08.2026 von
19,95 € auf **22,95 €** angehoben. Rechnung: Der Fixkostenboden (3,00 € Zoll + 0,25 € + 1,9 %)
schrumpft nicht mit dem Preis und fraß bei 19,95 € **18 % vom Umsatz**. Die Anhebung um 3 € geht
fast vollständig in den Deckungsbeitrag: **7,94 € → 10,88 €, plus 37 %.**
⚠️ Der Streichpreis bleibt **24,95 €** — der echte frühere Preis. Höher als 22,95 € geht nicht,
ohne den Streichpreis unglaubwürdig zu machen (bei 24,95 € wären Preis und Referenz identisch).
⚠️ **Die Marktseite ist für diesen Artikel nicht neu geprüft** — die Anhebung ist eine
Margenentscheidung, keine belegte Wettbewerbsposition. Bei ausbleibenden Verkäufen zuerst hier
gegenprüfen.

ℹ️ **Break-even-ROAS und „nötige Kaufquote" standen hier bis 05.08.2026 und sind entfernt** — sie
setzten bezahlte Werbung voraus. Es läuft **nur organische Reichweite**, es fließt kein Geld an
Meta. Ohne Klickkosten gibt es keine Mindest-Kaufquote; auch 0,8 % sind profitabel, es dauert nur
länger. Die alte Warnung „billiger machen ist fast immer falsch" galt genau für diesen
Ads-Zusammenhang und ist damit **hinfällig**.

**Werbebudget: max. 20 €/Tag** — real 714 €/Monat inklusive Reverse Charge. **Der erste Monat ist
ein Creative-Test mit Budgetdeckel, keine Umsatzmaßnahme.** Metas Lernphase (50 Conversions/Woche)
wird nie erreicht.

## Was noch offen ist

**Nur der Inhaber:**

1. **USt-IdNr. ins Werbekonto**, bevor der erste Euro fließt — wartet auf die ELSTER-Post. Ohne
   Nummer schlägt Meta 19 % auf, und die Schuld nach § 13b besteht trotzdem → **Doppelbelastung**.
   Erste Voranmeldung **10.10.2026**.
2. **Geschäftsadresse in Shopify.**
3. **Krankenkasse** melden · **Produkthaftpflicht** abschließen (kein rückwirkender Schutz).

**Vor dem ersten Werbeeuro zu klären:**

- ⛔ **Conversions API steht auf „Connection pending"**, im Datensatz nur 3 `PageView` — kein
  `Purchase`, kein `InitiateCheckout`. Bei null Bestellungen plausibel, aber **unbewiesen**.
  ➡️ **Die erste echte Bestellung ist der Funktionsnachweis des Trackings.**
- **Shopify-Absender** — Kunden sehen `store+…@shopifyemail.com`.

⛔ **Conversions-API-Gateway nicht buchen** — selbst gehosteter AWS-Server auf eigene Kosten. Die
CAPI ist beim Datensatz aktiv, der Shopify-Kanal liefert serverseitig.

**Verbessert den Shop, blockiert nichts:** eigene Produktfotos (**größter Hebel**), TikTok-Pixel.

## Reichweite und Klickwege — der Befund vom 06.08.2026

**20.000 Views über alle Kanäle, null Website-Besucher.** Ursache waren nicht die Videos:

| Kanal | Klickbarer Weg? |
|---|---|
| **TikTok** | ⛔ **nein.** Website-Link erst ab 1.000 Followern **oder** Business-Konto — und das verlangt seit 2026 die **Unternehmensverifizierung** (angefragt 06.08., Gewerbeanmeldung liegt vor). Instagram/YouTube dort zu verknüpfen braucht 1k/10k Follower. **Bis dahin reiner Reichweitenkanal.** |
| **YouTube Shorts** | ⚠️ **Beschreibungslinks sind seit 2023 gesperrt** (Spamschutz) — nicht klickbar, egal was drinsteht. Einziger Weg: **Kanal-Link** (✅ gesetzt: `https://ordvik.de/?utm_source=youtube`). |
| **Instagram** | ✅ Bio-Link (nur in der App änderbar) + Story-Link-Sticker |
| **Pinterest** | ✅ **jeder Pin hat eine klickbare Ziel-URL, ohne jede Hürde** ⬜ Konto fehlt noch |

🔴 **Und die zweite Ursache: drei der besten YouTube-Shorts stehen auf „speziell für Kinder"**
(10.205 / 1.616 / 1.352 Aufrufe). Folge: Kommentare und Benachrichtigungen deaktiviert,
Ausspielung an ein Kinderpublikum. ⬜ **Muss der Inhaber umstellen** (COPPA-Erklärung):
Studio → Inhalte → alle markieren → Bearbeiten → Zielgruppe.

**UTM-Konvention:** `https://ordvik.de/?utm_source=<kanal>` — normaler Link mit Messmarkierung.
Die Konvention bleibt; ausgewertet wird sie ab jetzt **in den Shopify-Analysen**, weil Shopify
seit dem 07.08.2026 die ganze Seite ausliefert und den Besuch von der ersten Sekunde an sieht.

⚠️ **Die Eigenbauten für Herkunft und Pinterest sind mit der Website weggefallen.** Bis zum
06.08.2026 trug `cart.js` die `utm_source` als `attributes[Herkunft]` in die Bestellung, und die
Astro-Produktseiten sendeten die Rich-Pin-Meta (`og:type=product`, `product:price:amount`) für
Pinterest. Beides steckte im Code der eigenen Seite und existiert nicht mehr.
`[OFFEN: prüfen, was das Shopify-Theme von sich aus an Herkunft und og:product-Meta liefert —
nicht annehmen, dass es dasselbe ist]`

**Pinterest:** Konto `ordvikde` (Business, `support@ordvik.de`), Domain bestätigt.
Instagram-Automatik läuft und merkt auf die Pinnwand **`Soziales`** (11 Pins), ihre Pins verlinken
auf ordvik.de. **15 fertige Pins** (Bilder 1000×1500 + Texte + CSV) in `assets\pinterest\`.

**Pinnwände — Stand 06.08.2026, im Konto nachgesehen: nur ZWEI der vier existieren.**

| Pinnwand | Status | Pins in der CSV |
|---|---|---|
| `Koffer packen & Packwürfel` | ✅ da | 6 |
| `Handgepäck & Reisegrößen` | ✅ da | 3 |
| `Kulturbeutel & Bad unterwegs` | ⬜ **fehlt** | 2 |
| `Taschen- & Kabel-Organisation` | ⬜ **fehlt** | 4 |

⚠️ **Hier stand vier Wochen „4 suchoptimierte Pinnwände", belegt mit „per HTTP-Abfrage
gegengeprüft, alle 200".** Der Status ist bei Pinterest aber nicht nur nichtssagend, er war hier
**gegenläufig** — am 06.08.2026 gemessen:

| Abfrage | Status | Wirklichkeit |
|---|---|---|
| `/ordvikde/diese-pinnwand-gibt-es-garantiert-nicht-xyz123/` | **200** | gibt es nicht |
| `/ordvikde/kulturbeutel-bad-unterwegs/` | **200** | gibt es nicht |
| `/ordvikde/koffer-packen-packwürfel/` | **400** | **gibt es** |

Der 400 kommt vom rohen Umlaut in der URL. Ein Status-Check hätte also die zwei fehlenden Boards
als vorhanden und die zwei vorhandenen als kaputt gemeldet.
➡️ **Pinnwände nur im eingeloggten Konto zählen** (`de.pinterest.com/ordvikde/_saved/`) oder im
Pinnwand-Auswahlfeld beim Pin-Erstellen. Lädt die Oberfläche nicht, geht es am Browser vorbei:
`curl -A "<Desktop-UA>" https://de.pinterest.com/ordvikde/ | grep -oE '"name":"[^"]{3,60}"'` —
das serverseitige HTML enthält die echten Pinnwandnamen. So ist der Befund bestätigt worden.

🔴 **Und die Folge, wenn es unbemerkt bliebe:** Pinterest legt eine fehlende Pinnwand beim
CSV-Upload **lautlos neu an** — ohne Fehlermeldung und ohne Beschreibung. 6 der 15 Pins (40 %)
landeten auf zwei nackten Pinnwänden, und der ganze Zweck der suchoptimierten Namen wäre weg.

**Massenupload liegt NICHT unter „Erstellen"**, sondern: ⌄ oben rechts → **Inhalte importieren** →
Kasten **„Eine .csv- oder .txt-Datei, hochladen"** → **Hochladen**. Bis zu 200 Bilder je Datei,
kostenlos, ohne Händlerstatus und ohne Werbekonto. Der Direktlink auf
`/settings/bulk-create-pins/` **funktioniert nicht** — nur der Menüweg. Einzelheiten und die
Handarbeit-Rückfallebene: `00_DEINE-KLICKS.md` § 3.

## Was die Recherche über den Shop sagt

**Creative-Strategie: `research\creative-strategie.md`** — Destillat der Konkurrenzanalyse vom
06.08.2026 (Langfassung in `research\creative-analyse-2026-08-06\`). Die drei Kernsätze:
wortlose 21–45-Sekunden-Beweis-Demos schlagen Hochglanz um **Faktor 7.500** (25,99 Mio. vs.
3.427 Views, echte YouTube-Zähler) · **„bis zu 60 % mehr Platz" ist widerlegt und tabu**
(Which?-Test) · der unbesetzte Vertrauens-Claim der Nische ist **Reißverschluss-Qualität +
ehrliche cm-Maße**. Direkter Wettbewerber ist **TRAVEL DUDE** (preisgleich, bessere Story),
und **Bagsmart hat am 30.07.2026 den deutschen Markt betreten.**

Zwei Befunde aus `research\insights.md`, die schwerer wiegen als jede Textarbeit:

1. **Bei drei von vier Produkten liegen wir am oberen Rand oder über dem Amazon-Feld.** Ein
   DTC-Aufschlag ist normal, aber eine **Bringschuld der Seite**. Beim Kabel-Organizer ist sie
   nicht einlösbar — tomtoc liefert für 16,99 € mit 4,8 ★ aus 3.221 Bewertungen. Der Artikel
   gehört überprüft, nicht beworben.
2. **Sieben von acht Kundeneinwänden sind Waren- und Logistikprobleme**, keine Textprobleme:
   Plastikgeruch, Farbabweichung, fehlende Teile, falsche Maße. **Kein Hook löst davon einen.**
   Beim Wareneingang Maße und Gewichte nachmessen — sie stammen aus Lieferanten-Listings.

## Technikfallen

**Die Handgriffe stehen in Skills**, die sich beim passenden Thema selbst laden — nicht mehr hier,
damit diese Datei nicht bei jeder Sitzung mitgeladen wird:

| Thema | Skill |
|---|---|
| Shopify-Admin, DSers, Produkte, Richtlinien | **`shopify-handgriffe`** |
| Produktbilder, Freistellen, WebP | **`bilder-freistellen`** |
| Markennamen prüfen | **`namenspruefung`** |
| Kampagnen, Ziel-CPA, Kill-/Scale-Regeln | **`ordvik-ads`** |
| Konkurrenz- und Hook-Recherche | **`ordvik-research`** |

⚠️ **Der Skill `website-bauen` gilt für Ordvik nicht mehr.** Er beschreibt eine selbstgebaute
Seite mit Deploy — Ordvik hat seit dem 07.08.2026 keine. Für andere Marken bleibt er gültig.

**Was hier bleibt, weil es diese Dateien betrifft:**

⚠️ **`perl` nie ohne `-CSD`.** Ohne den Schalter liest Perl UTF-8 als Latin-1 und kodiert bei
einem einzigen Zeichen über U+00FF **alles doppelt** — „Wide character in print" meldet, dass
gerade die Datei zerschossen wird. Mit `-CSD`, aber Literalzeichen im Muster, matcht es nie und
sieht aus wie „nichts gefunden". **Bei Texten mit Umlauten das Edit-Werkzeug nehmen**,
Sonderzeichen im Muster als `\x{...}`. Nach jeder Massenersetzung `grep -c 'Ã'`.

ℹ️ **Die alten Website-Fallen sind entfallen** (`cart.js`/`consent.js`-Pfade, `SHOP`-Konstante,
die Unterordner-Falle, „Netlify schreibt HTML beim Ausliefern um"). Sie galten den Dateien der
eigenen Seite, die es seit dem 07.08.2026 nicht mehr gibt. Nachzulesen im `LOG.md`, falls je
wieder eine eigene Seite gebaut wird.

## Ordner

| Ordner | Inhalt |
|---|---|
| `shopify-migration\` | Inventur der alten Seite — Übergabequelle für die Inhalte, bis sie in Shopify stehen |
| `_Doku\` | `unit-economics.md` · **`analytics.md`** (womit organisch gemessen wird) · `behoerden-und-pflichten.md` · `ads-startplan.md` · `supplier-kalkulation.md` · `retouren-regeln.md` |
| `assets\brand-kit\` | Logo-Set, Tinte `#22201d`, Camel `#a6763f` nur als Akzent |
| `assets\ads\` | Anzeigenmotive und Bau-Skripte |
| `research\` | `insights.md`, `swipes\`, `teardowns\` |
| `_spaeter-nach-WEEE\` | die gesperrten Elektro-Artikel |
| `00_LAUNCH-CHECKLISTE.md` | die Arbeitsliste bis Launch |
| `LOG.md` | die vollständige Historie |

## Sitzungs-Protokoll

**Start:** `00_LAUNCH-CHECKLISTE.md` lesen, dann diese Datei.

**Ende — drei Handgriffe, immer:**
1. **Fakten korrigieren.** Hat sich eine Zahl, ID oder ein Status geändert? Dann hier und in
   `_Doku\unit-economics.md` nachziehen — **am selben Tag.**
2. **Erledigtes entfernen**, nicht durchstreichen. Diese Datei beschreibt, *was gilt*. Erledigtes
   gehört ins `LOG.md`.
3. **Drei Zeilen ins `LOG.md`** — was passiert ist und warum.

⚠️ **Warum das nicht optional ist:** Am 01.08.2026 war `unit-economics.md` vier Tage überholt,
obwohl sie „einzige Quelle" heißt — der Supplier hatte bessere Preise bestätigt, die nie
zurückflossen. Folge: der Deckungsbeitrag stand um 16 € zu niedrig da, und daraus folgte die
falsche Aussage „Werbung rechnet sich nicht". **Neue Erkenntnis gehört am selben Tag in die
Leitdatei — und eine wiederkehrende Falle in den passenden Skill.**
