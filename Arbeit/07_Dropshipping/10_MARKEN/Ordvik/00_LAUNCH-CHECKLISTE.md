# ORDVIK — Was noch fehlt

*Stand: 08.08.2026 · Nur Offenes. Erledigtes steht in `LOG.md`, nicht hier.*
**[DU]** = nur du (Login, Zahlung, Identität, Veröffentlichen) · **[ICH]** = kann ich übernehmen

> 🔴 **Umbau am 07.08.2026: Ordvik läuft ab jetzt direkt in Shopify.** Die selbstgebaute Website
> ist aufgegeben, **Netlify und Klaviyo sind gekündigt und beide Konten gelöscht.** Damit ist der
> Shop derzeit **nicht kaufbar** — die Domain hing per DNS an Netlify und muss auf Shopify
> umgestellt werden, und die Inhalte müssen ins Shopify-Theme.
> `[OFFEN: Domainumstellung und Theme-Aufbau — Stand nicht bestätigt]`
>
> Was vorher galt und weiter gilt: 5 Produkte aktiv ohne Bestandsverfolgung, Rechtstexte in
> Shopify befüllt, Gewerbe und LUCID erledigt.

---

## 🔴 Neu und zuerst — der Umzug nach Shopify

| # | Was | Wer |
|---|---|---|
| ~~U1~~ | ✅ **ERLEDIGT 08.08.2026, per DNS-Abfrage bestätigt:** `ordvik.de → 23.227.38.65`, `www.ordvik.de → shops.myshopify.com`. **Der Shop ist erreichbar.** MX unverändert bei IONOS, `support@ordvik.de` also weiter funktionsfähig. *(Alter Stand zur Nachvollziehbarkeit:* **Domain `ordvik.de` auf Shopify zeigen lassen.** 🆕 **Am 08.08.2026 nachgemessen — die Lage ist viel besser als hier stand:** Die Nameserver liegen bei **IONOS** (`ns1017.ui-dns.biz`, `ns1061.ui-dns.de`, `ns1081.ui-dns.com`, `ns1085.ui-dns.org`), **nicht** bei Netlify. Die Zone lebt, und die **MX-Einträge auf `mx00.ionos.de` / `mx01.ionos.de` sind intakt** — `support@ordvik.de` kann Mail empfangen. Es fehlt **allein der A-Eintrag**. ➡️ Kein Nameserverwechsel nötig, nur im IONOS-DNS eintragen: **`A @ → 23.227.38.65`** und **`CNAME www → shops.myshopify.com`**, danach in Shopify → Domains die Domain verbinden. ⚠️ Die MX-Einträge dabei **nicht anfassen**.*) | ✅ |
| **U2** | **Inhalte ins Shopify-Theme bringen.** Übergabequelle ist `shopify-migration\01-inventur-produkte.md` — dort stehen Texte, Maße, Farben, FAQ und Datenblätter, aus den alten Dateien gelesen. | **[ICH]** |
| **U3** | **Meta-Domainverifizierung nachziehen.** Sie hing am DNS-TXT-Eintrag in der Netlify-Zone. Nach dem Umzug muss der Eintrag in der neuen Zone stehen, sonst fällt die Verifizierung weg. | **[ICH]** vorbereiten · **[DU]** setzen |
| **U4** | **Am 31.08.2026 `compareAtPrice` bei allen fünf Produkten leeren.** Der Automatismus, der die Streichpreise von selbst hätte verschwinden lassen, steckte im Code der alten Website. Shopify lässt `compareAtPrice` nicht ablaufen → sonst Fake-Rabatt nach § 11 PAngV. | **[ICH]** |
| **U5** | **Farbwahl in Shopify abbilden.** Sie lief als Warenkorb-Eigenschaft über eigenen Code, den es nicht mehr gibt. `[OFFEN: echte Varianten oder Theme-Auswahl — nicht entschieden]` | **[ICH]** |
| ~~U6~~ | ✅ **Ausgabeweg steht seit 08.08.2026:** Das Willkommens-Pop-up im Theme zeigt `WILLKOMMEN5` **direkt im Fenster** nach der Eintragung — ohne Mailversand, also ohne Newsletter-Werkzeug. | ✅ |

---

## 🆕 Offen aus dem Shopify-Ausbau — Stand 08.08.2026

