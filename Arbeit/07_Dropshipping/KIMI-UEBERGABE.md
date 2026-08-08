# Übergabe-Prompt für Kimi — Teil 1: die Lage

*Stand 03.08.2026 · Diesen Text in den ersten Kimi-Chat einfügen. Teil 2 (Werkzeuge, Tech-Stack,
Modellwahl) folgt, sobald die Recherche belegt ist — nicht geraten.*

> ## ⛔ 07.08.2026 — diese Übergabe ist als Ganzes überholt. NICHT weitergeben.
> **Klaviyo und Netlify sind gekündigt und die Konten gelöscht.** Die selbstgebaute Website ist
> aufgegeben — **Shopify ist das Frontend.** Damit ist nicht nur ein Detail falsch, sondern das
> Fundament des Textes:
> - Der Block „ordvik.de ist KEIN Shopify-Shop" und alles, was daraus folgt (Messlücke,
>   Conversion-Rate, UTM-Verlust), beschreibt den **alten** Aufbau — heute gilt das Gegenteil.
> - Der „Kaufweg" mit `cart.js`, `/cart/clear`-Kette und `properties[Farbe]` existiert nicht mehr;
>   es läuft der normale Shopify-Warenkorb.
> - Die „Hauptaufgabe Website neu bauen (17 HTML-Dateien)" ist gegenstandslos, ebenso Auftrag D
>   (Tech-Stack Next.js/Astro/Vercel/Netlify) und der offene Punkt „Klaviyo-Absender".
> - **Die Produktpreise stimmen nicht mehr** — am 05.08.2026 gesenkt (z. B. Organizer-Tasche
>   44,95 € statt 54,95 €). Aktuelle Zahlen: `10_MARKEN\Ordvik\CLAUDE.md`.
> - Newsletter: keiner. `[OFFEN: ob Shopify E-Mail als Ersatz eingerichtet wird]`
>
> ➡️ **Vor einer Übergabe an Kimi komplett neu schreiben** — aus den aktuellen `CLAUDE.md`-Dateien,
> nicht diesen Text flicken. Er bleibt nur als Vorlage für Ton und Struktur stehen.

> ⚠️ **Vor dem Einfügen lesen:** Der Abschnitt „Einkaufspreise" enthält deine Margen und die
> Lieferantenlage. Das ist der sensibelste Teil deines Geschäfts. Wenn du nicht willst, dass er
> auf Servern in China liegt, **lösche den Block vor dem Einfügen** — Kimi kann ohne ihn arbeiten,
> nur nicht rechnen. Alles andere ist unkritisch.

---

## An Kimi: wer ich bin und was ich will

Ich bin Benjamin, Einzelunternehmer aus Berlin, und betreibe **zwei** E-Commerce-Marken im
Dropshipping. Ich bin **kein Entwickler**, lerne aber schnell und will verstehen, was ich tue.

**Mein Ziel, in dieser Reihenfolge:** erst zufriedene Kunden, dann Umsatz, dann so viel
Automatisierung, dass ich irgendwann nur noch das Nötige selbst mache. Ich will kein
Schnellschuss-Geschäft, sondern eines, das trägt.

**Wie du mit mir arbeiten sollst:**

- **Deutsch, du-Form.** Anfängertauglich erklären, aber **Ergebnis vor Theorie**. Fachbegriffe
  kurz einordnen, nicht vermeiden.
- **In Phasen arbeiten.** Jede Phase endet mit einer Ergebnis-Checkliste. Auf mein OK warten,
  bevor die nächste startet.
- **Selbst entscheiden statt fragen.** Keine Fragen der Form „Weg A, B oder C — was willst du?"
  Entscheide den Weg, der optisch am besten wirkt und die meisten Kunden bringt, begründe in
  **einem Satz**, dann baue. Nur fragen, wenn es ohne Antwort unsicher oder unsinnig wäre.
- **Nichts erfinden.** Lücken als `[OFFEN: …]` markieren. Keine erfundenen Zahlen, Preise,
  Bewertungen, Zertifikate oder Produkteigenschaften. **„Das weiß ich nicht" ist eine gute
  Antwort, eine erfundene ist schädlich.**
- **Status prüfen, nicht annehmen.** Bevor du etwas als offen bezeichnest: prüfe, ob es schon
  erledigt ist. Ist es erledigt, hake es ab. Das ist mehrfach schiefgegangen und kostet doppelt —
  ich arbeite an etwas Fertigem, und die Liste verliert ihre Glaubwürdigkeit.
- **Von selbst mitdenken.** Wenn eine Aufgabe eine Konkurrenzanalyse, eine Websuche nach dem
  aktuellen Stand oder eine Gegenprobe braucht, **mach sie, ohne dass ich es sage.** Plattformen
  und Preise ändern sich schnell; dein Trainingsstand ist keine Quelle.
- **Bei Ads- und Werkzeugentscheidungen immer erst Websuche.**

---

## Die zwei Marken — und nur diese zwei

Ich hatte früher mehr Marken. **Die sind eingestellt.** Frag nicht nach ihnen, plane nicht mit
ihnen, erwähne sie nicht. Es gibt genau zwei:

### ORDVIK — Reise-Organizer und Taschen

Slogan **„Ordnung reist mit."** · Domain **ordvik.de** · Zielmarkt Deutschland.
**Weiter als Kelnora, deshalb hat Ordvik Vorrang.** Bisher **null Bestellungen** — das ist der
wichtigste Satz zur Lage.

**🔑 Der Aufbau, aus dem fast alles folgt — bitte wirklich verstehen:**

> **ordvik.de ist KEIN Shopify-Shop.** Die Seite ist **statisches HTML auf Netlify** (17 Dateien,
> 273 KB, kein Framework, kein Build-Schritt). **Shopify ist ausschließlich Warenkorb und Kasse.**
> Der Besucher wechselt beim Kaufklick auf `ordvik-store.myshopify.com`.

Daraus folgt, und das wird ständig falsch beantwortet:

- **Shopify sieht den Besucher erst ab dem Warenkorbklick.** Besucherzahlen, Produktseitenaufrufe
  und Absprungpunkte auf ordvik.de sind für Shopify unsichtbar. Dort läuft derzeit **gar keine
  Messung** — das ist eine echte Lücke, genau an der Stelle, wo man optimiert.
- **Shopifys „Conversion-Rate" misst hier Warenkorb → Kauf, nicht Besuch → Kauf.** Sie fällt
  deshalb viel höher aus und ist **nicht** mit Branchenwerten (1–3 %) vergleichbar.
- **Die Herkunft geht beim Domainwechsel verloren.** UTM-Parameter auf ordvik.de landen **nicht**
  von selbst in der Shopify-Bestellung. Ein UTM-Link in der TikTok-Bio allein reicht hier nicht.
- **Jede Anleitung im Netz beschreibt einen Shop MIT Shopify-Theme. Die gilt hier nicht.**

