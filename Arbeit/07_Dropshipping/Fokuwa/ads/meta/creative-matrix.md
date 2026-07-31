# Meta Ads — Struktur, Creative-Matrix und Skripte

*Grundlage: `research/insights.md` (34 belegte Hooks) · Websearch zur aktuellen Kampagnenstruktur 19.07.2026 · Zielzahlen aus `plan/unit-economics.md`.*

---

## 0. Erst die Rechnung

**Budget Testphase: 20 €/Tag** (User-Entscheid 19.07., statt der 150 €/Monat aus dem Briefing). Das sind rund **600 € im Monat** — das Vierfache der ursprünglichen Planung. Was das ändert und was nicht:

**Was besser wird:** Bei 20 €/Tag und einem Ziel-CPA von 19,15 € sind rechnerisch **etwa 7 Käufe pro Woche** möglich statt 1,75. Damit werden Creative-Tests zum ersten Mal wirklich lesbar: Jedes Creative bekommt genug Impressionen, dass die Hook-Rate nach zwei bis drei Tagen aussagekräftig ist statt nach zwei Wochen. Entscheidungen fallen viermal schneller.

**Was sich nicht ändert:** Meta braucht rund **50 Conversions in 7 Tagen**, um die Lernphase zu verlassen. Mit 7 pro Woche liegen wir bei etwa **14 % davon** — die Lernphase verlassen wir also weiterhin nicht. Der Algorithmus bekommt mehr Signal, aber nicht genug für volle Optimierung.

**Bewertet wird deshalb weiter in dieser Reihenfolge:** Hook-Rate (3-Sekunden-Views ÷ Impressionen) → CTR → Kosten pro Klick → erst zuletzt ROAS. Bei 20 €/Tag wird ROAS aber nach etwa drei Wochen zum ersten Mal grob interpretierbar.

**Die ehrliche Erwartung für Monat 1:** Anfangs liegt der CPA typischerweise beim Zwei- bis Dreifachen des Ziels. Bei 600 € Spend heißt das realistisch **10 bis 20 Verkäufe** statt der rechnerischen 31 — also **Verlust im ersten Monat**. Das ist normal und eingeplant, aber es sollte niemanden überraschen.

### 🛑 Stop-Loss — bei diesem Budget Pflicht

600 € im Monat sind kein Testbudget mehr, das man nebenher laufen lässt. Deshalb eine harte Grenze:

> **Wenn nach 4 Wochen (rund 560 €) kein einziges Creative eine Hook-Rate über 25 % und einen CPA unter dem Doppelten des Ziels erreicht: Kampagne aus, nicht nachlegen.**

Dann liegt das Problem nicht am Budget, sondern am Angebot, am Preis oder an der Seite — und mehr Geld macht es schlimmer, nicht besser. In dem Fall: zurück zum organischen Content, echte Produktfotos beschaffen, dann neu ansetzen.

---

## 1. Kampagnenstruktur

Der aktuelle Stand der Praxis lautet: **konsolidieren statt fragmentieren.** Wenige Kampagnen, wenige Anzeigengruppen, viele Creatives. Genau das passt zu unserem Budget.

```
KAMPAGNE 1 — Verkäufe (Advantage+, CBO 20 €/Tag)
└── Anzeigengruppe: Breit, Deutschland, 18–45, keine Interessen
    └── 5–6 Creatives gleichzeitig, alle für dasselbe Produkt
```

**Auch bei 20 €/Tag bleibt es bei EINER Anzeigengruppe.** Die Versuchung ist groß, jetzt zwei oder drei Gruppen gegeneinander laufen zu lassen — tu es nicht. 20 € auf drei Gruppen sind wieder 6,67 € pro Gruppe, und wir sind zurück im Ausgangsproblem. Erst ab etwa **50 €/Tag** lohnt eine zweite Anzeigengruppe.

Kein Lookalike (wir haben keine Kundendaten), keine Interessen-Gruppe (zerteilt das Budget), kein Retargeting (zu wenig Traffic, lohnt ab ~1.000 Website-Besuchern/Monat).

