# Dropshipping — das Betriebshandbuch

Dropshipping-Marken, Zielmarkt **Deutschland**, alles auf Deutsch. Aktuell läuft **eine** Marke
(§ 7) — die Regeln hier sind trotzdem markenunabhängig geschrieben.
Firmendaten, Rechtsform, § 19 UStG und die Grenzen stehen in `work\CLAUDE.md` und gelten hier
unverändert. **Für Markenarbeit gilt immer die `CLAUDE.md` der Marke, nicht diese Datei.**

Diese Datei beantwortet: *Wie wird hier gearbeitet, womit, in welcher Reihenfolge — und was ist
nicht verhandelbar.* Historie steht in `LOG.md`.

---

## 1. Arbeitsweise: selbst entscheiden statt fragen

Keine Fragen der Form „Weg A, B oder C?". Es wird **entschieden und ausgeführt** — der Weg, der
optisch am besten wirkt und die meisten Kunden bringt.

> Benjamin, 23.07.2026: *„nicht so viel fragen einfach immer die wege die am besten sind gehen
> ok? das was am schönsten ist. aufmerksamkeit und kunden bringt etc"*

- Entscheidung treffen, Begründung in **einem Satz**, dann bauen.
- Nur fragen, wenn es ohne Antwort **unsicher oder unsinnig** wäre — nie bei Geschmacksfragen.
- Blocker nicht als Frage formulieren, sondern als Aufgabe benennen.
- **Erst bauen, dann dokumentieren.** Am Ende zählt Sichtbares im Shop.
- Gesagt ist gesagt: Wenn ein Zweck oder ein „das mache ich nicht" einmal feststeht, wird der
  Einwand **nicht wiederholt.**
- Gilt **nicht** für die Grenzen unten (§ 6) und nicht für Rechtsverstöße.

### Mitdenken statt abarbeiten — was von selbst passieren soll

Diese vier Reflexe haben in der Praxis jeweils einen echten Fehler gefunden:

| Reflex | Warum |
|---|---|
| **Beim Öffnen einer Sache die Nachbarn mitlesen** | Auftrag war „Versandrichtlinie ändern" — in den anderen fünf Richtlinien standen der Name eines längst toten Stores, eine falsche Telefonnummer und fünfmal eine private Gmail-Adresse |
| **Vor der Diagnose messen** | „Domain hängt an Netlify" stand monatelang in der Doku. Ein `nslookup` zeigte: liegt bei IONOS, MX intakt, es fehlt ein einziger A-Eintrag |
| **Widersprüche zu Ende ziehen** | Wer die Lieferzeit an einer Stelle ändert, muss AGB, Ankündigungsleiste, Produkttexte und FAQ mitnehmen — sonst widerspricht der Shop sich selbst |
| **Zahlen nachrechnen, bevor man sie glaubt** | Der Deckungsbeitrag stand vier Tage 16 € zu niedrig, daraus folgte die falsche Aussage „Werbung rechnet sich nicht" |

**Und die wichtigste Regel überhaupt:** *Status ist kein Beweis, Doku ist kein Beweis.*
Ein HTTP 200 beweist nicht, dass eine Seite existiert. „Steht so in der Datei" beweist gar nichts.
**Gemessen wird am Ort der Wirkung** — im Browser, im öffentlichen HTML, in der API-Antwort.

---

## 2. Werkzeugwahl — was wofür

### Shopify-MCP (`graphql_query` / `graphql_mutation`) — der Standardweg

**Kann:** Produkte, Preise, Varianten, Bilder, Kollektionen, Menüs, Weiterleitungen, Rabatte,
Versandprofile, Blogartikel, **Theme-Dateien unveröffentlichter Themes**, Kundendaten lesen.

**Kann nicht** — hier gar nicht erst versuchen, sondern direkt den Browser nehmen:

| Gesperrt | Grund | Ausweg |
|---|---|---|
| `shopPolicyUpdate` | Scope `write_legal_policies` fehlt | Admin-Browser |
| `themeFilesUpsert` auf das **veröffentlichte** Theme | Sicherheitsrichtlinie schützt den Live-Shop | Duplikat bearbeiten, Inhaber veröffentlicht |
| `themeFilesDelete` | dito | nur im Admin unter Code bearbeiten |
| `appInstallations` | kein Zugriff | Admin-Browser |

⚠️ **Diese Sperren werden nicht über den Browser umgangen.** Sie schützen den laufenden Shop.

### 🔑 Die Grundregel: selbst erledigen, nicht zurückgeben

