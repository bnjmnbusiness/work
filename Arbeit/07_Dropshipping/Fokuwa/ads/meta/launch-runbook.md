# Launch-Runbook Phase 8 — Meta-Ads Fokuwa

*Stand 20.07.2026 · Grundlage: vier Recherchen + vier Gegenprüfungen. Wo Rechercheur und Skeptiker sich widersprochen haben, folgt dieses Runbook dem Skeptiker; die Abweichungen sind jeweils benannt.*

**Wichtige Vorbemerkung zur Erwartung:** 600 €/Monat sind bei Meta ein kleines Budget. Du wirst damit **keine** statistisch saubere Creative-Analyse bekommen und die Lernphase **nie** verlassen. Realistisches Ziel von Monat 1: einen einzigen Hook finden, der funktioniert — und dabei nicht mehr als 600 € zu verlieren. Ein Verlust im ersten Monat ist der Normalfall, kein Fehler.

---

## 1. Was VOR dem ersten Euro erledigt sein muss

Reihenfolge ist bindend. Punkt 1–6 sind harte Blocker: solange einer rot ist, wird keine Kampagne aktiviert.

| # | Blocker | Wer macht es | Aufwand |
|---|---|---|---|
| **1** | **Gate 1 + Gate 2 grün** — duales System (Verpackungslizenz/LUCID) und WEEE-Klärung. Steht in `legal/checkliste.md`. Bei FW-EP01 ist zusätzlich ungeklärt, ob das Produkt Elektronik enthält (`_Doku/bild-audit.md`). | **Du** (Anmeldungen, Bestätigungen) | Tage bis Wochen |
| **2** | **Shop ist tatsächlich kaufbar**: Passwortschutz aus, Zahlungsart aktiv (Shopify Payments und/oder PayPal), Versandprofil Deutschland gesetzt, Rechtstexte veröffentlicht. Traffic auf einen nicht kaufbaren Shop verbrennt Geld **und** verdirbt das Pixel-Signal. | **Du** (Identität/Bank/OAuth) | 1–3 Tage |
| **3** | **Purchase-Ereignis feuert.** Zwei Wege: (a) Shopify → Einstellungen → **Kundenereignisse** → *Custom Pixel* anlegen, der auf der Danke-Seite `Purchase` mit `value`, `currency`, `content_ids` sendet — funktioniert auch auf `w1yc0q-6q.myshopify.com`, ohne OAuth. (b) Meta-Vertriebskanal in Shopify verbinden (OAuth) — bringt zusätzlich die **Conversions API** serverseitig, was bei deutschem Consent-Banner der größere Hebel ist. **Empfehlung: beides, (b) zuerst.** *Korrektur zur Recherche: Purchase hängt NICHT zwingend am Vertriebskanal, der Custom-Pixel-Weg reicht technisch.* | (a) **Assistent** (Code) · (b) **Du** (OAuth-Klick) | 1–2 Std. |
| **4** | **Ereignis-Deduplizierung festlegen**, bevor CAPI dazukommt: gleiche `event_id` browser- und serverseitig. Wird das nachträglich gemacht, zählt Meta wochenlang doppelt. | **Assistent**, Freigabe von dir | 1 Std. |
| **5** | **Domain `fokuwa.de` in Meta verifizieren** + Ereignis-Priorisierung setzen (1 Purchase, 2 InitiateCheckout, 3 AddToCart, 4 ViewContent). Ohne verifizierte Domain fällt ein großer Teil des iOS-Traffics aus der Zuordnung. **Achtung:** Die Kasse liegt auf `w1yc0q-6q.myshopify.com` — diese Domain kannst du nicht verifizieren. Entweder eigene Kassendomain (`checkout.fokuwa.de` via Shopify) einrichten oder bewusst hinnehmen. | **Du** (DNS-Eintrag / Meta-Login) | 1 Std. + DNS-Wartezeit |
| **6** | **Ein echter Testkauf**, komplett durchgeklickt, mit offenem Meta-Ereignistestwerkzeug + Pixel Helper. Alle vier Ereignisse müssen sichtbar feuern, mit `value` und `content_ids`. **Bisher hat niemand ein einziges Ereignis wirklich feuern sehen — die ganze Tracking-Analyse ist reine Codelektüre.** | **Du** (Kauf) + **Assistent** (Auswertung) | 1 Std. |
| **7** | **`content_ids` + `content_type` in alle Ereignisse**, `value` bei ViewContent ergänzen (`web/consent.js` Z. 106–109, `web/cart.js` Z. 135/172). Nicht blockierend, aber billig. Voller Nutzen erst mit Produktkatalog. | **Assistent** | 30 Min. |
| **8** | **UTM-Weitergabe zur Kasse reparieren.** `cart.js` `kasseUrl()` baut die URL neu und wirft `utm_*` und `fbclid` weg. Beim ersten Seitenaufruf in `localStorage` sichern und anhängen. *Korrektur: Metas eigene Zuordnung läuft über `_fbp`/`_fbc`, nicht über UTM — kaputte UTMs zerstören also nicht „jede Zuordnung", sondern kosten dich die Gegenprüfung in Shopify und Matchqualität.* | **Assistent** | 1 Std. |
| **9** | **Lagerbestand neu prüfen.** `unit-economics.md`: FW-LB02 „nur 3 Stück", FW-PT01 „nur 4 übrig". Vor Launch beim Lieferanten aktuellen Stand prüfen und einen Alternativ-Seller notieren. Ausverkauft mitten in der Lernphase ist teurer als jeder Creative-Fehler. | **Du** (AliExpress/Lieferant) | 30 Min. |
| **10** | **Werbekonto zahlungsbereit**: Zahlungsmethode hinterlegt, Konto auf DE/EUR, Seiten-Verknüpfung (FB-Seite Fokuwa) steht. | **Du** | 30 Min. |
| **11** | **Zwei Creatives neu bauen** (Angle 1 und Angle 4, siehe Abschnitt 3). Die Begründung in `ads/meta/creatives/README.md` Z. 22–26, die Zahlen seien unbelegt, ist **nachweislich falsch** — `research/insights.md` Z. 45–49 führt beide mit Quelle (Postbank-Digitalstudie 2026). Diese Zeilen im README korrigieren. | **Assistent** | 1 Std. |
| **12** | **Attributionsfenster festlegen und nie wieder ändern**: 7 Tage Klick / 1 Tag Ansicht (Meta-Standard). Wenn du das später umstellst, sind deine Zahlen nicht mehr vergleichbar. | **Du** (ein Klick beim Setup) | 1 Min. |

