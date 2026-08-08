# Reise-Spender — Higgsfield Marketing Studio: wohin der Text gehört

*Im Konto nachgesehen am 07.08.2026. Ersetzt jede Vermutung über die Oberfläche.*

---

## 1. Der Klickweg — hier steckt die Antwort auf „wo einfügen?"

Es gibt **kein Feld für rohes JSON.** Marketing Studio zeigt das Konzept als **bearbeitbare
Szenen-Kästen**. Die JSON-Klammern sind nur mein Transportformat gewesen — du fügst pro Kasten
den **Fließtext** ein, nicht die Klammern.

**Der Weg:**

1. `higgsfield.ai/marketing-studio`
2. Linke Leiste, Abschnitt **Tools** → **Ad Reference**
   *(nicht „Home", nicht das große Feld „Describe what happens in the ad…" — das ist ein anderer
   Weg ohne Szenen-Editor)*
3. Im Fenster **„GET INSPIRATION FROM VIRAL ADS"**:
   - **Reference Ad Video** → *Upload your video* (dein Referenzclip)
   - Kachel **PRODUCT** → Reise-Spender wählen
   - Kachel **AVATAR** → Valentina wählen
4. **CONTINUE**
5. Higgsfield zerlegt das Referenzvideo in **Szenen** und zeigt sie als Textblöcke.
   **Genau dort** wird der Text unten eingesetzt — Block für Block, Scene 1 in Kasten 1 usw.
6. Erst danach Generieren.

⚠️ **Das ist derselbe Editor, den du schon einmal benutzt hast.** In den Generierungsdaten steht
bei allen drei Videos `final_concept_source: "edited_json"` — der Text im Video kam also **aus
deinen eigenen Szenen-Kästen**, nicht von Higgsfield erfunden.

---

## 2. 🔑 Die eigentliche Fehlerquelle sitzt NICHT in den Szenen

Bevor du die Szenen austauschst: **die Produktbeschreibung selbst erzeugt zwei der Fehler.**
Sie wird bei jeder Generierung mitgelesen und schlägt Szenentexte.

**Aktuell hinterlegt beim grünen Produkt** (`cef9909c-3eae-4d21-a74c-9c62629f60a2`):

> „…four refillable **spray** bottles housed in a compact, **screw-top** case…"

➡️ `spray` erzeugt den Sprühnebel. `screw-top` erzeugt das Aufdrehen. Beides gibt es am Produkt
nicht. Solange das dort steht, kämpfen die Szenentexte dagegen an.

**Beim weißen Produkt** (`33d4d449-cb67-43c4-8170-94a0e082c836`) steht „Spenderflashen" — das ist
schon besser, aber mit Tippfehler und ohne die Mechanik.

**Beide auf diesen Text ändern** (Produkt öffnen → Beschreibung bearbeiten):

```
Ein Reise-Spender mit vier nachfüllbaren Innenflaschen in einem Gehäuse. Die flache
Oberseite ist in vier gleich große Viertelsegmente geteilt, die zusammen ein Kreuz
bilden. Auf jedem Viertel sitzt eine eigene kleine, aufrecht stehende Drucklasche.
Jede Lasche arbeitet einzeln wie ein Seifenspender: herunterdrücken, Flüssigkeit
läuft aus der darunterliegenden Tülle. Es gibt keinen separaten Deckel, kein
Scharnier und keinen Drehverschluss. Nichts wird gedreht, nichts sprüht.
Zum Nachfüllen werden die vier Innenflaschen nach oben aus dem Gehäuse gezogen.
```

---

## 3. Die fünf Szenen zum Einsetzen

Jeweils **ein Block pro Szenen-Kasten**. Die Platzhalter `<<<product:…>>>` und `<<<avatar:…>>>`
**mit einfügen** — daran hängt Higgsfield dein echtes Produkt und deinen Avatar an.

**Scene 1**
```
Close-up of a white 4-in-1 travel dispenser <<<product:33d4d449-cb67-43c4-8170-94a0e082c836>>> standing upright on a bright bathroom counter. The top is a flat cream-coloured disc divided into four equal quarter segments arranged in a cross; each quarter carries its own small upstanding curved press tab. HARD RULES for every shot: the unit has NO separate lid and NO hinge, nothing is ever twisted or rotated, nothing sprays or mists, no on-screen text and no readable labels, and no object ever passes through another object. Hands only, calm and slow.
```