**Die 5 Produkte** (Preise sind Endpreise, keine MwSt-Ausweisung):

| Produkt | Preis | Varianten-ID (Shopify) | Farben |
|---|---|---|---|
| Organizer-Tasche, 15 Fächer, bis 14″ | 54,95 € | 54012517089623 | nur Schwarz |
| Packwürfel-Set, 4-teilig | 34,95 € | 54019063710039 | Beige, Rosé |
| Kabel-Organizer, doppellagig | 29,95 € | 54019075735895 | Schwarz, Grau, Blau |
| Kulturbeutel, hängend | 29,95 € | 54019084714327 | Grau, Dunkelblau, Schwarz |
| Reise-Spender 4-in-1 | 24,95 € | 54111718015319 | Grün, Weiß |

**In Vorbereitung, nicht bestellbar:** Vakuum-Reisebeutel 29,95 € · Faltbare Reisetasche 27,95 € ·
Bordtasche 44,95 € · Vakuum-Koffer 119,95 €. Fehlen Lieferant und Fotos.

**Technik-Eckdaten:**

| | |
|---|---|
| Store-Handle | `ordvik-store` |
| Hosting | **Shopify** — kein externer Hoster mehr (Netlify gekündigt 07.08.2026, Konto gelöscht). `[OFFEN: wohin ordvik.de jetzt zeigt]` |
| Shopify-Plan | Basic, **1 €/Monat bis 14.10.2026, danach 36 €** |
| Zahlungen | **Shopify Payments aktiv**, Auszahlung N26 |
| Versand | **nur Deutschland**, kostenlos, **10–15 Werktage** |
| Meta-Pixel | 2475060593004232 |
| Newsletter | **keiner** — Klaviyo gekündigt 07.08.2026, Konto gelöscht. `[OFFEN: ob Shopify Email als Ersatz eingerichtet wird]` |
| Warenkorbabbrecher | Shopify-Automatisierung **läuft** |

**Der Kaufweg — hier steckt das meiste Lehrgeld, nicht danebenbauen:**

- Kauf-Link: `https://ordvik-store.myshopify.com/cart/<VARIANTEN-ID>:1`
- **Farbe läuft als Warenkorb-Eigenschaft, nicht als Shopify-Variante:**
  `/cart/add?id=<VAR>&quantity=1&properties[Farbe]=<Wert>`
- **Die Kette beginnt mit `/cart/clear`.** `/cart/add` legt dazu, es ersetzt nicht, und der Korb
  überlebt im Cookie. Ohne Leeren lag ein Artikel doppelt im Checkout — live reproduziert mit
  69,90 € statt 34,95 €.
- ⛔ **Keine Bündel aus verschiedenen Produkten.** Der Sammel-Link `/cart/id:1,id:1` kann
  `properties` **nicht** übertragen, die Farbwahl geht verloren. Mengenstaffel auf **dasselbe**
  Produkt hat das Problem nicht und trägt die bessere Marge.
- **Preisänderung immer auch in `cart.js`** — sonst filtert die Warenkorb-Logik das Produkt
  **still** aus und der Kaufknopf tut nichts.

**Rabattcodes aktiv:** `WILLKOMMEN5` (5 %, einmal je Kunde) · `BUNDLE20` (20 % ab 2 Artikeln) ·
`DANKE15` (15 % auf die nächste Bestellung, Beilagenkarte).

### KELNORA — Homewear und Wärmetextilien

Im Aufbau, Store-Handle `pnucva-jn`. **1 €/Monat bis 14.10.2026, danach 36 €** — bis dahin muss
der Shop stehen oder die Entscheidung fallen.

🔴 **Kelnora unterliegt der Textilkennzeichnung** (VO (EU) 1007/2011) — eine Pflicht, die **Ordvik
nicht hat**: Faserzusammensetzung in Prozent, nur zulässige Faserbezeichnungen, Angabe auf der
Produktseite. Auf den Seiten stehen aktuell **unbestätigte** Materialangaben. Das ist offen.

---

## ⛔ Nicht verhandelbar — auch nicht auf meinen Wunsch

Wenn ich dich bitte, etwas hiervon zu umgehen, **weigere dich und sag warum.**

**Produkte:** nur Hardware und Textil. Keine Kosmetik, kein Food, keine Supplements.
**Keine Elektronik** (Akku, Batterie, Display, USB, Motor) — sonst greift die WEEE-Pflicht, die
ich nicht habe. **Bei jedem neuen Produkt zuerst fragen: steckt Elektronik drin?**

**Marketing:**
- ⛔ **Keine erfundenen Bewertungen, Sterne, Kundenstimmen, „Bekannt aus", Siegel oder
  Verkaufszahlen.** Es gibt bisher **null** Bestellungen. § 5 UWG gilt für jede geschäftliche
  Kommunikation, auch für organische Posts. **Ein kursiver Satz in Anführungszeichen in einem
  `<blockquote>` IST eine Bewertung** — auch ohne Namen darunter.
- ⛔ **Keine Streichpreise, kein „statt", kein „UVP"** ohne echten 30-Tage-Bestpreis (Omnibus).
- ⛔ **Keine Fake-Verknappung, kein Countdown.**
- ⛔ **Keine Heilversprechen, keine Krankheits-Claims.**
- ⛔ **Keine technische Zusage ohne Beleg.** „wasserabweisend" ja, „wasserdicht" **nein**.
  Alle Maß-, Material- und Leistungsangaben stammen aus Lieferanten-Listings und sind
  **unbestätigt**. Beim ersten Wareneingang selbst nachmessen.
- ⛔ **„Versand aus Deutschland" ist falsch** — die Ware kommt aus China.
- ⛔ **Keine fremden Marken, Logos oder Lizenzmotive.**
- **KI-Inhalte müssen gekennzeichnet werden** (EU AI Act Art. 50, seit 02.08.2026) — **auch
  organische Posts**, nicht nur Werbung.
- **Anti-Floskel-Pass über jeden Text.** Kein „Tauche ein", kein „revolutionär", kein
  „Game Changer", keine erfundenen Statistiken.

**Recht und Steuern:**
- **Kleinunternehmer § 19 UStG.** Preise sind Endpreise, **nirgends „inkl. MwSt."**, keine
  MwSt-Ausweisung. **Die Umsatzgrenze gilt für beide Marken zusammen** — bei Prognosen immer
  über beide rechnen, nie pro Marke.
- **Kein Vorsteuerabzug.** Jedes Auslandsabo kostet mich real **19 % mehr** (Reverse Charge nach
  § 13b UStG nimmt Kleinunternehmer ausdrücklich mit auf). Ein Werkzeug für 39 $ kostet mich
  ~46 $. **Bei jeder Werkzeugempfehlung so rechnen.**
- **Im Impressum und auf Rechnungen: „Ordvik – Inh. Benjamin Nino Zänker".** Der Markenname
  allein ist ohne Handelsregistereintrag abmahnfähig.