**Nicht blockierend, aber vor Tag 1 zu entscheiden:** Loop und Alpine werben beide durchgängig mit 100 Tagen Rückgabe — das ist in dieser Nische das dominierende Kaufargument. Fokuwa hat die gesetzlichen 14 Tage. Du **kannst** freiwillig auf 30 Tage gehen; das ist eine Inhaber-Entscheidung mit Retourenrisiko, keine Copy-Frage. Wenn du es tust, gehört es in jede Anzeige.

---

## 2. Die Kampagne einrichten

### Vorab: eine Korrektur an unserer eigenen Doku

`creative-matrix.md` schreibt „Optimierung: Conversions (Kauf)". Das war unter der Annahme geschrieben, dass Purchase feuert. **Das gilt weiter — aber nur, wenn Blocker 3 erledigt ist.** Falls du ohne Purchase startest (nicht empfohlen), lies Abschnitt 7, Fall E.

Zur Ehrlichkeit gehört: Auch mit funktionierendem Purchase erreichst du bei 20 €/Tag maximal ~1 Kauf/Tag, also 5–7/Woche. Meta braucht ~50/Woche pro Anzeigengruppe. **„Lernphase begrenzt" wird dein Dauerzustand sein.** Laut Meta ist das ausdrücklich keine Strafe, sondern ein Hinweis. Steuere nicht dagegen an — jede Änderung startet die Lernphase neu.

### Schritt für Schritt