🔴 **Live ist v3 — und v3 hat einen Fehler, der die Seite blockiert.** Das Pop-up lässt sich
**nicht wegklicken**: `.ov-overlay{display:flex}` überschreibt das eingebaute
`[hidden]{display:none}` des Browsers. Der Schließen-Knopf setzt `hidden` korrekt, das Fenster
bleibt trotzdem stehen. Derselbe Fehler beim Geschenkknopf — deshalb waren beide gleichzeitig zu
sehen. **Behoben in v4, dort nachgemessen: X schließt, Geschenkknopf öffnet wieder, Escape
schließt.**

| # | Was | Wer |
|---|---|---|
| **S1** | 🔴 **DRINGEND: Theme „Ordvik CRO v4 – Pop-up schliessbar" veröffentlichen.** Onlineshop → Themes → v4 → Veröffentlichen. Solange v3 live ist, sperrt das Pop-up jeden Besucher aus. | **[DU]** |
| **S1b** | Leere Datei `snippets/ordvik-popup-fix.liquid` in v4 löschen (Platzhalter, von nichts eingebunden) — zusammen mit `snippets/ordvik-geschenkknopf.liquid`. Onlineshop → Themes → Code bearbeiten. | **[DU]** |
| ~~S2~~ | ✅ **ERLEDIGT 08.08.2026, auf den öffentlichen Richtlinienseiten gegengeprüft.** Versand, AGB, Kontakt, Impressum und Widerruf überarbeitet — Einzelheiten unten unter „Rechtstexte". Der Connector darf Richtlinien nicht schreiben; gemacht über den Browser im Admin. | ✅ |
| **S2b** | 🔴 **Die Ankündigungsleiste des VERÖFFENTLICHTEN Themes v2 sagt weiterhin „Lieferzeit 10–15 Werktage"** — auf jeder Seite, auch über den Richtlinien. Damit widerspricht der Live-Shop seiner eigenen Versandrichtlinie. In v3 ist der Satz korrigiert; **das Veröffentlichen von v3 (S1) beseitigt den Widerspruch in einem Klick.** ⛔ Schreibzugriffe auf das veröffentlichte Theme sind serverseitig gesperrt und werden nicht umgangen. | **[DU]** über S1 |
| ~~S2f~~ | ✅ **ERLEDIGT 08.08.2026.** Alle 48 Bilder vermessen. Freisteller von 60–100 % auf einheitlich 64–72 %, alle auf Marken-Creme. **7 Bilder mit eingebranntem englischem Werbetext gelöscht**, darunter eines mit **„waterproof"**. | ✅ |
| ~~S2g~~ | ✅ **ERLEDIGT.** Einheitlicher Hintergrund über alle Produkte. ⚠️ Toleranzregel steht jetzt im Skill `bilder-freistellen` — 7 % haben die hellen Produkte angefressen. | ✅ |
| ~~S3~~ | ✅ **ERLEDIGT.** Farbwechsel springt direkt auf das richtige Bild (gemessen: 80 ms, kein Zwischenbild). Ursache war `media_presentation: "grid"` → jetzt `carousel` mit `hide_variants`. | ✅ |
| ~~S4~~ | ✅ **Weiß beim Reise-Spender hat ein Bild** (KI-Umfärbung, als solche vermerkt). Echtes Foto von Tom bleibt wünschenswert. | ✅ |
| ~~S9~~ | ✅ **ERLEDIGT.** Versand-Zeitstrahl, 13 Zahlungssymbole, Farbpunkte und drei Produktvorteile stehen direkt unter dem Kaufknopf (`snippets/ordvik-kaufhilfe.liquid`). | ✅ |
| **S14** | **Logo-Variante festlegen** — 05 (Icon + Wortmarke) · 06 (mit Claim) · 07 (vertikal) · 08 (nur Wortmarke). ⚠️ Alle SVGs führen die Wortmarke als **echten Text in „Newsreader"**; die Schrift fehlt lokal, ein Export ergäbe eine Ersatzschrift. Muss im Browser exportiert werden, sobald die Variante feststeht. | **[DU]** entscheiden |
| **S2c** | **Sale-Label auf den Produktkacheln** (Startseite, Kategorien) gestalten. Auf der Produktseite ist das Rabatt-Abzeichen fertig (camelfarben, „−20 %" bzw. „−16 %", aus `compare_at_price` gerechnet). Auf den Kacheln steht noch Shopifys Standard-Badge. | **[ICH]** |
| ~~S2d~~ | ✅ **Teilweise erledigt 08.08.2026.** Alle Bilder einzeln angesehen (Montage), nicht gezählt. **Vier Lieferanten-Werbecollagen gelöscht:** beim Kulturbeutel eine „01 STEP/02 STEP"-Collage mit grauem Halbrahmen (genau das vom Inhaber gemeldete Bild) und eine mit englischen Beschriftungen; beim Reise-Spender zwei mit eingebranntem „Press to use" bzw. „Compact&Portable" samt Wasserzeichen. Vorschaubild des Reise-Spenders auf die Übersichtsaufnahme umgestellt. | ✅ |
| **S2e** | 🟡 **Weiß beim Reise-Spender hat jetzt ein Bild** — vorher gar keins, das war eine Ursache des Farbwechsel-Flackerns. ⚠️ **Es ist eine KI-Umfärbung** (Nano Banana Pro) der echten grünen Aufnahme, weil die einzige echte Weiß-Aufnahme schräg im Koffer liegt und ein Lieferanten-Wasserzeichen trägt. Form, Deckel, vier Drucklaschen und Szene stimmen; die Proportionen weichen minimal ab. ➡️ **Bei Tom das echte Weiß-Foto anfordern und ersetzen.** ⚠️ Zwei Zwischenversuche wurden verworfen: einer behielt den grünen Ring, einer erfand eine glatte Schraubflasche — also ein anderes Produkt. | **[DU]** Foto anfragen |
| **S2f** | **Auflösung anheben.** Viele Farbbilder sind nur 800×800, alte Lieferantenbilder 1000×1000 — bei voller Seitenbreite sichtbar weich. Higgsfield-Upscale auf 4K ist eingerichtet und getestet. ⬜ Noch nicht für alle Bilder durchgelaufen. | **[ICH]** |
| **S2g** | **Einheitlicher Hintergrund über alle Produkte.** Bestand nach der Sichtung: Kulturbeutel-Farben auf Creme ✓, eine Maßgrafik auf Weiß ✗, Packwürfel- und Kabel-Organizer-Bilder gemischt. Verfahren steht im Skill `bilder-freistellen`. | **[ICH]** |
| **S3** | **Farbwechsel im Bild prüfen.** Varianten und 12 Farbbilder sind angelegt; **ob beim Klick auf eine Farbe wirklich das passende Bild vorspringt, ist noch nicht am Gerät nachgemessen.** Nicht aus der Doku glauben — im Browser klicken. | **[ICH]** |
| **S4** | **Reise-Spender hat kein Bild für Weiß.** Farbe steht zur Auswahl, Bild fehlt. Entweder Bild beschaffen oder die Farbe vorerst herausnehmen. | **[ICH]** |
| **S5** | **LCP verbessern.** Noch nicht angefasst. Ansatzpunkte: Hero-Bild in passender Größe ausliefern, `fetchpriority=high`, Schriften vorladen. Vorher **messen**, nicht raten. | **[ICH]** |
| **S6** | **Mobile Navigationsleiste gegenprüfen.** `navigation_bar` ist in v3 eingeschaltet, aber nur im Datei-Stand — am Handy noch nicht angesehen. | **[ICH]** |
| ~~S7~~ | ✅ **Entfallen 08.08.2026.** Das Pop-up nennt keine Kombinationszusage mehr, weil es den Code gar nicht mehr anzeigt. Die Frage stellt sich erst wieder, wenn irgendwo behauptet wird, beide Rabatte ließen sich stapeln. | ✅ |
| ~~S8~~ | ✅ **ERLEDIGT 08.08.2026.** Double-Opt-In ist aktiv — bewiesen, nicht vermutet: ein Kunde mit den Tags `newsletter,popup` steht auf `PENDING` / `CONFIRMED_OPT_IN`. Bestätigungsmail neu getextet (Betreff und Text), Knopf heißt jetzt „Anmeldung bestätigen". | ✅ |
| **S8b** | 🔴 **Willkommens-Automatisierung EINSCHALTEN.** Sie liegt fertig als **Entwurf** unter Messaging → Automatisierungen (Flow `76809699671`, „Danke fuer die Bestaetigung – hier ist dein 5-%-Code"). Auslöser *Kund:in hat E-Mail-Marketing abonniert* — feuert mit Double-Opt-In **nach** der Bestätigung. Rabatt `WILLKOMMEN5` ist hinterlegt. ⚠️ **Solange sie aus ist, bekommt niemand den Code**, obwohl die Bestätigungsmail ihn zusagt. Ein Klick auf **Aktivieren**. | **[DU]** |
| **S8c** | **Vor dem Einschalten einmal „Test senden"** in der Automatisierung und prüfen: kommt die Mail an, steht `WILLKOMMEN5` drin, stimmen Umlaute? Der Betreff ist bewusst ohne Umlaute getippt („Danke fuer die Bestaetigung"), weil die Eingabe im fremden Rahmen Umlaute frisst — **beim Testlauf im Admin von Hand auf „für"/„Bestätigung" korrigieren.** | **[DU]** |
| **S9** | **Versand-Zeitstrahl** (Bestellung → Versand → Zustellung) als Abschnitt auf der Produktseite. Aus der Wunschliste vom 07.08., bisher nur als Textzeile vorhanden. | **[ICH]** |
| **S10** | **Leere Datei `snippets/ordvik-geschenkknopf.liquid` in v3 löschen.** Kurzer Irrweg vom 08.08., inhaltlich leer und von nichts eingebunden. Der Connector darf Theme-Dateien nicht löschen — nur über Onlineshop → Themes → Code bearbeiten. | **[DU]** 30 Sekunden |
| **S11** | **`web\` und `website\` löschen** — erst danach, wenn alle Inhalte nachweislich in Shopify stehen. ⚠️ **Vorher committen:** im Ordvik-Ordner liegen über 300 ungesicherte Änderungen. | **[ICH]** |
| **S12** | **Klaviyo- und Netlify-Reste zu Ende ausräumen.** Zwei von fünf Durchläufen sind am 07.08. nicht gelaufen (Ordvik-Bereich und die Gegenprobe). | **[ICH]** |
| **S13** | **Sternify einrichten, sobald das Guthaben geladen ist.** Vorgesehen: Trust-Badge, Lieferzeit-Badge, Bewertungs-Badge, „empfohlen von", Lagerhinweis, Zahlungssymbole, Rabattleiste, E-Mail-Pop-ups, Bildoptimierung, mobile Navigationsleiste. **Bedingung bei der Einrichtung:** Die drei datengetriebenen Anzeigen (Bewertungen, „empfohlen von", Lagerbestand) nur mit echten Werten befüllen — sonst greift § 5 UWG bzw. Anhang Nr. 23b UWG. | **[DU]** Konto · **[ICH]** Einrichtung |

---

## 🔴 Zuerst — ohne das misst und verkauft nichts richtig

| # | Was | Wer | Wo |
|---|---|---|---|
| ~~1~~ | ✅ **ERLEDIGT 01.08.2026 — live gegengeprüft.** `ordvik.de/impressum` liefert dreimal `support@ordvik.de`, die Kontaktseite viermal, keine Gmail-Adresse mehr. Pixel `2475060593004232` live. | ✅ | — |
| ~~2~~ | ✅ **ERLEDIGT — am 01.08. im eingeloggten Konto nachgeprüft.** Im Portfolio liegt genau **ein** Datensatz: „Ordvik" `2475060593004232`, Eigentümer `bnjmn.business0`, Meta meldet „Datensatz empfängt Events". Der tote `1695156551761856` existiert hier nicht mehr. Datenfreigabe **Maximal**, Katalog **5 Produkte**, Kanal meldet „Du bist jetzt auf dem neuesten Stand". | ✅ | — |
| **2b** | 🔽 **Herabgestuft am 03.08.2026 — kein Startblocker mehr.** Der Punkt war die Voraussetzung dafür, dass **Meta auf Käufe optimieren** kann. Ohne bezahlte Anzeigen gibt es nichts zu optimieren. **Womit du organisch misst, steht stattdessen in `_Doku\analytics.md`** — Shopify-Analysen brauchen weder Pixel noch CAPI. Der ursprüngliche Befund bleibt hier als Sachstand stehen: ⛔ **Conversions API steht auf „Connection pending".** Im Datensatz sind bisher **nur 3 `PageView`-Events** angekommen, zuletzt vor 2 Tagen — **kein `Purchase`, kein `InitiateCheckout`**. Plausible Erklärung: Es gab null Bestellungen, also hatte der Server nie etwas zu senden. **Bewiesen ist die Verbindung damit aber nicht.** Eine kaufoptimierte Kampagne auf ein Event zu starten, das noch nie eingetroffen ist, ist genau der dokumentierte Fehler. ➡️ **Die Testbestellung (Punkt 14) ist der Funktionsnachweis** — sie erzeugt das erste echte `Purchase`. | **[DU]** über Punkt 14 | Events Manager → Datensatz → Übersicht |
| ~~3~~ | ✅ **ERLEDIGT 01.08.2026, verifiziert.** Werbekonto **„Ordvik", ID `1059216810416062`**, Eigentümer `bnjmn.business0`, Status **Aktiv**, **Währung Euro EUR**, Adresse Hindenburgdamm 135. **Zahlungsmethode MasterCard ····3760 liegt drin.** Neu erstellt statt verschoben — Metas eigener Hinweis: „Werbekonten können nicht mehr aus einem Business-Portfolio entfernt werden." | ✅ | — |
| **4** | 🔽 **Herabgestuft am 03.08.2026 — blockiert nichts mehr, weil keine Anzeigen geschaltet werden.** Die USt-IdNr. bleibt aber **steuerlich Pflicht**, und zwar für **jedes** Auslandsabo: § 13b UStG trifft Meta, **Shopify (Irland)** und **jedes KI-Werkzeug mit Sitz im Ausland** gleichermaßen. Ohne Nummer schlägt der Anbieter 19 % auf, **die Schuld nach § 13b besteht trotzdem** → Doppelbelastung, ohne Vorsteuerabzug. Erste Voranmeldung **10.10.2026**. | **[DU]** | wartet auf ELSTER-Post |
| ~~5~~ | ✅ **ERLEDIGT — die Seite „Ordvik" (`1154690714401976`) steht am 01.08. im Portfolio**, neben `sipra.shop`. Zugriff: Benjamin Zänker, uneingeschränkt. | ✅ | — |
| ~~6~~ | ⛔ **Entfallen am 07.08.2026.** Der Punkt war der Klaviyo-Absender. **Klaviyo ist gekündigt, das Konto gelöscht — es gibt keinen Newsletter mehr.** `[OFFEN: ob Shopify E-Mail als Ersatz eingerichtet wird — nicht entschieden]` | — | — |
| ~~7~~ | ✅ **ERLEDIGT — am 03.08.2026 im eingeloggten Admin nachgesehen.** Einstellungen → Allgemein zeigt **Geschäftsdaten: Hindenburgdamm 135, Berlin, 12203, Deutschland** und **Shop-Adresse: Hindenburgdamm 135, 12203 Berlin**. Ebenfalls geprüft und korrekt: Währung **Euro**, Zeitzone **(GMT+01:00) Berlin**, Backup-Region Deutschland, metrisches System. Die Notiz „Pflichtdialog blockiert Einstellungen" war überholt. | ✅ | — |
| **7b** | 🆕 **Gefunden beim Nachsehen:** Die Geschäftseinheit heißt noch **„My Store 4 - entity"** — dieselbe Altlast wie bei der Checkout-Konfiguration. Shopify nutzt diese Einheit laut eigener Beschreibung „für Finanzprodukte, Märkte, Apps und **Steuern**", sie ist also nicht rein kosmetisch. Umbenennen auf **„Ordvik – Inh. Benjamin Nino Zänker"**. Ebenfalls dort: Als Shop-Kontaktadresse steht weiterhin die **Gmail-Adresse**, nicht `support@ordvik.de`. | **[DU]** | Einstellungen → Allgemein → Geschäftsdaten → ⋯ |

---

## 🟠 Behörden und Versicherung — Schaden tritt hier sicher ein, nicht nur vielleicht

Vollständig belegt in **`_Doku\behoerden-und-pflichten.md`** (342 Zeilen, 4 Rechtsgebiete).

| # | Was | Warum es zählt |
|---|---|---|
| **8** | **Krankenkasse anrufen** und die selbständige Tätigkeit melden — Ordvik **und** Webdesign zusammen. Um **schriftliche** Statusfeststellung bitten: hauptberuflich oder nebenberuflich. | Die Kasse steht **nicht** auf der Verteilerliste des § 14 Abs. 8 GewO — die Gewerbeanmeldung erreicht sie nie. § 25 SGB IV erlaubt **vier Jahre** rückwirkende Nachforderung, plus 1 % Säumniszuschlag je Monat. Größenordnung des Fehlers: niedrig fünfstellig. **Kosten der Absicherung: ein Telefonat.** |
| **9** | 🔄 **Eingereicht, Antwort steht aus** (Stand 01.08.2026). Nichts zu tun außer warten — Steuernummer und USt-IdNr. kommen in der Regel 2–6 Wochen per Post. ⚠️ **Wenn beim Einreichen die USt-IdNr. nicht mitbeantragt wurde**, muss sie separat beim BZSt beantragt werden. Beim Eintreffen der Post gegenprüfen, ob **beide** Nummern dabei sind. | **Das ist der Pfad, der Punkt 4 blockiert** — ohne USt-IdNr. kein sauberes Meta-Werbekonto. Bis die Post da ist, sind Punkt 3 und 4 blockiert, nicht vergessen. |
| **10** | **Produkthaftpflicht** — mindestens drei Angebote von einem Makler mit Schwerpunkt E-Commerce-Import. Im Antrag **offen angeben**: Eigenmarke, Bezug aus China, Dropshipping DDP, kein eigenes Lager. | Du haftest verschuldensunabhängig nach **§ 4 Abs. 1 S. 2 ProdHaftG** (Quasi-Hersteller, EuGH C-264/21) — nicht wegen GPSR. § 14 ProdHaftG verbietet jeden Haftungsausschluss, Nachlauf 10 Jahre je Stück. **Versicherungsschutz gibt es nicht rückwirkend.** ⚠️ Wer den China-Bezug verschweigt, riskiert Leistungsfreiheit (§§ 19 ff. VVG) — dann zahlt man jahrelang und hat im Ernstfall nichts. |
| ~~11~~ | ✅ **ERLEDIGT UND AM 01.08. IM ÖFFENTLICHEN REGISTER VERIFIZIERT.** Registrierung **DE1283151979821**, Benjamin Zänker, Hindenburgdamm 135, seit 17.07.2026. Eingetragene Markennamen: **Fokuwa** (17.07.) · **Ordvik** (22.07.) · **Sipra** (22.07.). ⚠️ **Falle bei der Nachprüfung:** Die Suche über das Feld **Markenname** liefert für „Ordvik" *keine Daten* — ein falsches Negativ. **Immer über den Unternehmensnamen suchen.** | ✅ |
| ~~11b~~ | ✅ **GEGENSTANDSLOS seit 01.08.2026.** Kvistra und Mysvik fehlten in der LUCID-Markenliste — **beide Marken werden eingestellt** (Inhaber-Entscheidung) und haben nie verkauft. Ohne Inverkehrbringen entsteht keine Registrierungspflicht. ⚠️ Beim Abwickeln trotzdem an die **Shopify-Pläne** denken (Stichtag 14.10.2026) und daran, dass **DSers an Mysvik hängt**. | ✅ |

---

## 🟡 Vor dem ersten Werbeeuro — sonst wirbt man auf Zahlen, die nicht stimmen

| # | Was | Wer |
|---|---|---|
| ~~12~~ | ✅ **ENTSCHIEDEN 03.08.2026 — der Supplier macht das Fulfillment (Weg A).** Damit gelten die Zahlen in `_Doku\unit-economics.md` ohne Vorbehalt, maßgeblich ist die Spalte **„EK Supplier"**. Der AliExpress-Weg (Reise-Spender nur 1,54 € DB) ist vom Tisch. ⚠️ DSers zeigt weiterhin dorthin — es wird schlicht nicht über DSers bestellt. | ✅ |
| ~~13~~ | ✅ **ERLEDIGT 01.08.2026 — der Supplier verschickt alles in EINEM Paket.** Damit fällt der 3-€-Zoll je Bestellung nur einmal an, die Bundle-Rechnung in `_Doku\unit-economics.md` § 2 gilt ohne Vorbehalt. **Das war die letzte offene Unbekannte der Kalkulation.** | ✅ |
| **14** | 🔄 **Testbestellung abgesagt** (Inhaber, 01.08.2026): Die Einrichtung mit dem Supplier klärt die Paketfrage ohnehin. **Damit bleiben drei Dinge ungeprüft, die sie mit erledigt hätte** — bewusst in Kauf genommen, aber nicht verschwunden: ① **das erste `Purchase`-Event**, das die auf „pending" stehende Conversions API beweisen würde, ② **Maße und Gewichte** (unsere Specs stammen aus Lieferanten-Listings, und falsche Maße sind ein belegter 3-Sterne-Grund), ③ **eigene Produktfotos** — der größte Margenhebel, weil die Lieferantenbilder per Rückwärtssuche zum 29-€-Angebot desselben Artikels führen. ➡️ **Die erste echte Kundenbestellung wird jetzt der Test.** Bei ihr Zustellbeleg, Paketanzahl und Maße prüfen — und im Events Manager nachsehen, ob `Purchase` ankommt. | **[DU]** bei Bestellung 1 |
| ~~15~~ | ✅ **LÄUFT BEREITS — am 01.08. gesehen.** Shopify → Automatisierungen: **„Recover abandoned checkout · E-Mail · Aktiv"**. Die Notiz vom 30.07. („nichts aktiv, teuerste Lücke") war überholt. *(Die frühere Sperre „keinen Klaviyo-Flow dazuschalten" ist am 07.08.2026 gegenstandslos — Klaviyo ist gekündigt und gelöscht.)* | ✅ |
| **16** | **Testmail an `support@ordvik.de`** und im IONOS-Webmail nachsehen. MX steht, aber bewiesen ist der Empfang erst mit einer angekommenen Mail. ⚠️ **Nach dem Domainumzug (U1) erneut testen** — die MX-Records lagen in der Netlify-Zone und gehen beim Umzug verloren, wenn man sie nicht mitnimmt. | **[DU]** |

---

## 🟢 Verbessert den Shop, blockiert nichts

| Was | Wer |
|---|---|
| **Eigene Produktfotos** — der größte Qualitätshebel, und seit dem 20.07. auch ein **Margenthema**: die Lieferantenbilder stehen unter fremden Markennamen bei Amazon, eine Rückwärtssuche führt vom 54,95-€- zum 29-€-Angebot. Voraussetzung ist die Testbestellung (14). | **[DU]** fotografieren · **[ICH]** einbauen |
| **Shopify-Absender** — Kunden sehen `store+…@shopifyemail.com`. Verlangt eine eigene Domain-Verifizierung mit weiteren DNS-Records. ⚠️ Der Befund vom 01.08. gilt weiter und ist die eigentliche Falle: `ordvik.de` hat **DMARC `p=none`** und einen SPF, der auf `~all` endet. Wer nur den Absendernamen ändert, verschickt weiterhin unauthentifiziert — nur mit einer Adresse, die seriöser aussieht. **Erst die DNS-Einträge, dann den Absender.** | **[DU]** |
| **Shopify-Rechnungsname prüfen:** Ohne Handelsregistereintrag ist „Ordvik" keine Firma im Rechtssinn. Auf Rechnungen und in den Shopify-Richtlinien muss **„Ordvik – Inh. Benjamin Nino Zänker"** stehen. *(Unser eigenes Impressum ist korrekt — dort steht der volle Name als Überschrift.)* | **[ICH]** prüfen |
| **Shopify-Produkttexte** nennen teils noch alte Farben und keine GPSR-Herstellerangabe. Nur relevant, wenn jemand direkt auf die Shopify-Storefront geht. | **[ICH]** |
| **Teilen-Bild in Shopify** hochladen — fertig gebaut in `assets\social\ordvik-social.jpg` (1200×628). Das Feld liegt in einem fremden Rahmen, den ich nicht bedienen kann. | **[DU]** 1 Klick |
| **Checkout-Konfiguration** heißt noch „Konfiguration für My Store 4" — Altlast, kosmetisch. | **[ICH]** |
| **TikTok-Pixel** — steckte als Platzhalter im `consent.js` der alten Website und ist mit ihr weggefallen. In Shopify müsste er neu eingebunden werden. | **[ICH]** wenn gewünscht |
| **Bilder:** Organizer-Tasche hat faktisch **ein** Foto in drei Zoomstufen; `packwuerfel-2` und `-5` sind Zwillinge; Galerie-Zuschnitte 300–610 px mit blassem Verkäufer-Wasserzeichen. Löst nur die Testbestellung. | — |
| ~~PDP-Kopfblock am Handy~~ ✅ **am 02.08. gemessen — kein Problem.** H1 bei 571 px liegt über der Falz (812 px), und die Produktseiten haben eine **feste Kaufleiste am unteren Rand** (`.buybar`), die ab dem ersten Pixel „24,95 € · Endpreis · gratis in 10–15 Werktagen" plus Kaufknopf zeigt. Der Preis ist am Handy nie unsichtbar. Offen bleibt nur der **zweite Kaufknopf tiefer auf Desktop**. | **[ICH]** |
| ⛔ ~~Deploy — drei Änderungen liegen lokal und warten~~ **Entfallen am 07.08.2026.** Es gibt keinen Deploy mehr: Netlify ist gekündigt, `deploy.ps1` und der Upload-Ordner sind ohne Ziel. Die drei Änderungen (Startseiten-Reihenfolge, Kulturbeutel-Bild auf Creme, Abspielknopf beim Packwürfel-Video) betrafen Dateien der alten Seite. **Inhaltlich mitnehmen: das Kulturbeutel-Bild soll den Creme-Hintergrund `#F1EDE4` haben wie die vier übrigen.** | — |