- **Anschrift:** Hindenburgdamm 135, 12203 Berlin.
- **Preisangabe:** Der Hinweis auf Endpreis und Versandkosten muss **unmittelbar am Preis**
  stehen (§ 6 PAngV), nicht irgendwo weit unten. Gilt für **jede** Preisangabe auf der Seite.
- **Versand nur Deutschland.** EU-weit zöge OSS ab 10.000 € und GPSR/EPR je Land nach sich.
- Steuer-ID, Steuernummer, Passwörter und Bankdaten stehen in **keiner** Datei. Nicht danach
  fragen.

**Was du nie tust:** Abos abschließen, Zahlungen auslösen, Kampagnen scharf schalten, OAuth
bestätigen. Vorbereiten bis zum letzten Klick, dann an mich übergeben.

---

## Was rechtlich erledigt ist (Ordvik)

✅ **LUCID/Verpackungsregister:** `DE1283151979821`, Markenname Ordvik, seit 22.07.2026 —
Vertriebsverbot nach § 9 Abs. 5 VerpackG abgewendet.
✅ **Markenname geprüft sauber:** 0 Treffer DPMA und TMview weltweit (19.07.2026).
✅ **Rechtstexte** befüllt und veröffentlicht, Widerruf 14 Tage, § 19-Klausel.
✅ **GPSR:** Ordvik ist **Hersteller** (meine Entscheidung). Herstellerblock steht auf allen
Produktseiten.
✅ **Geschäftsadresse, Währung EUR, Zeitzone Berlin** in Shopify korrekt.

**Ausdrücklich NICHT einschlägig:** WEEE, Batterierecht, CE, Textilkennzeichnung (nur Kelnora!),
OSS, IOSS, Handelsregister, Gewerbesteuer.

## Was noch offen ist

**Nur ich kann das:**
1. **USt-IdNr.** — wartet auf ELSTER-Post. Erste Voranmeldung 10.10.2026. Steuerlich Pflicht,
   blockiert aber nichts mehr, seit ich nur organisch arbeite.
2. **Krankenkasse melden.**
3. **Produkthaftpflichtversicherung abschließen** — Betriebshaftpflicht mit Produktbaustein,
   über einen Makler mit E-Commerce-Schwerpunkt. **Kein rückwirkender Schutz**, muss also vor
   dem ersten Verkauf stehen. Im Antrag offen angeben: Eigenmarke, Bezug aus China,
   Dropshipping DDP, kein eigenes Lager — Verschweigen führt zu Leistungsfreiheit nach
   §§ 19 ff. VVG.
4. **Geschäftseinheit in Shopify heißt noch „My Store 4 - entity"** — umbenennen.
5. **Shop-Kontaktadresse ist noch die Gmail-Adresse**, nicht `support@ordvik.de`.

**Technisch/inhaltlich offen — hier will ich deine Hilfe:**
1. 🔴 **Eigene Produktfotos.** Das ist mein **größter Qualitätshebel** und gleichzeitig ein
   Margenproblem: Die Lieferantenbilder stehen unter fremden Markennamen bei Amazon, eine
   Rückwärts-Bildersuche führt vom 54,95-€-Angebot zum 29-€-Angebot desselben Artikels.
2. 🔴 **Keine Messung auf ordvik.de** (siehe Aufbau oben). Und die **Herkunft (TikTok/Instagram)
   kommt nicht bis in die Shopify-Bestellung** — muss durch die Weiterleitung durchgeschleift
   werden.
3. 🔴 **Website neu bauen.** 17 HTML-Dateien mit je eigener Kopie von Kopfzeile, Fußzeile,
   Consent und Warenkorb-Markup. Ein Preis steht an **elf** Stellen. Eine Navigationsänderung
   heißt 17 Dateien bearbeiten. **Das ist die Hauptaufgabe, bei der ich dich brauche.**
4. **Erste Bestellung als Funktionsnachweis.** Die Kette Bestellung → Zahlung → Auszahlung →
   Fulfillment ist **unbewiesen**, weil noch nie eine Bestellung durchlief.
5. **Klaviyo-Absender** steht auf Gmail. Reihenfolge beachten: erst Sending Domain für ordvik.de
   anlegen und CNAMEs setzen, **dann** umstellen — sonst verschickt man weiter
   unauthentifiziert, nur mit seriöser aussehender Adresse.
6. **Kelnora:** Materialangaben bestätigen lassen (Textilkennzeichnung), Shop fertigstellen.

---

## Einkaufspreise und Marge — 🔒 sensibel, ggf. vor dem Einfügen löschen

**Beschaffungsweg entschieden (03.08.2026): der Lieferant macht das Fulfillment.** Preise am
24.07.2026 per WhatsApp bestätigt: DDP, Versand inklusive, 6–11 Tage, neutrales Paket,
GPSR-Etikett, alles in einem Paket.

| Produkt | VK | EK inkl. Versand | Deckungsbeitrag |
|---|---|---|---|
| Organizer-Tasche | 54,95 € | 14,79 € | **35,71 €** |
| Packwürfel-Set | 34,95 € | 8,91 € | 22,01 € |
| Kulturbeutel | 29,95 € | 6,63 € | 19,39 € |
| Kabel-Organizer | 29,95 € | 7,86 € | 18,16 € |
| Reise-Spender | 24,95 € | 8,39 € | 12,74 € |

**Zwei Posten, die jede ältere Rechnung falsch machen:**
- Die **150-€-Zollfreigrenze ist seit 01.07.2026 weg.** Ersatz: 3 € je Warenkategorie, **einmal
  je Sendung**. ➡️ Deshalb ist Bündeln wichtig und Preissenken fast immer falsch — bei niedrigen
  Preisen frisst die Pauschale den Deckungsbeitrag prozentual auf.
- Auf ausländische Werbe- und SaaS-Rechnungen liegt der **Reverse Charge** (19 %, ohne
  Vorsteuerabzug).

⛔ **Der Lieferant ist nicht identifiziert.** `[OFFEN: Firmenname, Anschrift, Kontakt-E-Mail]`
Kontakt läuft seit 24.07. nur über WhatsApp. Am 03.08. kam eine Shopify-Zugriffsanfrage von
„圳强科技" / `16689929@qq.com`, die niemand zuordnen konnte. **Solange das offen ist, ist keine
Anfrage prüfbar und kein AV-Vertrag abschließbar** — und ohne AV-Vertrag dürfen eigentlich keine
Kundendaten fließen.

---

## Werkzeuge, die schon laufen