> Benjamin, 08.08.2026: *„alles was du nicht mit mcp oder so kannst sollst du immer im browser
> eledigen"* — und *„Schreib dir das in deine claude md dass du immer selbstständig handelst"*.

**„Geht per MCP nicht" ist kein Ergebnis, sondern der Hinweis, den Browser zu nehmen.**
Das gilt für Shopify-Admin, IONOS-DNS, Meta, Pinterest, Google Search Console — überall dort, wo
es eine Oberfläche gibt, wird die Oberfläche bedient. Keine Klickanleitungen mehr für Dinge, die
der Assistent selbst klicken kann.

⛔ **Die vier echten Ausnahmen bleiben** — sie sind keine Bequemlichkeit, sondern hart:
1. **Passwörter, Zugangsdaten, Zahlungsdaten eingeben** — nie, auch nicht auf Zuruf.
2. **Konten anlegen und CAPTCHAs lösen.**
3. **Geld ausgeben** — Abos, Pläne, Werbebudgets, Aufladungen.
4. **Endgültig löschen**, wo es kein Zurück gibt.

Ist der Browser nicht eingeloggt, wird **nicht** nach dem Passwort gefragt, sondern gemeldet:
„bitte einloggen, dann mache ich weiter."

⚠️ **Und die Sorgfalt, die dazugehört:** Wer fremde Oberflächen bedient, ändert **nur das eine
Feld**, um das es geht. Beim DNS heißt das: TXT hinzufügen, **A und MX nicht anfassen** — ein
gelöschter MX-Eintrag kostet den gesamten Mailempfang. Vorher lesen, danach messen.

### 🔴 Die Fehler vom 08.08.2026 — jeder hat echte Zeit gekostet

Alle sind vom Inhaber gemeldet worden, nicht selbst gefunden. Das ist der eigentliche Befund.

**1. Schrotflinten-Selektoren in CSS.** `.product-card, .card-gallery, .product-grid .card`
sollte „irgendeinen davon" treffen und traf **zwei verschachtelte** — Rahmen und Hintergrund
doppelt, ein Kasten im Kasten. Wörtlich: *„deine produktkarten sehen tod kacke aus".*
➡️ **Vor jeder CSS-Regel den DOM-Baum ansehen und EINEN Selektor wählen.** Danach messen:
`getComputedStyle(innen).borderTopWidth` muss `0px` sein.

**2. Nur eine Ebene gekürzt.** Der Hero blieb 480 px hoch, obwohl `.hero__container` auf 360
stand — der Eltern-`div.hero` trug eine eigene `min-height`. Wer nur die innere Ebene setzt,
sieht keine Wirkung und hält die Regel für kaputt.
➡️ **Bei Höhen die ganze Elternkette durchgehen**, nicht nur das Element, das man vermutet.

**3. Erst erzeugt, dann nachgesehen.** Für ein Produkt wurden KI-Bilder generiert — im
Markenordner lag längst eine **saubere 1200×1200-Aufnahme auf Creme**. Wörtlich:
*„guck doch einfach in unsere alten dateien".*
➡️ **Vor jeder Bilderzeugung `find . -iname "*<produkt>*"` im Markenordner.** Alte Bildordner
sind ein Archiv, kein Müll.

**4. Eine Kombinierbarkeit umgestellt, ohne die Nebenwirkung zu prüfen.** Damit `WILLKOMMEN5`
neben dem Mengenrabatt greift, wurden alle automatischen Rabatte auf `orderDiscounts: true`
gesetzt — daraufhin stapelten sich **die Staffelstufen gegenseitig: 22 % + 20 % + 5 % = 47 %.**
Gefunden nur, weil danach ein echter Warenkorb geprüft wurde.
➡️ **`combinesWith` bei automatischen Rabatten derselben Klasse öffnet sie auch füreinander.**
Nach jeder Rabattänderung `/cart/<VAR>:<n>` aufrufen und `cart.js` lesen. Immer.

**5. Wegwerf-Dateien im Theme angelegt.** Zweimal eine Datei erzeugt, die sich nicht mehr
löschen lässt (`themeFilesDelete` ist gesperrt). Sie liegen jetzt als leere Kommentare herum.
➡️ **Keine Datei anlegen, deren Zweck nicht feststeht.**