| Einstellung | Wert | Warum |
|---|---|---|
| Ziel | Verkäufe | Nicht Traffic — sonst optimiert Meta auf Klicker, die nie kaufen |
| Optimierung | Conversions (Kauf) | Auch wenn selten. „Warenkorb" als Ersatzsignal ist verlockend, führt aber zu Warenkorb-Sammlern |
| Budget | CBO, **20 €/Tag** | Kampagnenbudget, nicht pro Anzeigengruppe |
| Zielgruppe | Deutschland, 18–45, breit | Advantage+ findet die Leute besser als wir |
| Platzierungen | Automatisch | |
| Format | 9:16 Video | Reels und Stories sind die günstigsten Platzierungen |

**Startprodukt: der Fokus-Würfel.** Break-even-ROAS 1,41 — mit Abstand der beste der vier. Die große Box wird **nicht** beworben, solange der Einkauf bei 35,85 € liegt (BE-ROAS 8,31).

**Voraussetzung, ohne die nichts davon funktioniert:** Pixel und Conversions API müssen sauber stehen, sonst liefert Advantage+ Müll. Siehe `web/consent.js` — die Pixel laden dort erst nach Einwilligung.

---

## 2. ⚠️ Faktenlage, die fast jeder falsch macht

Der Research hat eine Falle aufgedeckt, in die praktisch jede Fokus-Marke tappt:

> **Die Handynutzung in Deutschland ist 2026 erstmals gesunken.** Postbank-Digitalstudie 2026: 67 statt 72 Stunden online pro Woche, Smartphone 23,9 statt 26 Stunden.

Ein Hook im Stil „es wird immer schlimmer, immer mehr Bildschirmzeit" wäre also **faktisch falsch** — und angreifbar. Der ehrliche und stärkere Winkel ist ein anderer:

> **31 % der 18- bis 39-Jährigen wollen ihre Handynutzung in den nächsten zwölf Monaten aktiv reduzieren.**

Das ist keine Elendsbeschreibung, sondern **Kaufabsicht**. Es ist die stärkste Zahl im ganzen Research, und sie gehört in die erste Kampagne.

---

## 3. Creative-Matrix — 5 Angles × 3 Hooks

Alle Hooks stammen aus `research/insights.md` und sind dort mit Quelle belegt. **Zahlen nur verwenden, wo ✅ steht** — die mit ⚠️ vor dem Einsatz nachprüfen.

### Angle 1 — Absicht statt Elend *(die stärkste Zahl)*
| # | Hook (erste 3 Sekunden) |
|---|---|
| 1.1 | „31 % der unter 40-Jährigen wollen weniger Handy. Die Frage ist nur: wie?" |
| 1.2 | „Fast 24 Stunden pro Woche am Handy. Das ist ein ganzer Tag deiner Woche." |
| 1.3 | „Du willst weniger am Handy sein. Willenskraft war bisher der falsche Plan." |

### Angle 2 — Scham entlasten *(das emotionale Kernthema der Kategorie)*
| # | Hook |
|---|---|
| 2.1 | „Nicht weil dir Disziplin fehlt. Sondern weil dein Handy stärker ist." |
| 2.2 | „Willenskraft hat schlechte Tage. Ein Timer nicht." |
| 2.3 | „Selbst wenn dein Handy keinen Mucks macht: Es liegt da. Und es lockt." |

### Angle 3 — Das Gerät gegen die App *(unbesetztes Feld laut Teardown)*
| # | Hook |
|---|---|
| 3.1 | „Eine Fokus-App läuft auf dem Gerät, vor dem sie dich schützen soll." |
| 3.2 | „Ein Timer, den du umdrehst statt entsperrst." |
| 3.3 | „Ein Würfel kann dir nichts anbieten. Er hat keinen Store, keinen Feed." |

### Angle 4 — Lernen und Studium
| # | Hook |
|---|---|
| 4.1 | „25 Minuten lernen, ohne einmal das Handy anzufassen." |
| 4.2 | „Du legst es hin, um 25 Minuten zu arbeiten. 40 Minuten später hast du es wieder in der Hand." |
| 4.3 | „Der Blick zur Uhr wird zum Blick in den Feed." |