**Scene 2**
```
A woman <<<avatar:cd6fb78c-e1a2-42f1-8b1e-902c15511877>>> holds her open palm directly underneath one of the four spouts. Her index fingertip presses straight down on that one upstanding cream press tab, exactly like a soap dispenser. A small amount of white lotion runs out of the spout under that same tab and lands in the centre of her palm. Only that one tab moves down and springs back; the other three stay completely still. No mist, no spray, no rotation.
```

**Scene 3**
```
Her hands lift all four clear inner bottles straight upward out of the case in one smooth vertical motion. Now four separate transparent bottles are visible, each one with its own cream press tab on top, standing next to the empty white case on the counter. The bottles come out through the open top of the case, never through its side walls.
```

**Scene 4**
```
She picks up one of the four bottles, holds it upright and pours a clear liquid into it from a small unlabelled refill bottle held above it. Then she does the same with a second bottle. The other two bottles stay standing on the counter. Nothing is unscrewed from the case, nothing is twisted.
```

**Scene 5**
```
She puts all four bottles back into the case one after another, each dropped straight down from above into its own quarter slot. When the fourth is in, the four cream press tabs sit flush next to each other and form a cross on the flat top. Final calm static shot of the closed dispenser standing on the counter. No lid is placed on top, because there is none.
```

---

## 4. Was gegenüber dem 15-Sekünder vom 07.08. korrigiert ist

Die Fehler im Video standen **wörtlich in den alten Szenentexten** — nicht die KI hat sie erfunden:

| Alter Szenentext | Was daraus wurde | Jetzt |
|---|---|---|
| „she **opens the top**, revealing four inner bottle slots" | Klappdeckel mit Scharnier | Deckel und Scharnier ausdrücklich verboten |
| „she **snaps the main cap** back on, sealing the unit" | ein separater Deckel, den es nicht gibt | „No lid is placed on top, because there is none" |
| „she **rotates the top with a click**" | erfundener Drehmechanismus | „nothing is ever twisted or rotated" |
| „dispense a **fine mist**" (grünes Video) | Sprühnebel | „No mist, no spray" |
| „peel a pre-printed **'Shampoo' label**" | erfundene Beschriftung | Szene gestrichen, „no readable labels" |

Dazu neu, weil du es verlangt hast: **alle vier** Flaschen raus, **eine und dann eine zweite**
befüllen, **alle vier** wieder rein — und nichts geht durch Wände.

---

## 5. Referenzbilder am Produkt

Höchstens **sechs** Bilder am Produkteintrag, sonst mittelt das Modell. Diese drei müssen dabei
sein, sie tragen die Mechanik:

| Datei | Was sie beweist |
|---|---|
| `_BILD-AUFTRAEGE\spender-referenzen\32-draufsicht-vier-segmente.png` | vier Segmente im Kreuz — tötet den Klappdeckel |
| `_BILD-AUFTRAEGE\spender-referenzen\31-alle-vier-laschen-makro.png` | die vier aufrecht stehenden Drucklaschen |
| `_BILD-AUFTRAEGE\spender-referenzen\20-flasche-halb-heraus-SCHARF.jpg` | Flasche kommt **oben** heraus |

---

## 6. 💳 Kredite — Stand 07.08.2026, im Konto abgelesen

**Plus Plan, 489 Kredite.** Kommerzielle Nutzung ist damit gedeckt (sie gilt ab jedem bezahlten
Tarif).

| Weg | Kosten für 15 s | Aus 489 Krediten |
|---|---|---|
| **Marketing Studio**, Knopf GENERATE | **150** | **3 Videos** |
| **Kling 3.0, 720p** (Video-Bereich) | ~21 | ~23 Videos |

➡️ **Marketing Studio kostet rund das Siebenfache.** Feintuning gehört deshalb in Kling 3.0, und
nur der sitzende Take durch Marketing Studio.

⚠️ **Falle bei einer Higgsfield-Störung:** Am 07.08. war der Dienst zeitweise gestört. Die
Oberfläche zeigte dabei **„Free Plan"**, den Kreditzähler **`NaN`** und das Banner „Credits are
running low! **All credits used**" — alles drei falsch. Kurz darauf standen wieder korrekt Plus
Plan und 489 Kredite da.
➡️ **Tarif und Kreditstand während einer Störung nicht glauben und nicht dokumentieren.** Erst
messen, wenn die Seite wieder normal lädt.

---

## 7. Beim Veröffentlichen nicht vergessen

**KI-Kennzeichnung nach AI Act Art. 50** (seit 02.08.2026 in Kraft) — sichtbarer Hinweis
„KI-generiert" im Video oder in der Beschreibung. Gilt für organische Posts genauso wie für
Anzeigen.