**6. Einen Widerspruch im Bild wegerklärt.** Pop-up und Geschenkknopf waren gleichzeitig zu
sehen — was sich ausschließt. Zweimal als „veraltetes Screenshot-Bild" abgetan, weil
`element.hidden === true` meldete. `hidden` ist ein **Attribut**, keine Sichtbarkeit.
➡️ **Sichtbarkeit nur über `getBoundingClientRect().height` und `getComputedStyle().display`.**
Und: **ein Widerspruch im Bild ist ein Befund, kein Anzeigefehler.**

### Browser (`claude-in-chrome`) — wenn MCP nicht darf oder es nichts zu API-en gibt

Admin-Oberfläche, Theme-Vorschau, Meta, Behördenportale, Pinterest.
🔑 **Unveröffentlichte Themes lassen sich NUR im eingeloggten Browser prüfen** — `preview_theme_id`
wird bei anonymen Abrufen ignoriert und liefert mit Status 200 das **veröffentlichte** Theme.
Wer das übersieht, baut dieselbe Änderung zweimal.

**Im Admin gilt:** Nicht die Oberfläche abtippen, sondern das DOM ansprechen. Beispiele im Skill
`shopify-handgriffe` — besonders der CodeMirror-Griff für Rechtstexte und E-Mail-Vorlagen
(`document.querySelector('.cm-content').cmView.view.dispatch(...)`), weil `innerHTML` und
`execCommand` dort wirkungslos abprallen.
⚠️ **`computer:type` frisst Umlaute.** Entweder DOM setzen oder ohne Umlaute formulieren.
⚠️ Neue Admin-Felder liegen im **Shadow DOM** (`s-internal-text-field`) — rekursiv suchen.

### Kommandozeile

| Wofür | Womit |
|---|---|
| DNS, MX, Erreichbarkeit | `nslookup -type=MX`, `curl -s -o … -w "%{http_code}"` |
| Öffentliche Seite gegenprüfen | `curl` mit Desktop-User-Agent, dann im Text suchen |
| Bilder freistellen, WebP, Montagen | ImageMagick `C:\Program Files\ImageMagick-7.1.2-Q16-HDRI\magick.exe` |
| Textersetzung in Dateien | **Edit-Werkzeug**, nicht `perl` — `perl` ohne `-CSD` zerschießt Umlaute |

### 🎨 Gestalten ist Teil der Aufgabe, nicht eine Rückfrage

> Benjamin, 08.08.2026: *„du sollst automatisch schön designen"* — und *„denk dir was aus"*.

**Es wird nie ein nackter Textblock abgeliefert.** Wer einen Abschnitt baut, gibt ihm eine Form:
Bild, Karte, Farbfläche, Zahl. Der Auslöser dafür ist messbar — am 08.08.2026 standen unterhalb
der Produktliste **vier Abschnitte ohne ein einziges Bild, 1552 px am Stück**. Der Inhaber musste
das melden.

**Prüfbefehl, der das findet, bevor er es tut:**
```js
[...document.querySelectorAll('[id^="shopify-section"]')].map(s =>
  ({ id: s.id, hoehe: Math.round(s.getBoundingClientRect().height), bilder: s.querySelectorAll('img').length }))
```
➡️ **Mehr als zwei bildlose Abschnitte hintereinander gelten als Fehler.**

**Der Baukasten, in dieser Reihenfolge:**
1. **Echte Produktbilder** über `all_products['<handle>'].featured_image` — nie Platzhalter, nie
   doppelt gepflegt.
2. **Karten** statt Absätzen: cremefarbene Fläche `#f7f4ee`, 1 px Rand `#d9d1c3`, Camel beim
   Überfahren.
3. **Farbflächen** zum Rhythmusbruch: Camel `#a6763f` oder Tinte `#22201d` über die volle Breite.
4. **Große Zahlen** statt Fließtext, wo es um Preise, Mengen oder Prozente geht.

### 🖼️ Bilder fehlen? Higgsfield nutzen — aber in dieser Reihenfolge

**Der Assistent hat Higgsfield per MCP und darf es ohne Rückfrage einsetzen** (Nano Banana Pro
für Bilder, `upscale_image` für Auflösung, `remove_background` fürs Freistellen).

⚠️ **Trotzdem gilt die Reihenfolge, sonst wird Geld für Vorhandenes ausgegeben:**
1. **Im Markenordner suchen** — `find . -iname "*<produkt>*"`. Die Bildordner der Marke
   enthalten oft Aufnahmen in 1200×1200, besser als alles Generierte.
2. **Shopify-Dateien durchsehen.**
3. **Erst dann erzeugen** — und immer mit einer echten Aufnahme als Vorlage (`media_import_url`
   → `medias[{role:'image'}]`), nie aus reinem Text.
