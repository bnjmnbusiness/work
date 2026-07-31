C:/Users/Burpe/Desktop/Arbeit/07_Dropshipping/Fokuwa/tracking/README.md ist der Ort, an den die UTM-Konvention gehört — dort steht aktuell nur ein Platzhalter.

# Messbereitschaft Fokuwa — Prüfbericht

**Kurzurteil: Nein, die Messung ist noch nicht werbebereit.** Die Einwilligungsmechanik ist sauber gebaut, aber die Ereignisse sind unterparametrisiert, das Kauf-Ereignis fehlt vollständig, und es gibt keinerlei Kampagnen-Zuordnung. In diesem Zustand würdest du 600 € ausgeben und hinterher nicht sagen können, welche der fünf bis sechs Creatives die Käufe gebracht hat.

---

## 1. Was wirklich feuert — Ist-Zustand

Geprüfte Dateien: `web/consent.js`, `web/cart.js`, `web/app.js`, plus grep über alle 12 HTML-Seiten in `web/`.

| Ereignis | Wo im Code | Auslöser | Übergebene Parameter |
|---|---|---|---|
| PageView | `consent.js:82` | direkt nach `fbq('init')`, also unmittelbar nach Einwilligung | keine |
| ViewContent | `consent.js:106-109` | beim Laden, nur wenn `[data-kauf]` im Dokument existiert | `content_name` (Text aus `.art`), `currency:'EUR'` |
| AddToCart | `cart.js:135` | in `hinzufuegen()`, erst nach erfolgreichem Ablegen | `content_name` (SKU), `value`, `currency` |
| InitiateCheckout | `cart.js:172` | in `zurKasse()`, direkt vor der Weiterleitung | `value`, `currency`, `num_items` |
| **Purchase** | **existiert nicht** | — | — |

`app.js` feuert nichts mehr. Der Kommentar in `app.js:40-44` dokumentiert, dass das Kauf-Tracking bewusst nach `cart.js` gewandert ist, weil dort vorher auf **jeder** Produktseite pauschal `FW-PT01` gemeldet wurde. Diese Korrektur ist richtig und erledigt.

**Reichweite der Ereignisse:** `data-kauf` kommt vor in `fokus-wuerfel.html` (4×), `ohrstoepsel.html` (3×), `timer-box-gross.html` (3×), `timer-box-klein.html` (4×). In `index.html` und `challenge.html` null Treffer — dort feuert korrekterweise nur PageView.

**Was gut gelöst ist und so bleiben soll:**

- `window.fokuwaTrack` wird ausschließlich innerhalb von `laden()` definiert (`consent.js:99`). Vor der Einwilligung existiert die Funktion nicht, und `cart.js:150-154` prüft das mit `typeof`. Es gibt damit keinen Pfad, auf dem vor der Zustimmung etwas an Meta geht.
- AddToCart feuert erst nach der Prüfung `if (lesen().length)` (`cart.js:133`). Ohne diese Zeile würde Meta auf Warenkorb-Ereignisse optimieren, die nie stattgefunden haben — etwa wenn der Browser localStorage verbietet. Das ist ein Detail, das viele Shops falsch haben.
- Der Widerruf löscht `_fbp` und `_fbc` und lädt neu (`consent.js:158-163`), statt den Pixel nur formal abzuschalten.
- `datenschutz.html:80-93` beschreibt den Meta-Pixel bereits vollständig und korrekt: Pixel-ID, beide Cookies, 90 Tage Laufzeit, gemeinsame Verantwortlichkeit nach Art. 26 DSGVO, US-Transfer über das Data Privacy Framework, Rechtsgrundlage Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG. Die in `consent.js:11-19` vorgeschriebene Reihenfolge — erst Datenschutztext, dann Pixel scharf — wurde eingehalten. Hier besteht **kein** Rechtsrisiko.

---

## 2. Fehlende Parameter

