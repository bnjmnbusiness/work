# Fokuwa gegen Ordvik — Lueckenanalyse

## Die kurze Antwort

Fokuwa ist handwerklich und rechtlich in mehreren Punkten sauberer als die Referenz Ordvik — selbst gehostete Schrift, canonical/og:url auf allen 11 Seiten, eigener Warenkorb mit Fokus-Rückgabe, ehrliche Copy ohne erfundene Bewertungen. Der Rückstand liegt nicht im Code, sondern in drei Löchern: **keine Produktfotos** (0 `<img>`-Tags im gesamten `web/`-Ordner), **kein GPSR-Block auf den vier Produktseiten** (Grep nach "gpsr" in `Fokuwa/web/` = null Treffer, bei einem batteriebetriebenen Zeitschloss ohne Notentriegelung), **kein Tracking** (`tracking/` enthält eine 33-Byte-README, P6 hat 0 von 4 DoD-Boxen). Dazu kommen zwei nie begonnene Messungen: kein Lighthouse-Lauf, kein einziger QA-Screenshot in irgendeinem Breakpoint. Der kritischste Zeitpunkt-Fehler wäre, mit Ads zu starten, bevor Pixel und Purchase-Event stehen — dann läuft der Werbeeuro blind und die eigenen Kill-/Scale-Regeln aus `ads/meta/creative-matrix.md:172-184` sind nicht anwendbar.

## Phasen-Bilanz

| Phase | Stand | Was konkret fehlt | Blockiert durch |
|---|---|---|---|
| P2 Research | 4 von 6 DoD-Boxen (`PLAN.md:54-58`, alle unangehakt trotz `TODO.md:124` "RESEARCH FERTIG") | `research/swipes/` = 0 Dateien; keine 10 Einzel-Teardowns nach Raster, nur eine Zusammenfassung mit 8 Wettbewerbern (`insights.md:440-486`); loopearplugs.com + alpine-gehoerschutz.de laut eigener Angabe nicht auseinandergenommen (`insights.md:507`) | nichts — sofort machbar; Reddit-/Amazon-Mining braucht eingeloggten Browser (`TODO.md:138`) |
| P5 Design | gebaut, nie gemessen (`PLAN.md:103`, `:104` unangehakt) | Lighthouse Mobile ≥90 / LCP / CLS = nie gemessen (projektweit 0 Treffer für "lighthouse" als Ergebnis); QA-Screenshots 390/768/1440 = 0 Dateien | In-App-Browser-Freigabe durch User (`TODO.md:30`) |
| P6 Tracking | 0 von 4 Boxen (`PLAN.md:106-110`) | `web/consent.js:26` META_PIXEL=''; consent.js auf **keiner** der 11 Seiten eingebunden; kein GA4; `tracking/` = nur README (33 B); keine UTM-Konvention (`utm_` projektweit 0 Treffer); kein Testkauf-Event | Pixel-IDs (User) + Meta-BM-Anlage (`TODO.md:42`) |
| P7 Automation | 1 von 6 Boxen (`PLAN.md:119-122` unangehakt) | Klaviyo-Konto fehlt (Texte fertig: `automation/klaviyo/flow-texte.md`, 201 Z.); `automation/flows/` leer; kein Rechnungstool; `buchhaltung/rechnungen/` + alle 4 Beleg-Unterordner leer; Nummernkreis FW-RE-2026-XXXX nur als Textnotiz | Konten-Anlage + Zahlung = User |
| P8 Meta Ads | Plan fertig, 0 produzierte Creatives (`PLAN.md:124-129`) | 15 Hook-**Texte** in `creative-matrix.md:72-111`, aber `ads/` enthält keine einzige Bild-/Videodatei; `ads/google/` + `ads/ki-sichtbarkeit/` leer; kein Werbekonto | Produktfotos (Henne-Ei mit `TODO.md:39`) + Gate 1 (Lizenzvertrag duales System 🔴) + Gate 2 (WEEE 🟡) |
| P9 CRO | 1 Box erfüllt (14 Hypothesen mit ICE, `cro/test-backlog.md:7-22`) | `cro/ergebnisse/` leer, Ergebnistabelle leere Zeile (`:39`) | Traffic — korrekt zurückgestellt, kein Versäumnis |