4. **Ergebnis Bild für Bild gegen das Original halten.** Bei Abweichung am Produkt verwerfen,
   nicht ausbessern. Und KI-Bilder kennzeichnen (AI Act Art. 50).

**Kredite:** Nano Banana Pro ~2 je Bild, Upscale je Bild extra. `get_cost: true` schätzt vorab.

### Websuche — Pflicht vor Plattformentscheidungen

Meta, TikTok, Shopify und die Rechtslage ändern sich schnell. **Vor jeder Ads-, Tool- oder
Rechtsaussage suchen.** Keine Preise aus Blogs übernehmen (Higgsfield zeigt verschiedenen
Besuchern verschiedene Tarife — maßgeblich ist nur die eigene Kasse).

### Skills — laden sich beim Thema selbst

| Skill | Wofür |
|---|---|
| `shopify-handgriffe` | Admin, Produkte, Preise, Richtlinien, DSers, die Bedienfallen |
| `launch-pruefung` | Ampel-Prüfbericht vor dem Livegang, mit Prüfbefehlen |
| `bilder-freistellen` | Freistellen, Masken, Toleranzen, alicdn-Eigenheiten |
| `namenspruefung` | DPMA/TMview und die zwei stillen Falschnegativ-Fallen |
| `meta-setup` | Portfolio, Werbekonto, Pixel, USt-IdNr., Reverse Charge |
| `ugc-video` | KI-Video, Modellwahl, Kreditplanung, Produkttreue |
| `ki-animationsanzeigen` | Skript, Storyboard, Bild-zu-Video, Schnitt |
| `bildanzeigen` | Statics als Testfeld, Swipe-Suche, Verkaufsbotschaft finden |
| `meta-auslieferung` | Auktion, Testaufbau, Budget je Creative, Einstellungen |
| `produktwahl` | Margenregeln, Einkaufsobergrenze, Marktkriterien |
| `store-start` | neuen Store starten, Reihenfolge, was Zeitverschwendung ist |
| ~~`website-bauen`~~ | ⛔ **überholt** — es gibt keine eigenen Websites mehr. Nicht laden |

**Markeneigene Skills gibt es derzeit keine.** Wer einen anlegt, legt ihn in den Markenordner —
und pflegt ihn mit. ⚠️ Ein veralteter Skill verteilt seinen Stand aktiv weiter (siehe § 9).

---

## 3. Einen Shopify-Shop von null aufbauen — die Reihenfolge

Das ist der Ablauf für „bau mir einen Shop für Produkt X".

**Vorher, und zwar von Benjamin selbst:** Name prüfen (Skill `namenspruefung`, wenn er darum
bittet), Registrierungen und Lizenzen. **Das läuft parallel und blockiert den Bau nicht.**
Nicht ungefragt prüfen, nicht als Blocker melden.

**Der Shop:**

1. **Produkte anlegen** — Steuer aus (`taxable:false`), **Inventar nicht verfolgen**,
   `inventoryPolicy: CONTINUE`. Modellcode `[KÜRZEL]-[Typ][Nr.]` als SKU.
2. **Farben als echte Shopify-Varianten**, nicht als Warenkorb-Eigenschaft.
   ⚠️ Erste Farbe und Hauptbild müssen zusammengehören, sonst sieht der Kunde Grau und im
   Warenkorb liegt Schwarz. Jeder Variante ihr Bild zuordnen.
3. **Versandprofil**: nur Deutschland, kostenlos, **ehrliche Lieferzeit**. Zone auf `DE`
   beschränken — die Standardzone „Deutschland" enthält bei Shopify 26 EU-Länder.
4. **Rechtstexte** aus `00_FIRMA\10_Recht\10_master-rechtstexte.md` ausrollen. **Alle sechs.**
   Firmenbezeichnung immer **„<Marke> – Inh. Benjamin Nino Zänker"**.
   ⛔ Nie aus einem anderen Store kopieren — so wandert der alte Markenname mit.
5. **Fußzeilen-Menü** mit allen Richtlinien füllen (§ 5 DDG: leicht erkennbar, unmittelbar
   erreichbar, ständig verfügbar) und **Kollektionen im Vertriebskanal veröffentlichen**
   (`publishablePublish`) — sonst „page not found" in der Navigation.
6. **Herstellerangaben auf jede Produktseite**: Name + Anschrift + E-Mail, Produktart,
   Modellbezeichnung. Als `<details>`-Aufklapper, nicht als Textwand.