### Angle 5 — Bescheidenheit als Verkaufsargument *(gegen den Markt der Übertreibung)*
| # | Hook |
|---|---|
| 5.1 | „Sie löst nicht alles. Sie löst die Gewohnheit, die dich am meisten kostet." |
| 5.2 | „Das hier ersetzt keine Selbstdisziplin. Es kauft dir eine Sekunde Bedenkzeit." |
| 5.3 | „Kein Abo. Keine App. Kein Konto. Ein Ding, das eine Sache kann." |

---

## 4. Video-Skripte, Szene für Szene

Format 9:16, 12–20 Sekunden, mit Untertiteln (die meisten schauen ohne Ton). Gedreht mit dem Handy, geschnitten in CapCut. **Kein Voice-over von einer KI-Stimme** — das erkennt inzwischen jeder.

### Skript A — „Der Griff ins Leere" *(Angle 2, Hook 2.1)*
| Sek. | Bild | Text im Bild |
|---|---|---|
| 0–2 | Nahaufnahme Hand, die zum Handy greift — und danebengreift, weil da nur der Würfel liegt | „Nicht weil dir Disziplin fehlt." |
| 2–4 | Dieselbe Hand hält kurz inne | „Sondern weil dein Handy stärker ist." |
| 4–8 | Handy wandert in die Schublade, Schublade zu | — |
| 8–12 | Würfel wird umgedreht, Display zeigt die Zeit | „Umdrehen startet." |
| 12–15 | Person arbeitet, Würfel im Vordergrund unscharf | „Fokuwa. 26,95 €." |

### Skript B — „Die Zahl" *(Angle 1, Hook 1.1)*
| Sek. | Bild | Text im Bild |
|---|---|---|
| 0–3 | Echter Screenshot der eigenen Bildschirmzeit, langsam herangezoomt | „31 % wollen weniger Handy." |
| 3–5 | Schnitt auf Gesicht, ruhiger Blick | „Die Frage ist nur: wie?" |
| 5–9 | Handy in die Schublade, Würfel auf den Tisch | — |
| 9–13 | Würfel umdrehen, Countdown läuft | „Ein Gerät. Eine Aufgabe." |
| 13–16 | Standbild Produkt | „fokuwa.de" |

**⚠️ Nur mit deinem echten Screenshot drehen.** Wenn deine Zahl unspektakulär ist: umso besser, das wirkt echter als eine dramatische.

### Skript C — „App gegen Ding" *(Angle 3, Hook 3.1)*
| Sek. | Bild | Text im Bild |
|---|---|---|
| 0–3 | Handy entsperren, Fokus-App öffnen — und im selben Moment ploppt eine Nachricht rein | „Eine Fokus-App läuft auf dem Gerät …" |
| 3–5 | Daumen wischt automatisch zur Nachricht | „… vor dem sie dich schützen soll." |
| 5–8 | Harter Schnitt: Würfel auf dem Tisch, eine Handbewegung, umgedreht | — |
| 8–12 | Countdown läuft, Handy liegt weit weg außerhalb der Reichweite | „Kein Bildschirm. Kein Konto." |
| 12–15 | Produkt | „Fokuwa" |

### Skript D — „Ehrlich" *(Angle 5, Hook 5.1)*
| Sek. | Bild | Text im Bild |
|---|---|---|
| 0–3 | Person hält Würfel in die Kamera, spricht direkt | „Das hier löst nicht alles." |
| 3–7 | Weiter direkt in die Kamera | „Es löst die Gewohnheit, die dich am meisten kostet." |
| 7–11 | Handy weg, Würfel umdrehen | „Mehr verspreche ich nicht." |
| 11–15 | Produkt, ruhig | „Fokuwa aus Berlin. 26,95 €." |

*Dieses Skript ist bewusst das am wenigsten „werbliche" — laut Teardown ist der Markt voller Übertreibung, und die Kundensprache belegt, dass realistische Erwartung zu Zufriedenheit führt.*