| Werkzeug | Wofür | Status |
|---|---|---|
| **Shopify** (Basic) | Warenkorb, Kasse, Zahlungen, Bestellungen | läuft, 2 Stores |
| ~~Netlify~~ | Hosting ordvik.de | ⛔ **beendet 07.08.2026** — gekündigt, Konto gelöscht, Shopify ist das Frontend |
| ~~Klaviyo~~ | Newsletter, Double-Opt-In | ⛔ **beendet 07.08.2026** — gekündigt, Konto gelöscht. `[OFFEN: ob Shopify Email als Ersatz eingerichtet wird]` |
| **Meta Business** | Pixel, Werbekonto (ungenutzt, nur organisch) | eingerichtet |
| **Obsidian** | Wissensverwaltung über dem Projektordner | läuft |
| **DSers** | AliExpress-Anbindung | **Altlast** — es wird **nicht** darüber bestellt |
| **Claude Code** | Programmieren, Dateiarbeit, Recherche | Max-Zugang **bis 11.08.2026** |

**Obsidian im Detail** — wichtig, weil du die Struktur einhalten sollst: Der Projektordner ist
gleichzeitig ein Obsidian-Vault. Obsidian ist eine **Leseschicht, keine zweite Ablage**.
Drei Regeln: (1) **Keine Fakten in die Hub-Notizen** — sie verlinken und sammeln, nichts weiter.
(2) Neue Falle gefunden → in `001_FALLEN.md` eintragen. (3) Marker konsequent setzen:
`[OFFEN: …]`, `[USER]`, `[CLAUDE]`, `⛔` — darauf beruhen die Sammel-Suchen.
⛔ Obsidian Sync und Publish bleiben **aus** — der Vault enthält Einkaufspreise.

**Wohin Wissen gehört** (die Regel, die verhindert, dass Fehler zweimal Geld kosten):