---

## ⛔ Bewusst NICHT tun

- **Conversions-API-Gateway nicht buchen.** Selbst gehosteter AWS-Server auf eigene Kosten. Die CAPI ist beim Datensatz bereits aktiv, der Shopify-Kanal liefert serverseitig. Metas „17,8 % geringere Kosten" gelten für Werbetreibende **ohne** CAPI.
- **Ur-Store `marlo-ordna` / `idgfpn-54` nicht reaktivieren** — war Advanced, 384 €/Monat.
- **In DSers niemals „Push to Shopify"** — setzt Preise auf Einkaufspreise und vergibt Varianten-IDs neu.
- **Keine Bundles aus verschiedenen Produkten** — der Sammel-Link verliert die Farbwahl.
- **Keine Elektronik ins Sortiment** ohne WEEE. Bei jedem neuen Produkt zuerst fragen.

---

## Reihenfolge — Stand 08.08.2026

**Zuerst, weil ohne das nichts erreichbar ist:** **U1** (Domain auf Shopify, MX mitnehmen) →
**S1** (Theme v3 veröffentlichen) → **S2** (Versand-Richtlinie) → **16** (Testmail an
`support@ordvik.de`) → **U3** (Meta-Domainverifizierung nachziehen).

⚠️ **U1 und S1 sind zwei verschiedene Blocker und beide echt.** Ohne U1 ist der Shop unter keiner
Adresse erreichbar; ohne S1 ist er zwar erreichbar, zeigt aber den Stand von vor dem Ausbau.

