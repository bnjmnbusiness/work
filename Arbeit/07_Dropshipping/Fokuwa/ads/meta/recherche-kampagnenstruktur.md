## Meta-Kampagnenstruktur fuer Fokuwa — Rechercheergebnis 20.07.2026

### Vorbemerkung zur Quellenlage

Ich muss offenlegen: **Die offiziellen Meta-Hilfeseiten liessen sich nicht im Volltext abrufen.** Beide Versuche (`/112167992830700` Lernphase, `/269269737396981` Learning limited) lieferten nur den Seitentitel zurueck. Alles, was unten als "Meta offiziell" markiert ist, stammt aus Suchergebnis-Snippets, die Meta woertlich zitieren — nicht aus von mir gelesenem Originaltext.

Der Rest der Recherche besteht ueberwiegend aus **Agenturblogs mit Stand 2026**. Diese Gattung hat ein bekanntes Problem: Sie schreibt voneinander ab, erfindet praezise klingende Zahlen und verkauft Vermutung als Doktrin. Ich habe das unten hart getrennt.

---

### 1. Advantage+ vs. manuelle Struktur

**Was sich geaendert hat (Agenturquellen, uebereinstimmend):**
Die Wahl "Manuell oder Advantage+ Sales" existiert so nicht mehr. Es gibt einen Sales-Kampagnenfluss, in dem die KI-Automatiken (Zielgruppe, Platzierungen, Budget, Creative) **einzeln an- und abschaltbar** sind. Sales/Leads/App laufen per Default im Advantage+-Modus.

Das kolportierte Datum "Februar 2026" fand ich nur in Blogs, in keiner Meta-Quelle. → **unbestaetigt, im Ads Manager selbst pruefen.**

**Was fuer 20 EUR/Tag gilt:**
Die Quellen sind hier ungewoehnlich einig — und die Begruendung ist logisch nachvollziehbar, nicht nur behauptet:

> Bei kleinem Spend hat man nicht genug Conversion-Daten, um eine komplexe manuelle Struktur zu fuettern. Aber: Advantage+ braucht Datenvolumen, um seinen Vorteil auszuspielen. Ohne dieses Volumen bleibt die Kampagne 10-14+ Tage in der Lernphase.

Genannte Schwelle: **150-200 USD/Tag**. Fokuwa liegt bei ~22 USD/Tag — also bei etwa **einem Siebtel**.

⚠️ Diese Schwelle ist **keine Meta-Vorgabe**, sondern Agentur-Herleitung (50 Conversions/Woche ÷ typischer CPA). Plausibel, aber nicht offiziell.

**Meine Empfehlung:** Nicht "Advantage+ komplett an" und nicht "alles manuell", sondern differenziert:

| Schalter | Einstellung | Begruendung |
|---|---|---|
| Advantage+ Zielgruppe | **AN** | Bei 20 EUR/Tag ist Breite ein Vorteil, nicht ein Risiko. Enges Targeting verteuert den CPM ohne Nutzen. |
| Advantage+ Platzierungen | **AN** | Reels/Stories-Inventar ist der guenstigste Weg zu Reichweite. |
| Advantage+ Creative Enhancements | **AUS** | Siehe Compliance-Abschnitt — das ist bei euch nicht verhandelbar. |
| Kampagnenbudget (CBO) | AN, aber irrelevant bei einer Anzeigengruppe | — |

---

### 2. Anzahl Anzeigengruppen und Creatives

**Eine Kampagne, eine Anzeigengruppe, 5-6 Creatives** — der Haus-Skill liegt richtig, und Metas eigene Learning-limited-Dokumentation stuetzt das indirekt: Sie nennt *"running too many ads at the same time"* ausdruecklich als Ursache fuer Learning limited.