## Was Fokuwa von Ordvik uebernehmen muss

### 1. GPSR-Block auf alle vier PDPs — rechtlich der härteste Punkt
**Warum:** Ordvik hat auf jeder PDP eine `<section class="gpsr">` mit drei Spalten (Verantwortlicher EU / Produkt+Material / Sicherheitshinweise), z. B. `Ordvik/website/organizer-tasche.html:154-164`, `packwuerfel.html:178-188`, `kabel-organizer.html:164ff`, `kulturbeutel.html:165ff`. Fokuwa hat null Treffer für "gpsr", "Produktsicherheit", "Kleinteile", "Erstickung", "CE" in allen vier PDPs. Herstellerangaben stehen nur als Prosa im Absender-Kasten (`ohrstoepsel.html:157-166`, `timer-box-gross.html:179-188`) — ohne Produktbezug, ohne Rolle als GPSR-Verantwortlicher, ohne Warnhinweis. Bei Ordvik geht es um Nylontaschen, bei Fokuwa um ein batteriebetriebenes Zeitschloss **ohne Notentriegelung** (`timer-box-gross.html:169`). Die Ohrstöpsel-Seite grenzt bereits selbst ab ("ausdrücklich kein geprüfter Gehörschutz", `ohrstoepsel.html:173`) — der Bedarf ist erkannt, nur nicht strukturiert.

**Aufwand:** mittel (Text je Produkt individuell, Struktur kopierbar).

**Schritte:**
1. `Fokuwa/web/brand.css` — `.gpsr`-Klasse ergänzen, aber **in Fokuwas Formensprache**: Haarlinie statt Kasten, keine Häkchen, keine Farbfläche (Ordviks `brand.css:190-193` nicht 1:1 übernehmen, siehe Leitplanke unten).
2. Je PDP eine Sektion vor dem Footer: Verantwortlicher (EU) Benjamin Nino Zänker, Hindenburgdamm 135, 12203 Berlin, support@fokuwa.de · Produkt + Modellcode (FW-PT01/EP01/LB01/LB02) + Material · Sicherheitshinweise.
3. Produktspezifisch zwingend: Timer-Boxen → "keine Notentriegelung, keine Personen oder Tiere einschließen", Batterien nicht im Lieferumfang (Quelle: `timer-box-gross.html:170`, `:212`); Ohrstöpsel → Kleinteile/Erstickungsgefahr, kein geprüfter Gehörschutz; Fokus-Würfel → Material (`fokus-wuerfel.html:145`), Akku/Batterie-Hinweis.
4. Bei Ohrstöpseln und Timer-Box klein steht im Datenblatt bisher kein Material (`ohrstoepsel.html:143-152`, `timer-box-klein.html:140-149`) — GPSR braucht es, also nachtragen oder ehrlich als "trage ich nach dem ersten Muster ein" kennzeichnen, konsistent zur bestehenden Haltung.

### 2. Produktfotos — der größte Umsatzhebel, blockiert alles andere
**Warum:** Ordvik hat 21 echte JPGs in `website/img/`, pro PDP 9–13 `<img>`-Einbindungen. Fokuwa hat **0 `<img>`-Tags in allen 11 HTML-Dateien**, kein `web/img/`, `assets/produktfotos/` enthält nur eine README (131 B). Die Produktdarstellung ist Inline-SVG mit Selbstauskunft "Schematische Zeichnung. Echte Produktfotos kommen mit der ersten Charge." (`ohrstoepsel.html:58`, `fokus-wuerfel.html:60`, `timer-box-gross.html:59`, `timer-box-klein.html:55`). Folge: kein `og:image` (11 Kommentarzeilen statt Tags), kein `image` im JSON-LD, keine Vorschau beim Teilen, keine Ad-Creatives. Niemand kauft ein 49,95-€-Gerät nach einer Strichzeichnung.