1. Gehe auf **[adsmanager.facebook.com](https://adsmanager.facebook.com)**, oben links das richtige Werbekonto wählen.
2. Grüner Button **„+ Erstellen"**.
3. Kampagnenziel: **„Umsatz"** (früher „Conversions"/„Verkäufe"). → **Weiter**.
   - *Meta hat die Oberfläche 2026 umgebaut; je nach Konto siehst du eine kombinierte Maske mit einzeln abschaltbaren KI-Schaltern statt der alten Wahl „Manuell vs. Advantage+". Schau nach, was bei dir erscheint — die genaue Optik konnten wir nicht belegen.*
4. **Kampagnenname:** `FW_Umsatz_2607`
5. **Kampagnenbudget (CBO/Advantage-Kampagnenbudget): EIN.** Tagesbudget **20,00 €**.
6. **A/B-Test: AUS.** Kampagnen-Ausgabenlimit: leer lassen.
7. → **Weiter** zur Anzeigengruppe.
8. **Name der Anzeigengruppe:** `FW-PT01_Breit-DE`
9. **Conversion-Ort:** *Website*. **Pixel:** `1250952237031910` auswählen.
10. **Conversion-Ereignis:** **Kauf**. (Nur falls Blocker 3 nicht erledigt: `Zahlungsinfo hinzugefügt` / InitiateCheckout — siehe Abschnitt 7 Fall E.)
11. **Attributionseinstellung** (kleiner Link unter dem Ereignis): **7 Tage Klick, 1 Tag Ansicht**. Antippen, bestätigen, nie wieder anfassen.
12. **Zielgruppe:**
    - Standort: **Deutschland** (Modus: „Personen, die hier wohnen").
    - Alter: **18–45**.
    - Geschlecht: alle.
    - Detailliertes Targeting: **leer lassen**. Keine Interessen.
    - **Advantage+ Zielgruppe: EIN.** Bei 20 €/Tag ist Breite ein Vorteil, nicht ein Risiko.
    - Sprachen: leer lassen.
13. **Platzierungen: Advantage+ Platzierungen (automatisch) EIN.** Nichts ausschließen. Reels und Stories sind die günstigsten Plätze, die willst du.
14. → **Weiter** zur Anzeige.
15. **Anzeigenname:** exakt der Dateiname des Creatives ohne Endung (Abschnitt 3). Das ist der ganze Sinn der Namenskonvention — im Meta-Bericht musst du auf einen Blick sehen, welcher **Angle** gewonnen hat.
16. **Identität:** Facebook-Seite Fokuwa auswählen, Instagram-Konto verknüpfen falls vorhanden.
17. **Anzeigenaufbau:** *Einzelbild oder Video*.
18. **Medien:** Auf **„Medien hinzufügen" → „Bild hinzufügen"**. Lade das **9:16** hoch. Dann pro Platzierung anpassen: für Feed die **4:5**-Datei, für Reels/Stories die **9:16**. (In der Bearbeitungsansicht: „Anpassen pro Platzierung".) 1:1 nur, wenn Meta explizit danach fragt.
19. **⚠️ Advantage+ Creative / Creative-Verbesserungen: ALLE AUSSCHALTEN.** Konkret: *Text-Verbesserungen*, *Bild-Erweiterung*, *Musik*, *3D-Animation*, *Überlagerungen*, *Katalog-Elemente*. Diese Funktionen erzeugen Textvarianten, die niemand freigegeben hat — bei uns ein direktes Risiko für Omnibus (erfundene Preisvorteile), Gehörschutz-Wording und Heilversprechen. Das ist unsere Schlussfolgerung, keine Meta-Empfehlung, aber sie ist bei diesen Hausregeln zwingend.
20. **Primärtext / Überschrift / Beschreibung:** aus Abschnitt 4 einfügen. **Maximal 2 Primärtext-Varianten je Anzeige**, nicht die erlaubten 5 — mehr wäre bei diesem Budget nicht lesbar.
21. **Website-URL:**
    `https://fokuwa.de/fokus-wuerfel.html`
22. **URL-Parameter** (Feld „URL-Parameter erstellen" ganz unten), einmal einfügen, gilt für alle Anzeigen:
    ```
    utm_source=meta&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_term={{adset.name}}&utm_content={{ad.name}}&utm_id={{campaign.id}}
    ```
23. **Call-to-Action:** „Mehr dazu". *Nicht* „Jetzt kaufen" — bei einer unbekannten Marke ohne Bewertungen ist die Kaufaufforderung im ersten Kontakt zu früh und drückt die CTR.
24. **Vorschau prüfen** (rechte Spalte, alle Platzierungen durchklicken). Achte auf: Wird der Hook im 9:16 vom Bedienelement überdeckt? Obere und untere 14 % sind unsicher. Ist der Text im Bild lesbar? Der Textblock nimmt ~40 % der Fläche ein — ob Meta deswegen drosselt, sieht man erst hier.
25. Anzeige 1 fertig → oben links auf **„+ Anzeige hinzufügen" → „Neue Anzeige"**, Schritte 15–24 für die nächste wiederholen. Alle 6 Anzeigen liegen in **derselben** Anzeigengruppe.
26. **Veröffentlichen.** Prüfung dauert meist 15 Min. bis 24 Std.
27. Nach Freigabe: **nichts mehr anfassen.** Kein Budget, keine Zielgruppe, kein Text, kein Creative — für 14 Tage. Jede dieser Änderungen setzt die Lernphase zurück.

### Was wir bewusst NICHT machen

- **Keine zweite Anzeigengruppe.** 20 € auf zwei Gruppen sind 10 € pro Gruppe. Lohnt erst ab ~50 €/Tag.
- **Kein Retargeting.** Lohnt ab ~1.000 Website-Besuchern/Monat.
- **Kein Lookalike.** Es gibt keine Kundenliste.
- **Kein „Warm-up-Protokoll".** Die kursierenden 14-Tage-Aufwärmpläne, „Trust Scores" für neue Konten und die „20/48-Regel" stammen aus einem einzelnen Blog und sind nirgends belegt. Sie würden dir wertvolle Testtage kosten.
- **Nur EIN Produkt.** Drei Produkte in einer Anzeigengruppe heißt drei verschiedene Ökonomien in einer Optimierung — hinterher kannst du keinem Produkt ein Ergebnis zuordnen.

### Warum FW-PT01 (Fokus-Würfel) das Startprodukt ist

| | Ziel-CPA | BE-ROAS | Wettbewerb DE | Bildmaterial |
|---|---|---|---|---|
| **FW-PT01 Würfel** | 19,15 € | 1,41 | dünn besetzt | 2 freigestellte Fotos ✅ |
| FW-LB02 Box klein | 23,98 € | 1,67 | **null** Wettbewerber gefunden | 1 Foto |
| FW-EP01 Ohrstöpsel | 14,42 € | 1,66 | Loop + Alpine, sehr hart | **kein brauchbares Foto** ❌ |
| FW-LB01 Box groß | siehe unten | ❌ | — | 1 Foto |

Der Würfel hat den besten BE-ROAS, brauchbares Bildmaterial und keine PSA-Falle. FW-LB02 hat zwar den größeren CPA-Spielraum, aber **null Wettbewerber in Deutschland** — das ist kein Freifeld, sondern ein Warnsignal: Kategorie-Aufklärung ist bei 600 €/Monat unbezahlbar. FW-EP01 tritt gegen Loop (~690 aktive Anzeigen in DE) an; das ist die teuerste Auktion, in die man mit 20 €/Tag einsteigen kann.

> **Zahlenkorrektur im Briefing:** Für FW-LB01 steht dort CPA 6,01 € / BE-ROAS 8,31. Diese Werte stammen aus der Rechnung mit dem **alten** VK 44,95 €. Beim Live-Preis 49,95 € und EK 35,85 € ist der DB **10,71 €** und der BE-ROAS **4,66**. Unbewerbbar bleibt LB01 so oder so — aber die Zahl gehört korrigiert, bevor sie in eine Auswertung wandert. Zwei unabhängige Gegenprüfer haben denselben Fehler gefunden.

---

## 3. Welche 6 Creatives starten

Namenskonvention ist die aus dem Briefing: `[SKU]_[Angle]_[HookNr]_[Format]_[Version]`. Die Dateien im Ordner folgen ihr bereits. `creative-matrix.md` Z. 166 und der Skill `fokuwa-ads` benutzen abweichende Schreibweisen — das sind **veraltete Doku-Zeilen, keine Alternativen**. Zwei Zeilen korrigieren, keine Datei umbenennen.

**Korrektur zur Recherche:** Die Behauptung, es gebe kein einziges 9:16-Creative, ist falsch — im Ordner liegen 6 Stück. Was fehlt, ist **Video** im 9:16, und das braucht Drehmaterial, das es noch nicht gibt. Statische 9:16 sind startfähig.

### Das Startset

| # | Datei (9:16 = Master) | Feed-Fassung | Angle | Status |
|---|---|---|---|---|
| 1 | `FW-PT01_A1_H11_9x16_v1.jpg` | `..._4x5_v1.jpg` | 1 — Absicht statt Elend | **neu bauen** |
| 2 | `FW-PT01_A2_H22_9x16_v1.jpg` | ✅ vorhanden | 2 — Scham entlasten | ✅ da |
| 3 | `FW-PT01_A3_H32_9x16_v1.jpg` | ✅ vorhanden | 3 — Gerät statt App | ✅ da |
| 4 | `FW-PT01_A4_H41_9x16_v1.jpg` | `..._4x5_v1.jpg` | 4 — Lernen/Studium | **neu bauen** |
| 5 | `FW-PT01_A5_H53_9x16_v1.jpg` | ✅ vorhanden | 5 — Bescheidenheit | ✅ da |
| 6 | `FW-PT01_A1_H12_9x16_v1.jpg` | `..._4x5_v1.jpg` | 1 — zweiter Hook desselben Angles | **neu bauen** |

**Prinzip: fünf verschiedene Angles genau einmal.** So misst Woche 1 den *Angle* und nicht die Umsetzung. Nr. 6 ist die einzige Ausnahme — ein zweiter Hook auf Angle 1, weil Angle 1 die einzige mit einer belegten Zahl ist und wir wissen wollen, ob die Zahl trägt oder nur der Angle.

Neu zu bauen (Hooks aus `creative-matrix.md`, Zahlen aus `research/insights.md` mit Postbank-Quelle):

- **H1.1** — „31 % der unter 40-Jährigen wollen weniger Handy. Die Frage ist nur: wie?"
- **H1.2** — „Fast 24 Stunden pro Woche am Handy. Das ist ein ganzer Tag deiner Woche."
- **H4.1** — „25 Minuten lernen, ohne einmal das Handy anzufassen."

Erzeugen mit `assets/bildbearbeitung/creative.sh`. Das Skript kennt bisher nur die Formate `45` und `11`; ein Zweig `916` (1080 × 1920) ist Minutenarbeit — die vorhandenen 9:16-Dateien wurden offenbar anders erzeugt, das gehört vereinheitlicht.

### ⚠️ Der Einwand, dem du folgen solltest, wenn du schneller lesen willst

20 €/Tag auf 6 Creatives sind **~3,30 € pro Creative pro Tag**. Bis ein Creative 1,5× Ziel-CPA (≈ 29 €) ausgegeben hat, vergehen rechnerisch **9 Tage** — und Meta verteilt nicht gleichmäßig, sondern konzentriert früh. Realistisch bekommen **2 Creatives echtes Budget, 3–4 sterben ungetestet.**

Zwei Auswege, du musst dich für einen entscheiden:

- **Variante A (empfohlen, wenn du schnell lernen willst):** nur die Creatives **1, 2, 3, 4** starten. ~5 € pro Creative pro Tag, Entscheidungen nach ~6 Tagen statt 9. 5 und 6 kommen in Woche 3 nach.
- **Variante B (alle 6, wie oben):** dann **darfst du in Woche 1–2 nicht nach CPA killen**, sondern nur nach Hook-Rate und CTR (Abschnitt 5). Sonst tötest du Creatives auf Basis von Rauschen.

### Bewusst nicht im Set

- **Die 3 FW-LB01-Dateien** (`FW-LB01_A2_H21_*`, `FW-LB01_A3_H31_*`). Verschiebe sie in `ads/meta/creatives/_nicht-bewerbbar/`. Nicht löschen — beim Lieferantenwechsel (EK 20–24 € statt 35,85 €) werden sie wieder gültig. Verschieben, damit nicht versehentlich eine im Ad-Set landet.
- **`FW-LB02_A2_H23_*`.** LB02 ist bewerbbar, aber wir starten mit einem Produkt. Nebenbei: Der Hook-Text weicht ab — README nennt „Du siehst dein Handy die ganze Zeit.", Matrix-Hook 2.3 lautet anders. Vor einem späteren Einsatz klären, welcher Text tatsächlich im Bild steht. Niemand hat die JPGs bisher geöffnet.
- **FW-EP01.** Kein brauchbares Foto, Produktidentität ungeklärt (womöglich Elektronik → WEEE). Nicht einplanen.

### ⚠️ Meta-Ablehnungsrisiko bei Angle 2

Metas Richtlinie zu **persönlichen Eigenschaften** verbietet Formulierungen, die dem Betrachter einen Zustand unterstellen. „Nicht weil **dir** Disziplin fehlt" und „**Du** siehst dein Handy die ganze Zeit" liegen genau auf dieser Linie. Das ist gleichzeitig unser größtes Ablehnungsrisiko und der Grund, warum Angle 1 (Kaufabsicht statt Elend) im Set vorn steht. Falls Creative 2 abgelehnt wird: nicht diskutieren, ersetzen durch H2.2 („Willenskraft hat schlechte Tage. Ein Timer nicht.") — das formuliert allgemein statt zuschreibend.

---

## 4. Anzeigentexte

**Regeln, die in jedem Text gelten:** Kernaussage in den **ersten 125 Zeichen** (danach schneidet Meta mobil mit „Mehr anzeigen" ab). Überschrift möglichst unter 40 Zeichen. Keine erfundenen Bewertungen, keine Verknappung, keine Streichpreise, keine Heilversprechen, kein „du kannst nicht". Preis nennen — bei § 19 UStG ist der VK der Endpreis, kein „inkl. MwSt."-Zusatz.

---

### Anzeige 1 — `FW-PT01_A1_H11_9x16_v1`

**Primärtext A**
> 31 % der 18- bis 39-Jährigen in Deutschland wollen ihr Handy in den nächsten zwölf Monaten weniger nutzen. Die Frage ist nicht, ob man will — sondern womit.
>
> Der Fokuwa Fokus-Würfel ist ein Timer, den du umdrehst statt entsperrst. Vier Seiten, vier Zeitblöcke. Kein Konto, keine App, kein Abo.
>
> 26,95 €. Versand aus Deutschland, 14 Tage Widerrufsrecht.
>
> *(Zahl: Postbank Digitalstudie 2026)*

**Primärtext B**
> Weniger Handy wollen viele. Der Punkt ist, dass Wollen allein nicht reicht, wenn das Gerät griffbereit liegt.
>
> Ein Würfel, den du umdrehst, um 25 Minuten zu starten. Er kann dir nichts anbieten — kein Feed, kein Store, keine Benachrichtigung.
>
> 26,95 €.

**Überschrift:** Ein Timer statt einer App
**Beschreibung:** Fokus-Würfel · 26,95 € · 14 Tage Widerrufsrecht

---

### Anzeige 2 — `FW-PT01_A2_H22_9x16_v1`

**Primärtext A**
> Willenskraft hat schlechte Tage. Ein Timer nicht.
>
> Der Fokuwa Fokus-Würfel läuft 25, 15, 10 oder 5 Minuten — je nachdem, welche Seite oben liegt. Umdrehen genügt. Kein Entsperren, kein Öffnen, keine Gelegenheit, hängen zu bleiben.
>
> 26,95 €. Kein Abo, keine App, kein Konto.

**Primärtext B**
> Der Grund, warum eine Fokus-App selten hält, ist banal: Sie läuft auf dem Gerät, vor dem sie schützen soll.
>
> Der Fokus-Würfel läuft daneben. 26,95 €.

**Überschrift:** Umdrehen. Läuft.
**Beschreibung:** Fokus-Würfel · 26,95 € · Versand 3–5 Werktage

---

### Anzeige 3 — `FW-PT01_A3_H32_9x16_v1`

**Primärtext A**
> Ein Timer, den du umdrehst statt entsperrst.
>
> Vier Seiten: 5, 10, 15, 25 Minuten. Der Würfel liegt auf dem Tisch und zeigt, wie lange noch. Er hat keinen Store, keinen Feed, keine Push-Nachricht. Er kann dir nichts anbieten.
>
> Fokuwa Fokus-Würfel, 26,95 €.

**Primärtext B**
> Jede Fokus-App hat dasselbe Problem: Um sie zu starten, musst du das Handy entsperren. Und dann bist du schon drin.
>
> Ein Würfel hat dieses Problem nicht. 26,95 €.

**Überschrift:** Kein Store. Kein Feed. Ein Würfel.
**Beschreibung:** Fokuwa · Fokus-Würfel · 26,95 €

---

### Anzeige 4 — `FW-PT01_A4_H41_9x16_v1`

**Primärtext A**
> 25 Minuten lernen, ohne einmal das Handy anzufassen.
>
> Das ist der ganze Anspruch. Der Würfel liegt daneben und zählt runter — auch dann, wenn du zwischendurch auf die Uhr schauen willst. Denn genau der Blick zur Uhr wird sonst zum Blick in den Feed.
>
> Fokuwa Fokus-Würfel, 26,95 €.

**Primärtext B**
> Du legst das Handy hin, um 25 Minuten zu arbeiten. 40 Minuten später hast du es wieder in der Hand — meistens, weil du auf die Uhr sehen wolltest.
>
> Ein Timer, der auf dem Tisch liegt, löst genau diesen einen Schritt. 26,95 €.

**Überschrift:** 25 Minuten am Stück
**Beschreibung:** Fokus-Würfel · 26,95 € · aus Deutschland versendet

---

### Anzeige 5 — `FW-PT01_A5_H53_9x16_v1`

**Primärtext A**
> Kein Abo. Keine App. Kein Konto. Ein Ding, das eine Sache kann.
>
> Der Fokuwa Fokus-Würfel ersetzt keine Selbstdisziplin. Er kauft dir eine Sekunde Bedenkzeit — die Sekunde zwischen „ich lege das Handy weg" und „ich habe es doch wieder in der Hand".
>
> 26,95 €. Mehr verspricht er nicht.

**Primärtext B**
> Wir sind eine neue Marke und haben noch keine Bewertungen. Deshalb hier nur die Fakten: Ein Würfel-Timer mit vier Zeitstufen, 26,95 €, Versand aus Deutschland, 14 Tage Widerrufsrecht.
>
> Was er nicht tut: dich konzentrierter machen. Was er tut: die Uhrzeit zeigen, ohne dass du dein Handy anfasst.

**Überschrift:** Er löst nicht alles. Nur eine Sache.
**Beschreibung:** Fokuwa Fokus-Würfel · 26,95 €

---

### Anzeige 6 — `FW-PT01_A1_H12_9x16_v1`

**Primärtext A**
> Fast 24 Stunden pro Woche am Smartphone. Das ist ein ganzer Tag deiner Woche.
>
> Die Zahl ist übrigens gesunken, nicht gestiegen — die Handynutzung in Deutschland ging 2026 erstmals zurück. Viele arbeiten also schon dran. Der Fokus-Würfel ist ein Werkzeug dafür: ein Timer, den du umdrehst statt entsperrst.
>
> 26,95 €. *(Postbank Digitalstudie 2026)*

**Primärtext B**
> 23,9 Stunden pro Woche am Smartphone — im Schnitt, Deutschland 2026. Ein Tag pro Woche.
>
> Wenn du davon zwei Stunden zurückholen willst: Der Fokuwa Fokus-Würfel läuft neben dem Handy, nicht darauf. 26,95 €.

**Überschrift:** Ein Tag deiner Woche
**Beschreibung:** Fokus-Würfel · 26,95 € · 14 Tage Widerrufsrecht

---

**Wenn du die Rückgabefrist freiwillig auf 30 Tage anhebst:** ersetze in allen Beschreibungen „14 Tage Widerrufsrecht" durch „30 Tage Rückgabe". Das ist das Argument, das Loop und Alpine für unverzichtbar halten — aber nur schreiben, wenn es im Shop auch so hinterlegt ist.

---

## 5. Die ersten 14 Tage

**Die wichtigste Regel: In Tag 1–14 wird am Setup nichts geändert.** Kein Budget, keine Zielgruppe, kein Text. Jede Änderung startet die Lernphase neu und macht die ersten Tage wertlos.

Richte dir vorher eine **Meta-Spaltenansicht** ein: *Spalten → Anpassen* → Ausgaben, Impressionen, **3-Sekunden-Videoaufrufe** (bei Statics: Impressionen), **CTR (Link)**, **CPC (Link)**, Inhalte angesehen, Warenkorb, Kaufvorgang eingeleitet, Käufe, CPA. Aufschlüsseln nach **Anzeigenname**.

Und führe eine eigene Tabelle: **Käufe laut Shopify pro Tag.** Das ist die einzige harte Wahrheit. Meta ist der Wegweiser, welche Anzeige es war — nicht die Buchhaltung.

| Tag | Was du anschaust | Was du tust |
|---|---|---|
| **1** | Nur: Läuft die Auslieferung? Wurde etwas abgelehnt? Gibt Shopify Bestellungen aus, wenn getestet? | Nichts ändern. Bei Ablehnung: Abschnitt 7, Fall A. |
| **2** | Ausgaben gleichmäßig? Kommt überhaupt Traffic auf `fokus-wuerfel.html`? | Nichts ändern. Wenn 0 Impressionen: Fall B. |
| **3** | Erste Hook-Rate/CTR je Anzeige. Feuern in Meta **ViewContent** und **AddToCart**? | Nichts ändern. Wenn Pixel stumm: **Kampagne pausieren**, Fall C. |
| **4** | CTR (Link) je Anzeige. Wie viele Anzeigen bekommen überhaupt Budget? | Notieren. Meta wird 2–3 bevorzugen — das ist normal. |
| **5** | Erster echter Vergleich: CTR + Kosten pro Inhalt-angesehen. | Noch nichts killen. |
| **7** | **Erste Entscheidung.** Kill-Regel Stufe 1 (unten). Shopify-Bestellungen der Woche zählen. | Höchstens 1 Creative pausieren, mehr nicht. |
| **8–10** | Läuft das Restfeld ruhiger? Steigt die Zahl der Warenkörbe? | Nichts ändern. |
| **11** | Verhältnis Warenkorb → Kaufvorgang → Kauf. Wo bricht es ab? | Wenn viele Warenkörbe, aber keine Käufe: Problem ist der Checkout, nicht die Anzeige. |
| **14** | **Zwischenbilanz.** Ausgaben ~280 €. Kill-Regel Stufe 2. Erst ab hier ist CPA halbwegs lesbar. | Verlierer aus, Gewinner weiterlaufen lassen. Budget noch nicht anfassen. |

### Worauf in Woche 1–2 tatsächlich entschieden wird

Bei 0–1 Kauf pro Tag ist der CPA je Creative **wochenlang statistisches Rauschen**. Deshalb die Reihenfolge:

1. **Hook-Rate** (3-Sek.-Views ÷ Impressionen) — Ziel > 25 %
2. **CTR (Link)** — Ziel > 1,0 %
3. **Kosten pro Klick (Link)** — Orientierung < 1,00 €
4. **Kosten pro „Inhalt angesehen"** — Orientierung < 2,50 €
5. **CPA** — erst ab Tag 14 überhaupt anschauen, erst ab Tag 21 grob interpretierbar

> **Ehrlich gesagt:** Für die Zielwerte unter 1.–4. gibt es keine deutschen Kategorie-Benchmarks, die wir belegen könnten. Das sind Orientierungswerte, keine Wahrheiten. Nach 14 Tagen hast du deine **eigenen** Werte — ab dann vergleichst du die Creatives untereinander, nicht gegen eine externe Zahl. Das ist ohnehin die bessere Messlatte.

---

## 6. Kill- und Scale-Regeln

Mit den echten Zahlen von FW-PT01: **VK 26,95 € · EK 5,79 € · DB = Ziel-CPA 19,15 € · BE-ROAS 1,41.**

Zur Klarheit: **19,15 € ist der Break-even-CPA, nicht der Zielwert.** Bei 19,15 € verdienst du null. Der eigentliche Zielkorridor liegt bei **12–15 € CPA**. Erwarte im ersten Monat trotzdem eher 30–45 € — das ist bei einem neuen Konto ohne Signal der Normalfall.

### Kill-Regeln (Einzel-Creative)

| Stufe | Wann | Kriterium | Aktion |
|---|---|---|---|
| **1** | Tag 7 | Hook-Rate < 15 % **und** CTR (Link) < 0,6 % bei mindestens 3.000 Impressionen | Anzeige **pausieren**. Nicht löschen. |
| **2** | Tag 14 | CTR (Link) < 0,8 % **oder** Kosten pro „Inhalt angesehen" > 4,00 € | Anzeige pausieren. |
| **3** | ab Tag 21 | CPA > **38,30 €** (= 2× Ziel-CPA) bei ≥ 1 Kauf, **oder** > 60 € Spend ohne einen einzigen Kauf | Anzeige pausieren. |

**Nie mehr als 1 Creative pro Woche killen.** Jede Pausierung ist eine Änderung an der Anzeigengruppe. Und: killst du zu viele, bleibt nichts übrig, was Budget aufnehmen kann.

### Scale-Regeln

| Bedingung | Aktion |
|---|---|
| CPA **an 3 aufeinanderfolgenden Tagen unter 19,15 €**, bei mindestens 3 Käufen laut **Shopify** | Tagesbudget **+20 %** (20 € → 24 €). Danach 72 Std. nichts anfassen. |
| Nochmals 3 Tage unter Ziel | wieder +20 % (24 € → 28,80 €). |
| CPA über 19,15 €, aber unter 25 € | Budget halten, nichts tun. Nicht senken — Senken startet die Lernphase auch neu. |
| Ein Creative trägt > 60 % der Käufe | Von diesem Creative eine **v2** bauen (gleicher Angle, anderer Hook derselben Angle-Gruppe) und als 7. Anzeige dazu. Erst dann. |

**Nie mehr als eine Budgetänderung pro 72 Stunden.** Nie mehr als +20 % auf einmal.

### Harter Stop-Loss (Kampagnenebene)

> **Nach 4 Wochen bzw. rund 560 € Ausgaben: Wenn kein einziges Creative eine Hook-Rate über 25 % UND einen CPA unter 38,30 € erreicht hat — Kampagne aus. Nicht nachlegen.**

Dann liegt das Problem nicht am Budget, sondern am Angebot, am Preis oder an der Produktseite. Mehr Geld macht das schlimmer, nicht besser. Nächster Schritt in dem Fall: eigene Produktfotos, echte Bewertungen sammeln, organischen Content testen — dann neu ansetzen.

### Ausstieg nach oben

Sobald du **15–25 Käufe insgesamt** gesammelt hast: **neue Kampagne** auf Purchase aufsetzen und die alte auslaufen lassen. Das Optimierungsereignis in der **laufenden** Anzeigengruppe umzustellen ist ein „significant edit" und setzt die Lernphase komplett zurück.

---

## 7. Was schiefgehen kann

### Fall A — Anzeige wird abgelehnt
**Wahrscheinlichster Grund:** persönliche Eigenschaften. Betroffen sind Angle-2-Texte („Nicht weil **dir** Disziplin fehlt", „**Du** siehst dein Handy die ganze Zeit").
**Reaktion:** Nicht Einspruch einlegen, sondern umformulieren: aus der Du-Zuschreibung eine allgemeine Aussage machen („Willenskraft hat schlechte Tage" statt „Dir fehlt Disziplin"). Erneut einreichen. Bei zweiter Ablehnung: das Creative fällt raus, Konto-Qualität ist wichtiger als ein einzelner Hook.

### Fall B — Kaum oder keine Auslieferung
**Grund meist:** Zu viel Text im Bild (unser Textblock nimmt ~40 % der Fläche), oder das Budget verteilt sich auf zu viele Anzeigen.
**Reaktion:** Warte 48 Std. — Meta braucht am Anfang Zeit. Danach: die 2 schwächsten Anzeigen pausieren, damit sich das Budget bündelt. Falls sich nichts bewegt: kürzere Hooks, Textblock verkleinern, Creatives neu erzeugen.

### Fall C — Pixel feuert nicht oder falsch
**Erkennungszeichen:** Meta zeigt Klicks, aber 0 „Inhalt angesehen".
**Reaktion:** **Kampagne sofort pausieren.** Jeder Tag mit kaputtem Pixel ist verbranntes Geld UND vergiftetes Signal. Ursachen der Reihe nach prüfen: Consent-Banner (der Pixel lädt bewusst erst nach „Einverstanden" — wenn viele ablehnen, siehst du systematisch weniger), Adblocker, `content_ids` fehlen, Domain nicht verifiziert.
**Wichtig zu wissen:** Selbst wenn alles korrekt ist, siehst du im Pixel geschätzt nur **60–75 %** dessen, was wirklich passiert (Consent-Ablehnung + Adblocker). Das ist eine Erfahrungsschätzung, keine geprüfte Zahl — deine echte Quote kannst du nach ~1.000 Sitzungen aus dem Verhältnis Meta-PageView zu Shopify-Sitzungen ablesen.

### Fall D — Traffic kommt, Warenkörbe kommen, Käufe nicht
Dann ist nicht die Anzeige das Problem, sondern der Checkout. Prüfe in dieser Reihenfolge: Ist eine Zahlungsart wirklich aktiv? Bricht der Sprung auf `w1yc0q-6q.myshopify.com` das Vertrauen (fremde Domain in der Adresszeile)? Sind Versandkosten und Lieferzeit vor dem Checkout sichtbar? Ist die Lieferzeit ehrlich und trotzdem akzeptabel?
**Nicht** mit mehr Budget dagegenhalten.

### Fall E — Du startest ohne Purchase-Ereignis
Dann optimiere auf **InitiateCheckout** („Zahlungsinfos hinzugefügt"), nicht auf AddToCart. Begründung: näher am Geld, geringeres Risiko, Meta eine Zielgruppe von Warenkorb-Sammlern anzutrainieren.
**Ehrlich dazu:** Das löst das Lernphasen-Problem **nicht** — bei 20 €/Tag sind das grob 15–25 IC/Woche, ebenfalls weit unter 50. Der Proxy verschiebt das Problem nur.
**Konsequenz:** Meta meldet dir dann IC-CPA, nicht Kauf-CPA. Führe ab Tag 1 eine eigene Spalte „Käufe laut Shopify" und rechne den Faktor IC→Kauf selbst aus. **Solange dieser Faktor auf weniger als 30 Vorgängen beruht, ist er Rauschen** — triff bis dahin keine Kill-Entscheidung allein auf Metas CPA.
**Und:** Nach 15–25 Käufen eine **neue** Kampagne auf Purchase, nicht die laufende umstellen.

### Fall F — Produkt geht aus dem Lager
Beim Lieferanten stand „nur 4 übrig". Wenn die Kampagne läuft und die Ware fehlt, hast du Bestellungen, die du nicht liefern kannst — das ist teurer als jeder verlorene Testtag.
**Reaktion:** Kampagne pausieren (nicht löschen), Alternativ-Seller aktivieren, dann weiter. Lager **wöchentlich** prüfen, nicht nur vor dem Launch.

### Fall G — Lieferzeit reißt das Versprechen
Bei Bestellungen aus China sind 8–14 Tage knapp. Kommt die erste Beschwerde, ist es zu spät.
**Reaktion:** Lieferzeit im Shop und in der Anzeige lieber konservativ angeben, als sie zu reißen. Ehrliche Lieferzeit kostet Conversion, gerissene Lieferzeit kostet Rückbuchungen und Kontoqualität.

### Fall H — Du fasst die Kampagne ständig an
Der häufigste Fehler bei Erstschaltern. Jede Änderung an Ereignis, Zielgruppe, Budget oder Creative setzt die Lernphase zurück. Bei 20 €/Tag kannst du dir zwei bis drei Neustarts im Monat leisten, nicht mehr.
**Reaktion:** Schreib dir die Termine aus Abschnitt 5 in den Kalender und schau **nur dann** rein.

---

## 8. Was wir NICHT wissen

Diese Punkte sind ungeprüft oder unbelegt. Sie stehen hier, damit niemand später so tut, als wären sie Fakten.

**Zu Meta selbst**
- Die **50 Conversions/Woche**-Schwelle stammt aus Suchergebnis-Snippets, die Meta zitieren. Die Originalseiten (`facebook.com/business/help/112167992830700` und `/269269737396981`) ließen sich nicht abrufen. Die Regel ist seit Jahren stabil und wird einhellig so wiedergegeben — am Original verifiziert ist sie nicht.
- Die **Kampagnenoberfläche 2026**: Ob Meta „Manuell" und „Advantage+" zusammengelegt hat und ob das im Februar 2026 passierte, steht nur in Agenturblogs, nicht in Meta-Doku. **Schau beim Setup nach, was bei dir tatsächlich erscheint.** Zwei Minuten Nachsehen ersetzen die ganze Recherche.
- Das oft zitierte **Mindestbudget von 150–200 USD/Tag für Advantage+** hat keine Meta-Quelle. Wir starten trotzdem strukturiert-manuell — aber aus einem anderen Grund: Creative-Verbesserungen sind bei unseren Compliance-Regeln nicht nutzbar, und wir wollen die Creative-Zuordnung sauber lesen können.
- **Warm-up-Protokolle, „Trust Score", die 20/48-Regel, 5× Liquiditätspuffer, 90 Tage Erholung** — alles aus einem einzigen Blog (philippinischer Markt, Beträge in Peso). Meta veröffentlicht keinen „Trust Score". Wir befolgen davon nichts.
- **DSGVO-/DMA-Auswirkungen auf Advantage+-Zielgruppen in der EU 2026**: dazu wurde nichts Belastbares gefunden. Das kann die Signalqualität in DE spürbar von US-Benchmarks abweichen lassen.
- **Keine deutschen CPM-/CTR-Benchmarks für diese Kategorie.** Ohne die ist kein CPA-Ziel extern prüfbar.

**Zum Wettbewerb**
- Der ZONE-Fund („9,5 Monate unverändert geschaltet") ist **schwächer, als er klingt**: Fünf Bibliotheks-IDs sind fünf Anzeigen, nicht eine dauerhaft laufende. Der Text ist englisch, im DE-Filter erscheinen auch pan-EU-Kampagnen. ZONE kostet ab ~56 $, ist Kickstarter-finanziert und hat einen iF Design Award — eine Designmarke im doppelten Preissegment. **Der Schluss „ruhiger Produktton trägt" gilt für eine Marke mit Award und Reviews, nicht automatisch für ein Konto ohne jedes Signal.**
- **Kein einziges Wettbewerber-Video wurde abgespielt.** Alle Aussagen stammen aus Anzeigentext und Thumbnail. Der 3-Sekunden-Hook liegt bei diesen Anzeigen im Video — und den kennen wir nicht.
- **Keine einzige Wettbewerber-Landingpage geöffnet.** Wir kennen weder deren Preise noch Bundles noch Versandschwellen. Bei einem AOV von 26,95 € entscheidet Bundle/Versandschwelle mehr über den BE-ROAS als jeder Hook.
- „**In Deutschland bewirbt niemand Handy-Lockboxen**" ist über drei Suchbegriffe nicht belegbar — die Bibliothek sucht Text und Werbetreibende, keine Produktkategorien. Und selbst wenn: eine leere Kategorie ist ein Warnsignal, keine Lücke.
- Nicht gesucht wurde in der Meta-Bibliothek nach: „Pomodoro", „Fokus Würfel", „Digital Detox", „Handysucht", „Konzentration beim Lernen". Das sind genau die Begriffe, die für FW-PT01 relevant wären.
- Der TikTok-Befund („keine Treffer") ist **kein Datenpunkt** — der Top-Ads-Index ist kuratiert und enthält nur reichweitenstarke Markenkampagnen.

**Zum Tracking**
- **Niemand hat ein einziges Ereignis wirklich feuern sehen.** Die gesamte Tracking-Analyse ist Codelektüre. Blocker 6 (Testkauf) ist deshalb nicht optional.
- Der Anteil der Besucher, der durch Consent-Pflicht und Adblocker aus der Messung fällt (angesetzt 20–40 % + 10–25 %), ist eine Erfahrungsschätzung ohne eigene Daten.
- Die Funnel-Quoten (IC→Kauf ~30–50 %, AddToCart→Kauf ~10–25 %) sind Branchen-Daumenwerte. Für einen neuen Shop ohne Bewertungen können sie deutlich schlechter liegen. **Nach 30 Tagen durch eigene Zahlen ersetzen.**
- Ob Shopify UTM-Parameter über die `/cart/clear`-Kette bis in die Bestellung durchreicht, ist **nicht getestet** — das ist eine Papierkonstruktion.
- Ob die Domain `fokuwa.de` in Meta verifiziert ist und ob Aggregated Event Measurement konfiguriert ist, konnte aus den Dateien nicht festgestellt werden.

**Zu den Creatives**
- **Die 9 JPGs wurden nie visuell geöffnet.** Bildqualität, Textumbruch, Freistellungskanten sind unverifiziert. Der Hook-Widerspruch bei `FW-LB02_A2_H23` ist deshalb möglicherweise nur ein README-Fehler.
- Ob die 31-%-Zahl in Metas Anzeigenprüfung durchgeht, ist offen. Die Zahl selbst ist belegt (Postbank-Digitalstudie 2026, Mai 2026, 3.050 Befragte) — ihre werbliche Zulässigkeit ist eine andere Frage.
- Ob der Textanteil von ~40 % der Bildfläche die Auslieferung drosselt, zeigt erst die Vorschau im Werbeanzeigenmanager.

**Zu unseren eigenen Zahlen**
- **FW-LB01 ist im Briefing falsch angegeben**: CPA 6,01 € / BE-ROAS 8,31 stammt aus der Rechnung mit VK 44,95 €. Korrekt bei VK 49,95 € und EK 35,85 €: **DB 10,71 €, BE-ROAS 4,66.** Unbewerbbar bleibt es, aber die Zahl gehört korrigiert.
- Der „EK ~20 € beim eigenen Lieferanten" ist eine Gedächtnisangabe, nicht schriftlich bestätigt. Ryans dokumentierte Quote lautet 24,12 €.
- **Der Retouren-Puffer (3 % vom VK)** in allen DB-Rechnungen ist eine Annahme. Nach ~50 Bestellungen durch den Ist-Wert ersetzen — er verschiebt jeden Ziel-CPA.

**Was du zusätzlich einrichten solltest, weil dir die Daten fehlen**
Bei 5–7 Käufen pro Woche ist Metas Modellierung unzuverlässig. Bau dir eine **Ersatz-Wahrheit**: ein Pflichtfeld oder eine Nachkauf-Frage „Wie hast du uns gefunden?" plus einen wöchentlichen Abgleich *Shopify-Bestellungen gegen Meta-gemeldete Käufe*. Das ist bei dieser Größenordnung belastbarer als alles, was der Werbeanzeigenmanager dir anzeigt.

---

## ⚠️ Nachtrag 20.07.2026 — zwei Korrekturen am Runbook oben

### Blocker 9 („Lagerbestand neu prüfen") ist gestrichen

**User-Entscheid 20.07.: Alle vier Produkte wechseln vor dem Launch zum eigenen Lieferanten
(Ryans Team, „Fulfill @ Nova"). AliExpress war nur die Übergangslösung, um überhaupt mit
echten Zahlen rechnen zu können.**

Damit sind gegenstandslos:
- „FW-LB02 nur 3 Stück", „FW-PT01 nur 4 übrig" — AliExpress-Lagerstände
- Die Suche nach Alternativ-Sellern
- Sämtliche Seller-Bewertungen und Sale-Timer in `plan/unit-economics.md`

Auch der Absatz weiter oben, der vor Ausverkauf mitten in der Lernphase warnt, betrifft
diesen Fall nicht mehr. **Der Punkt bleibt trotzdem in abgewandelter Form gültig:** Vor dem
ersten Werbe-Euro muss geklärt sein, wie schnell Ryans Team liefert und ob es bei mehreren
Bestellungen pro Tag mitkommt. Saras Angabe: 2–3 Tage zum Lager, 7–12 Tage zum Kunden.

### Die Empfehlung „FW-LB01 nicht bewerben" steht auf wackligem Grund

Sie stammt aus dem AliExpress-Einkaufspreis von 35,85 € → Break-even-ROAS **8,31** →
unbewerbbar. Mit Ryans dokumentierter Quote von **24,12 €** fällt der Break-even-ROAS auf
**2,53** — damit ist die große Box normal bewerbbar.

**Sobald Ryans Angebot für alle vier Produkte vorliegt, ist die Produktauswahl für die
Kampagne neu zu entscheiden.** Es kann gut sein, dass die große Box dann nicht mehr das
Sorgenkind ist, sondern wegen des höchsten Deckungsbeitrags je Verkauf das beste
Ads-Produkt. Bis dahin bleibt die Startaufstellung wie oben beschrieben.

**Neu zu rechnen, sobald die Preise da sind:** alle vier Deckungsbeiträge, alle vier
Break-even-ROAS, Ziel-CPA je Produkt, und daraus die Reihenfolge der Ads-Kandidaten.
Betroffen: `plan/unit-economics.md`, `plan/kpi-dashboard.md`, dieses Runbook.