Eine ehrliche Einordnung, die in keiner der Quellen steht, aber aus der Mechanik folgt: **Bei 20 EUR/Tag wird Meta faktisch nur 2-3 der 6 Creatives ernsthaft ausspielen.** Das Budget verteilt sich nicht gleichmaessig. "6 Creatives testen" ist bei diesem Budget teilweise eine Illusion — realistisch sucht ihr *einen* funktionierenden Hook, nicht ein Ranking von sechs.

Das ist kein Argument gegen 6 Creatives (die Alternativen liegen bereit, wenn gekillt wird), aber gegen die Erwartung, am Ende sechs saubere Messwerte zu haben.

---

### 3. Lernphase — und warum ihr sie nicht erreichen werdet

**Meta offiziell (via Snippet):**
- ~50 Optimierungsereignisse pro Woche pro Anzeigengruppe
- Darunter: Status **"Learning limited"** — laut Meta *ausdruecklich keine Strafe*, sondern ein Hinweis, dass das Budget nicht effizient eingesetzt werden kann
- Ursachen: kleine Zielgruppe, niedriges Budget, seltenes Optimierungsereignis, Auktionsueberschneidung, zu viele parallele Anzeigen
- **Significant Edit** = Pause, Aenderung an Optimierungsereignis, Zielgruppe oder Creative → Lernphase startet neu

**Die Rechnung fuer Fokuwa:**

| Produkt | Ziel-CPA | Kaeufe/Woche bei 20 EUR/Tag | % der 50er-Schwelle |
|---|---|---|---|
| FW-LB02 | 23,98 € | ~5,8 | 12 % |
| FW-PT01 | 19,15 € | ~7,3 | 15 % |
| FW-EP01 | 14,42 € | ~9,7 | 19 % |

Das deckt sich mit den ~14 % aus dem Haus-Skill. **Die Lernphase ist mit Purchase-Optimierung unerreichbar — Punkt.**

**Was tun, wenn unerreichbar?** Die Quellen sagen: trichteroberes Ereignis. Die richtige Antwort fuer euch ist eine andere — siehe naechster Abschnitt.

Wichtiger als jeder Trick: **nicht dagegen ansteuern.** Learning limited ist ein Dauerzustand, kein Fehler. Der teuerste Fehler waere, aus Nervositaet staendig zu editieren und die Lernphase immer wieder zurueckzusetzen.

---

### 4. Welches Conversion-Ereignis? — Der wichtigste Punkt

Die Standardantwort aller Quellen lautet "AddToCart". Die Standardantwort ist hier **falsch fuer euch**, und zwar aus einem Grund, den dieselben Quellen selbst nennen:

> Wenn du auf AddToCart optimierst, verlaesst du die Lernphase leicht — diese Events sind billig und zahlreich. Du bringst Meta damit aber bei, Menschen zu finden, die gern Dinge in den Warenkorb legen und nie kaufen. Du erreichst "Active" und deine Verkaeufe gehen seitwaerts.

**Die eigentliche Empfehlung: Purchase zuerst zum Laufen bringen.**

Ihr habt keinen Datenmangel — ihr habt eine **Luecke im Tracking**. Der Pixel feuert PageView, ViewContent, AddToCart und InitiateCheckout sauber. Es fehlt genau ein Ereignis, und der Grund ist bekannt: Der Shopify-Meta-Vertriebskanal ist nicht verbunden. Das ist ein Setup-Schritt, kein strategisches Problem.

**Diesen Schritt vor dem Launch zu erledigen loest den gesamten Zielkonflikt.** Ihr optimiert dann auf Purchase mit wenig Volumen (suboptimal, aber ehrliches Signal), statt auf ein Ersatzereignis mit viel Volumen und falschem Signal.

**Falls der Launch nicht warten soll:** InitiateCheckout, nicht AddToCart. Naeher am Kauf, deutlich geringeres Risiko einer Warenkorb-Sammler-Zielgruppe. Und dann: Nach 15-25 Kaeufen eine **neue Kampagne** auf Purchase aufsetzen — nicht das Ereignis in der laufenden Anzeigengruppe umstellen, das ist ein Significant Edit.

