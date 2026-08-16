---
name: ordvik-research
description: Ordvik Konkurrenz- und Hook-Recherche — Meta-Werbebibliothek, Amazon-Rezensionen, Reddit. Enthält das 10-Punkte-Raster für Anzeigen-Teardowns, die Ablagestruktur und die Pflicht-Gegenprobe des Skeptikers. Laden bei jeder Recherche zu Wettbewerbern, Hooks, Einwänden oder Preisankern.
---

# Ordvik Research-Skill

Übernommen aus dem Fokuwa-Projekt (`..\Fokuwa\research\`), das diese Methode entwickelt hat. Was dort gut ist, steht hier — angepasst auf Taschen und Reiseorganizer.

**Zahlen kommen aus `_Doku/unit-economics.md`. Nie schätzen.**

---

## Die drei Regeln, die diese Recherche von schlechter unterscheiden

**1. Jede Behauptung braucht eine Quelle, die man wiederfinden kann.** Bei Meta-Anzeigen ist das die **Bibliotheks-ID** und das Auslieferungsdatum. Ohne ID ist ein Fund keine Quelle, sondern eine Erinnerung.

**2. Der Abschnitt „Nicht belegt / offen" ist Pflicht, nicht Kür.** Was nicht geprüft wurde, wird ausdrücklich hingeschrieben — welche Videos ungesehen blieben, welche Landingpage nicht geöffnet wurde, welcher Suchbegriff fehlt. Eine Recherche ohne diesen Abschnitt gilt als unfertig.

**3. Am Ende steht die Gegenprobe des Skeptikers.** Siehe unten. Ohne sie wird die Recherche nicht abgenommen.

---

## Ablage

```
research/
├── insights.md          Hook-Bibliothek · Einwände · Preisanker · Wording-Guide
├── swipes/              je Recherchelauf eine Datei: swipe-JJJJ-MM-TT.md
│   └── (Screenshots als .png daneben, benannt nach Bibliotheks-ID)
└── teardowns/           Einzelanalysen nach 10-Punkte-Raster
```

---

## Das 10-Punkte-Raster (jede Anzeige, eigene wie fremde)

1. **Hook** — die ersten 3 Sekunden bzw. die erste Textzeile
2. **Skript** — der Argumentationsgang in einem Satz
3. **Szene für Szene** — was ist wann zu sehen
4. **Schnitt** — Tempo, Übergänge, Länge
5. **Ton** — Musik, Sprache, Stille
6. **Framework** — PAS, AIDA, Reframe, Szenario, Selbstselektion, reine Produktbeschreibung
7. **Psychologischer Auslöser** — was genau soll der Leser fühlen
8. **Zielgruppe** — für wen ist das erkennbar gemacht
9. **Stärken** — was funktioniert
10. **Übertragbar auf Ordvik?** — ja / nein / nur teilweise, **mit Begründung**

⚠️ **Ein Video, das nicht abgespielt wurde, ist nicht analysiert.** Punkte 1, 3, 4 und 5 stehen bei Videoanzeigen *im Video*, nicht im Anzeigentext. Wer sie aus dem Thumbnail ableitet, erfindet. Dann lieber: „Video ungesehen, Punkte 1/3/4/5 offen."

---

## Wo gesucht wird

| Quelle | Was sie liefert | Zugänglichkeit |
|---|---|---|
| **Meta-Werbebibliothek** (facebook.com/ads/library, Land Deutschland, Filter „Aktive Anzeigen") | Wettbewerber-Copy, Laufzeiten, Bibliotheks-IDs | Im echten Chrome eingeloggt, läuft ohne CAPTCHA |
| **gethookd** (`search_ads` per MCP) | Dieselben Anzeigen, aber **filterbar** — Laufzeit, Anzahl laufender Anzeigen der Marke, Format, Sprache, Land, Kreativ-Kategorie, Tech-Stack | ⛔ **kostet Kredite je gelieferter Zeile.** Filter und Kategorien-IDs: `bildanzeigen` |
| **Amazon-Rezensionen** (1–3 Sterne!) | Die echten Einwände. Der beste Steinbruch für ein Neukonto. | frei |
| **Reddit** (r/onebag, r/HerOneBag, r/travel) | Wie Leute wirklich über Packen reden | frei |
| **TikTok Creative Center** | Für Nischen meist **leer** — kein Fund heißt dort „Werkzeug deckt die Nische nicht ab", nicht „keine Wettbewerber" | frei |

**Suchbegriffe Ordvik:** Organizer Tasche · Handtaschen Organizer · Packwürfel · Packing Cubes · Kulturbeutel hängend · Kabelorganizer · Reiseorganizer · Kosmetiktasche Reise · „Ordnung im Koffer"

**Bekannte Wettbewerber zum Abklopfen:** Bagsmart · Eono · Amazon Basics · Peak Design (Premium-Anker) · Bagail · Vaude/Deuter (Marken-Anker)

---

## ⚠️ Laufzeit ist ein Indiz, kein Beweis

„Seit dem TT.MM.JJJJ ausgeliefert" ist das **Startdatum**, nicht der Nachweis durchgehender Schaltung mit relevantem Budget. Mehrere Bibliotheks-IDs mit demselben Text sind **mehrere Anzeigen**, nicht eine lange laufende. Wer daraus „das läuft seit neun Monaten, also profitabel" macht, hat sich verrechnet.

Ebenso: Im DE-Filter erscheinen auch **pan-europäische Kampagnen**. Eine englischsprachige Anzeige im DE-Filter belegt keinen deutschen Markterfolg.

🔑 **Und dieselbe Warnung gilt für jeden Punktwert einer Anzeigen-Datenbank.** gethookds Stufen (`testing` 1–40 · `scaling` 41–60 · `growing` 61–80 · `optimized` 81–90 · `winning` 91+) sind ein **abgeleiteter Wert eines Drittanbieters, kein Umsatzbeleg** — niemand außerhalb der Marke kennt deren Zahlen. **Als Vorsortierung übernehmen, nie als Qualitätsurteil.** Die Gegenprobe unten bleibt Pflicht, egal was der Wert sagt.

➡️ **Die belastbareren Filter sind die zählbaren:** wie viele Tage läuft die Anzeige (`run_time`) und wie viele Anzeigen fährt die Marke gleichzeitig (`active_ads_count`). Beides sind Handlungen des Wettbewerbers, keine Schätzungen über ihn.

---

## Die Gegenprobe des Skeptikers (Pflichtabschnitt am Ende jeder Recherche)

Nach dem Zusammentragen wird die eigene Arbeit **gegen sich selbst gelesen**. Für jeden Kernbefund:

- **Trägt der Beleg die Behauptung wirklich?** Oder wurde von „mehrere IDs mit gleichem Text" auf „läuft seit Monaten" geschlossen?
- **Ist der Wettbewerber vergleichbar?** Preisklasse, Markenbekanntheit, Bewertungsanzahl, Werbekonto-Historie. Was bei einer Marke mit 75.000 Bewertungen trägt, trägt bei Ordvik nicht.
- **Ist der Schluss bei 20 €/Tag überhaupt umsetzbar?** Zielgruppen-Segmentierung, mehrere Anzeigengruppen, Retargeting-Treppen — vieles ist bei diesem Budget strukturell ausgeschlossen. Ein richtiger Befund kann trotzdem unbrauchbar sein.
- **Was fehlt, das wichtiger wäre als alles Gefundene?** In Fokuwas Recherche war das die Rechnung: Ohne Purchase-Event ist die Creative-Frage zweitrangig. Solche Blocker gehören nach oben, nicht in eine Fußnote.

Am Ende steht eine Liste: **Welche Befunde bleiben belastbar?** Der Rest wird gestrichen oder als unsicher markiert. Eine Recherche, die alle eigenen Befunde überlebt, wurde nicht ernsthaft geprüft.

---

## Was in `insights.md` gehört

| Abschnitt | Inhalt |
|---|---|
| Hook-Bibliothek | ≥ 20 Hooks, gruppiert nach Angle, **jeder mit Quelle** |
| Einwand-Liste | Was hält vom Kauf ab — aus 1–3-Sterne-Rezensionen, mit fertiger FAQ-Antwort |
| Preisanker | Was vergleichbare Produkte kosten, mit Datum und Händler |
| Wording-Guide | Übernehmen / Vermeiden / harte Verbote |
| Teardown-Zusammenfassung | Was die Konkurrenz gut macht · wo unsere Lücke ist · was wir bewusst **nicht** kopieren |
| Nicht belegt / offen | Pflicht |
| Gegenprobe des Skeptikers | Pflicht |

**Hooks werden aus der Bibliothek gezogen, nicht neu erfunden.** Wer beim Creative-Schreiben einen Hook braucht, der dort nicht steht, hat eine Recherchelücke — keine Idee.

---

## Ordvik-Verbote (gelten auch in der Recherche)

Was Wettbewerber tun und wir **nicht** übernehmen:

- **Erfundene Bewertungen, Verkaufszähler, „Bekannt aus"** — Ordvik hat null Bewertungen und sagt das offen. Das ist Position, nicht Schwäche.
- **Fake-Verknappung, Fake-Countdown, erfundene Streichpreise** — ein Countdown, der beim Neuladen von vorn beginnt, wird bemerkt und kostet mehr Vertrauen als er Käufe bringt.
- **Technische Schutzversprechen**, die wir nicht belegen können (wasserdicht ≠ wasserabweisend).
- **Reisezeit-Versprechen**, die an der Lieferzeit von 10–15 Werktagen scheitern („noch rechtzeitig zum Urlaub").

Die Lücke, die kein Wettbewerber besetzen kann: **ehrlich sagen, dass man neu ist.** Marktführer können das strukturell nicht.
