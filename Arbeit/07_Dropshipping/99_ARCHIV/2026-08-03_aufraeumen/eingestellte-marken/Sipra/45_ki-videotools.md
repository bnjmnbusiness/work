# KI-VIDEOTOOLS — Produktvideos aus Standbildern

*Recherchiert 2026-07-23 für Sipra · gilt sinngemäß für alle Marken*

---

## Drei Dinge, die die Ausgangslage bestimmen

**1. Sora ist tot.** OpenAI hat die Sora-App und sora.com am **26.04.2026** abgeschaltet, die API läuft nur noch bis **24.09.2026** aus. Fällt komplett aus der Auswahl.

**2. Die EU-Kennzeichnungspflicht greift am 02.08.2026** — Art. 50 KI-VO. Das betrifft die ersten Videos, die hochgeladen werden, nicht irgendwann.

**3. Glas ist für KI-Video der schwierigste Fall überhaupt.** Transparenz, Lichtbrechung, Flüssigkeit und Eis sind genau die vier Dinge, an denen die Modelle scheitern. Bei Sipra ist das kein Randproblem, sondern das Kernprodukt.

---

## 1. Allgemeine Bild-zu-Video-Tools

| Tool | Einstiegspreis | Gratis-Stufe | Ton | Kommerziell im Gratis-Tarif |
|---|---|---|---|---|
| **Kling AI** | **6,99 $/Mon** (Standard, 660 Credits) | 66 Credits/Tag, 5 Sek., 720p, Wasserzeichen | ab Kling 3.0 | **Nein** — „personal use only" |
| **Google Veo 3.1** (Flow / AI Pro) | **21,99 €/Mon** (DE-Preis) | Flow: 50 Credits/Tag | **ja, nativ — bester Ton am Markt** | unklar |
| Runway | 12 $/Mon jährl. | **125 Credits EINMALIG** (nicht monatlich) | begrenzt | nein |
| Pika | 8 $/Mon | 80 Credits/Mon, 480p, Wasserzeichen | ja | **Nein** |
| Luma („Luma Agents") | **30 $/Mon** | **keine Gratis-Stufe mehr** | ja | entfällt |
| Hailuo / MiniMax | 14,99 $/Mon | ja, begrenzt | ja | nein |
| Higgsfield (Aggregator) | 15 $ Starter **ohne Veo 3** · Plus 49 $ | 10 Credits/Tag, Wasserzeichen | je nach Modell | nein |
| Seedance 2.0 | 9 $/Mon | — | ja | nein |
| ~~OpenAI Sora~~ | — | — | — | **abgeschaltet** |

> **Korrektur zu verbreiteten Blog-Angaben:** Luma hat sich zu „Luma Agents" umgebaut, kostet ab 30 $/Monat und hat **keine kostenlose Stufe** mehr — fast alle Vergleichsartikel sind hier veraltet. Runways „Gratis-Tarif" sind 125 **einmalige** Credits, also 2–3 Videos. Beide sind unattraktiver, als die Rankings suggerieren.

**Higgsfield ist kein eigenes Modell**, sondern bündelt Veo 3, Kling 3.0 und Seedance 2.0 — der 15-$-Tarif sperrt aber ausgerechnet Veo 3.

---

## 2. E-Commerce-spezifische Tools

| Tool | Preis | Was es kann | Für Sipra |
|---|---|---|---|
| **Pippit** (ByteDance/CapCut Commerce) | Gratis-Stufe mit Tages-Credits | Produktlink → Video, TikTok-Shop-/Shopify-nativ, 9:16, Untertitel, Trend-Sounds | **ja — als Schnitt- und Ausspielschicht** |
| Creatify | Starter 39 $ | URL → UGC-Werbevideo, 1.500 KI-Schauspieler | nur bei Wunsch nach sprechenden Avataren |
| Arcads | pro Video | Massentest von Hooks mit KI-Darstellern | erst bei laufendem Ad-Budget |
| InVideo / Predis | 20–40 $ | Vorlagen, Social-Planung | nicht nötig |

Diese Tools erzeugen **keine besseren Produktbewegungen** — sie sind Verpackung (Skript, Stimme, Untertitel, Format, Avatar). Die eigentliche Animation kommt bei allen aus denselben Basismodellen. **Also: Bewegung bei Kling/Veo erzeugen, Zusammenbau bei Pippit** — nicht umgekehrt.

⚠️ **Vorbehalt Pippit/CapCut:** ByteDance-Bedingungen räumten sich in der Vergangenheit weitreichende Lizenzen an hochgeladenen Inhalten ein. Vor dem Upload der Produktfotos die aktuellen Bedingungen lesen.

---

## 3. Lizenzlage

**Klare Regel: Keine relevante Gratis-Stufe erlaubt kommerzielle Nutzung.**

- **Kling frei** — „personal, non-commercial", Wasserzeichen. Kommerzielle Rechte erst ab **6,99 $**.
- **Pika frei** — keine kommerziellen Rechte. Erst ab **8 $**.
- **Runway frei** — 125 Einmal-Credits, Wasserzeichen.
- **Luma** — kommerzielle Rechte in allen Bezahlstufen, keine Gratis-Stufe.
- **Hailuo** — alle Bezahlpläne: Wasserzeichen weg + kommerzielle Rechte.

⚠️ **Ungeklärt bei Kling:** Zwei Quellen referieren widersprüchlich eine **Namensnennungspflicht** und sogar eine Klausel, die kommerzielle Verwertung ohne schriftliche Genehmigung untersagt — im Widerspruch zur beworbenen „commercial use"-Zusage der Bezahltarife. Die offizielle Seite war technisch nicht abrufbar (HTTP 446). **Vor der ersten Anzeige im eingeloggten Konto selbst nachlesen.** Praktisch entschärft es sich, weil nach EU-Recht ohnehin gekennzeichnet werden muss.

💡 **Steuerlicher Nebenaspekt (§ 19 Kleinunternehmer):** Diese Abos sind B2B-Leistungen aus dem Ausland (Google Ireland, Kuaishou/Singapur, USA). Das löst **Reverse-Charge nach § 13b UStG** aus — die Umsatzsteuer wird selbst geschuldet und muss angemeldet werden, **obwohl Kleinunternehmer**. Dafür wird die **USt-IdNr.** gebraucht, die laut `00_FIRMA/` noch offen ist. Gilt schon ab dem ersten 7-$-Abo. **Mit der Steuerberatung klären, bevor abonniert wird.**

---

## 4. Was technisch realistisch ist

**Grundsatz aller Praxisquellen:** Für Produktvideos **immer Bild-zu-Video aus einem echten Produktfoto**, niemals Text-zu-Video. Nur so bleiben Form, Farbe und Proportion erhalten.

**Wo die Modelle systematisch scheitern:** Hände (verschmolzene Finger, sechster Finger) · Flüssigkeiten und Physik (die Modelle haben keine Physiksimulation, sondern Bewegungsstatistik gelernt — Flüssigkeit fließt nach oben, Objekte durchdringen einander) · Text und Logos (driften, flackern, verformen sich) · zeitliche Kohärenz (Einzelbilder fotorealistisch, aber das Objekt verändert über Sekunden seine Gestalt).

| Wunsch-Szenario | Aussicht | Warum |
|---|---|---|
| **Kamerafahrt um das Produkt** | ⭐⭐⭐⭐⭐ | Produkt statisch, nur Kamera bewegt sich. Klings Stärke (Drehteller, Orbit, Makro-Zoom). **Damit anfangen.** |
| **Becher wird präsentiert** | ⭐⭐⭐ | Geht, solange die Hand **schon im Ausgangsfoto** ist und sich kaum bewegt. Eine neu erfundene Hand misslingt meist |
| **Hand rührt im Matcha** | ⭐⭐ | Hand + Flüssigkeit + Rotation = drei Schwachstellen gleichzeitig. Teuer |
| **Eiswürfel fallen ins Glas** | ⭐ | Aufprallphysik + Transparenz + Lichtbrechung + Spritzer. Der schwerste Fall |

**Die Zusatzhürde bei Sipra:** Das Produkt ist transparent und sieht aus wie Glas. Lichtbrechung und Spiegelungen sind für Diffusionsmodelle besonders instabil — der Halm kann im Clipverlauf Kontur oder Brechung ändern.
➜ **Clips auf 3–5 Sekunden begrenzen.** Je kürzer, desto weniger Zeit hat das Modell, das Produkt zu verformen. Für TikTok/Reels ohnehin die richtige Länge; lieber mehrere kurze saubere Clips schneiden als einen langen mit einem Fehler.

**Arbeitsweise:** 5–10 Generierungen pro Einstellung einplanen, davon ist etwa eine brauchbar. Das ist normal und gehört ins Budget.

---

## 5. ⚖️ Recht — hier liegt das größte Risiko

### 5.1 EU AI Act, Art. 50 — ab 02.08.2026

- **Abs. 2** verpflichtet den **Anbieter** (Google, Kling), Outputs maschinenlesbar zu markieren. **Nicht unsere Aufgabe.** Für Systeme, die vor dem 02.08.2026 auf dem Markt waren, ist diese Pflicht bis **02.12.2026** gestreckt.
- **Abs. 4** verpflichtet den **Betreiber** — das sind wir, sobald selbst generiert wird — offenzulegen, dass Inhalte künstlich erzeugt wurden. Erfasst sind „Deepfakes", und die Definition ist **weit**: KI-Inhalte, die *existierenden Personen, Objekten, Orten oder Ereignissen* ähneln und authentisch wirken könnten. **Ein fotorealistisches Video unseres realen Produkts fällt darunter.**
- Offenlegung muss „klar und erkennbar, spätestens bei der ersten Wahrnehmung" erfolgen. Ein verstecktes Metadaten-Wasserzeichen genügt **nicht**.
- **Ausnahmen greifen nicht:** „Menschliche redaktionelle Kontrolle" befreit nur **Texte**, nicht Videos. Die Kunst-/Satire-Ausnahme reduziert die Pflicht, hebt sie nicht auf.
- Bußgeld bis 15 Mio. € oder 3 % des weltweiten Jahresumsatzes.
- Wer nur eine Agentur beauftragt, ohne über den KI-Einsatz zu entscheiden, ist **nicht** Betreiber. Bei Eigenproduktion sind wir es.
- Die finalen Leitlinien der EU-Kommission wurden am **20.07.2026** verabschiedet.

### 5.2 Deutschland: § 5 UWG ist die realere Gefahr

Das KI-VO-Bußgeld trifft einen Einzelunternehmer praktisch selten. **Die Abmahnung nach § 5 UWG kommt schneller und tut sofort weh:** fehlende oder unklare KI-Kennzeichnung ist als irreführend angreifbar — Abmahnung, Unterlassungserklärung, einstweilige Verfügung, Kampagnenstopp. Besonders, wenn KI-Bilder als echte Fotos präsentiert werden.

### 5.3 TikTok und Meta — die Kennzeichnung passiert ohnehin automatisch

- **TikTok** verlangt Kennzeichnung realistischer KI-Inhalte; für **bezahlte Ads und Branded Content gelten dieselben Regeln** wie organisch. TikTok war die erste Videoplattform mit **C2PA Content Credentials** und hat über 3 Mrd. Videos als KI-generiert markiert.
- **Meta** setzt das „AI info"-Label **automatisch**, wenn eigene KI-Werkzeuge oder C2PA-Metadaten Dritter erkannt werden. **Nicht offengelegte KI-Inhalte sind ein aktiver Ablehnungsgrund für Ads** — schon heute. Keine Daten, dass das Label die Performance senkt; es sitzt versteckt unter „Info zu dieser Werbeanzeige".

➜ Veo- und Kling-Ausgaben tragen C2PA-Metadaten. **Verstecken ist technisch nicht möglich und bringt nur Ablehnungen.** Also von Anfang an offen kennzeichnen — es kostet nichts.

### 5.4 ⚠️ Der Sipra-Sonderfall: Bilder treffen Aussagen

Der wichtigste Punkt, und er steht in keinem Tool-Vergleich.

Für Sipra gilt ein hartes Verbot von Materialaussagen (`50_recht.md`). Erlaubt ist ausschließlich **„Sieht aus wie Glas. Splittert nicht wie Glas."**
**Ein Video kann diese Aussagen treffen, ohne ein Wort zu sagen.** Rechtlich zählt der Gesamteindruck, nicht nur der Text.

**Verboten in der Bildsprache:**

- ❌ **Kein Fallenlassen, Aufprallen, Abprallen** des Halms oder Bechers → das ist die Bildaussage „bruchsicher"/„unzerbrechlich"
- ❌ **Kein Gegenschnitt „echtes Glas zersplittert / Sipra nicht"** → dieselbe Aussage, nur als Bild
- ❌ **Keine Spülmaschine im Bild** → impliziert „spülmaschinenfest"
- ❌ **Kein heißer Kaffee, kein Dampf, keine dampfende Tasse** → impliziert Hitzebeständigkeit und Lebensmitteltauglichkeit bei Hitze
- ❌ **Keine eingeblendeten Material-Siegel oder Symbole** (Glas-Gabel-Symbol, BPA-frei-Icon) — **die KI erfindet solche Zeichen unaufgefordert**, jeder Clip ist darauf zu prüfen

✅ **Erlaubt und stark:** kalte Getränke, Matcha, Eiskaffee, Ästhetik, Kamerafahrten, Tischszenen, Farbe, Licht, die Glasoptik selbst.

> Glücksfall: „Eiswürfel fallen ins Glas" ist technisch der schwerste Fall **und** wäre rechtlich die riskanteste Bildsprache. Das Szenario fällt aus zwei unabhängigen Gründen weg.

---

## 6. Empfehlung: 3 Tools, Reihenfolge, Budget

### Schritt 1 — **Kling AI Standard · ~7 $/Monat · hier anfangen**
Bestes Preis-Leistungs-Verhältnis für genau diesen Anwendungsfall. Kling führt laut mehreren Praxistests bei Drehteller-Rotation, Kameraorbit und Makro-Zoom — also bei den Einstellungen mit der höchsten Erfolgsquote. Günstigste seriöse kommerzielle Lizenz am Markt.
**Erst gratis testen** (66 Credits/Tag) — aber **nichts davon veröffentlichen**, der Gratis-Tarif ist ausdrücklich nicht-kommerziell und trägt Wasserzeichen. Bei überzeugenden Ergebnissen für 7 $ freischalten und dieselben Prompts sauber neu rendern.
*Erste Aufgabe: je eine langsame Kamerafahrt um Halm und Becher, 4 Sekunden.*

### Schritt 2 — **Google Veo 3.1 · Google AI Pro, 21,99 €/Monat · für Hero-Clips mit Ton**
Der einzige Anbieter mit wirklich gutem **nativem Ton**. Teurer, deshalb gezielt für 2–3 Aushängeschilder, nicht für Massentests.
**Vorher gratis prüfen:** Google Flow gibt Nicht-Abonnenten aktuell 50 Credits/Tag.

### Schritt 3 — **Pippit · Gratis-Stufe · Zusammenbau und Ausspielung**
Nicht zum Generieren, sondern zum Fertigmachen: 9:16, Untertitel, Trend-Sounds, Shopify-/TikTok-nahe Ausspielung. Von ByteDance, also nah an der TikTok-Ästhetik.

| Variante | Monatlich | Sinnvoll für |
|---|---|---|
| **Minimal** | **~7 $** (nur Kling) | Erster Monat — herausfinden, ob es trägt |
| **Empfohlen** | **~30 €** (Kling + Google AI Pro) | Ab Monat 2, wenn Kling überzeugt hat |
| Nicht nötig | Runway, Luma, Creatify, Arcads | erst bei laufendem Ad-Budget |

**Zeitplan:** Monat 1 nur Kling, ausschließlich Kamerafahrten um statische Produkte. Hände und Rührbewegungen erst, wenn die einfachen Clips sitzen.

### Ab Tag 1, unabhängig vom Tool

1. **Jedes KI-Video kennzeichnen** — den KI-Schalter in TikTok/Instagram setzen **und** sichtbar im Video oder in der Caption vermerken. Kostet nichts, deckt AI Act, UWG und Plattformregeln gleichzeitig ab.
2. **Jeden Clip gegen die Bildsprache-Liste (§ 5.4) prüfen** — kein Fallen, kein Aufprall, keine Spülmaschine, kein heißes Getränk, keine erfundenen Siegel.
3. **Frame für Frame auf Produkttreue prüfen** — verformt sich der Halm? Ändert die Brechung ihre Richtung? Erscheint ein Logo, das es nicht gibt?
4. **USt-IdNr. und Reverse-Charge** mit der Steuerberatung klären, **bevor** das erste Abo läuft.

---

## 7. Offene Punkte

- **Klings Nutzungsbedingungen** — offizielle Seite technisch nicht abrufbar (HTTP 446), widersprüchliche Sekundärangaben. Im eingeloggten Konto selbst nachlesen.
- **Google Flow Gratis-Stufe** — 50 Credits/Tag sind belegt; **ob die Gratis-Stufe kommerzielle Nutzung erlaubt, ist ungeklärt.** Nur zum Testen nutzen.
- **Wie viele Videos 50 Credits ergeben** — Angaben schwanken stark (eine Quelle: ~50 Credits pro Veo-3-Clip mit Ton = 1/Tag; eine andere: ~12 Videos/Tag). Selbst ausprobieren.
- **Pippits Bezahlpreise** — abgerufene Seite lieferte unplausible Werte, vermutlich andere Währung. Nur die Gratis-Stufe ist belegt (und nur die wird empfohlen).
- **TikToks 4-Stufen-Sanktionssystem** — nur aus Sekundärquellen. Die Kennzeichnungspflicht selbst ist über TikToks Newsroom belegt.
- **Hailuo/MiniMax und Higgsfield** — Preise nur über Sekundärquellen.
- **Kein Vergleichstest prüft transparente Glasprodukte systematisch.** Die Einschätzung zur Lichtbrechung ist aus allgemeinen Kohärenzschwächen abgeleitet — **begründete Vermutung, kein Messergebnis.** Der erste eigene Test klärt das in einer Stunde.

---

## Quellen

**Sora-Abschaltung:** [Variety](https://variety.com/2026/digital/news/openai-shutting-down-sora-video-disney-1236698277/) · [NBC News](https://www.nbcnews.com/tech/tech-news/openai-shuttering-sora-video-generating-service-rcna264989) · [CNN](https://edition.cnn.com/2026/03/24/tech/openai-sora-video-app-shutting-down)
**Preise (offiziell):** [Runway](https://runwayml.com/pricing) · [Pika](https://pika.art/pricing) · [Luma](https://lumalabs.ai/dream-machine/pricing) · [Creatify](https://www.creatify.ai/pricing) · [Pippit](https://www.pippit.ai/pricing) · [Google One](https://one.google.com/about/plans)
**Preise (sekundär):** [Kling](https://magichour.ai/blog/kling-ai-pricing) · [Higgsfield](https://www.vo3ai.com/higgsfield-ai-pricing) · [MiniMax](https://felloai.com/minimax-pricing/) · [Google Flow Credits](https://support.google.com/googleone/thread/450387797)
**Lizenzen:** [Kling ToS-Analyse](https://www.glbgpt.com/hub/can-i-use-kling-ai-for-commercial-use/) · [Milvus](https://milvus.io/ai-quick-reference/can-kling-ai-be-used-commercially)
**Technische Grenzen:** [Roboneo](https://www.roboneo.com/blog/limitations-of-ai-video-generation) · [Shhots E-Commerce-Test](https://shhots.ai/blog/best-ai-image-to-video-for-ecommerce/) · [Morphed](https://morphed.app/blog/ai-video-generator-for-ecommerce)
**EU AI Act:** [Art. 50 Volltext](https://artificialintelligenceact.eu/article/50/) · [Sidley](https://datamatters.sidley.com/2026/06/24/eu-ai-act-transparency-obligations-preparing-for-compliance-by-2-august-2026/) · [Bird & Bird zu den finalen Leitlinien](https://www.twobirds.com/en/insights/2026/european-commission-adopts-final-guidelines-on-ai-act-article-50-transparency-obligations-first-impr)
**Deutschland/UWG:** [Prigge Recht](https://www.prigge-recht.de/ki-kennzeichnungspflicht/) · [Online-Marketingrecht](https://www.onlinemarketingrecht.de/2026/07/ki-kennzeichnungspflicht-in-der-werbung-ab-august-2026-was-agenturen-jetzt-wissen-muessen/) · [NRW.BANK](https://www.nrwbank.de/de/unternehmen/nrw-bank-innovationspartner/aktuelles/ki-verordnung-ab-2-august-2026-gilt-die-kennzeichnungspflicht)
**Plattformen:** [TikTok Newsroom C2PA](https://newsroom.tiktok.com/more-ways-to-spot-shape-and-understand-ai-content?lang=en) · [Meta AI-Ad-Labels](https://commonthreadco.com/blogs/coachs-corner/meta-ai-ad-labels-mandatory-disclosure-ecommerce-2026)