---

### 5. Formate und Text

**Formate (Vizup, adsuploader, mbadv — Stand 2026):**
- **9:16 (1080×1920) ist das Primaerformat.** ~90 % des Meta-Inventars ist vertikal, 98 % der Nutzung mobil.
- **4:5 (1080×1350)** als zweites Format fuer den Feed — nimmt mehr Bildschirmflaeche ein als 1:1, in der Regel bessere CTR.
- **1:1** nur noch als Beiwerk, wenn ohne Aufwand ableitbar.
- Sichere Zone bei 9:16: keine wichtigen Elemente in den oberen/unteren ~14 %.

**Text:**
- Primaertext: technisch 500 Zeichen, aber **ab ~125 Zeichen Abschnitt hinter "Mehr anzeigen"** auf Mobil. Kernaussage muss davor stehen.
- Meta erlaubt **bis zu 5 Varianten** je Primaertext, Ueberschrift und Beschreibung.
- **Meine Abweichung von der Standardempfehlung:** Bei 20 EUR/Tag wuerde ich **maximal 2** Primaertexte je Anzeige verwenden. Fuenf Varianten sind bei diesem Budget nicht lesbar auswertbar — man kauft sich Komplexitaet ohne Erkenntnisgewinn.

Front-load-Beispiel im belegten Winkel:
> "31 % der 18-39-Jaehrigen wollen 2026 weniger am Handy sein. Nicht aus schlechtem Gewissen — aus Entscheidung." *(112 Zeichen, passt vor den Abschnitt)*

---

### 6. Neues Konto ohne Historie — hier wird viel Unsinn erzaehlt

**Belegt:** Meta fuehrt eine "Kontoqualitaet", die Richtlinientreue, Ablehnungsquote, Nutzerfeedback und Landingpage-Qualitaet beruecksichtigt, und die die Auslieferung beeinflusst.

**Nicht belegt — und ich rate davon ab:** Der kursierende "14-Tage-Pflicht-Warmlauf" in vier Phasen, ein angeblicher "Trust Score" fuer neue Konten, die "20/48-Regel", ein "5x Liquiditaetspuffer". Quelle war **ein einziger Blog** (adscrewph.com, philippinischer Markt, Betraege in Peso). Meta veroeffentlicht keinen "Trust Score".

Fuer euch praktisch relevant: Ein zweiwoechiger Warmlauf mit Engagement-Kampagnen wuerde **rund 280 EUR eures 600-EUR-Monatsbudgets** verbrennen, ohne einen einzigen Creative-Test zu liefern. Bei diesem Budget ist das nicht vertretbar — auf Basis einer unbelegten Behauptung erst recht nicht.

**Was ich stattdessen mitnehme:** Die Haus-Regel "+20 %/Tag bei ROAS ueber Ziel an 3 Folgetagen" ist bereits konservativ genug. Kein Sonderprotokoll noetig.

---

### 7. Compliance-Ueberschneidung — zwei Regelwerke, dieselbe Richtung

Zwei Punkte, die in keiner Quelle stehen, aber fuer euch zentral sind:

**a) Advantage+ Creative Enhancements abschalten.** Diese Funktion generiert automatisch Textvarianten, Bilderweiterungen, Musik und Overlays. Bei Fokuwa bedeutet das ein reales Risiko, dass Meta Formulierungen erzeugt, die **niemand freigegeben hat** — und eure Verbotsliste ist eng: kein "Gehoerschutz", keine dB-/SNR-Werte, keine Heilversprechen, keine Streichpreis-Optik (Omnibus). Eine KI, die "verkaufsfoerdernde" Textvarianten baut, laeuft genau in diese Kanten. Abschalten.