**Wichtig:** Der Weg ist nicht blockiert. `TODO.md:39` sagt ausdrücklich: Samples erst nach den ersten Verkäufen, "**Bis dahin bauen wir mit AliExpress-/eigenen Studio-Bildern**". Die vier Item-Links stehen in `BRIEFING.md:45-48`. Gegen diese Freigabe steht allerdings `plan/website-umbau.md:45` (SVG-Zeichnung als bewusste Bildwelt) — **diesen Widerspruch muss der Inhaber entscheiden, bevor Arbeit reinfließt.**

**Aufwand:** groß.

**Schritte:**
1. Entscheidung einholen: Lieferantenfotos jetzt oder SVG bis zur ersten Charge.
2. Falls Fotos: `Ordvik/assets/ads/freistellen.sh` unverändert übernehmen, nur die Creme-Konstante `#f2ede4` (Zeile 24) gegen Fokuwas `#F3F1EB` (`BRIEFING.md:23`) tauschen. ImageMagick liegt bereits unter `C:\Program Files\ImageMagick-7.1.2-Q16-HDRI\magick.exe`.
3. Toleranz-Regler beachten (`freistellen.sh:10-13`): dunkles Produkt 12, helles/cremefarbenes 3–5 — bei 12 hat die Füllung Ordviks Packwürfeln die Kanten weggefressen.
4. `Fokuwa/web/img/` anlegen, Dateien 1200×1200, lokal (nicht hotlinken — Ordvik verletzt das selbst noch in `index.html:176` mit einem Pexels-Hotlink).
5. Danach: `og:image` in den 5 inhaltlichen Seiten (`index/ohrstoepsel/fokus-wuerfel/timer-box-gross/timer-box-klein`, jeweils Zeile 18, wo heute der `[OFFEN]`-Kommentar steht) + `image` ins JSON-LD.
6. Galerie-Mechanik (Hauptbild + klickbare Thumbs) existiert in Fokuwa nicht — Muster: `Ordvik/website/organizer-tasche.html:49-53`.

### 3. Bild-Audit vor dem ersten Foto-Import
**Warum:** Ordviks `_Doku/bild-audit.md` (109 Z.) prüft jedes Produkt einzeln und hat drei Fallen dokumentiert, die Fokuwa kostenlos umgehen kann: (a) Kabel-Organizer und Kulturbeutel bekommen **bewusst keine Anzeigen**, weil alle Lieferantenbilder englischen Text eingebrannt haben (`:11-12`, `:107`); (b) vier Fremdkennzeichen (NIVEA-Logo, Gold-Badge, chinesische Schriftzeichen, Zahnbürsten-Label) mussten aus einem Bild entfernt werden (`:57-62`), ein Pexels-Bild mit LONGCHAMP-Schriftzug wurde verworfen (`:103`); (c) eine als "Blau" geführte Farbe war real Mintgrün #9CCBC1 (`:79-80`). Leitplanke dort: "KI-Bearbeitung heilt das Urheberrecht NICHT", erlaubt sind nur Freistellen, Hintergrund, Zuschnitt, Rahmen (`:19-22`). Fokuwa hat kein Gegenstück — Grep über das gesamte Projekt nach "eingebrannt|fremdmarke|urheberrecht|lieferantenbild" ergibt genau einen Treffer (`plan/qa-review.md:27`).

**Aufwand:** mittel. **Schritte:** `Fokuwa/_Doku/bild-audit.md` nach Ordvik-Format anlegen, die vier Listings aus `BRIEFING.md:45-48` einzeln durchgehen: eingebrannter Text? Fremdmarken? Farbbezeichnung stimmt? Ergebnis je Produkt als "verwendbar / nur nach Bearbeitung / nicht für Anzeigen".

### 4. Farb-Picker für die Ohrstöpsel
**Warum:** `ohrstoepsel.html:147` verspricht "Farbe | Schwarz oder Blau", aber es gibt keinen Picker, und alle drei Kaufflächen (`:71`, `:207`, `:240`) zeigen auf dieselbe Varianten-ID ohne `properties`-Parameter. `cart.js:65` nimmt nur einen Parameter, `cart.js:99-101` baut keine properties in die Checkout-Kette. Der Kunde bestellt blind → Abbruch oder Retoure. Genau der Reibungspunkt, den die sonst sehr sorgfältige Größen-Entscheidungshilfe (`:85-111`) vermeiden will.