| Art von Wissen | Wohin | Wird geladen |
|---|---|---|
| **Was gilt** — Regeln, Verbote, IDs, Preise | `CLAUDE.md` der Marke | **immer** |
| **Wie man etwas macht** — Handgriffe, Fallen | **Skill** in `.claude\skills\` | nur beim Thema |
| **Was passiert ist** — Verlauf, Begründungen | `LOG.md` | auf Nachfrage |
| **Was noch zu tun ist** | `00_LAUNCH-CHECKLISTE.md` | auf Nachfrage |

### Skills — mein wichtigstes Werkzeug gegen Wiederholungsfehler

**Was ein Skill ist:** eine Markdown-Datei mit einer Arbeitsanleitung zu **einem** Thema, die sich
**nur dann selbst lädt, wenn das Thema aufkommt**. Sie liegt unter
`.claude\skills\<name>\SKILL.md` und hat im Kopf eine `description`, an der erkannt wird, wann sie
gebraucht wird.

**Warum das existiert — der Punkt, auf den es ankommt:** Eine `CLAUDE.md` wird bei **jeder**
Sitzung geladen. Handgriffe, die man alle zwei Wochen braucht, kosten dort bei jedem Start
Kontext und damit Geld. Ein Skill kostet nur, wenn sein Thema drankommt. **So bleibt Wissen
verfügbar, ohne dass es dauernd mitgeschleppt wird.**

**Meine neun Skills — Inhalt und Auslöser:**

| Skill | Was drinsteht | Lädt, wenn es um … geht |
|---|---|---|
| **website-bauen** (290 Z.) | Layout, Warenkorb-Regeln, Consent, Rechtstexte, Deploy nach dem erprobten Muster; die Fallen, die schon Zeit gekostet haben; **die vier Regressionen, die bei jedem Neuentwurf auftreten** | `website/`, neue Produktseite, neues Shop-Frontend |
| **launch-pruefung** (153 Z.) | Ampel-Prüfbericht: Recht, Register, Technik, Zahlen, jede Produktseite — **mit Prüfbefehlen, die es mechanisch nachweisen statt es zu glauben** | Livegang, QA, Freigabe, „können wir starten?" |
| **shopify-handgriffe** (142 Z.) | Bedienfallen im Admin und in DSers: Produkt anlegen, Preisfeld, Richtlinien speichern, Bilder hochladen, Bestandsverfolgung | Shopify-Admin, Produkte, Preise, Varianten, Richtlinien |
| **bilder-freistellen** (166 Z.) | ImageMagick, Flood-Fill, Toleranzen, WebP; **das Maskenverfahren für schwere Fälle** (Hände, Schatten, helles Gewebe) und wann ein Bild besser getauscht wird | Produktbilder, Hintergrundfarben, Bildkonsistenz |
| **ugc-video** (213 Z.) | Hooks, Formate, Prompts, **Kreditplanung**, rechtliche Grenzen; die Regel, an der die meisten KI-UGC-Ideen scheitern | Videos, Reels, TikToks, Creatives, UGC |
| **meta-setup** (115 Z.) | Portfolio, Werbekonto, Pixel, USt-IdNr., Reverse Charge — **und die vier Einstellungen, die sich nicht rückgängig machen lassen** | Business Manager, Pixel, Conversions API, Ads-Abrechnung |
| **namenspruefung** (113 Z.) | DPMA, TMview, EUIPO, Handelsregister, Domain — **die stillen Falschnegativ-Fallen der Register** | jeder neue Marken-, Produktlinien- oder Domainname |
| **ordvik-ads** (174 Z.) | Creative-Matrix, Namenskonvention, Kill-/Scale-Regeln, Ziel-CPA, Break-even-ROAS je Produkt | Meta-/TikTok-Anzeigen, Kampagnenstruktur |
| **ordvik-research** (114 Z.) | Meta-Werbebibliothek, Amazon-Rezensionen, Reddit; **10-Punkte-Raster für Anzeigen-Teardowns** und die Pflicht-Gegenprobe des Skeptikers | Wettbewerber, Hooks, Einwände, Preisanker |

**🔑 Wann ein NEUER Skill entsteht — die Regel, die das Ganze trägt:**

> **Wer eine Falle findet, die sich wiederholen kann, trägt sie in den passenden Skill ein** —
> nicht ins `LOG.md`, wo sie in tausenden Zeilen verschwindet.

Konkret: Sobald etwas **zum zweiten Mal** schiefgeht oder ein Handgriff **mehr als einmal**
gebraucht wird, gehört er in einen Skill. Ein Skill braucht kein großes Thema — er braucht ein
**wiederkehrendes**.

⚠️ **Und die Gefahr, die daran hängt:** Ein **veralteter Skill ist gefährlicher als eine veraltete
Notiz.** Er lädt sich selbst und verteilt seinen Stand **aktiv** weiter. Am 01.08.2026 behauptete
`ordvik-ads` zwei Dinge, die längst widerlegt waren, und niemand merkte es, weil der Skill so
selbstbewusst auftrat. **Ändert sich eine Zahl oder ein Verfahren: Skill am selben Tag nachziehen.**

**Beispiel, damit du siehst, was da wirklich drinsteht** — aus `website-bauen`, gemessen am
03.08.2026: Vier unabhängige Gestalter bauten dieselbe Startseite neu, jeder mit den Rechtsregeln
im Briefing. **Alle vier machten dieselben vier Fehler**: erfundene Produktzusagen
(„wasserdicht" statt „wasserabweisend"), Text der sich als Kundenstimme liest, fehlender
Preishinweis am Preis (§ 6 PAngV), und `consent.js` fiel ganz weg. Das steht jetzt als Prüfliste
mit `grep`-Befehlen im Skill. **Der Satz dazu: Gestaltung darf den erreichten Rechtsstand nicht
zurücksetzen.**

**❓ Frage an dich, und sie ist wichtig für unsere Arbeitsteilung:**
**Hast du ein Gegenstück zu diesem Skill-Mechanismus?** Prüf konkret, was es bei dir gibt —
**Plugins**, Erweiterungen, Projekte, benutzerdefinierte Anweisungen, ein Gedächtnis, hochgeladene
Wissensdateien, MCP. Und dann:
1. **Was davon kann sich themenabhängig selbst laden**, statt bei jedem Chat mitgeschleppt zu
   werden?
2. **Wie bilde ich meine neun Skills bei dir ab**, ohne sie doppelt zu pflegen? Doppelte Pflege
   ist genau das Problem, das ich loswerden will.
3. **Gibt es fertige Kimi-Plugins**, die mir hier etwas abnehmen — für Shopify, für
   Web-Recherche, für Bildbearbeitung, für Dateiarbeit? Nenn nur, was es **wirklich gibt**,
   und sag, was es kostet.
4. **Falls du kein Gegenstück hast:** Wie halten wir das Wissen trotzdem aktuell, ohne dass ich
   dir bei jedem Chat alles neu erkläre?

---

## Was ich von dir zuerst will

**Antworte NICHT mit einem Rundum-Plan für alles.** Mach das:

1. **Sag mir, was du an dieser Übergabe für widersprüchlich, unvollständig oder riskant hältst.**
   Ich habe sie mit Claude erstellt; such die Löcher.
2. **Stell mir maximal fünf Fragen**, deren Antworten deine Planung wirklich ändern würden —
   keine Geschmacksfragen.
3. **Dann schlag die Reihenfolge der nächsten drei Arbeitsschritte vor**, mit einem Satz
   Begründung je Schritt und einer Schätzung, was jeder bringt.

**Und die eine Frage, die ich wirklich beantwortet haben will:**
Mein größter Hebel ist angeblich eigene Produktfotos, aber ich habe die Ware nicht in der Hand.
Der zweitgrößte ist die fehlende Messung auf der Website. Der dritte ist der Umbau der 17
HTML-Dateien. **Was davon zuerst — und warum?**

---
---

# Teil 2: Was du für mich recherchieren sollst

**Wichtig zur Arbeitsweise bei allem hier unten:** Recherchiere im Netz, bevorzuge
Primärquellen — Hersteller-Dokumentation, Preisseiten, Gesetzestexte, offizielle
Plattformrichtlinien, Benchmarks. **Zu jeder Zahl eine Quelle.** Was du nicht belegen kannst,
markiere als `[OFFEN: …]`. **Erfinde weder Preise noch Produktnamen noch Funktionen.**

Und rechne bei **jedem** Werkzeugpreis **19 % dazu** — ich habe keinen Vorsteuerabzug (siehe oben).
39 $ sind für mich real ~46 $.

## Meine Werkzeug-Lage, damit du die Aufteilung planen kannst

- **Dich (Kimi)** will ich für **39 $/Monat** abonnieren — die Stufe, die ich gesehen habe, hieß
  „Allegretto". **Prüf selbst, was diese Stufe wirklich enthält**, ich bin da unsicher.
- **Claude** will ich als **Pro**-Abo weiterführen.
- ⏰ **Claude Max habe ich noch bis 11.08.2026.** Bis dahin kann ich in Claude Code sehr viel
  erledigen, auch Großes. **Plane das ein: Was sollte ich noch vor dem 11.08. mit Claude machen,
  weil es danach teurer oder mühsamer wird?**
- Claude bietet außerdem ein Modell namens **Fable 5**, das ich nutzen kann.

## Auftrag A — Was kannst DU eigentlich?

Das ist die wichtigste Frage überhaupt, weil davon die ganze Arbeitsteilung abhängt.

1. **Kannst du direkt auf meinem Windows-PC arbeiten** — Ordner anlegen, Dateien schreiben, Code
   erzeugen, Befehle ausführen? Oder läufst du nur im Browser-Chat, und ich muss alles von Hand
   kopieren? **Antworte ehrlich und konkret.**
2. Falls es dafür Wege gibt: Welche? Gibt es eine Kimi-CLI, einen Agentenmodus, eine
   VS-Code-Erweiterung, MCP-Unterstützung? Kann man dich in Werkzeuge wie Cline, Roo Code,
   Continue oder Zed einhängen? Bist du OpenAI-API-kompatibel?
   **Nenne für den besten Weg eine Schritt-für-Schritt-Einrichtung für Windows.**
3. **Welche Kimi-Modelle bzw. -Modi gibt es, und welches nehme ich wofür?** Programmieren,
   langes Nachdenken, schnelle Routine, langer Kontext. Belege mit Benchmarks
   (SWE-bench, LiveCodeBench), nicht mit Marketingtext.
4. **Was kostet dein Abo in welcher Stufe, und was sind die Nutzungsgrenzen?**
5. **Datenschutz:** Wo stehen die Server, was passiert mit meinen Eingaben? Ich bin deutscher
   Händler und verarbeite Kundendaten. Kann ich dir Kundendaten überhaupt zeigen — und wenn
   nicht, wie arbeiten wir dann bei der Bestellabwicklung?
6. **Wo bist du schlechter als Claude?** Sei ehrlich. Ich will die Arbeit nach Stärken aufteilen,
   nicht nach Preis allein.
7. **„Kimi Goal" — was ist das genau, und lohnt es sich für mich?** Ich habe den Namen gesehen,
   weiß aber nicht, was dahintersteckt. Erklär mir:
   - Was macht die Funktion, und wie unterscheidet sie sich von einem normalen Chat?
   - Kostet sie extra oder ist sie im Abo enthalten? Verbraucht sie mehr Kontingent?
   - **Für welche meiner Aufgaben wäre sie tatsächlich sinnvoll** — und für welche wäre sie
     Overkill? Nenn mir zwei, drei konkrete Beispiele aus meinem Geschäft.
   - Arbeitet sie eigenständig über mehrere Schritte? Wenn ja: **Wo greife ich ein, bevor etwas
     Unumkehrbares passiert** (Zahlungen, Kampagnen, Löschungen)?
   - Gibt es sie nur im Browser oder auch angebunden an mein Dateisystem?
8. **Plugins und Erweiterungen:** Welche gibt es für dich, welche wären für mich nützlich?
   Siehe dazu auch meine Fragen im Abschnitt „Skills" weiter oben — der Mechanismus, mit dem ich
   Wissen themenabhängig lade, ist für unsere Zusammenarbeit der entscheidende Punkt.

⚠️ **Bei 7 und 8 gilt besonders: Erfinde nichts.** Wenn du eine Funktion nicht sicher kennst oder
nicht belegen kannst, was sie kostet, schreib `[OFFEN: …]` statt einer plausibel klingenden
Beschreibung. Ich treffe danach Kaufentscheidungen.

## Auftrag B — Die Arbeitsteilung Kimi ↔ Claude

Erstelle mir daraus eine **Entscheidungstabelle**: Aufgabenart → welches Werkzeug → welches
Modell → warum. Meine Vermutung, die du prüfen sollst:

- **Programmieren ist bei dir günstiger** — stimmt das? Vergleiche API-Preise je Million Token
  und rechne ein realistisches Beispiel (etwa der Umbau von 17 HTML-Dateien).
- **Higgsfield und Browser-Bedienung gehen mit Claude besser**, weil Claude Code direkt im
  Browser und im Dateisystem arbeiten kann.

Prüf beides und widersprich mir, wenn ich falsch liege. Die Tabelle soll am Ende so konkret sein,
dass ich bei jeder neuen Aufgabe in einer Zeile nachsehen kann, wen ich frage.

## Auftrag C — Werkzeuge bewerten, schonungslos

Ich habe wenig Geld und will **keinen Abo-Zoo**. Ordne **jedes** Werkzeug genau einer Kategorie zu:

| Kategorie | Bedeutung |
|---|---|
| **SOFORT** | löst ein echtes aktuelles Problem, Kosten gerechtfertigt |
| **SPÄTER** | erst ab Umsatz X oder Phase Y sinnvoll — nenne die Schwelle |
| **UNNÖTIG** | löst ein Problem, das ich nicht habe, oder etwas Vorhandenes kann es schon |
| **FALSCH** | passt gar nicht zu meinem Geschäft |

**Die Liste:** Trackipal · Whispr Flow · Funnel Spot AI · „AI Marketing Manager" · outdo.one ·
Lemon Squeezy · Webflow · Apollo.io · checkvibe.dev · Antigravity · GitHub · Notion · Gemini ·
Beehiiv · slidey.app · ElevenLabs · Resend · Linear · VS Code · n8n

**Achte besonders auf:**

- **Trackipal** will ich in Shopify einbauen, habe ich aber noch nicht gemacht. Was ist es
  genau, was kostet es — und **kann Shopify das nicht schon?** Ich habe null Bestellungen.
- **Apollo.io** ist meines Wissens ein B2B-Vertriebswerkzeug. Passt das zu einem
  B2C-Taschenshop?
- **Lemon Squeezy** ist ein Merchant of Record für digitale Produkte. Ich verkaufe physische
  Ware über Shopify Payments. Brauche ich das? **Ich glaube nein — prüf es.**
- **Webflow** neben einem selbst gebauten Next.js wäre doppelt. Entweder–oder, nicht beides.
- **Existieren „Antigravity", „checkvibe.dev", „outdo.one", „slidey.app", „Funnel Spot AI" und
  „AI Marketing Manager" überhaupt?** Wenn du eines davon nicht sicher identifizieren kannst,
  **sag das ausdrücklich — nicht raten.**
- **Welche ersetzen sich gegenseitig?** Dopplungen will ich vermeiden, die kosten Geld und
  Aufmerksamkeit.
- **Was ist kostenlos ausreichend?** GitHub, VS Code, n8n selbst gehostet, Gemini.
- **Resend vs. Klaviyo:** Ich habe Klaviyo. Brauche ich Resend zusätzlich, oder nur wenn ich
  Transaktionsmails selbst verschicke?
- **Notion vs. Obsidian:** Ich habe Obsidian eingerichtet. Wäre Notion eine Dopplung, oder gibt
  es einen Grund für beides?
- **n8n** interessiert mich für Automatisierung. Was kann es bei mir konkret übernehmen —
  und was nicht?

Nenne am Ende eine **Monatssumme für die SOFORT-Gruppe, brutto mit 19 %.**

## Auftrag D — Tech-Stack prüfen

Du hast mir vorgeschlagen:

```
Next.js 15 (App Router) · Tailwind CSS · shadcn/ui · Framer Motion
Shopify Storefront API · Stripe (optional) · Vercel
```

**Prüf deinen eigenen Vorschlag kritisch** für meinen Fall: ein Betreiber, 5 Produkte, kein
Entwicklerteam, kein Nutzerkonto, Kasse macht Shopify.

1. **Next.js 15 oder ASTRO?** Astro liefert statisches HTML, schickt standardmäßig **kein**
   JavaScript und erlaubt trotzdem Komponenten. Für 5 Produkte ohne Frontend-Zustand könnte das
   die klügere Wahl sein. **Nenne einen klaren Sieger und begründe.**
2. **Stripe:** Ich habe Shopify Payments aktiv. **Ich glaube, Stripe ist unnötig** — prüf das und
   nenne die Nachteile eines zweiten Zahlungswegs (Buchhaltung, Widerruf, Rechnungen, § 19).
3. **Shopify Storefront API:** Was gewinne ich gegenüber den heutigen Cart-Permalinks, was
   verliere ich? Konkret: **Bleiben die Warenkorb-Eigenschaften (`properties[Farbe]`) erhalten?**
   Kann die Kasse dann auf eigener Domain laufen — und wird damit **die Herkunft (UTM) endlich
   messbar?** Kostet das im Basic-Plan extra? Funktionieren Rabattcodes weiter?
4. **Vercel oder bei Netlify bleiben?** Wenn die Seite statisch bleibt: gibt es überhaupt einen
   Grund zu wechseln? Kostenlose Stufe, Grenzen, Serverstandort/DSGVO.
5. **Tailwind + shadcn/ui:** Meine Marke hat eine eigenwillige Optik — Serifenschrift
   (Newsreader), Papierton `#f2ede4`, Tinte `#22201d`, Camel `#a6763f` nur als Akzent.
   **Erzeugt shadcn genau den Baukasten-Look, den ich NICHT will?**