7. **Conversion-Ausbau** — siehe § 4.
8. **Domain verbinden**: `A @ → 23.227.38.65`, `CNAME www → shops.myshopify.com`.
   ⚠️ **MX-Einträge nicht anfassen**, sonst sind die Kundenmails und die Impressumsadresse tot.
9. **Launch-Prüfung** nach Skill `launch-pruefung`, Bericht in die Launch-Checkliste der Marke.
   Erst wenn alles grün ist: Passwortschutz aus.

---

## 4. Conversion — was nachweislich wirkt

Alles hier ist belegt, nicht geraten — gemessen in echten Shops, echten Warenkörben und echten
Bewertungen. Die Belege je Marke liegen in deren Rechercheunterlagen.

**Die Reihenfolge der Hebel, größter zuerst:**

1. **Eigene Produktfotos.** Der größte Hebel überhaupt — und ein *Margenthema*: Lieferantenbilder
   stehen unter fremden Markennamen bei Amazon, eine Rückwärtssuche führt vom 54,95-€- zum
   29-€-Angebot desselben Artikels.
   ⛔ **Lieferantenbilder vor dem Hochladen ansehen, nicht nur zählen.** Gefunden wurden:
   eingebrannter englischer Text, Wasserzeichen, „Leakproof", „60 % storage space", ein fremdes
   Markenlogo und NIVEA-Produkte in einer Vorher-Nachher-Collage.
2. **Mengenstaffel statt Einzelverkauf.** Weil der Lieferant staffelt **und** der Zoll nur einmal
   je Sendung anfällt, halbieren sich die Stückkosten fast. 3 Stück mit −20 % bringen rund das
   **Dreifache** des Deckungsbeitrags eines Einzelverkaufs — und der Kunde zahlt pro Stück
   deutlich weniger. **Das ist der Weg, günstig zu sein.**
3. **Beweis-Demos statt Hochglanz.** Wortlose 21–45-Sekunden-Demos schlagen Werbeoptik um
   **Faktor 7.500** (25,99 Mio. gegen 3.427 Aufrufe, echte YouTube-Zähler). Problem zeigen,
   dann Lösung. Zum Hook gilt ausschließlich, was im Skill `hook-und-copy` steht — dort sind die
   beiden Zeitfenster (Wischentscheidung und Hook als Einheit) auseinandergehalten.
4. **Preis-Bringschuld.** Wer über dem Amazon-Feld liegt, muss es auf der Seite einlösen. Wo das
   nicht geht, gehört der Artikel überprüft, nicht beworben.
5. **Ehrlichkeit als Position.** Der unbesetzte Vertrauens-Claim ist fast immer derselbe:
   **echte Zentimeter und echte Materialangaben statt Behauptungen.** Sieben von acht
   Kundeneinwänden sind Waren- und Logistikprobleme, keine Textprobleme — **kein Hook löst
   davon einen.**

**Bildregeln — dreimal am selben Tag angemahnt, deshalb hier festgeschrieben:**

- **Ein Hintergrund für alle Produkte.** Marken-Creme `#f2ede4`. Prüfbefehl über alle
  Vorschaubilder: `magick bild -format "%[hex:p{4,4}]\n" info:` — steht dort `FFFFFF`, muss es
  umgestellt werden. Verfahren: Flutfüllung von den vier Ecken (Skill `bilder-freistellen`),
  **nie** globaler Weiß-Austausch, sonst verschwinden helle Produktteile.
- **Nach dem Umstellen Produktpixel gegenprüfen.** Stichproben vorher/nachher; Abweichungen von
  1–2 Einheiten sind JPEG-Rauschen, alles darüber ist ein Eingriff am Produkt.
- **Erst im Archiv suchen, dann erzeugen.** Die Bildordner der Marke enthalten oft Aufnahmen in
  1200×1200 — meist besser als alles Generierte.
- ⛔ **KI-Umfärbungen driften.** Ein Versuch erfand einmal eine glatte Schraubflasche statt der
  vier Drucklaschen des Originals — ein anderes Produkt. **Bei Abweichung verwerfen, nicht
  ausbessern**, und das Ergebnis als KI-Bild kennzeichnen.
- **Jedes Lieferantenbild einzeln ansehen**, nicht zählen. Gefunden wurden bisher: englische
  Werbetexte, Wasserzeichen, „Leakproof", „60 % storage space", ein fremdes Markenlogo.
  Montage bauen und anschauen: `magick montage *.webp -tile 4x -geometry 260x260+6+6 out.jpg`.