**b) Personal-Attributes-Policy.** Meta lehnt Anzeigen ab, die dem Nutzer einen Zustand unterstellen — "Du kannst dich nicht konzentrieren?", "Dein ADHS". Das ist **gleichzeitig** Meta-Ablehnungsrisiko und Verstoss gegen eure Hausregel gegen ADHS-/Konzentrations-Claims.

Bemerkenswert: Der belegte Winkel aus eurer Research ("31 % *wollen* reduzieren" — Kaufabsicht statt Elend) loest beide Probleme gleichzeitig. Er spricht ueber eine **Absicht** statt ueber ein **Defizit**. Das ist compliance-seitig sauber und werblich staerker.

---

### 8. Konkreter Setup-Vorschlag

```
Kampagne:        FW_Test_2607
Ziel:            Umsatz (Sales)
Budget:          20 EUR/Tag, CBO
Advantage+:      Zielgruppe AN · Platzierungen AN · Creative Enhancements AUS

Anzeigengruppe:  FW-LB02_Breit_DE
Ereignis:        Purchase (nach Shopify-Meta-Verbindung)
                 ersatzweise InitiateCheckout
Zielgruppe:      Deutschland, 18-45, breit, kein Interest-Targeting
Platzierungen:   Advantage+

Anzeigen (5-6):  FW-LB02_ScreenTime_H01_9x16_v1
                 FW-LB02_ScreenTime_H02_9x16_v1
                 FW-LB02_Absicht_H01_9x16_v1
                 FW-LB02_Absicht_H03_4x5_v1
                 FW-LB02_Ritual_H02_9x16_v1
                 FW-LB02_Produkt_H01_4x5_v1
```

Je Anzeige: 9:16 Master + 4:5, max. 2 Primaertexte, Kernaussage in den ersten 125 Zeichen.

---

### Quellen