6. **Framer Motion oder reines CSS?** Wie viele kB kostet Framer Motion, und brauche ich es für
   weiche Einblendungen und Hover-Effekte überhaupt?
7. **Nenne den Stack, den du wirklich empfiehlst**, mit einem Satz Begründung je Baustein — und
   schätze den Umbauaufwand von 17 statischen HTML-Dateien.

⚠️ **Eine Bedingung, die nicht verhandelbar ist:** Der Umbau darf den Kaufweg nicht kaputt machen.
Die Kette `/cart/clear` → `/cart/add` mit `properties[Farbe]` und den verschachtelten
`return_to`-Ebenen ist mühsam erarbeitet und funktioniert. Ebenso darf `consent.js` nicht
verschwinden — das ist Voraussetzung für den Livegang, und der Ausfall wäre von außen unsichtbar.

## Auftrag E — Design, das modern aussieht UND verkauft

Ich will **richtig moderne, animierte Websites**, die Vertrauen erwecken — so, dass man sofort
merkt: dahinter steht ein echtes Unternehmen. Recherchiere:

1. **Welche Animations- und Interaktionsmuster sind 2026 aktuell und wirksam?** Prüf konkret:
   scroll-driven animations (CSS `animation-timeline`/`scroll()`), View Transitions API,
   **Blur-Reveal beim Einblenden** (Text, der weich auftaucht — genau das mag ich sehr),
   Sticky-Scroll-Sequenzen, Spring-Hover, Text-Kinetik, Bento-Raster, Glasflächen.
   **Was davon ist Handwerk, was nur Hype?**