**Aufwand:** klein. **Schritte:** Muster `Ordvik/website/packwuerfel.html:64-71` (Markup) + `:233-243` (JS setzt `data-cart-farbe`, entsperrt Button) + `Ordvik/website/cart.js:45`, `:83` (`&properties%5BFarbe%5D=`). Kaufbutton bis zur Auswahl gesperrt lassen. **Aber:** Ordviks Swatch-Optik nicht übernehmen — in Fokuwas Formensprache umsetzen (Haarlinie, Text statt Farbkachel). Alternative, wenn kein Picker gewollt ist: die Farbzeile im Datenblatt streichen und ehrlich "Schwarz" schreiben.

### 5. Cross-Sell auf den vier PDPs
**Warum:** Ordvik hat "Passt dazu" mit drei Produktkacheln inkl. ehrlicher "Bald"-Kennzeichnung (`packwuerfel.html:158-176`, `organizer-tasche.html:134-152`). Fokuwa: exhaustiver Grep über alle vier PDPs nach `href=` + Geschwister-Dateinamen = **null Treffer**. Auch der Warenkorb empfiehlt nichts (`cart.js:165` bei leerem Korb: "Noch nichts drin."). Der einzige Weg zum Sortiment ist `index.html#produkte` (jeweils Zeile 29) — und der ist per `class="nur-desktop"` mobil ausgeblendet (`brand.css:148`), also genau dort weg, wo der Ads-Traffic landet. Die Ohrstöpsel-Seite sagt sogar selbst, wann das andere Produkt richtig wäre ("an denen nicht das Handy das Problem ist, sondern der Raum", `:62`), verlinkt es aber nicht. `timer-box-klein.html:118` nennt die große Box im Fließtext — ohne Link.

**Aufwand:** klein, aber **nicht kopierbar**: `Fokuwa/web/brand.css` hat keine `.pcard`/`.shop-grid`-Klassen. Muster ist Fokuwas eigenes `index.html:53ff` (`.eins`-Layout, Textkacheln).

### 6. Kontaktseite
**Warum:** Ordvik hat `website/kontakt.html` (76 Z.), verlinkt in allen 11 Seiten, mit Anschrift, Telefon und Antwortzeit 24–48 h. Fokuwa hat keine — der Footer verlinkt 15-mal direkt `mailto:support@fokuwa.de` (`ohrstoepsel.html:228`). Auf Geräten ohne konfiguriertes Mailprogramm ist das eine Sackgasse. Der Text existiert bereits (24-Stunden-Zusage in `ohrstoepsel.html:76`), das Impressum hat die Anschrift (`impressum.html:40-60`, allerdings ohne Telefonnummer).

**Aufwand:** klein. **Schritte:** `web/kontakt.html` im Legalpage-Layout, Footer-Links auf allen 11 Seiten ergänzen.

### 7. "So funktioniert's" bei den Ohrstöpseln
**Warum:** `.claude/skills/fokuwa-copy/SKILL.md:17` schreibt Punkt 3 der Pflicht-Reihenfolge vor. `timer-box-gross.html:147-157` hat den Block (drei `.schritt`: Rein damit / Zeit stellen / Warten), `ohrstoepsel.html` hat ihn nicht. Die Einsetz-Anleitung steht dort versteckt in einem `<dd>` der Größenhilfe (`:102`) — obwohl die Seite selbst sagt, dass Retouren durch schlechten Sitz entstehen (`:87`).

**Aufwand:** klein — CSS existiert bereits (`brand.css:232-242`), Text ist geschrieben, nur umbauen.

### 8. Swipe-Ordner + zwei fehlende DTC-Teardowns
**Warum:** `research/swipes/` = 0 Dateien, projektweit keine Screenshots. Ohne visuelle Referenzen entstehen die Creatives aus dem Kopf statt aus dem, was nachweislich funktioniert. Und ausgerechnet die beiden Seiten, gegen die Fokuwas Website gelesen wird — loopearplugs.com/de-de und alpine-gehoerschutz.de — sind laut eigener Angabe nicht auseinandergenommen (`insights.md:507`).