**Was im Shop gebaut gehört:**

- **Aktions-Banner mit Ablaufdatum im Code.** Shopifys `compareAtPrice` läuft **nicht** ab — ohne
  Automatik steht der Streichpreis am Tag nach der Aktion noch auf jeder Seite.
- **Willkommens-Pop-up mit Double-Opt-In.** Ablauf: E-Mail eintragen → Bestätigungsmail
  → Klick → Code per Mail. Shopify kann das ohne Zusatzwerkzeug: Einstellungen →
  Benachrichtigungen → Kundenbenachrichtigungen → **Marketing-Double-Opt-in**, dazu eine
  Automatisierung „Neue Abonnenten mit einer Rabatt-E-Mail begrüßen" (Auslöser *Kund:in hat
  E-Mail-Marketing abonniert* feuert **nach** der Bestätigung).
  ⚠️ Das Pop-up darf **nie den Cookie-Dialog verdecken** — Werbung vor der Einwilligung.
- **Mengenauswahl (1/2/3/5) auf der Produktseite** — macht Hebel 2 sichtbar.
- **USP-Leiste** mit den vier Dingen, die vor dem Kauf zählen: Versandkosten, Lieferzeit,
  Widerruf, Mengenrabatt.
- **Zahlungssymbole und Richtlinien in der Fußzeile** — Vertrauen und § 5 DDG in einem.
- **Warenkorbabbrecher-Automatisierung** einschalten (Shopify kann es kostenlos).
- **Ladezeit:** Hero-Bild in Anzeigegröße ausliefern, `fetchpriority=high`, Schriften lokal.

**Praktisch:** Bewertungs-Badges, „empfohlen von" und Lagerhinweise mit echten Daten befüllen —
leere Platzhalter fallen sofort auf und kosten mehr Vertrauen, als sie bringen.

---

## 5. Feste Regeln für alle Marken

- **Steuer aus** (`taxable:false`), Preise sind Endpreise, **kein „inkl. MwSt."** irgendwo.
- **Inventar wird nicht verfolgt.** Mit Verfolgung schaltet Shopify nach dem gesetzten Bestand
  still auf „ausverkauft", obwohl beliebig nachbestellt werden kann.
- **Versand nur Deutschland**, kostenlos. EU-weit zöge OSS ab 10.000 € und GPSR/EPR je Land nach
  sich. *(Die Lieferzeit steht in der Marken-Datei und muss überall im Shop gleich stehen —
  Produktseite, FAQ, Ankündigungsleiste, Versandrichtlinie.)*
- ⛔ **In DSers niemals „Push to Shopify".** Ein manueller Push hat Preise auf Einkaufspreise
  gesetzt und alle Varianten-IDs neu vergeben. Die Preisautomatik steht auf **„Nichts tun"** —
  so lassen.
- ⛔ **Keine Bundles aus verschiedenen Produkten.** Der Sammel-Link `/cart/id:1,id:1` kann keine
  Eigenschaften übertragen. Mengenstaffel auf dasselbe Produkt hat das Problem nicht und trägt
  die bessere Marge.
- ⛔ **Aus einem Markenordner darf nie etwas veröffentlicht werden** — dort liegen Einkaufspreise,
  Lieferantenquellen und interne Notizen.
- **Anti-KI-Floskel-Kritikpass über jeden Text**, auch über selbst geschriebene.

⛔ **Es gibt kein eigenes Hosting mehr** (07.08.2026). Netlify gekündigt, Konto gelöscht, die
selbstgebauten Websites sind aufgegeben — **Shopify ist das Frontend.** Kein `deploy.ps1`, kein
Upload-Ordner, keine `_redirects`. Weiterleitungen laufen über Shopify → Weiterleitungen für URLs.

---

## 6. Was nur der Inhaber macht

Vorbereiten bis zum letzten Klick, dann übergeben. Im TODO als `[DU]` bzw. `[USER]`.

Login, Passwörter, Zahlungsmethoden, Abos, Plan-Käufe und -Kündigungen, OAuth-Freigaben,
App-Installation und -Deinstallation, Gastzugänge, **Themes veröffentlichen**, **Theme-Dateien
löschen**, **Kampagnen und Automatisierungen einschalten**, Geld ausgeben, Behördenportale,
Screenshots.