**Offiziell (nur via Snippet erreicht, nicht im Volltext gelesen):**
- [About the Learning Phase — Meta Business Help Center](https://www.facebook.com/business/help/112167992830700)
- [About learning limited — Meta Business Help Centre](https://en-gb.facebook.com/business/help/269269737396981)
- [Best Practices for Meta Ads Delivery](https://www.facebook.com/business/help/950694752295474)
- [Significant Edits and Learning Phase](https://www.facebook.com/business/help/316478108955072)

**Agentur-/Drittquellen (Stand 2026, Meinung — nicht offiziell):**
- [Understanding Meta's Advantage+ Sales Campaigns (bir.ch)](https://bir.ch/blog/advantage-plus-sales-campaigns-guide)
- [Advantage+ Sales vs Manual Campaigns (First Launch)](https://firstlaunch.in/blog/advantage-manual-campaigns-guide-2026/)
- [Meta Advantage+ vs Manual Campaigns (Elevate Digital)](https://elevate-digital-solutions.com/meta-advantage-plus-vs-manual-campaigns/)
- [Advantage+ vs Manual: When to Use Each (MHI Growth Engine)](https://mhigrowthengine.com/blog/advantage-plus-vs-manual-campaigns-meta-2026/)
- [The 50-Conversions-a-Week Rule (Pigeon Digital)](https://www.pigeondigital.com/insight/facebook-ads-learning-phase-50-conversions-rule-2026)
- [How to Exit the Learning Phase Fast (Modern Marketing Institute)](https://www.modernmarketinginstitute.com/blog/how-to-exit-the-meta-ads-learning-phase-fast-and-start-scaling-profitably-in-2026)
- [Meta Ads Learning Phase Guide (Niblin)](https://niblin.com/blog/meta-ads-learning-phase)
- [Meta Ad Specs 2026 (Vizup)](https://www.tryvizup.com/blog/meta-ad-specs-2026-every-dimension-size-you-need)
- [Meta Ad Copy Specs: Character Limits 2026 (adsuploader)](https://adsuploader.com/blog/meta-ad-copy-specs)
- [Meta Ads Formats & Creative Specs (mbadv)](https://www.mbadv.agency/meta-ads/meta-ads-formats-and-creative)
- [Meta Advantage+ Creative Best Practices (AdMove)](https://www.admove.ai/blog/meta-advantage-creative-best-practices-for-2026)

**Als unzuverlaessig eingestuft (nicht in die Empfehlungen eingeflossen):**
- [Meta Ad Account Warm Up Schedule 2026 (adscrewph)](https://adscrewph.com/meta-ads/how-to-guide/ad-account-warm-up-schedule/) — Einzelquelle, PH-Markt, unbelegte "Trust Score"-Behauptungen
- [Meta Ads Account Quality (sanrovax)](https://sanrovax.com/meta-ads-account-quality/) — teils belegt (Kontoqualitaet), teils spekulativ (90-Tage-Erholung)


---

## Nicht belegt / offen

- Die offiziellen Meta-Hilfeseiten (facebook.com/business/help/112167992830700 und /269269737396981) liessen sich NICHT direkt abrufen - der Abruf lieferte nur den Seitentitel. Die 50-Ereignisse-Regel und die Learning-limited-Definition stammen daher aus Suchergebnis-Snippets, die Meta zitieren, nicht aus dem von mir gelesenen Volltext. Inhaltlich ist die Regel seit Jahren stabil und wird von allen Quellen uebereinstimmend so wiedergegeben - aber ich habe sie nicht am Original verifiziert.
- Die Schwelle '150-200 USD/Tag Mindestbudget fuer Advantage+' stammt ausschliesslich aus Agenturblogs (First Launch, Elevate Digital). Meta selbst nennt kein Mindestbudget fuer Advantage+ Sales. Die Zahl ist plausibel hergeleitet (50 Conversions/Woche bei typischem CPA), aber keine offizielle Vorgabe.
- Die Behauptung 'im Februar 2026 hat Meta Advantage+ zum Default fuer alle neuen Kampagnen gemacht' konnte ich nur in Agenturblogs finden, nicht in Meta-Doku oder einem Meta-Newsroom-Beitrag. Das Datum ist unbestaetigt. Bitte beim tatsaechlichen Setup im Ads Manager pruefen, welche Oberflaeche dort erscheint.
- Die Meta-Werbeaussage '+32 % ROAS und -17 % CPA durch Advantage+' ist eine von Meta selbst kommunizierte Zahl, in Blogs weiterverbreitet, ohne einsehbare Methodik. Sie bezieht sich laut den Quellen auf Konten, die die Datenschwellen bereits erfuellen - fuer ein Neukonto also nicht uebertragbar.
- Das gesamte 'Warm-up'-Material ist NICHT belegt und wirkt wie Agentur-Folklore: der angebliche 14-Tage-Pflichtplan in vier Phasen, ein 'Trust Score' fuer neue Konten, die '20/48-Regel' (max. 20 % Budgeterhoehung alle 48 Std.), der '5x Liquiditaetspuffer'. Quelle war ein einzelner Blog (adscrewph.com, philippinischer Markt, Betraege in Peso). Meta veroeffentlicht keinen 'Trust Score'. Ich wuerde darauf keine Entscheidung stuetzen.
- Belegt ist an Konto-Themen nur, dass Meta eine 'Kontoqualitaet' fuehrt, die Richtlinienverstoesse, Ablehnungsquote und Nutzerfeedback beruecksichtigt. Die Aussage 'Erholung dauert 90 Tage' ist unbelegt.
- Die Schaetzung 'AddToCart feuert 6-12x haeufiger als Purchase' ist ein Blog-Richtwert ohne Quelle. Fuer Fokuwa ist die tatsaechliche Relation ohnehin unbekannt, weil es noch keine Verkaeufe gibt.
- Ich habe KEINE Deutschland- oder EU-spezifischen Empfehlungen gefunden. Alles Recherchierte ist marktneutral bzw. US-gepraegt. Insbesondere zu DSGVO-/DMA-Auswirkungen auf Advantage+-Zielgruppen in der EU 2026 (eingeschraenkte Personalisierung ohne Einwilligung) habe ich nichts Belastbares gefunden - das kann die Signalqualitaet in DE spuerbar von US-Benchmarks abweichen lassen.
- Ob euer Consent-Banner die Pixel-Ereignisse so stark reduziert, dass die Ereigniszahlen nochmals deutlich unter meiner Rechnung liegen, ist offen und nicht recherchierbar - nur messbar.
- Es gibt keine belastbare externe Quelle dafuer, ob 5-6 Creatives in einer Anzeigengruppe bei 20 EUR/Tag die richtige Zahl sind. Meine Einschaetzung dazu ist Herleitung aus Metas Learning-limited-Ursachen, kein Beleg.

---

## Gegenprobe des Skeptikers

**Nicht haltbar bzw. für uns unbrauchbar:**

**Nr. 2** — die Empfehlung stimmt zufällig, die Begründung nicht. Die 150-USD-Schwelle ist Agenturfolklore ohne Meta-Quelle (räumt der Rechercheur selbst ein). Wer eine Entscheidung auf eine erfundene Zahl stützt, hat kein Argument, sondern ein Gefühl. Das tragfähige Argument für manuell ist ein anderes: Advantage+ Creative Enhancements sind bei uns compliance-unvereinbar (Nr. 11) und Advantage+ verwischt die Creative-Zuordnung, die bei 5-6 Tests der einzige Zweck der Kampagne ist.

**Nr. 4** — Rechnung formal richtig, Prämisse falsch. Die 23,98 € sind der **Break-even**-CPA, nicht der erwartete. Ein neues Konto ohne Historie, ohne Bewertungen, mit vier unbekannten Produkten landet realistisch über Break-even, nicht darauf. Erwartet man 35-45 € CPA, sind es 3-4 Käufe/Woche, also 6-8 % der Schwelle, nicht 12 %. Der Punkt verharmlost.

**Nr. 7** — der Kompromiss ist bei uns weitgehend gegenstandslos. Auch InitiateCheckout wird bei 20 €/Tag die 50er-Schwelle nicht reißen; man tauscht ein schlechtes Signal gegen ein anderes zu wenig zahlreiches. Und die Behauptung, AddToCart erreiche die 50 — sie beruht auf dem selbst als unbelegt markierten 6-12×-Faktor. Damit steht der ganze Abwägungssatz auf Sand.

**Nr. 10** — Konklusion richtig, Herleitung falsch verknüpft. „Zu viele gleichzeitig laufende Anzeigen" ist Metas Ursache für *Learning limited*, nicht ein Argument gegen eine zweite Anzeigengruppe; es ist streng genommen ein Argument gegen unsere 5-6 Creatives. Wer Nr. 10 so begründet, begründet gleichzeitig gegen Nr. 12 des eigenen Plans.

**Nr. 8** — richtig, aber für uns aktuell nicht anwendbar: in `ads/meta/creatives/` liegen 9 Statics, davon **null im 9:16-Format** (nur 4:5 und 1:1). Wenn 9:16 das Primärformat ist, fehlt das Primärformat komplett. Außerdem: 3 der 9 Creatives sind FW-LB01 — das Produkt, das laut eigener Doku nicht bewerbbar ist — und FW-EP01 hat kein einziges. Von 5-6 launchfähigen Creatives sind wir weiter weg als der Plan tut.

**Nr. 1** — als Handlungsgrundlage unbrauchbar, nicht falsch. Datum unbestätigt, Quelle Agenturblogs. Das ist eine Oberflächenfrage: im Ads Manager nachsehen, nicht recherchieren.

**Nr. 3, 5, 6, 9, 11, 12** halte ich für tragfähig. Nr. 6 ist der einzige Punkt mit echtem Hebel.

**Was fehlt — und wichtiger ist als alles oben:**

*Der Zahlenfehler in unserer eigenen Vorgabe.* Im Briefing steht FW-LB01: CPA 6,01 € / BE-ROAS 8,31. Die 6,01 € stammen aus `plan/unit-economics.md` mit dem **alten** VK 44,95 € (dort steht dazu BE-ROAS 7,48). Der aktuelle VK ist 49,95 €; dann ist DB 10,71 € und BE-ROAS 4,66. Jemand hat den neuen VK durch den alten DB geteilt. Unwerbbar bleibt LB01 so oder so, aber die Zahl gehört korrigiert, bevor sie in eine Auswertung wandert.

*Das eigentliche Strukturproblem ist Creative-Lesbarkeit, nicht die Lernphase.* 20 €/Tag auf 5-6 Creatives = ~3,50 €/Creative/Tag. Die Hausregel killt bei 1,5× Ziel-CPA, also ~29 € Spend — das dauert pro Creative **8-9 Tage**, und Meta verteilt nicht gleichmäßig, sondern konzentriert früh. Realistisch bekommen 2 Creatives Budget, 3-4 sterben ungetestet. Entweder 3 Creatives starten und wirklich lesen, oder die Kill-Regel auf eine Vorstufe umstellen (Hook-Rate/CTR statt Kauf). Das steht nirgends.

*Optimierungsziel ≠ Kill-Kriterium.* Bei 0-1 Kauf/Tag ist der CPA je Creative wochenlang statistisches Rauschen. Es fehlt die Festlegung, worauf Woche 1-2 tatsächlich entschieden wird (3-Sekunden-Hook-Rate, Thumbstop, Outbound-CTR, Cost per ViewContent) — mit Zahlen.

*Ein Ad-Set, drei Produkte, eine Optimierung.* Nirgends steht, ob die Anzeigengruppe auf eine PDP oder auf mehrere zeigt. Bei getrennten Produkten mit unterschiedlichem CPA-Ziel (19,15 vs. 23,98) mischt man drei Ökonomien in eine Optimierung und kann hinterher keinem Produkt ein Ergebnis zuordnen.

*Conversions API / Consent.* Nr. 6 sagt „Shopify-Meta-Kanal verbinden" — sagt aber nicht, dass in DE mit Consent-Banner der Browser-Pixel allein einen erheblichen Teil der Events verliert und CAPI (über den Shopify-Kanal ohnehin mitgeliefert) plus Deduplizierung der eigentliche Punkt ist. Ohne das ist auch ein funktionierendes Purchase-Event dünn.

*Voraussetzungen für Nr. 6 sind nicht geprüft.* Der Shopify-Meta-Kanal setzt einen erreichbaren Store voraus — Fokuwa ist nicht live, Zahlungsmethoden nach Projektstand offen. „Vor dem Launch verbinden" kann heißen: geht erst nach mehreren anderen Schritten. Das ist ein Terminproblem, kein Häkchen.

*Attributionsfenster.* Nicht erwähnt. 7-Tage-Klick/1-Tage-View ist Standard; bei einem Produkt mit Bedenkzeit und ohne Retargeting entscheidet die Einstellung mit darüber, ob ein Creative überhaupt einen Kauf zugeschrieben bekommt.

*Lagerbestand.* `unit-economics.md`: FW-LB02 „nur 3 Stück Lager", FW-PT01 „nur 4 übrig". Auf das zweitbeste Ads-Produkt Budget zu legen, während der Lieferant drei Stück hat, ist das größere Risiko als jede Lernphasen-Frage. Vor Launch neu prüfen, Alternativ-Seller sichern.

*Stop-Loss vs. Warm-up.* Die Hausregel „nach 4 Wochen/560 € raus" und die (zu Recht verworfene) Warm-up-Folklore widersprechen sich in der Praxis nicht — aber es fehlt die Ansage, dass Budget in den ersten 14 Tagen **nicht** angefasst wird, weil jede Änderung die Lernphase neu startet. Das ist belegt und im Plan nicht vorhanden.
