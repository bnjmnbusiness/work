# LOG — Kvistra

*Nur Vergangenheit. Neueste oben. Jahresweise rotieren.*

---

## 2026-07-23 — GPSR-Rolle auf allen drei Produktseiten korrigiert

- **„Verantwortlicher (EU)" → „Hersteller & Verantwortlicher (EU)"** auf `heatless-curls.html`,
  `satin-kissenbezug.html`, `scrunchie-set.html`. Art. 13 GPSR: Wer unter eigener Marke
  verkauft, **gilt als Hersteller** — die alte Fassung nannte nur die Händler-/Bevollmächtigten-
  rolle. Übernommen wurde die Ordvik-Formulierung samt Erklärsatz („Wir bringen dieses Produkt
  unter eigenem Namen in Verkehr…"), weil sie die beste im Portfolio ist.
- **Präzisierung meiner eigenen Formulierung:** Ich hatte zunächst notiert, Hersteller (Art. 13)
  und verantwortliche Person (Art. 16) schlössen einander aus. Das trifft so **nicht** zu —
  Art. 16 Abs. 2 lit. a nennt den in der Union niedergelassenen Hersteller ausdrücklich als
  taugliche verantwortliche Person, und der Sitz ist Berlin. Beide Angaben treffen dieselbe
  Person, deshalb ist der Doppeltitel richtig. **Wirklich unvereinbar sind „Hersteller" und
  „Importeur"** — das ist der Fokuwa-Etikettfehler, nicht dieser hier.
- ⚠️ **Live wirkt das erst nach dem Netlify-Deploy.** Bis dahin steht auf der öffentlichen Seite
  weiter die alte Fassung.
- **Eigene Fehlmeldung korrigiert:** In der firmenweiten Rechtsdatei stand zuvor, Kvistra und
  Mysvik hätten *gar keinen* GPSR-Block. Falsch — der Block war da, nur mit der falschen Rolle.
  Ursache war ein zu eng gefasster Suchbegriff. Ebenso falsch war die ursprüngliche Annahme
  „alle Marken haben es falsch": **Ordvik war von Anfang an korrekt.**

## 2026-07-23 — Markenordner auf den Ordner-Standard gebracht

- **Acht Dokumentationsdateien angelegt** (`CLAUDE.md`, `00_FAKTEN`, `01_TODO`, `02_LOG`,
  `10_marke`, `20_produkte`, `30_shop`, `50_recht`). Kvistra stand in der Umbaureihenfolge
  des Ordner-Standards an erster Stelle und war bis heute die einzige Marke ohne eigene Doku.
- **Quelle war ausschließlich vorhandene Dokumentation** — die Root-`CLAUDE.md` mit
  Dokumentationsstand 2026-07-22, die Dateien in `00_FIRMA\` und die vier HTML-Dateien in
  `website\`. **Kein Live-System wurde geöffnet.** Deshalb trägt `00_FAKTEN.md` einen
  Warnhinweis im Kopf und `01_TODO.md` ein vorgeschaltetes Gate 0, das nur aus Nachprüfen
  besteht.
- **Kalkulation erstmals gerechnet** (`20_produkte.md`): Deckungsbeitrag, Break-even-ROAS und
  maximaler CPA je Produkt. Ergebnis mit Folgen fürs Marketing — nur das Curls-Set trägt
  bezahlte Werbung, die beiden Satin-Artikel nicht.

### Was beim Lesen der eigenen Website auffiel

Vier Befunde, die niemand gemeldet hatte, weil niemand die Dateien gegen den Faktenstand las:

1. **Der Cross-Sell auf `heatless-curls.html` verkauft zwei Produkte als „Bald verfügbar",
   die es längst gibt.** Kissenbezug und Scrunchie-Set stehen dort mit Platzhalterkachel
   („Foto folgt") und nicht klickbarem Preis, obwohl beide seit dem 15.07. eigene
   Varianten-IDs, Bilder und fertige Produktseiten haben. Die meistbesuchte Seite der Marke
   verschenkt damit ihren gesamten Zusatzverkauf.
2. **Dieselbe Stelle nennt „6er-Set", das Produkt hat 5 Stück.** Eine falsche Mengenangabe
   im Angebot ist keine Nachlässigkeit, sondern § 5 UWG.
3. **Alle vier Seiten laden Schriften direkt von `fonts.googleapis.com`** — vor jeder
   Einwilligung, ohne dass das Consent-Banner das verhindern könnte. Genau der Punkt, an dem
   sich Ordvik schon einmal die Finger verbrannt hat.
4. **Alle Produktbilder sind alicdn-Hotlinks.** Der Lieferant kann jedes Bild jederzeit
   austauschen oder löschen; die Seite zeigt dann fremde Ware oder gar nichts. Bei Ordvik
   wurde das umgestellt, bei Kvistra ausdrücklich nicht — die Zuordnung der umbenannten
   Dateien war damals nicht sicher. Sie ist es bis heute nicht.

**Lehre:** Die Sortimentserweiterung vom 15.07. hat neue Seiten gebaut, aber die alte Seite
nicht nachgezogen. Wer ein Produkt anlegt, ist erst fertig, wenn jede Stelle, die es
erwähnt, den neuen Stand zeigt — die Fundstellenliste in `00_FAKTEN.md` §3 existiert genau
dafür.

---

## 2026-07-19 — Ordner-Standard eingeführt, Kvistra als erste Marke vorgesehen

- **`00_FIRMA\` entstand** mit Cockpit, Stammdaten, Kontenregister, Fristen, Arbeitsregeln
  R1–R14, Rechtstext-Master und `deploy.ps1`. Der Ordner-Standard schreibt seither vor, dass
  zu Netlify **nur** der Unterordner `website\` geht — Doku mit Einkaufspreisen und
  Lieferantennummern läge sonst unter der eigenen Domain öffentlich.
- **Kontenregister und Ausrollstand angelegt:** Kvistra auf Basic-Plan, Zahlungen rot,
  Richtlinien ausgerollt am 2026-07-13, `website\recht\` offen, Nutzerfreigabe offen.
- Kvistra wurde als **erste** umzubauende Marke bestimmt (Ordvik zuletzt, weil es
  funktioniert und als Nächstes live geht). Der Umbau geschah dann erst am 23.07.

---

## 2026-07-15 — Sortiment auf drei Produkte erweitert, Website neu gebaut

- **Multipage-Website** im Markenordner angelegt: `index.html`, `heatless-curls.html`,
  gemeinsames `brand.css` (Fraunces + Figtree, Palette Plum/Blush/Cream) und `consent.js`
  auf allen Seiten verlinkt. Ersetzt die alte flache Landingpage.
- **Satin-Kissenbezug** 15612605825364 / 56460949160276, 19,95 €, Item 1005011874091578 und
  **Satin-Scrunchie-Set** 15612686926164 / 56461465649492, 12,95 €, Item 1005006826658183
  angelegt — beide vom Curls-Produkt dupliziert, je 6 Bilder, Steuer aus, Inventar aus.
  Picker-CSS (`.sizepick/.sizelabel/.sizehint`) zu `brand.css` ergänzt.
- **Kissenbezug-Größe bewusst ehrlich angegeben:** ca. 50 × 75 cm, passt auf 40 × 80. Die
  Alternative wäre gewesen, die Maße wegzulassen und die Retoure zu riskieren.
- **Scrunchie-Set ohne Picker.** Es ist ein koordiniertes Set, keine Farbwahl — der direkte
  Cart-Link spart einen Klick. Im Fulfillment ist die Lieferantenvariante `B-5PCS`.

### ⛔ DSers-Mapping der neuen Produkte blockiert — zwei Wege, beide zu

| Weg | Was passiert |
|---|---|
| Lieferant per AliExpress-Link importieren | erzwingt die DSers-Chrome-Extension. Eine Erweiterung zu installieren ist eine Nutzerentscheidung, keine Automatisierung |
| Über die DSers-Empfehlungsliste | Das exakte Item ist wählbar, aber das Speichern des Basic-Mappings blockt bei Produkten mit zwei AliExpress-Achsen an einer Pflichtauswahl. Das Advanced-Panel öffnet die Lieferantenauswahl nicht sauber |

➡️ Der Punkt ist ohnehin nachrangig: Mapping wird erst nutzbar, wenn der AliExpress-Account
in DSers verbunden ist. Bis dahin wird manuell bestellt, und dabei muss die Farbe pro
Bestellung sowieso von Hand gewählt werden.

- **Meta-Portfolios konsolidiert.** Es existierten drei Business-Portfolios, eines je Marke —
  falsch. Das Portfolio mit den Pixeln (1391439959572545) blieb, die zwei leeren wurden zur
  Löschung vorgemerkt. Kvistras Pixel war nicht betroffen.
- **DSers-Diagnose:** Kvistra ist verbunden. Der eingefrorene Altstore `idgfpn-54` belegt
  einen der drei Free-Slots und lässt sich nicht entfernen, weil DSers die Token-Rücknahme
  auf einem gekündigten Shopify-Store nicht abschließen kann.

---

## 2026-07-14 — Store-Handle, Pixel, EU-Versand zurückgedreht

- **Handle umbenannt** `h9181x-jv` → `kvistra`. Die alten Handles leiten weiter. Produkt- und
  Varianten-IDs blieben unverändert — nachgeprüft.
- **Meta-Pixel „Kvistra" `3605610142948985` angelegt** (CAPI an) und der Platzhalter in der
  Landingpage ersetzt. TikTok blieb Platzhalter und ist es bis heute.
- **Versand auf DE-only zurückgestellt.** Kvistra war kurzzeitig EU-weit eingestellt. Die
  EU-Zone wurde gelöscht: OSS-Schwelle 10.000 € sowie GPSR- und Verpackungspflichten je Land
  sind für eine Marke ohne ersten Verkauf kein sinnvoller Tausch gegen ein paar Bestellungen.
- **Erfundene Bewertungen entfernt** und durch ein ehrliches Versprechen ersetzt,
  Cookie-Banner freundlicher formuliert, GPSR-Block „Produktsicherheit" eingefügt.
  Der Block bekam die Überschrift „Verantwortlicher (EU)" — das war, wie sich am 23.07.
  herausstellte, die falsche Rolle.

---

## 2026-07-13 — Produkt zerstört, repariert, Marke umbenannt

- **Ein DSers-Push hat das Curls-Produkt überschrieben** (gegen 00:02 Uhr): Preise auf
  Einkaufsniveau 3,69–4,56 €, Streichpreis auf das Doppelte des Einkaufs, **acht Varianten
  statt einer** (Achsen „Color" und „Ships From"), Titel wieder englisch, Inventarverfolgung
  wieder an mit Restbeständen von 2 und 3 Stück. **Alle Varianten-IDs neu — jeder Kauf-Button
  der Landingpage zeigte ins Leere.** Ursache war ein manueller „Replace Product"-Push.
  Erhalten blieben nur die deutsche Beschreibung, das Steuer-Flag und die Bilder.
- **Repariert:** zurück auf eine Variante „Default Title" **56438491218260**, 34,95 €,
  deutscher Titel, Streichpreis raus, Inventarverfolgung aus, Gewicht 0,3 kg. Die
  abgeschaltete Inventarverfolgung ist seither die eigentliche Schutzmaßnahme — ein Sync
  kann die Kaufbarkeit nicht mehr kippen.
- **Marke umbenannt** von „LunaLocks" nach „Kvistra" wegen eines Konflikts mit einer
  bestehenden Marke gleichen Namens. Umgestellt wurden Landingpage, Bilderordner,
  Shop-Name, Produkttitel, Anbieter, Impressum und Kontakt. Rabattcode und DSers-Produktname
  behielten den alten Namen.
- **Rabattcode `LUNADUO` erstellt:** 14,00 € Bestellrabatt ab Mindestartikelmenge 2.
- **Alle Richtlinien eingefügt und veröffentlicht** (Impressum, Kontakt, Versand, Widerruf,
  AGB §§ 1–10 mit § 19-Klausel). Datenschutz blieb Shopifys Automatik.
- **Landingpage editorial neu gebaut** unter der Direktion „weg vom KI-Baukasten":
  Vollbild-Hero, Magazin-Kapitel, Zitat-Band, eigene Schrift- und Farbwelt. Raus flogen
  Marquee, Emoji und animierte Fake-Statistiken.
- **Freiwilliges 30-Tage-Rückgaberecht überall entfernt** — Widerrufsrichtlinie, AGB § 7 und
  Produktbeschreibung. Es bleibt bei den gesetzlichen 14 Tagen. Jede Änderung wurde durch
  erneutes Laden vom Server geprüft, nicht über die Oberfläche.
- **Markennamen-Websuche** ergab einen Treffer „Kvistra" im Bereich Haar und Perücken. Eine
  formale DPMA-/EUIPO-Prüfung wurde empfohlen und bis heute nicht durchgeführt.

### Technik, die funktioniert hat

- **Richtlinien schreiben:** Das Modal ist TinyMCE, `tinymce.activeEditor.getContent()` und
  `setContent()` arbeiten direkt darauf. Ohne diesen Weg muss getippt werden — in Stücken von
  etwa 800 Zeichen, sonst friert der Tab ein oder die Tastatur löst Admin-Shortcuts aus.
- **Produktbeschreibung ändern:** über die Quellansicht `</>`. Der Editor ist CodeMirror 6,
  erreichbar über `document.querySelector('.cm-content').cmView.view.dispatch`.
- **Zwischenablage ist blockiert**, sobald der Nutzer parallel im Browser arbeitet
  („Document not focused"). Vor jedem Textblock den Fokus prüfen, nicht danach.