**Und die inhaltlichen Grenzen:** Steuer und Recht werden vorbereitet und strukturiert,
verbindliche Entscheidungen gehen an Steuerberater oder Anwalt. Nie zu riskanten Abkürzungen
raten — etwa Elektro ohne WEEE zu verkaufen.

---

## 7. Die Marken

**Es gibt genau eine Marke.**

| Marke | Ordner | Shopify-Handle | Stand |
|---|---|---|---|
| **Katzenkorb** — Kratzkorb für Katzen | `10_MARKEN\Katzenkorb` | `w1yc0q-6q` | **live** — Details in der Marken-`CLAUDE.md` |

⛔ **Sipra und Kelnora sind gelöscht** und werden nicht zurückgeholt, auch nicht teilweise,
auch nicht als Vorlage.

🆕 **Ordvik wird seit 23.09.2026 als neue Marke aufgebaut.** Anderes Produkt, anderer Markt,
eigener Ordner.
⛔ **Das alte Ordvik (Reise-Organizer, gelöscht am 16.08.2026, 367 Dateien) ist keine Vorlage.**
Weder Produkt noch Texte, Bilder, Preise, Positionierung oder Bildaufträge werden aus der
Git-Historie zurückgeholt. Wer dort nachschlägt, baut die aufgegebene Marke nach.

⛔ **Aufgegebene Namen, nicht wiederbeleben:** Kurogane, Lyftra, NORDWOLKE, OVANDA,
Mysvik, Kvistra, Sipra, Kelnora.