Das ist der konkreteste Mangel.

**`content_ids` fehlt überall.** Ohne dieses Feld kann Meta kein Produkt identifizieren. Folge: kein Produktkatalog anbindbar, kein dynamisches Retargeting („zeig genau den Würfel nochmal, den er angesehen hat"), keine Produkt-Aufschlüsselung im Bericht. Für einen Vier-Produkt-Shop ist Letzteres besonders bitter, weil du genau wissen willst, ob die Ohrstöpsel oder der Würfel das Budget verdienen.

**`content_type` fehlt überall.** Gehört zwingend zu `content_ids` dazu, Wert `'product'`.

**`value` fehlt bei ViewContent** (`consent.js:108` schickt nur `currency`). Eine Währung ohne Betrag ist ein leeres Feld. Für ein späteres Value-basiertes Retargeting-Publikum ist ViewContent ohne Wert nutzlos.

**`num_items` fehlt bei AddToCart.** Bei InitiateCheckout ist es vorhanden (`cart.js:172`) — inkonsistent.

**`content_name` ist inkonsistent belegt.** ViewContent schickt den Text aus `.art`, also etwa `Fokus-Würfel · FW-PT01` (`consent.js:107`, Beleg für das Format: `fokus-wuerfel.html:49`). AddToCart schickt `p.sku`, also `FW-PT01` (`cart.js:135`). Dasselbe Produkt trägt in zwei Ereignissen zwei verschiedene Namen. In der Meta-Aufschlüsselung erscheinen sie als zwei Dinge, und der Funnel ViewContent → AddToCart lässt sich je Produkt nicht bilden.

**Keine `eventID`.** Ohne sie ist eine spätere Deduplizierung zwischen Browser-Pixel und Conversions API nicht möglich — jedes Ereignis würde doppelt gezählt. Solange keine CAPI läuft, ist das folgenlos; sobald Punkt 1 der Empfehlungen umgesetzt ist, wird es relevant.

---

## 3. Das fehlende Purchase-Ereignis — was das praktisch bedeutet

Das Problem ist doppelt, und der zweite Teil wird oft übersehen.

Erstens ist der Shopify-Meta-Vertriebskanal nicht verbunden. Zweitens — und das ist der strukturelle Teil — liegt die Kasse auf einer **anderen Domain**: `cart.js:30` setzt `SHOP = 'https://w1yc0q-6q.myshopify.com'`. Der Pixel läuft auf fokuwa.de. Sobald `zurKasse()` weiterleitet, verlässt der Kunde den Messbereich. Auf der Shopify-Domain läuft **gar kein** Pixel. Das lässt sich von der eigenen Website aus prinzipiell nicht reparieren, egal wie viel JavaScript man schreibt. Nur der Shopify-Meta-Kanal kann Purchase liefern, weil er serverseitig im Checkout sitzt.

**Was fehlt konkret, solange Purchase fehlt:**

- Kein ROAS in Meta. Deine BE-ROAS-Schwellen (1,41 / 1,66 / 1,67) sind in der Meta-Oberfläche schlicht nicht ablesbar.
- Keine Purchase-Optimierung und keine Wert-Optimierung.
- Kein Ausschluss-Publikum „Käufer". Du bezahlst also dafür, Menschen erneut zu bewerben, die bereits gekauft haben — bei vier Produkten und kleinem Budget ein realer Verlust.
- Kein Lookalike auf Käufer, also die stärkste verfügbare Zielgruppenquelle fällt weg.

**Worauf stattdessen optimieren: InitiateCheckout.**

Die Begründung ist nicht nur „Purchase fehlt". Selbst mit funktionierendem Purchase wäre Purchase-Optimierung bei diesem Budget die falsche Wahl. Rechnung: 600 € im Monat, Ziel-CPA zwischen 14,42 € und 23,98 € ergibt grob 25 bis 40 Käufe monatlich, also **6 bis 10 pro Woche**. Meta braucht als Faustregel rund 50 Conversions pro Woche und Anzeigengruppe, um die Lernphase zu verlassen. Du liegst um den Faktor fünf bis acht darunter. Die Anzeigengruppe bliebe dauerhaft im Lernmodus und würde erratisch ausliefern.

InitiateCheckout feuert häufiger, liegt nah genug am Geld und bringt bereits `value` und `num_items` mit. AddToCart wäre die schlechtere Wahl: zu weit vom Kauf entfernt, Meta würde Menschen einkaufen, die gerne Warenkörbe füllen und nie zahlen.

**Der Preis dieser Entscheidung — ehrlich benannt:**

1. Meta zeigt dir IC-CPA, nicht Kauf-CPA. Deine Ziel-CPA-Werte gelten für Käufe. Du brauchst eine eigene Umrechnung.
2. Du musst den Faktor IC → Kauf selbst führen, aus Shopify-Bestellungen gegen Meta-IC-Zahlen. Erfahrungsgemäß liegt er irgendwo bei 30 bis 50 % — aber das ist ein Daumenwert, kein Versprechen (siehe Unbelegt).
3. Meta optimiert auf einen Proxy. Es wird Creatives bevorzugen, die viele Kassengänge auslösen — nicht zwingend die, die verkaufen. Bei einem neuen Shop ohne Bewertungen ist die Lücke zwischen beidem potenziell groß.
4. Solange dein IC→Kauf-Faktor auf weniger als etwa 30 Sitzungen beruht, ist er Rauschen. Triff bis dahin keine Kill-Entscheidung allein anhand der Meta-CPA.

**Praktische Folge:** die Shopify-Bestellzahl ist die Wahrheit über das Geld, Meta ist nur der Wegweiser, welche Anzeige es war. Wer diese Rollen vertauscht, optimiert sich bei diesem Budget in die Irre.

---

## 4. Einwilligungspflicht — wie viel du nicht siehst

Der Pixel lädt erst nach „Einverstanden" (`consent.js:36`, `144-148`). Das ist rechtlich richtig und nicht verhandelbar. Es kostet aber Sichtbarkeit, und zwar aus vier Richtungen gleichzeitig:

- Aktive Ablehnung über „Nur das Nötige"
- Gar keine Entscheidung — Besucher scrollt, klickt einen Link, ist weg. Das ist erfahrungsgemäß der größte Block.
- Adblocker, die `connect.facebook.net` blockieren (`consent.js:80`). Diese Besucher haben unter Umständen sogar zugestimmt und werden trotzdem nicht gemessen.
- Safari/ITP und Firefox begrenzen die Lebensdauer des `_fbp`-Cookies, was Wiedererkennung über mehrere Tage schwächt.

Grobe Größenordnung: du siehst im Pixel geschätzt **60 bis 75 %** dessen, was tatsächlich passiert. Diese Zahl ist eine Erfahrungsschätzung, keine geprüfte Größe — für Fokuwa gibt es noch keine eigenen Daten, weil noch nie Traffic lief.

**Was das für die Bewertung heißt, in Reihenfolge der Wichtigkeit:**

1. **Jede Pixel-Zahl ist eine Untergrenze.** Der wahre ROAS liegt über dem angezeigten. Wer bei genau BE-ROAS abschaltet, killt profitable Creatives.
2. **Der blinde Anteil ist nicht zufällig verteilt.** Technisch versierte, datenschutzbewusste Nutzer lehnen häufiger ab. Falls diese Gruppe bei Fokus- und Produktivitätsprodukten überrepräsentiert ist — und das ist plausibel —, ist die Verzerrung systematisch, nicht nur Rauschen.
3. **Nur Shopify zählt die Käufe.** Der Abgleich Meta-Ausgaben gegen Shopify-Bestellungen ist die einzige belastbare Rentabilitätsrechnung.
4. **Die echte Quote lässt sich messen:** Verhältnis von Meta-PageViews zu Server-Log-Sitzungen. Ab etwa 1.000 Sitzungen ergibt das einen brauchbaren Korrekturfaktor, mit dem sich alle Pixel-Zahlen hochrechnen lassen.

---

## 5. UTM-Parameter — existieren nicht

Suche nach `utm_`, `gclid`, `fbclid`, `ttclid` über das gesamte Projekt: **null Treffer** in Code und Web-Dateien. Der Ordner `tracking/` enthält eine einzige Datei, `README.md`, 33 Byte, Inhalt: „Wird von Claude Code befüllt."

Dass es fehlt, ist bekannt: `PLAN.md:109` führt „UTM-Konvention dokumentiert" als offenen Punkt, `BRIEFING.md:238` macht es zur DoD von Phase 6, und `.claude/skills/fokuwa-ads/SKILL.md:37` verweist bereits auf eine Konvention, die es noch gar nicht gibt.

### Vorschlag, abgeleitet aus deiner bestehenden Namenskonvention

In Meta pro Anzeige im Feld „URL-Parameter" eintragen:

```
utm_source=meta
utm_medium=paid_social
utm_campaign={{campaign.name}}
utm_term={{adset.name}}
utm_content={{ad.name}}
utm_id={{campaign.id}}
```

Weil deine Namen bereits strukturiert sind, tragen die Berichte damit exakt die Bezeichnungen, die du ohnehin vergibst:

| Parameter | Wert konkret | Herkunft |
|---|---|---|
| `utm_campaign` | `FW_Conversions_2607` | `FW_[Ziel]_[JJMM]` |
| `utm_term` | `FW-PT01_Fokus-Breit` | `[SKU]_[Zielgruppe]` |
| `utm_content` | `FW-PT01_A2_H22_4x5_v1` | `[SKU]_[Angle]_[HookNr]_[Format]_[Version]` |

Für andere Quellen einheitlich: `utm_medium=cpc` für Google, `paid_social` für TikTok mit `utm_source=tiktok`, `email` für Newsletter, `organic_social` für unbezahlte Beiträge.

### Der Haken, der die ganze Konvention wertlos machen würde

`kasseUrl()` in `cart.js:156-167` baut die Checkout-URL **komplett neu** aus `SHOP` plus `/cart/clear` plus verketteten `/cart/add`-Aufrufen. Alles, was in der ursprünglichen Landing-URL stand — sämtliche `utm_*`, `fbclid`, `ttclid` — ist an dieser Stelle verloren. Die Shopify-Bestellung zeigt anschließend „Direktzugriff" oder eine leere Quelle. Damit hättest du eine perfekt dokumentierte UTM-Konvention und trotzdem keine Zuordnung der Bestellungen.

**Fix:** beim ersten Seitenaufruf `utm_*`, `fbclid` und `ttclid` aus `location.search` in localStorage sichern und in `kasseUrl()` an das finale `/checkout`-Ziel anhängen. Wichtig: **Ich habe nicht getestet, ob Shopify diese Parameter über die `return_to`-Kette bis in die Bestellung durchreicht.** Das ist eine Konstruktion am Papier und braucht einen echten Testkauf, bevor du dich darauf verlässt.

---

## 6. Pflichtliste vor dem ersten Werbe-Euro

**Blockierend — ohne diese Punkte kein Start:**

1. **Shopify-Meta-Vertriebskanal verbinden** (Store `w1yc0q-6q`, Pixel `1250952237031910` auswählen). Liefert Purchase serverseitig. OAuth-Schritt, nur du kannst das.
2. **`content_ids` und `content_type` in alle drei Ereignisse.** `consent.js:106-109`, `cart.js:135`, `cart.js:172`.
3. **`content_name` vereinheitlichen** auf die SKU. Behebt den Bruch zwischen `consent.js:107` und `cart.js:135`.
4. **`value` bei ViewContent ergänzen** (`consent.js:108`).
5. **Domain fokuwa.de in Meta Business verifizieren** und Ereignis-Priorisierung setzen: Purchase 1, InitiateCheckout 2, AddToCart 3, ViewContent 4. Ohne verifizierte Domain fällt iOS-Traffic weitgehend aus der Messung.
6. **UTM-Konvention in `tracking/utm-konvention.md` festschreiben** und in Meta als dynamische URL-Parameter hinterlegen (Abschnitt 5).
7. **UTM-Durchreichung zur Kasse bauen und testen** (`cart.js:156-167`).
8. **Testkauf mit Nachweis** aller vier Ereignisse inklusive Parameter im Meta-Ereignistestwerkzeug. Erst das erfüllt die DoD aus `BRIEFING.md:238`.

**Empfohlen, aber nicht blockierend:**

9. Conversions API über den Shopify-Kanal aktivieren, `eventID` zur Deduplizierung setzen. Holt einen Teil der Adblocker-Verluste zurück. Erst sinnvoll, wenn Punkt 1 steht.
10. `num_items` auch bei AddToCart mitgeben.
11. `tracking/README.md` durch die echte Dokumentation ersetzen.
12. **Achtung bei den Creatives:** In `ads/meta/creatives/` liegen drei fertige Dateien für FW-LB01 (`FW-LB01_A2_H21_1x1_v1`, `FW-LB01_A2_H21_4x5_v1`, `FW-LB01_A3_H31_4x5_v1`). FW-LB01 hat einen BE-ROAS von 8,31 und ist laut deiner Vorgabe nicht bewerbbar. Diese drei dürfen nicht versehentlich in die Anzeigengruppe wandern.

---

## 7. Was ich nicht geprüft habe

- Den Zustand im Meta-Events-Manager selbst (Domain-Verifizierung, AEM-Konfiguration) — dafür fehlt mir der Zugang.
- Ob Shopify UTMs über die `return_to`-Kette durchreicht — ungetestet.
- Den Inhalt der `.art`-Elemente auf den drei anderen PDPs, nur die Anzahl (je 1).
- Die Ziel-CPA- und BE-ROAS-Werte gegen `plan/unit-economics.md` — ich habe sie aus deiner Aufgabenstellung übernommen.

---

## Nicht belegt / offen

- Der Anteil der Besucher, der durch die Einwilligungspflicht aus der Messung fällt, ist eine Erfahrungsschätzung, keine geprüfte Zahl. Angesetzt: 20-40 % Verlust aus Ablehnung/Nicht-Entscheidung plus 10-25 % Adblocker, die connect.facebook.net blockieren. Für Fokuwa gibt es dazu keine eigenen Daten, weil noch kein Traffic lief — die echte Quote ist erst nach ca. 1.000 Sitzungen aus dem Verhältnis Meta-PageView zu Server-Log ablesbar.
- Die Faustregel '50 Conversions pro Woche und Ad-Set zum Verlassen der Lernphase' ist Meta-Dokumentationswissen aus dem Gedächtnis, nicht aus einer Quelle in diesem Projekt verifiziert.
- Die angenommenen Funnel-Quoten (InitiateCheckout→Kauf grob 30-50 %, AddToCart→Kauf grob 10-25 %) sind Branchen-Daumenwerte. Für einen neuen Shop ohne Bewertungen und ohne Verkaufshistorie können sie deutlich schlechter liegen. Sie müssen nach den ersten 30 Tagen durch eigene Zahlen ersetzt werden.
- Ob Shopify die vorgeschlagene UTM-Weitergabe über die return_to-Kette tatsächlich bis in die Bestellung durchreicht, habe ich NICHT getestet — das ist eine Konstruktion am Papier und braucht einen echten Testkauf.
- Ob die Domain fokuwa.de in Meta Business verifiziert und die Aggregated Event Measurement (Ereignis-Priorisierung für iOS) konfiguriert ist, konnte ich aus den Dateien nicht feststellen — dafür bräuchte es Zugriff auf den Events-Manager.
- Ob die anderen drei PDPs ein sauberes .art-Element mit demselben Textmuster haben, habe ich nur per Zählung geprüft (je 1 Treffer), nicht inhaltlich gelesen.
- Die Ziel-CPA- und BE-ROAS-Werte habe ich aus deiner Aufgabenstellung übernommen, nicht aus plan/unit-economics.md nachgerechnet.

---

## Gegenprobe des Skeptikers

Nachgeprüft in `C:/Users/Burpe/Desktop/Arbeit/07_Dropshipping/Fokuwa/web/consent.js`, `web/cart.js`, `plan/unit-economics.md`, `tracking/`.

**Nicht haltbar:**

**Nr. 6** — die wichtigste Fehlaussage. Purchase ist NICHT vom Meta-Vertriebskanal abhängig. Shopify → Einstellungen → Kundenereignisse → Custom Pixel läuft auf Warenkorb, Kasse UND Danke-Seite, auch auf `w1yc0q-6q.myshopify.com`, ohne OAuth und ohne dass die Domain uns gehört. Genau diesen Weg beschreibt eure eigene Konzern-Doku bei Kvistra. Dass die Kasse auf einer anderen Domain liegt, ist dafür irrelevant — der Pixel läuft dort dann eben als eigener Ursprung. „Nach InitiateCheckout endet die Messung vollständig" ist also kein struktureller Zustand, sondern eine offene Aufgabe von etwa einer Stunde. Das kippt Nr. 8 mit: die Proxy-Optimierung ist nicht alternativlos, sie ist nur die Wahl, solange Purchase nicht eingebaut ist.

**Nr. 1** — überzogen und widerspricht Nr. 8. AddToCart (cart.js:135) und InitiateCheckout (cart.js:172) senden beide `value` + `currency`. Wertoptimierung auf diese Ereignisse ist technisch möglich. Fehlend ist real nur `content_ids`/`content_type` und der `value` bei ViewContent.

**Nr. 4** — Befund richtig, Begründung falsch. Meta führt den Funnel nicht über `content_name` zusammen, sondern über `content_ids`. Ein Vereinheitlichen der Namen löst gar nichts; nötig ist `content_ids: ['FW-PT01']` (oder die Varianten-ID) plus `content_type:'product'` auf allen vier Ereignissen. Nebenbei: dein „unbelegt"-Punkt zu den `.art`-Elementen ist geklärt — alle vier PDPs haben exakt das Muster `Name · SKU` (fokus-wuerfel:49, ohrstoepsel:70, timer-box-gross:49, timer-box-klein:49).

**Nr. 5** — „wertlos" stimmt nicht. ViewContent ohne value taugt weiterhin als Optimierungsereignis, für Zielgruppen und Retargeting. Nur Wertoptimierung fällt weg. Fix ist eine Zeile, die Preise liegen in `cart.js` PRODUKTE schon vor.

**Nr. 9** — „zerstört jede Kampagnen-Zuordnung" ist falsch. Metas Zuordnung läuft über `_fbp`/`_fbc` und den Pixel, nicht über UTM. Richtig ist der schmalere Satz: Shopifys eigene Bestellattribution bleibt leer, und `fbclid` erreicht die Kassendomain nicht, weshalb dort kein `_fbc` gesetzt wird — das kostet Matchqualität beim späteren Purchase. Fixwürdig, aber nicht „jede Zuordnung".

**Nr. 7/8** — die Rechnung ist arithmetisch okay, die Schlussfolgerung nicht. Die genannten 14,42–23,98 € sind Break-even-CPAs, nicht Ziel-CPAs; bei Break-even ist der Gewinn null. Vor allem aber: wenn 6–10 Käufe/Woche das Lernphasenproblem verursachen, löst InitiateCheckout es nicht — bei 20 €/Tag sind das grob 15–25 IC/Woche, ebenfalls unter 50. Der Proxy verschiebt das Problem nur. Ehrliche Konsequenz: mit diesem Budget verlässt kein Ad-Set die Lernphase, „Lernphase begrenzt" wird der Dauerzustand, und die Beurteilung muss ohnehin über Shopify-Bestellungen laufen, nicht über Metas Ausweisung. Danach wäre AddToCart als Optimierungsereignis sogar zu erwägen (höchstes Volumen), mit IC/Kauf als Kontrollgröße.

**Nr. 11** — inhaltlich plausibel, aber „hier besteht kein Rechtsrisiko" ist keine Feststellung, die aus einer Datei folgt. Sobald CAPI oder ein Shopify-Kassen-Pixel dazukommt, muss die Erklärung erneut angefasst werden (Serverübertragung, gehashte Kundendaten).

Haltbar und geprüft: Nr. 2, 3, 10 (tracking/README.md hat tatsächlich 33 Byte), 12.

**Was fehlt:**

Die Conversions API kommt in der ganzen Liste nicht vor. Bei den selbst genannten 20–40 % Einwilligungsverlust plus 10–25 % Adblocker ist serverseitige Übertragung plus erweiterter Abgleich der mit Abstand größte Hebel — und über den Shopify-Meta-Kanal gibt es sie geschenkt. Ebenso fehlt die Ereignis-Deduplizierung (`event_id`), die man vor dem CAPI-Einbau festlegen muss, nicht danach.

Domainverifizierung und Ereignis-Priorisierung sind nur als „unbelegt" abgelegt, sind aber ein harter Startblocker: ohne verifizierte Domain `fokuwa.de` lässt sich die Priorisierung nicht konfigurieren, und iOS-Traffic bleibt unzuordenbar. Erschwerend: die Kasse liegt auf `w1yc0q-6q.myshopify.com`, eine Domain, die ihr nicht verifizieren könnt — ein weiteres Argument, entweder eine eigene Kassendomain zu setzen oder die Prioritätsereignisse auf fokuwa.de zu legen.

Niemand hat ein einziges Ereignis wirklich feuern sehen. Die gesamte Liste ist Codelektüre. Vor dem ersten Euro Ausgabe: Testereignisse im Events-Manager, Pixel Helper, ein echter Testkauf durch die komplette `/cart/clear`-Kette. Das klärt gleichzeitig deinen offenen return_to-Punkt.

Es fehlt eine Ersatz-Wahrheit für einen neuen Shop ohne Signal: „Wie hast du uns gefunden?" als Pflichtfeld oder Nachkauf-Umfrage plus ein wöchentlicher Abgleich Shopify-Bestellungen gegen Meta-gemeldete Käufe. Bei 6–10 Käufen/Woche ist das belastbarer als Metas Modellierung. Dazu gehört auch die Festlegung des Attributionsfensters (7 Tage Klick / 1 Tag Ansicht) vor dem Start, sonst sind die Zahlen später nicht vergleichbar.

`content_ids` einzubauen zahlt sich erst aus, wenn ein Katalog existiert — den gibt es nicht, ein Shopify-Feed ist nicht angelegt. Reihenfolge also: Katalog zuerst, dann IDs.

Und ein sachlicher Fehler in eurer Aufgabenstellung selbst: FW-LB01 mit Ziel-CPA 6,01 € / BE-ROAS 8,31 stammt aus der Rechnung mit VK 44,95 €. Der Live-Preis ist 49,95 €, damit DB 10,71 € und BE-ROAS 4,66. Bewerbbar wird das Produkt dadurch trotzdem nicht, aber die Zahl im Briefing ist veraltet — Quelle: `plan/unit-economics.md`, das den alten Abschnitt selbst als überholt markiert.