**Aufwand:** mittel, sofort machbar.

## Was Fokuwa BESSER macht als Ordvik

Diese Punkte dürfen beim Angleichen **nicht** verloren gehen:

**Selbst gehostete Schrift.** Manrope liegt lokal in `web/fonts/` (zwei echte woff2 mit korrekter wOF2-Magic-Number, 24.836 B + 15.120 B), eingebunden über zwei `@font-face`-Regeln mit zeichengenauen unicode-ranges und `font-display: swap` (`brand.css:8-26`), OFL-Lizenztext daneben, Preload in **allen 12** Dateien. Grep über `web/` nach googleapis/gstatic: null Treffer. Ordvik lädt Newsreader + Figtree per CDN mit preconnect zu fonts.gstatic.com (`organizer-tasche.html:15-17`) — jeder Besucher sendet seine IP an Google, bevor irgendein Consent greifen kann. Das ist in Deutschland abgemahnt worden. **Niemals auf CDN umstellen.**

**SEO-Grundgerüst.** canonical, og:url und og:site_name auf allen 11 Seiten mit absoluter Domain https://fokuwa.de/. Ordvik hat davon **keines** — 0 Treffer in HTML und JS. Offen bleibt bei Fokuwa nur `og:image`, das am Fotoproblem hängt.

**Das Leitmotiv "Die Kippung".** Genau ein Farbumschlag und eine Bewegung pro Seite (`timer-box-gross.html:43`, `:127-177`), keine Fade-ins, keine Häkchen-Karten, keine animierten Statistiken. `plan/website-umbau.md` streicht ausdrücklich "alle Fade-ins" (:146), verbietet 1fr-1fr- und repeat(3,1fr)-Raster (:35), untersagt für die Vergleichssektion Flächen und Häkchen (:130). Auslöser war die Inhaber-Kritik am KI-Look (:11). **Wer die fehlenden Sektionen durch Kopieren von Ordviks Feature-Zickzack, `.rise`-Animationen oder Trust-Häkchen schließt, erfüllt die Checkliste und zerstört genau das, was den KI-Look beseitigt hat.**

**Ehrliche Blöcke, die Ordvik komplett fehlen:** der `.klaerung`-Block mit vorweggenommenen Einwänden inklusive offen deklarierter Unwissenheit ("Das teste ich am ersten Muster und trage das Ergebnis hier ein. Bis dahin behaupte ich nichts.", `timer-box-gross.html:103`); der Absender-Block mit "Noch keine Bewertungen. Fokuwa startet gerade." (`:180-188`); eine FAQ, die vom Kauf abrät ("Wenn dir das nichts wert ist, kauf es günstiger. Das meine ich ernst.", `:217`) und die Compliance-Grenze selbst zieht (`ohrstoepsel.html:173`).

**JSON-LD mit `shippingDetails` und `hasMerchantReturnPolicy`** (`timer-box-gross.html:270-298`, merchantReturnDays 14) — hat Ordvik nicht. Ergänzt werden muss dort nur `image` und `url`, sobald Fotos da sind.

**Warenkorb.** `web/cart.js` (234 Z.) ist funktional weiter als Ordviks (197 Z.): Escape-Handler prüft, ob das Panel überhaupt offen ist (`:135-137`); Fokus wandert beim Öffnen ins Panel (`:204-205`) und kehrt beim Schließen zum auslösenden Knopf zurück (`:212`) — beides fehlt bei Ordvik. Kaufbuttons haben `href` **und** `data-cart-add`, also funktionierendes Progressive Enhancement ohne JS; Ordvik nutzt `href="#"`. Pro Produkt korrekter Modellcode im Tracking über die SKU-Tabelle (`:35-40`, `:74`) statt eines hart verdrahteten Werts.

**Favicon-Set.** `favicon.svg` + `apple-touch-icon.png` auf allen 11 Seiten. Ordvik hat kein apple-touch-icon.

## Reihenfolge