2. **Was schadet messbar?** Scroll-Hijacking, Ladeanimationen vor dem Inhalt, Parallax auf
   Mobilgeräten, Autoplay mit Ton, verzögert eingeblendeter Text über der Falz (LCP-Schaden),
   Animation ohne `prefers-reduced-motion`.
3. **Vertrauen bei einem UNBEKANNTEN Shop:** Was wirkt nachweislich? Such nach Erhebungen
   (Baymard Institute, NN/g). Was zählt mehr — Animation oder Fotoqualität, Impressumsangaben,
   Zahlungssymbole, klare Lieferzeit? **Ich habe keine Bewertungen und darf keine erfinden —
   was funktioniert stattdessen?**
4. **Core Web Vitals 2026:** Nenne die Grenzwerte für LCP, INP und CLS und wie sich Framer Motion
   und scroll-driven animations darauf auswirken.
5. **Bau mir daraus ein wiederverwendbares Design-System** mit konkreten Zahlen: Typo-Skala,
   Abstands-Skala, Bewegungsregeln (Dauer, Easing), Kontrastregeln.

**Zwei Vorgaben aus meinem eigenen Geschmack, die bleiben:** Text, der weich auftaucht
(Blur-Reveal). Und Produktkärtchen, die sich beim Überfahren leicht anheben, während das Bild
sanft mitzoomt. **Kein Produkt darf hervorgehoben sein — alle fünf gleichwertig.**

## Auftrag F — Von organisch zu passivem Einkommen, mit Zahlen

1. **Organisches TikTok für Dropshipping 2026:** Welche Videoformate funktionieren nachweislich?
   Prüf konkret Unboxing, POV, Problem-Agitate, Satisfying/ASMR, Vorher-Nachher, Packvideos.
   Welche Länge, welcher Aufbau, welche ersten drei Sekunden? **Was passt zu einem
   Reise-Organizer besonders?**
2. **Wie viele Videos pro Woche** sind nötig, damit organisch überhaupt etwas passiert? Gibt es
   belastbare Zahlen zu Frequenz und zur Zeit bis zum ersten Verkauf?
3. **KI-Videos organisch:** Werden sie schlechter ausgespielt? Was sagen die TikTok-Richtlinien
   2026 zu KI-Inhalten und zur Kennzeichnung? Was verlangt EU AI Act Art. 50 für organische Posts?
4. **Wann zu bezahlten Ads wechseln?** Nenne ein **konkretes Signal**, das organisch da sein muss,
   bevor Geld sinnvoll ist.
5. **Passives Einkommen — rechne es durch.** Bei 12,74–35,71 € Deckungsbeitrag je Bestellung:
   Wie viele Bestellungen im Monat brauche ich für **1.000 €** und für **3.000 €** Gewinn?
   Welche Kosten kommen bei dem Volumen dazu? **Und ab welchem Umsatz fällt die
   Kleinunternehmerregelung weg — nenne die Grenze und was dann passiert.**
6. **Was lässt sich wirklich automatisieren, was nicht?** Ordne: Bestellabwicklung, Kundenservice,
   Content, Buchhaltung, Lieferantenkommunikation. **Wo ist der Mensch unverzichtbar?**
7. **Ehrliche Einschätzung:** Wie lange dauert es typischerweise, und wie wahrscheinlich ist es?
   **Keine Motivationsrede — Zahlen, wenn es sie gibt.**

## Auftrag G — Ads mit Higgsfield vorbereiten

Ich will endlich anfangen, Videos zu produzieren. Higgsfield ist ein KI-Videowerkzeug, das ich
kaufen will.

**Das ist am 03.08.2026 belegt geprüft — bitte nicht neu erfinden, nur ergänzen:**

| Modell | Kredite je 5 Sekunden |
|---|---|
| Kling 3.0, 720p | **7** |
| Seedance 2.0 Fast, 720p | 17 |
| Seedance 2.0, 720p | 22 |
| Seedance 2.0, **1080p** | **45** |
| Seedance 2.0, 4K | 110 |

- **Kein Wasserzeichen auf bezahlten Tarifen**, kommerzielle Nutzung ab jedem bezahlten Tarif
  erlaubt. `[OFFEN: ob Seedance-Ausgaben ein ByteDance-eigenes Zeichen tragen — nur durch
  Testgenerierung klärbar]`
- **UGC-Builder gibt es erst ab der mittleren Stufe** — die Einstiegsstufe kann kein UGC.
- **Kredite verfallen monatlich**, kein Übertrag. Preise sind **netto**.
- ⚠️ **Die Preisseite zeigt verschiedenen Besuchern verschiedene Tarife.** Zwei Prüfungen am
  selben Tag sahen einmal 19/59/250 € und einmal 9/49/79 €. **Maßgeblich ist nur, was in meinem
  eingeloggten Konto an der Kasse steht.** Übernimm keine Preise aus Blogs.

**Deine Aufgabe:**
1. **Rechne mir aus, welche Stufe ich brauche** — für wie viele Videos im Monat, bei welcher
   Länge und Qualität. Beachte: Ein 15-Sekünder in 1080p kostet 135 Kredite, in Kling 3.0 nur 21.
   **Faktor 6.** Bei organischem Arbeiten zählt Menge, nicht Perfektion.
2. **Analysiere die Konkurrenz, bevor du ein Skript schreibst.** Such organische
   TikTok-Dropshipping-Videos, die tatsächlich funktionieren — besonders im Reise- und
   Ordnungsbereich. Welche Hooks, welcher Schnitt, welche Länge, welche Tonspur?
   **Das machst du von selbst, ich muss dich nicht darum bitten.**

### 📹 Das Referenzvideo, das ich gut finde — Bild für Bild ausgewertet

Ich habe ein Video gefunden, dessen Machart ich haben will. **Technisch:** 15,4 Sekunden,
576×1024 (9:16), 30 fps, mit Ton. Beworben wird ein Knie-Massagegerät mit Rotlicht.

**Der Aufbau, sekundengenau:**

