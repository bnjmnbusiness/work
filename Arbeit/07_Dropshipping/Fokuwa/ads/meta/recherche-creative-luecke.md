## Creative-Bestand gegen Bedarf — Fokuwa Meta Ads

### 1. Abdeckung der Matrix: 6 von 15 Zellen

Die Matrix in `ads/meta/creative-matrix.md` definiert pro Produkt 5 Angles x 3 Hooks = 15 Basis-Creatives. Gebaut sind 6 Kombinationen, verteilt über drei Produkte:

| Angle | Hook | Produkt | Status | Datei |
|---|---|---|---|---|
| 1 Absicht | 1.1 | — | **FEHLT** | — |
| 1 Absicht | 1.2 | — | **FEHLT** | — |
| 1 Absicht | 1.3 | — | **FEHLT** | — |
| 2 Scham | 2.1 | LB01 | vorhanden | `FW-LB01_A2_H21_4x5_v1.jpg` + `_1x1_` |
| 2 Scham | 2.2 | PT01 | vorhanden | `FW-PT01_A2_H22_4x5_v1.jpg` |
| 2 Scham | 2.3 | LB02 | vorhanden (Text weicht ab) | `FW-LB02_A2_H23_4x5_v1.jpg` + `_1x1_` |
| 3 Gerät | 3.1 | LB01 | vorhanden | `FW-LB01_A3_H31_4x5_v1.jpg` |
| 3 Gerät | 3.2 | PT01 | vorhanden | `FW-PT01_A3_H32_4x5_v1.jpg` + `_1x1_` |
| 3 Gerät | 3.3 | — | **FEHLT** | — |
| 4 Lernen | 4.1–4.3 | — | **FEHLT (alle drei)** | — |
| 5 Ehrlich | 5.1 | — | **FEHLT** | — |
| 5 Ehrlich | 5.2 | — | **FEHLT** | — |
| 5 Ehrlich | 5.3 | PT01 | vorhanden | `FW-PT01_A5_H53_4x5_v1.jpg` |

Für das Startprodukt **FW-PT01 existieren genau drei Creatives**. Die Anzeigengruppe braucht 5–6.

### 2. Der teuerste Fehler im Bestand

`creatives/README.md` Zeilen 22–26 begründet das Fehlen von Angle 1 so: die Zahlen seien nicht belegbar, und `research/insights.md` enthalte den Gegenbefund der gesunkenen Handynutzung.

**Das ist nachweislich falsch.** `research/insights.md` Zeilen 45–49:

- Zeile 46: „23,9 Stunden pro Woche" ✅ mit Quell-URL (Postbank Digitalstudie 2026, Erhebung Mai 2026, 3.050 Befragte)
- Zeile 49: „31 Prozent von ihnen möchten sie in den kommenden zwölf Monate sogar weiter reduzieren" ✅, gleiche Quelle, dort ausdrücklich als **„stärkste Zahl im ganzen Research"** markiert

Die README hat den Gegenbefund (Nutzung gesunken) mit den Hooks selbst verwechselt. Der Gegenbefund entwertet Hooks im Stil „immer mehr Bildschirmzeit" — die Angle-1-Hooks sind aber genau die Formulierung, die diesen Befund korrekt umgeht. Angle 1 wurde also aus einem Missverständnis heraus zurückgehalten.

### 3. Ein Drittel des Bestands ist unbewerbbar

Drei der neun Dateien gehören zu **FW-LB01 (Box groß)**. Das Briefing und `creative-matrix.md` Zeile 52 schließen dieses Produkt bei BE-ROAS 8,31 explizit von der Bewerbung aus. Die Creatives sind handwerklich in Ordnung, aber derzeit nicht schaltbar.

### 4. Namenskonvention: drei Varianten im Umlauf