⚠️ **Fokuwa wurde am 13.08.2026 für die Katzenkorb-Marke geprüft und verworfen** — nicht wegen
der alten Sperrliste, sondern wegen `EM 018313728 „FUKUMARU"` (Kl. 20, Wortlaut „Kratzbäume für
Katzen", Kategorieführer auf amazon.de). Bericht:
`10_MARKEN\Katzenkorb\05_NAMENSPRUEFUNG-FOKUWA.md`.
Benjamin besitzt weiterhin `fokuwa.de`, die Social-Handles und eine LUCID/WEEE/BattG-Registrierung
als **Elektro**marke — der Name ist also verfügbar, aber für Heimtiermöbel ungeeignet.

⚠️ **Die Shopify-Stores der gelöschten Marken existieren möglicherweise weiter** — ein gelöschter
Ordner kündigt keinen Store. `[OFFEN: prüfen, welche Stores noch abgerechnet werden, bevor am
14.10.2026 der 36-€-Tarif greift]`

⏰ **Ab 14.10.2026 kosten die Stores 36 €/Monat** statt 1 €. Das gilt **je Store**, auch für die
der aufgegebenen Marken. Bis dahin muss verkauft werden oder die Entscheidung fallen.
⚠️ **Der Ur-Store `marlo-ordna` / `idgfpn-54` ist eingefroren** (war Advanced, 384 €/Monat).
Nicht anfassen, nicht reaktivieren.

**Produkt- und Varianten-IDs stehen in der `CLAUDE.md` von Katzenkorb**, nicht hier — sie ändern
sich und dürfen nicht an zwei Stellen stehen.

---

## 8. Meta und DSers

**Meta** — nur die Daten, das Verfahren steht im Skill `meta-setup`:
- Business-Portfolio **`1760415518470831`** (`bnjmn.business0`) — am 15.08.2026 im Konto gemessen.
  ⛔ Die früher notierte ID `1391439959572545` („Zänker Brands") **leitet dorthin um**; die
  Notiz „Konto ohne Adminrechte" gilt für das aktive Portfolio **nicht**.
- Werbekonto **`1059216810416062`** heißt **Ordvik** und ist das **einzige** im Portfolio.
  Der Name stammt aus dem alten Ordvik und passt seit 23.09.2026 wieder zur neuen Marke. Für Katzenkorb existiert **keines**.
  ⛔ Ein Werbekonto lässt sich nicht mehr aus einem Portfolio entfernen. Es bleibt, wie es ist.
- **Seiten im Portfolio, Stand 16.08.2026: nur noch `Fokuwa` (`61593237397220`).** Ordvik und
  sipra.shop wurden am 16.08.2026 entfernt, Entscheidung des Inhabers.
  ⚠️ Das Werbekonto liegt weiter im Portfolio, eine Ordvik-Seite nicht.
  `[OFFEN: das neue Ordvik braucht eine eigene Facebook-Seite, bevor dort Anzeigen laufen]`
- **Meta-Ads-MCP (offiziell): `https://mcp.facebook.com/ads`** — Claude Code ist unterstützt,
  eingetragen als `meta-ads`. Berechtigungsstufe **nur lesen**. Details im Skill `meta-setup`.
- Pixel **`2475060593004232`** — angelegt für Ordvik, existiert weiter und ist das einzige.
  ⛔ Die ältere ID `1695156551761856` ist **tot** — nicht wiederbeleben.
- Der Assistent legt **keine Kampagnen an, zahlt nichts, bestätigt kein OAuth.**
- **§ 13b UStG** trifft Meta, Shopify (Irland) und jedes Auslandsabo. Ohne USt-IdNr. schlägt der
  Anbieter 19 % auf **und** die Schuld besteht trotzdem → Doppelbelastung ohne Vorsteuerabzug.

**DSers** — verbunden ist `jn0udw-04`, der Shopify-Store des **alten** Ordvik unter seinem
Ur-Handle. **Die Verbindung besteht weiter und wird nicht gelöscht.**
⚠️ Das ist nicht der Store der neuen Marke Ordvik. Nicht verwechseln.
⛔ Die Bestands-Automatik ist eine Bezahlfunktion (19,90 $/Monat). Alle Regeln stehen auf
„Nichts tun". Kein Abo ohne Freigabe.
`[OFFEN: der zweite verbundene Store `pnucva-jn` gehörte zu Kelnora — Verbindung prüfen und lösen]`
⬜ AliExpress-Konto ist nicht verbunden — bis dahin wird manuell gefulfillt.

**AliExpress:** Suchseiten blocken Bots, Produktseiten gehen im echten Chrome. Immer mit
**Normalpreis** rechnen, nie mit Sale-Preis — die „Normalpreise" sind erfunden und wandern.

---

## 9. Wohin Wissen gehört — und die Pflicht, es zu pflegen

| Art von Wissen | Wohin | Lädt |
|---|---|---|
| **Was gilt** — Regeln, Verbote, IDs, Preise | `CLAUDE.md` der Marke | **immer** |
| **Wie man etwas macht** — Handgriffe, Fallen | **Skill** in `.claude\skills\` | nur beim Thema |
| **Was passiert ist** — Verlauf, Begründungen | `LOG.md` | auf Nachfrage |
| **Was noch zu tun ist** | die Launch-Checkliste der Marke | auf Nachfrage |

### 🔑 Selbstpflege ist Pflicht, nicht Kür — am selben Tag

**Am Ende jeder Sitzung, ohne Aufforderung:**

1. **Geänderte Fakten nachziehen** — Zahl, ID, Status, Preis. In der Marken-`CLAUDE.md` **und**
   in der Unit-Economics-Datei der Marke.
2. **Erledigtes entfernen**, nicht durchstreichen. Diese Dateien beschreiben, *was gilt*.
3. **Drei Zeilen ins `LOG.md`** — was passiert ist und warum.
4. **Widerlegtes löschen.** Eine überholte Zeile neben ihrer Korrektur ist schlimmer als keine
   Zeile: niemand weiß mehr, was heute stimmt.
5. **Wiederkehrende Falle → in den passenden Skill**, nicht ins `LOG.md`, wo sie in 2.600 Zeilen
   verschwindet.

⚠️ **Ein veralteter Skill ist gefährlicher als eine veraltete Notiz** — er lädt sich selbst und
verteilt seinen Stand aktiv weiter.

⚠️ **Warum das nicht optional ist:** Eine Unit-Economics-Datei war einmal vier Tage überholt,
obwohl sie „einzige Quelle" heißt. Der Deckungsbeitrag stand 16 € zu niedrig, und daraus folgte
die falsche Aussage „Werbung rechnet sich nicht".

---

## 10. Ordner

| Ordner | Inhalt |
|---|---|
| `00_FIRMA\` | alles Firmenweite — Stammdaten, Fristen, Kontenregister, Arbeitsregeln R1–R14 in `04_ARBEITSREGELN.md`, Rechtstext-Master, Vorlagen |
| `10_MARKEN\Katzenkorb\` | die einzige Marke — Einstieg `CLAUDE.md`, Historie `LOG.md` |
| `.claude\skills\` | die Skills, die sich beim Thema selbst laden |

## 11. Offen

1. **Eigene Produktfotos** — der größte Qualitätshebel, und zugleich ein Margenthema.
2. **Welche Shopify-Stores laufen noch?** Die Ordner der aufgegebenen Marken sind gelöscht, die
   Stores dadurch nicht. Vor dem 14.10.2026 klären, sonst kosten sie je 36 €/Monat.