### Skript E — „Statisch" *(kein Video, für die Bildplatzierungen)*
Ein Bild: Würfel auf leerem Schreibtisch, viel Weißraum, Tannengrün. Text oben: **„Umdrehen startet."** Klein unten: „Fokuwa · 26,95 € · kostenloser Versand". Nichts weiter. Läuft als Kontrollgruppe gegen die Videos.

---

## 5. Namenskonvention

```
Kampagne:      FW_Verkauf_2607
Anzeigengruppe: FW-PT01_Breit_DE
Anzeige:        FW-PT01_Scham_H2-1_9x16_v1
```
Aufbau der Anzeige: `[SKU]_[Angle]_[Hook]_[Format]_[Version]`. So lässt sich später auswerten, welcher **Angle** gewinnt — nicht nur, welches Video.

---

## 6. Kill- und Scale-Regeln

| Regel | Auslöser | Aktion |
|---|---|---|
| **Kill** | Creative ohne Kauf bei Spend ≥ 1,5 × Ziel-CPA (Würfel: **28,70 €**) | Abschalten. Heute, nicht morgen. |
| **Früh-Kill** | Hook-Rate unter 20 % nach 1.000 Impressionen | Abschalten — die ersten drei Sekunden funktionieren nicht |
| **Scale** | ROAS über Break-even an 3 Tagen in Folge | Budget +20 %/Tag, nicht mehr |
| **Nicht anfassen** | alles andere | Tägliches Herumschrauben verlängert die Lernphase |

Ziel-CPA je Produkt steht in `plan/kpi-dashboard.md`.

---

## 7. Budget-Staffel Woche 1–4

| Woche | Tagesbudget | Was läuft | Was du beantwortest | Spend kumuliert |
|---|---|---|---|---|
| 1 | 20 € | 5 Creatives, je ein Angle | Welcher **Hook** hält Leute? (Hook-Rate nach 2–3 Tagen lesbar) | 140 € |
| 2 | 20 € | 2 schwächste raus, 2 neue Varianten des Siegers rein | Ist es der Angle oder die Umsetzung? | 280 € |
| 3 | 20 € | Sieger-Angle in 3 Varianten + statisches Kontroll-Creative | Kommen Klicks durch? (CTR, CPC) — **erste grobe ROAS-Lesung** | 420 € |
| 4 | 20 € | bestes Creative + erstes Creative fürs zweite Produkt | Trägt der Angle auch bei einem anderen Produkt? | 560 € |

**Nach vier Wochen** sind rund 560 € ausgegeben. Erwartetes Ergebnis: Du weißt, welcher Angle funktioniert, und hast 10–20 Verkäufe. Rechne mit einem Minus im ersten Monat — das ist der Preis für die Antwort, nicht ein Fehler.

**Ab Woche 5 gilt die Scale-Regel:** ROAS über Break-even an drei Tagen in Folge → Budget +20 %/Tag. Sonst weiter bei 20 €, oder Stop-Loss aus Abschnitt 0.

---

## 8. Was vorher stehen muss

- [ ] Meta Business Manager + Werbekonto (User)
- [ ] Pixel angelegt, ID in `web/consent.js` eingetragen
- [ ] Conversions API über den Shopify-Vertriebskanal
- [ ] Domain fokuwa.de verifiziert
- [ ] Datenschutzerklärung auf die Tracking-Fassung umgestellt (`legal/datenschutzerklaerung-fokuwa.md`)
- [ ] Testkauf: Feuern PageView, ViewContent und Purchase?
- [ ] **Gate 1 und Gate 2 bestätigt** — ohne WEEE-Nummer geht keine Anzeige live

*Quellen zur Struktur (19.07.2026): [Wevion](https://wevion.ai/en/blog/meta-ads-campaign-structure-guide/) · [adcompany DACH-Guide](https://adcompany.net/blog/meta-ads-guide-2026) · [CBO vs. ABO 2026](https://www.always-improve.com/blog/cbo-vs-abo-kampagnenstruktur-meta-ads-2026) · [mediarenner KMU](https://www.mediarenner.de/blog/meta-ads-2026-so-schalten-kmu-profitable-werbung)*