1. **GPSR-Block auf alle vier PDPs.** Zuerst, weil es der einzige Punkt ist, der ohne fremde Zulieferung sofort erledigt werden kann und zugleich das größte Rechtsrisiko trägt. Ein batteriebetriebenes Zeitschloss ohne Notentriegelung im Fernabsatz ohne Warnhinweise ist die Produktklasse, bei der Abmahnungen und Zahlungsdienstleister-Prüfungen ansetzen. Kein Traffic nötig, keine Freigabe nötig.

2. **Entscheidung Produktfotos einholen** — Lieferantenbilder jetzt (so `TODO.md:39`) oder SVG bis zur ersten Charge (so `plan/website-umbau.md:45`). Diese eine Entscheidung schaltet drei nachgelagerte Punkte frei: og:image, Ad-Creatives, Galerie. Sie muss vor jeder Bildarbeit fallen, sonst wird zweimal gebaut.

3. **Bild-Audit anlegen** — noch bevor ein einziges Foto importiert wird. Ordvik hat die drei Fallen (eingebrannter Text, Fremdmarken, falsche Farbnamen) bereits einzeln getreten und dokumentiert. Ein Audit nach dem Import ist wertlos, weil dann bereits Bilder auf der Seite liegen.

4. **Fotos aufbereiten + einbauen** (nur falls Entscheidung 2 dafür ausfällt): `freistellen.sh` übernehmen, `web/img/` füllen, og:image + JSON-LD `image` setzen, Galerie-Mechanik ergänzen.

5. **Kleine PDP-Lücken schließen** — Farb-Picker Ohrstöpsel, Cross-Sell, "So funktioniert's", Kontaktseite. Alle vier sind Kleinaufwand und unabhängig voneinander; sie kommen hierher, weil Cross-Sell-Kacheln von der Foto-Entscheidung abhängen (Textkachel oder Bildkachel) und ohnehin schneller gehen als die Punkte davor.

6. **P5 messen: Lighthouse + QA-Screenshots in 390/768/1440.** Erst jetzt, weil eine Messung vor den strukturellen Änderungen sofort veraltet wäre. Die Seite ist auf keinem einzigen Breakpoint jemals systematisch angesehen worden — bei einer handgebauten Website ohne Theme-Fallback ist das die wahrscheinlichste Quelle stiller Layout-Fehler auf dem Handy. Braucht die In-App-Browser-Freigabe (`TODO.md:30`).

7. **P6 Tracking komplett.** Pixel-ID in `consent.js:26`, Datenschutz §9 austauschen (`datenschutz.html:75` sagt derzeit korrekt "keine Tracking-Dienste" — wird die Reihenfolge vertauscht, entsteht ein Rechtsverstoß), dann `<script src="consent.js" defer>` in alle 11 Seiten, dann UTM-Konvention in `tracking/`, dann Testkauf mit Nachweis von PageView/ATC/Purchase. Diese Reihenfolge ist in `consent.js:6-20` bereits vorgeschrieben.

8. **P7 Rechnungs-Automatik + Belegablage** — spätestens jetzt, zwingend **vor** dem ersten Verkauf. Ab der ersten Bestellung muss jede Rechnung den §19-Satz und eine lückenlose Nummer FW-RE-2026-XXXX tragen. Wird der erste Verkauf ohne eingerichtetes System abgewickelt, entsteht eine Lücke im Nummernkreis, die rückwirkend nicht sauber zu schließen ist. ⛔ Der frühere Zusatz „Klaviyo-Konto kann danach folgen" ist gestrichen — Klaviyo ist am 07.08.2026 gekündigt und gelöscht.

9. **Swipes + die zwei fehlenden Teardowns** — direkt vor der Creative-Produktion, weil sie deren Input sind. Vorher ist es Arbeit auf Vorrat.

10. **P8 Creative-Produktion und Kampagnenstart.** Zuletzt, weil hier alles zusammenläuft: ohne Fotos keine Creatives, ohne Purchase-Event kann Meta nicht optimieren und die Kill-/Scale-Regeln aus `creative-matrix.md:172-184` sind nicht auswertbar, und ohne Gate 1 (Lizenzvertrag duales System 🔴) und Gate 2 (WEEE 🟡) darf gar nicht verkauft werden. Mit 20 €/Tag und Stop-Loss bei ~560 € ist blind geschaltetes Budget der teuerste denkbare Fehler.