| Quelle | Muster | Beispiel |
|---|---|---|
| Dateien | `[SKU]_A[n]_H[nn]_[Format]_[v]` | `FW-PT01_A3_H32_4x5_v1` |
| `creative-matrix.md` Z. 166 | `[SKU]_[AngleWort]_H[n]-[n]_...` | `FW-PT01_Scham_H2-1_9x16_v1` |
| Skill `fokuwa-ads` | `[SKU]_[AngleWort]_H[0n]_...` | `FW-LB01_ScreenTime_H02_9x16_v1` |

Keine zwei stimmen überein. Zusätzlich existiert im Skill ein Angle-Name („ScreenTime"), der in der Matrix gar nicht vorkommt. Da `creative-matrix.md` Zeile 168 als Zweck der Konvention ausdrücklich nennt, „welcher **Angle** gewinnt" auswerten zu können, sollte der Angle als Wort stehen — `A2` ist im Meta-Reporting nicht lesbar.

Der Format-Token ist **kein** Widerspruch: dass die Matrix `9x16` als Beispiel nennt und die Dateien `4x5` tragen, ist korrektes Verhalten einer Variablen.

### 5. Inhaltlicher Widerspruch

`FW-LB02_A2_H23` trägt laut README Zeile 16 den Hook „Du siehst dein Handy die ganze Zeit." Matrix-Hook 2.3 lautet aber „Selbst wenn dein Handy keinen Mucks macht: Es liegt da. Und es lockt." Die Datei ist damit unter einer Hook-Nummer abgelegt, die einen anderen Text bezeichnet — jede spätere Angle-Auswertung wäre verfälscht.

### 6. Startset für die eine Anzeigengruppe

Ad-Set `FW-PT01_Breit_DE`, Kampagne `FW_Verkauf_2607`. Alle sechs für dasselbe Produkt, weil `creative-matrix.md` Zeile 36 genau das vorschreibt.

| # | Dateiname | Angle | Herkunft |
|---|---|---|---|
| 1 | `FW-PT01_Absicht_H11_9x16_v1` | 1 Absicht | **neu** — stärkste belegte Zahl |
| 2 | `FW-PT01_Scham_H22_9x16_v1` | 2 Scham | 4:5 vorhanden, umformatieren |
| 3 | `FW-PT01_Geraet_H32_9x16_v1` | 3 Gerät | 4:5 vorhanden, umformatieren |
| 4 | `FW-PT01_Lernen_H41_9x16_v1` | 4 Lernen | **neu** |
| 5 | `FW-PT01_Ehrlich_H53_9x16_v1` | 5 Ehrlich | 4:5 vorhanden, umformatieren |
| 6 | `FW-PT01_Geraet_H32_1x1_v1` | 3 Gerät | existiert — statische Kontrolle |

**Begründung über Angle-Vielfalt:** Plätze 1–5 decken jeden der fünf Angles genau einmal ab. `creative-matrix.md` Zeile 189 formuliert die Frage der Woche 1 als „Welcher **Hook** hält Leute?" — diese Frage ist nur beantwortbar, wenn kein Angle doppelt läuft. Zwei Creatives desselben Angles würden dessen Budgetanteil verdoppeln und die Messung verzerren.

Platz 6 ist bewusst ein bereits laufender Angle in einem anderen **Format**. Damit misst das Set nebenbei Video gegen Statisch, ohne einen sechsten Angle einzuführen — das entspricht Skript E („Läuft als Kontrollgruppe gegen die Videos", Zeile 157).

Angle 1 gehört auf Platz 1, weil `insights.md` Zeile 49 die Zahl als stärkste im Research führt und sie Kaufabsicht statt Elend beschreibt. Sie wurde bisher zu Unrecht zurückgehalten.

### 7. Fehlende Formate

**9:16 fehlt vollständig.** Neun Dateien, davon sechs 4:5 und drei 1:1 — kein einziges 1080x1920. `creative-matrix.md` Zeile 50 setzt 9:16 als Format der Wahl, weil Reels und Stories die günstigsten Platzierungen sind.

Ursache liegt im Werkzeug: `assets/bildbearbeitung/creative.sh` Zeile 29 kennt nur zwei Zweige (`11` → 1080x1080, sonst 1080x1350). Ein dritter Zweig für `916` mit etwa `BILDH=1200` genügt; die restliche Logik ist höhenagnostisch, der Hook-Verkleinerungsloop in Zeilen 54–61 greift automatisch.

Weiter fehlt 1:1 zu `FW-PT01_A2_H22` und `FW-PT01_A5_H53` — nur drei der sechs 4:5-Creatives haben eine quadratische Entsprechung.

### 8. Was ohne eigene Fotos und ohne Video machbar ist

Vier freigestellte Produktbilder liegen fertig in `web/img/`: `fokus-wuerfel.jpg`, `timer-box-gross.jpg`, `timer-box-klein.jpg`, `fokus-wuerfel-laden.jpg`. Damit **sofort** herstellbar:

1. **Alle fehlenden PT01-Creatives als Standbilder** — `creative.sh` braucht Bild, Hook, Preis, Ausgabe. Ein Befehl pro Datei, Sekunden Laufzeit.
2. **9:16-Fassungen aller bestehenden Creatives**, sobald das Format im Skript ergänzt ist.
3. **Reine Textkarten ohne Produktfoto** — Hook auf Tannengrün, Wortmarke mit Goldpunkt. Die Angle-4- und Angle-5-Hooks funktionieren ohne Produktabbildung, weil sie eine Situation beschreiben, kein Objekt. Technisch belegt durch `web/img/challenge-og.jpg` und `fokuwa-og.jpg` — beide sind reine Typo-Bilder, laut `bild-audit.md` Zeilen 111–120 mit derselben Methode gebaut.
4. **Bewegung ohne Dreh:** aus einer 9:16-Standbildserie lässt sich in CapCut eine Slideshow mit hartem Schnitt bauen. Kein Ersatz für echtes Material, aber lauffähig für den Formattest.

**Nicht machbar:** Skripte A–D aus `creative-matrix.md` Zeilen 117–154. Alle vier setzen Handbewegung und Umdrehen des Würfels voraus — das braucht ein Muster. Skript B braucht zusätzlich einen echten Bildschirmzeit-Screenshot, Zeile 135 verlangt das ausdrücklich.

**FW-EP01 (Ohrstöpsel) ist blockiert.** `_Doku/bild-audit.md` Zeile 16: kein Bild ohne Störung, eines trägt „Noise reduction to 30 dB" — ein dB-Wert, der nach PSA-Verordnung ohnehin nicht beworben werden darf. Zeilen 21–24 stellen zusätzlich in Frage, ob es sich überhaupt um ein passives Produkt handelt. Vor der Musterprüfung kein Creative.

### 9. Zwei Vorbehalte zu diesem Bericht

Ich habe die neun JPGs nicht visuell geöffnet, sondern aus Dateinamen, Dateigrößen und der README-Tabelle geschlossen. Ob Freistellungskanten, Textumbruch und Kontrast tatsächlich tragen, ist damit **nicht** verifiziert — bei `timer-box-klein` warnt `bild-audit.md` Zeile 17 ausdrücklich vor der schwierigen Toleranz.

Der Ziel-CPA von 6,01 EUR bei FW-LB01 wirkt neben BE-ROAS 8,31 und den drei anderen Produkten rechnerisch auffällig. Ich habe `plan/unit-economics.md` nicht gelesen und kann das nicht beurteilen — für die Empfehlungen oben ist es folgenlos, weil LB01 ohnehin ausgeschlossen ist.

---

## Nicht belegt / offen

- Ob die 31-%-Zahl bei Meta als Werbeaussage durchgeht, konnte ich nicht prüfen - belegt ist die Zahl, ihre Zulässigkeit in der Anzeigenprüfung ist eine andere Frage.
- Ob der Textanteil der bestehenden Creatives (README Zeile 62 schätzt 'rund 40 % der Fläche') die Meta-Auslieferung tatsächlich drosselt - das zeigt erst die Vorschau im Werbeanzeigenmanager.
- Ich habe die 9 JPGs nicht visuell geöffnet, sondern nur Dateinamen, Größen und die README-Tabelle ausgewertet. Ob Bildqualität, Textumbruch und Freistellungskanten tatsächlich sauber sind, ist damit nicht verifiziert.
- Ob FW-PT01_A2_H22 und FW-PT01_A5_H53 auch als 1:1 existieren - die README Zeile 18 nennt nur drei 1:1-Fassungen (PT01/H32, LB01/H21, LB02/H23), was zum Listing passt, aber die 4:5-Fassungen der beiden anderen PT01-Creatives haben keine quadratische Entsprechung.
- Ob es eine Datei plan/website-umbau.md gibt, auf die sich die README Zeile 33 für die Marken-DNA beruft - nicht geprüft.
- Der Ziel-CPA von 6,01 EUR für FW-LB01 bei gleichzeitig BE-ROAS 8,31 wirkt rechnerisch inkonsistent zu den anderen drei Produkten; ich habe plan/unit-economics.md nicht gelesen und kann das weder bestätigen noch entkräften.

---

## Gegenprobe des Skeptikers

**Nicht haltbar bzw. zu entschärfen: 5, 6, 7, 9 — teilweise 4 und 8.**

**7 ist die schwächste Aussage.** Es gibt keine drei gleichrangigen Konventionen. Das Briefing setzt `[SKU]_[Angle]_[HookNr]_[Format]_[Version]` — genau das machen die Dateien (`FW-PT01_A3_H32_4x5_v1`). Verbindlich ist also die Datei-Schreibweise; `creative-matrix.md` Zeile 166 und der Skill sind veraltete Doku, keine Alternativen. Aufwand: zwei Zeilen Doku korrigieren, keine Datei umbenennen.

**6 überzeichnet.** Die Matrix-Zeile lautet „Format: 9:16 **Video**" — der fehlende Baustein ist das Video, nicht der Zuschnitt. Ohne Produktfotos/Dreh gibt es kein 9:16-Video, egal was `creative.sh` kann. Und Meta beschneidet 4:5 in Reels/Stories automatisch; ein fehlendes 9:16 ist kein Startblocker. Umgekehrt sind die drei 1:1-Fassungen die eigentlich überflüssigen — 4:5 ist im Feed das bevorzugte Format. Ein Format-Zweig `916` (H=1920) in `creative.sh` ist Minutenarbeit.

**5 rechnet zu eng.** LB02 ist mit BE-ROAS 1,67 werbbar; mit 3× PT01 + 2× LB02 sind fünf brauchbare Assets da, also am unteren Rand des Ziels. Wichtiger: bei 20 €/Tag und einer Anzeigengruppe bekommt jedes Creative bei sechs Stück ~3 €/Tag — mehr Creatives verteilen das Signal weiter, statt es zu schärfen. „Mindestens 2 bis 3 fehlen" ist eine Doku-Regel, kein Lernproblem. Drei bis vier starke PT01-Assets sind bei diesem Budget die bessere Wahl.

**9 stimmt so nicht.** In `web/img/` liegen zwar vier freigestellte Produktbilder, aber davon gehören zwei zu PT01 (eins davon Detail „laden"), eins zu LB01 (nicht bewerbbar), eins zu LB02. Für bewerbbare Produkte bleiben real drei Fotos — daraus entstehen keine beliebig vielen neuen Motive. `creative.sh` erwartet zudem ein Bild als Argument; reine Text-auf-Fläche-Karten sind derzeit nicht vorgesehen.

**4 ist faktisch richtig, aber die Schlussfolgerung „unbewerbbar = verschwendet" nicht.** `unit-economics.md` Zeile 65/70: mit dem Ryan-EK 24,12 € fällt LB01 auf BE-ROAS 2,53 bzw. 2,28 bei 48,95 €. Die drei LB01-Dateien sind geparkt, nicht tot.

**8 ist unverifiziert.** Der Rechercheur hat die JPGs nicht geöffnet — er vergleicht README-Text mit Matrix-Text. Ob auf dem Bild die Kurzfassung oder Hook 2.3 steht, ist offen; im Zweifel ein README-Fehler, kein Creative-Fehler.

**Aufgelöst aus der Unbelegt-Liste:** Der CPA-Widerspruch bei LB01 ist keiner — `unit-economics.md` Zeile 81: DB 6,01 € **ist** der Max-CPA, 49,95 / 6,01 = 8,31. Konsistent. `plan/website-umbau.md` existiert, die README-Referenz stimmt.

**Haltbar und wichtig: 3 und 10.** Die README-Begründung gegen Angle 1 ist nachweislich falsch (`insights.md` Zeile 45–49, beide Zahlen ✅ mit Postbank-URL) — hier liegt der billigste Gewinn. Und EP01 ist tatsächlich blockiert, wobei der Bild-Audit den härteren Punkt nennt: nicht nur „kein Foto", sondern möglicherweise Elektronik → WEEE, an dem der ganze Launch hängt.

**Was in der Liste fehlt und die Entscheidung stärker bestimmt als jede Creative-Lücke:**

Erstens: Gate 1 und Gate 2 (duales System, WEEE-Bestätigung) müssen laut README grün sein, bevor überhaupt eine Anzeige läuft. Solange das offen ist, ist die Creative-Zahl irrelevant.

Zweitens, und das ist der eigentliche Engpass: **kein Purchase-Ereignis**. Bei 20 €/Tag und Ziel-CPA ~19 € liegt die Obergrenze bei rund einer Conversion pro Tag — die Lernphase braucht ~50 pro Woche. Meta kann auf Käufe nicht optimieren, weil das Ereignis gar nicht existiert. Die Matrix-Vorgabe „Optimierung: Kauf" ist unter dieser Bedingung nicht ausführbar; die Entscheidung Proxy-Ereignis vs. Warten auf den Meta-Vertriebskanal gehört vor jede Creative-Frage.

Drittens: **Meta-Ablehnungsrisiko wegen persönlicher Eigenschaften.** Hooks wie „Nicht weil dir Disziplin fehlt" oder „Du siehst dein Handy die ganze Zeit" adressieren den Betrachter unterstellend — Angle 2 ist der Angle mit dem höchsten Prüfrisiko, und es sind vier der sechs vorhandenen Creatives. Das ist ein größeres Problem als die Zulässigkeit der 31-%-Zahl.

Viertens: In der ganzen Liste kommt **kein Anzeigentext** vor (Primärtext, Überschrift, Beschreibung, Ziel-URL je Creative). Ein Bild ist keine Anzeige. Ebenso fehlt die Zuordnung Creative → Landingpage.

Fünftens: keine Aussage darüber, ob der Shop überhaupt kaufbar ist (Zahlungsarten, Passwortschutz, Versandprofil). Traffic auf einen nicht kaufbaren Shop verbrennt Budget und verdirbt zusätzlich das Pixel-Signal.

**Kurz:** Der teure Fehler wäre, jetzt sechs weitere Creatives zu bauen. Die drei billigen Hebel sind: Angle-1-Creative aus der belegten 31-%-Zahl bauen (README-Begründung ist widerlegt), 9:16 in `creative.sh` ergänzen, Doku-Naming auf die Datei-Konvention ziehen. Alles andere hängt an Gate 1/2, Purchase-Event und Kaufbarkeit des Shops.
