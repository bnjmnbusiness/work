# QA-Prüfbericht — Bestandsaufnahme vor dem Umbau auf KELNORA

*Erstellt 2026-08-02 · Geprüft wurde der **lokale Bestand**: `website/`, `consent.js`, `00_FAKTEN.md`,
`50_recht.md`, `deploy.ps1`.*

> ⚠️ **Wichtigste Einordnung vorweg: Nichts davon ist derzeit öffentlich.**
> Der Shopify-Store steht auf Passwortschutz („Opening soon"), und eine Netlify-Site existiert für
> diese Marke laut `00_FAKTEN.md` § 6 nicht. Alle Befunde unten sind **Vor-Launch-Befunde**, keine
> laufenden Rechtsverstöße. Sie werden es aber in dem Moment, in dem deployt wird.

> ⛔ **Nachtrag 07.08.2026:** Das Netlify-Konto ist gekündigt und gelöscht — die offene Prüfung
> „Netlify: ob doch eine Site existiert" ist damit gegenstandslos, und einen Deploy gibt es nicht
> mehr. **Shopify ist das Frontend.** Der Bericht bleibt als Bestandsaufnahme vom 02.08.2026
> unverändert stehen.

---

## 1. Was geprüft werden konnte — und was nicht

| Bereich | Status |
|---|---|
| `website/` (9 HTML, `consent.js`, `brand.css`) | ✅ vollständig geprüft |
| Abgleich IDs und Preise gegen `00_FAKTEN.md` | ✅ vollständig geprüft |
| Compliance-Regeln aus `50_recht.md` und den `CLAUDE.md`-Verboten | ✅ vollständig geprüft |
| `deploy.ps1` auf Marken-Hardcodierung | ✅ geprüft |
| **Shopify live** — IDs, Preise, `taxable`, Bestandsverfolgung, Anzeigename, Richtlinientexte | ⬜ **nicht prüfbar: Connector-Verbindung ungültig** `[USER]` |
| **LUCID**-Eintrag | ⬜ nicht prüfbar, Login `[USER]` |
| **Netlify** — ob doch eine Site existiert | ⬜ nicht prüfbar, Login `[USER]` |

➡️ **Alles unter „Shopify live" bleibt unbestätigt.** Der Abgleich unten beweist, dass Doku und
Code übereinstimmen — **nicht**, dass beide mit dem Server übereinstimmen.

---

## 2. 🟢 Was stimmt

**Datenintegrität — Doku gegen Code, 100 % Übereinstimmung:**

- **Alle 9 Varianten-IDs** in den HTML-Dateien stimmen exakt mit `00_FAKTEN.md` § 2:
  fünf Hoodie-Farben (`57701949538648`, `…571416`, `…604184`, `…636952`, `…669720`),
  Hausschuhe `57708830032216`, Leggings `57708978536792`, Plüsch-Pyjama `57709022642520`,
  Satin-Pyjama `57709026279768`.
- **Alle 8 Preise** stimmen exakt: 44,95 · 34,95 · 24,95 · 49,95 · 39,95 · 42,95 · 26,95 · 18,95 €.
  Der Duo-Preis 79,90 € (Code `KUSCHELDUO`) ist korrekt hinterlegt.
- Die **drei Platzhalterseiten** (Kuscheldecke, Nackenkissen, Kuschelsocken) haben korrekt **keine**
  Varianten-IDs — wie dokumentiert.
- Store-Handle `pnucva-jn` konsistent in allen 10 Dateien.

**Compliance, die sitzt:**

- ✅ **Keine MwSt-Angabe** irgendwo — § 19 UStG korrekt umgesetzt.
- ✅ **Kein Streichpreis, kein „statt", kein „UVP", kein `<del>`/`line-through`** — Omnibus-Regel eingehalten.
- ✅ **Keine erfundenen Bewertungen**, keine Sterne, keine Rezensionen, keine Fake-Verknappung
  („nur noch X", Countdown).
- ✅ **Lieferzeit ehrlich und konsistent**: „10–15 Werktage · kostenloser Versand" auf allen 9 Seiten.
- ✅ **`consent.js` technisch sauber**: Meta-Pixel `1266409428757505` wie dokumentiert, TikTok-Platz-
  halter durch `indexOf('TIKTOK_')<0` korrekt abgesichert (lädt nicht), Pixel feuern **erst nach**
  „Alles akzeptieren", „Ablehnen" und „Alles akzeptieren" gleichwertig nebeneinander.
- ✅ **GPSR-Block auf allen 5 echten Produktseiten** mit Rolle „Hersteller & Verantwortlicher (EU)",
  Name, Anschrift Hindenburgdamm 135, elektronischer Adresse, Erklärsatz nach Art. 13 GPSR und
  deutschsprachigen Sicherheitshinweisen.
- ✅ `deploy.ps1` enthält **keine** Marken-Hardcodierung → die Ordnerumbenennung bricht es nicht.

---

## 3. 🔴 Launch-Blocker — Verstöße gegen die **eigenen** Regeln

### 3.1 „Bestseller" und „Beliebt" — erfundene Verkaufszahlen ✅ **BEHOBEN 02.08.2026**

| Fundstelle | Anzahl | Status |
|---|---|---|
| `Bestseller` als Produkt-Badge, Navigations-CTA und Abschnittsüberschrift | 11× auf 8 Seiten | ✅ entfernt |
| `Beliebt` als Produkt-Badge | 3× auf 3 Seiten | ✅ entfernt |

**Der Store hat nie etwas verkauft.** Ein „Bestseller"-Badge behauptet Verkaufszahlen, die es nicht
gibt — Verstoß gegen **R5 „Nichts erfinden"**, gegen die Firmenregel *„Keine Fake-Rabatte, keine
Fake-Verknappung, keine erfundenen Reviews"* und Irreführung nach **§ 5 UWG**.

**Was gemacht wurde:** Alle 9 Produkt-Badges ersatzlos gelöscht. In `index.html` zusätzlich die
Navigation „Bestseller" → **„Blanket Hoodie"**, der Button „Bestseller ansehen" → **„Blanket Hoodie
ansehen"** und die Abschnittsüberschrift „Bestseller" → **„Aus dem Sortiment"**. Bewusst *kein*
Ersatzlabel wie „Unser Klassiker" — das wäre genauso unbelegt.
**Kontrolle:** `Bestseller` und `Beliebt` jetzt **0 Treffer** in allen 9 Dateien.

### 3.2 Materialangaben — doppelt falsch

`50_recht.md` § 1 verbietet diese Angaben ausdrücklich, und sie stehen trotzdem im Code:

| Angabe | Treffer | Bewertung laut eigener Rechtsdatei |
|---|---|---|
| **„Baumwoll-/Polyester-Plüsch"** (GPSR-Block Hausschuhe) | 2× | **„Naturfaser-Behauptung — der teuerste denkbare Irrtum"** |
| „Polyester" | 15× in 6 Dateien | „unbelegte Zusammensetzung" |
| „Elasthan" | 3× | „unbelegte Zusammensetzung" |
| „Korallfleece" | 16× | „keine Faserbezeichnung" |
| ~~**„atmungsaktiv"**~~ | 1× (Blanket Hoodie) | ✅ **entfernt 02.08.2026** → „locker geschnitten – kein Kratzen" |
| ~~**„hautfreundlich"**~~ | 1× (Nackenkissen) | ✅ **entfernt 02.08.2026** → „weich, fein gewebt" |

⚠️ **Und die Gegenrichtung ist genauso ein Problem:** Die Textilkennzeichnungs-VO (EU) 1007/2011
verlangt die **Faserzusammensetzung in Prozent vor Vertragsschluss**. Die steht **nirgends**.
Die Seiten machen also gleichzeitig *unbelegte* Faserangaben **und** erfüllen die *Pflichtangabe*
nicht. `50_recht.md` nennt das „einen der am häufigsten abgemahnten Punkte im Modehandel überhaupt".

➡️ **Auflösung nur über den Lieferanten:** schriftliche Bestätigung der Zusammensetzung einholen,
dann exakte Prozentangaben setzen. Bis dahin **jede** Faserbezeichnung aus den Seiten entfernen.
*(„Satin" 27× und „Fleece" 56× sind überwiegend Produktname und Haptikbeschreibung — die sind
gesondert zu bewerten und nicht pauschal zu löschen.)*

### 3.3 Heizkostenversprechen ✅ **BEHOBEN 02.08.2026**

> „Für Abende, an denen die Heizung ausbleiben darf." — **10× auf allen 9 Seiten**

Verstieß gegen **Verbot 4**: *„Keine Wärme-, Gesundheits- oder Heizkostenversprechen. Erlaubt ist,
was das Produkt beschreibt (gefüttert, dick, weich) — nicht, was es bewirken soll."*

**Was gemacht wurde** — durchgehend Wirkung → Beschreibung:

| vorher | nachher |
|---|---|
| „Tragbare **Wärme** und Gemütlichkeit für zuhause. **Für Abende, an denen die Heizung ausbleiben darf.**" (Footer, 9×) | „Tragbare Gemütlichkeit für zuhause. **Dick gefüttert, weich gebürstet** – für lange Abende auf dem Sofa." |
| „Kuschelige Wohn- und **Wärme**momente … **Für Abende, an denen die Heizung ausbleiben darf.**" (Startseite Hero) | „Kuschelige Wohnmomente … **Dick gefüttert, weich gebürstet**, gemacht für lange Abende auf dem Sofa." |
| „im Winter zusätzlich als kuschelige **Wärmequelle**" (Kuscheldecke) | „im Winter zusätzlich **eine dicke, weiche Lage mehr** auf dem Sofa" |

**Kontrolle:** „Heizung ausbleiben" und „Wärmequelle" jetzt **0 Treffer**.

⚠️ **Nicht vollständig erledigt:** „Wärme" als Wirkungsaussage steht weiterhin **36×** in den Seiten
(Überschriften wie „Wärme, die man anzieht", „Es hält die Wärme, wo sie hingehört"). Streng nach
Verbot 4 sind auch das Wirkungs- und keine Beschreibungsaussagen. Das ist aber kein Schnellfix,
sondern ein **kompletter Copy-Durchgang** — und der gehört hinter Gate 1, weil sonst Text
überarbeitet wird, den es danach womöglich nicht mehr gibt.

### 3.4 Falscher Markenname

**102× „Mysvik"** in 11 Dateien — **0× der aktuelle Markenname**. Betrifft `<title>`, Meta-
Descriptions, OG-Tags, Bild-`alt`-Texte, den GPSR-Block („Mysvik – Benjamin Nino Zänker") und den
Header-Kommentar in `consent.js`.

### 3.5 alicdn-Hotlinks — **59 Verweise auf 44 eindeutige Bilder**

Produktbilder werden direkt vom AliExpress-CDN geladen (`ae01.alicdn.com`). Folgen: langsam, vom
Lieferanten jederzeit abschaltbar (dann leere Kästen im Shop), und **jeder Besucher baut eine
Verbindung nach China auf** — was in der Datenschutzerklärung stehen müsste und dort nicht steht.
➡️ Bilder herunterladen, nach `website/img/` legen, WebP erzeugen.

⚠️ **Zahlenkorrektur:** Das TODO nannte „71 Hotlinks", ein erster Zähllauf 70. Beides zählte
**Zeilen**, nicht Bilder. Exakt sind es: 70 Zeilen in 9 Dateien · 75 Vorkommen der Zeichenkette ·
**59 `src`-Hotlinks** · **44 eindeutige Bild-URLs**. Die für die Arbeit relevante Zahl ist
**44 herunterzuladende Bilder**.

### 3.6 Kleinere Punkte

- **Kein Modellcode** im GPSR-Block. Die Firmenregel verlangt `[KÜRZEL]-[Typ][Nr.]` (z. B. `FW-EP01`),
  identisch als Shopify-SKU, auf dem GPSR-Label und in Ryans Auftragsliste. Es steht nur der
  Produktname.
- **Support-Adresse ist eine Gmail** (`bnjmn.business0@gmail.com`) — die Firmenregel sieht
  `support@<marke>.de` über IONOS vor. Steht so im GPSR-Block jeder Produktseite.
- **Meta-Pixel** ist der aus der Mysvik-Zeit. Da es derselbe Store ist, ist das vertretbar —
  `00_FAKTEN.md` § 1 führt einen eigenen Datensatz aber als offen.

---

## 4. Reihenfolge der Abarbeitung

Erst nach **Gate 1** (Sortimentsentscheidung) anfassen — sonst wird Text überarbeitet, den es
danach nicht mehr gibt.

1. **Lieferantenbestätigung der Faserzusammensetzung** einholen `[USER]` — blockiert 3.2 vollständig
   und ist der einzige Punkt mit externer Abhängigkeit. Deshalb zuerst anstoßen.
2. „Bestseller"/„Beliebt" streichen `[CLAUDE]` — reine Löschung, sofort machbar.
3. Heizkosten-Claim umformulieren `[CLAUDE]`.
4. Markenname überall ersetzen `[CLAUDE]` — **nicht** per Massenersetzung, siehe `CLAUDE.md`.
5. alicdn-Bilder lokalisieren `[CLAUDE]`.
6. Modellcodes vergeben und in GPSR-Block + SKU eintragen `[CLAUDE]`.
7. Support-Mailadresse einrichten `[USER]`, danach im GPSR-Block ersetzen `[CLAUDE]`.
8. **Shopify-Abgleich nachholen**, sobald der Connector wieder verbunden ist `[USER]` → dann prüfen:
   IDs, Preise, `taxable:false`, Bestandsverfolgung, Anzeigename, Richtlinientexte.