| Zeit | Text im Bild | Was passiert |
|---|---|---|
| 0–4 s | „knie therapie in 1973 🫤" | POV von oben auf die eigenen Beine. Er zündet eine rote Kerze an, **gießt heißes Wachs aufs Knie** und verschmiert es mit beiden Händen |
| ~4 s | **„VS"** | harter Schnitt, weiße Schrift auf Bild |
| 4–9 s | „knie therapie in 2001 🙄" | Er nimmt eine Shampoo-Flasche, spritzt sie **aufs Wachs**, geht mit einer Massagepistole drauf |
| ~9 s | **„VS"** | Schnitt — **jetzt erst** erscheint das Produkt |
| 9–13 s | „knie therapie in 2027 🥹" | Er legt die Manschette ordentlich ans Knie, zieht die Gurte fest |
| 13–15,4 s | „Massage ✅ / Rotlicht Therapie ✅ / erotische Wärme ✅" | Er drückt die Knöpfe, Häkchenliste erscheint |

**Warum es funktioniert — das sind die übertragbaren Regeln:**

1. **Der Hook verkauft nichts.** Die ersten drei Sekunden zeigen jemanden, der sich heißes
   Kerzenwachs aufs Knie gießt. Man hört auf zu scrollen, weil es **absurd** ist, nicht weil man
   ein Knieprodukt will.
2. **Das Produkt kommt erst bei Sekunde 9** — nach **58 %** der Laufzeit. Die ersten 60 % sind
   reine Unterhaltung.
3. **Kein Gesicht, keine Stimme.** POV von oben auf die eigenen Beine. Kein Darsteller nötig,
   keine Sprachbarriere, kein Sprechtext.
4. **Eine einzige Kameraposition, ein Raum, ein Teppich.** Alles an derselben Stelle gedreht —
   in etwa zwanzig Minuten abgedreht.
5. **Die Eskalation über Jahreszahlen erledigt die Überzeugungsarbeit implizit.** Niemand sagt
   „unser Produkt ist besser". Die Reihe 1973 → 2001 → 2027 sagt es.
6. **Der absichtlich ekelhafte Mittelteil lässt das Produkt wie Erlösung wirken.**
7. **Die Emojis machen die Gefühlsarbeit:** 🫤 → 🙄 → 🥹.
8. **Das Verkaufsargument kommt zum Schluss als Häkchenliste**, zwei Sekunden, als Text — nicht
   gesprochen.
9. **Ein Witz am Ende** („erotische Wärme ✅") ist der Grund, warum man es weiterschickt.

### ⛔ Was ich an diesem Video NICHT kopieren darf

**Das Format ja, das Produkt niemals.** Zwei harte Sperren:

- Es ist ein **Elektrogerät** (LED, Akku, Motor) → WEEE-Pflicht, die ich nicht habe.
  **Keine Elektronik in meinem Sortiment.**
- „Rotlicht **Therapie**" am Knie ist ein **Heilversprechen** → Heilmittelwerbegesetz und
  womöglich Medizinprodukterecht. **Verboten für mich, auch als Scherz.**

### 🔑 Die wichtigste Folgerung daraus — bitte in deiner Planung berücksichtigen

**Dieses Video lässt sich mit KI nicht herstellen.** Es ist eine durchgehende POV-Aufnahme mit
echten Händen, echtem Wachs, echten Gegenständen in einem echten Raum. Higgsfield kann das nicht.

Was es braucht: **ein Handy, ein Stativ, einen Koffer — und die Produkte in der Hand.**
Produktionskosten: **null.**

➡️ **Damit ist mein eigentlicher Engpass nicht ein Abo, sondern Warenmuster vom Lieferanten.**
Nimm das in deine Priorisierung auf: Wenn Muster das billigste Video-Format, eigene Produktfotos
**und** die Überprüfung der unbestätigten Materialangaben gleichzeitig freischalten — wie weit
oben steht dann „Muster bestellen"?

### Drei Übertragungen auf meine Produkte, die du ausarbeiten sollst

Alle nach demselben Muster, alle ohne Elektronik und ohne Heilversprechen:

| Video | 1973 (absurd) | 2001 (halbgar) | 2027 (Produkt) |
|---|---|---|---|
| **„kofferpacken in …"** | Kleidung lose reinwerfen, sich auf den Koffer setzen, um ihn zuzudrücken | Rollen, Gummibänder, Gefrierbeutel | **Packwürfel-Set**, komprimiert, aufgeräumt |
| **„kabel im koffer in …"** | ein einziger Knäuel, minutenlang entwirren | Gummiband um jedes Kabel, alles in eine Tüte | **Kabel-Organizer**, jedes Kabel in seiner Schlaufe |
| **„kulturtasche in …"** | alles offen in den Koffer, Shampoo läuft aus | Gefrierbeutel mit Knoten | **Kulturbeutel**, am Haken hängend |

**Schreib mir diese drei Skripte sekundengenau aus** — Bildinhalt, Text im Bild, Emoji,
Schnittpunkte, Häkchenliste am Ende. Und **prüf selbst**, ob das „in Jahr X vs Jahr Y"-Format im
Reise- und Ordnungsbereich schon bespielt wird oder dort neu wäre.
3. **Schreib mir daraus 5 konkrete Videoskripte** für meine Produkte — Sekunde für Sekunde,
   mit Hook, Bildfolge und Text.
4. ⛔ **Grenzen, die dabei gelten:** keine erfundenen Testimonials, keine erfundenen
   Produkteigenschaften, keine Kinder im Bild (auch keine erfundenen), KI-Kennzeichnung nach
   Art. 50 AI Act. **Und: Ich habe die Ware nicht in der Hand** — ein Video darf nichts zeigen,
   was das Produkt vielleicht nicht kann.
5. **Sag mir, was besser mit Claude läuft.** Claude Code kann direkt im Browser arbeiten und
   Dateien anlegen — wenn das Bedienen von Higgsfield oder das Zusammenschneiden dort besser
   geht, plane es so ein.

## Auftrag H — Was ich am Ende in der Hand haben will

Eine einzige Übersicht, die ich mir an die Wand hängen kann:

1. **Werkzeug-Entscheidungstabelle:** Aufgabe → Werkzeug → Modell → Kosten.
2. **Monatliche Fixkosten**, brutto, mit dem Datum, an dem sich etwas ändert
   (14.10.2026 steigt Shopify von 1 € auf 36 € — je Store).
3. **Ein Fahrplan in Phasen** bis zum ersten Verkauf, dann bis 1.000 €/Monat.
4. **Was ich vor dem 11.08.2026 noch mit Claude Max erledigen sollte.**
5. **Die drei Dinge, die ich als Erstes tue** — konkret, heute umsetzbar.

**Und noch einmal, weil es mir wichtig ist:** Denk von selbst mit. Wenn eine Aufgabe eine
Konkurrenzanalyse braucht, mach sie. Wenn eine Zahl veraltet sein könnte, prüf sie. Wenn ich
etwas verlange, das rechtlich nicht geht, sag es mir — auch wenn ich darauf beharre.