⏰ **Fest terminiert: U4 am 31.08.2026** — `compareAtPrice` leeren. Ab dem 01.09. wäre jeder
stehengebliebene Streichpreis ein Fake-Rabatt.

**Wartet auf Post:** **9** ist eingereicht. Sobald Steuernummer und USt-IdNr. da sind:
**4** (USt-IdNr. im Werbekonto) → **erst dann Ads.** Das Werbekonto selbst steht bereits
(Punkt 3, EUR, Zahlungsmethode drin) — es fehlt nur die Steuernummer.
⛔ **Nichts an Portfolio, Pixel oder Kanal neu verbinden** — Punkte 2, 3 und 5 sind erledigt und
im Konto verifiziert. Ältere Notizen verlangen das noch; sie sind überholt.

**Hängt an nichts, sollte aber laufen:** **8** (Krankenkasse — die Kasse erfährt nichts von der
Gewerbeanmeldung, vier Jahre Rückwirkung) und **10** (Produkthaftpflicht — kein rückwirkender
Schutz). Beides kostet ein Telefonat bzw. drei Angebote.

**Der eigentliche Hebel ist aber 14 (Testbestellung).** Sie liefert die eigenen Fotos — und
ohne die ist der Preisaufschlag gegenüber Amazon nur einen Bildklick weit tragfähig.
