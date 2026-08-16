---
name: ki-animationsanzeigen
description: KI-Animationsanzeigen produzieren — der Ablauf von Recherche über Swipe, Skript und Storyboard bis zu Bild, Video und Schnitt. Enthält den Storyboard-Aufbau je Clip, warum Bild-zuerst-dann-Video besser ist als Text-zu-Video, und warum animierte Figuren das Bewertungsproblem umgehen. Laden bei animierten Werbevideos, Erklärvideos, Storyboard, Clip-Aufteilung und „wie mache ich daraus ein Video".
---

# KI-Animationsanzeigen

Destilliert aus Mark Bells Workflow-Video (2026).

**Abgrenzung zu den Nachbarn — hier steht nur die Produktion:**
- Was ein KI-Video **zeigen darf**, Kennzeichnung, Kredite, Produkttreue → **`ugc-video`**
- Wie der Text **formuliert** wird, Recherche, Swipe-Regeln, Hook → **`hook-und-copy`**
- Warum es trotz gutem Video **nicht verkauft** → **`constraint-diagnose`**

---

## 🔑 Der Denkfehler, der die ganze Kategorie erklärt

Als die ersten guten KI-Videomodelle kamen, wollten alle **Realismus**. Das war schon damals das
falsche Ziel. Das Ziel ist **Kontrast** — auffallen zwischen allem, was der Nutzer sonst sieht.

➡️ **Eine Anzeige, der man sofort ansieht, dass kein Mensch sie gedreht hat, ist deshalb kein
Mangel, sondern der Hebel.** Sie sieht nach nichts aus, was sonst im Feed läuft.

Und der zweite, wichtigere Vorteil: **Animation macht die Erklärung zum unterhaltsamsten Teil.**
Sonst ist der Mechanismus die Stelle, an der Zuschauer abspringen. Animiert wird genau dieser
Abschnitt zum Grund weiterzuschauen.

### ⭐ Und der Punkt, der dieses Format stark macht

**Animierte Figuren brauchen keine echten Menschen.** Wenn der unordentliche Koffer, das
Kabelknäuel oder das Hotelbad spricht, brauchst du weder Darsteller noch Drehort noch fertiges
Produkt in der Hand. Personifiziere das **Problem** — das ist auch dramaturgisch stärker, weil
der Gegner sichtbar wird.

---

## Der Ablauf: sieben Schritte, in dieser Reihenfolge

### 1 — Recherche
Ohne sie ist jeder Satz geraten. Verfahren und Quellenrangfolge: **`hook-und-copy`**.
Was du brauchst, bevor du weitergehst: die echten Formulierungen der Kunden, ihre Einwände in
Häufigkeitsreihenfolge, und die eine Bewusstseinsstufe, auf die du zielst.

### 2 — Swipe auswählen
Eine fremde Anzeige, von der du **belegen** kannst, dass sie läuft. Prüfkriterien stehen in
**`hook-und-copy`** unter „Swipen".

⚠️ **Nicht aus einem fernen Markt swipen.** Was in einer Nische zieht, hat dort Bedeutungen, die
in deiner fehlen. Je weiter weg, desto mehr baust du eine Hülle ohne Inhalt.

### 3 — Skript schreiben
**Nur Text. Keine Bilder, keine Figuren, keine Szenen.** Wer hier schon visuell denkt, schreibt
das Skript auf die Bilder zu, die ihm einfallen — statt auf das Argument.

Arbeite in **getrennten Schritten**, nicht in einer Anweisung:
1. Recherche laden → analysieren lassen
2. Swipe-Transkript laden → analysieren lassen
3. **Erst dann** neu schreiben lassen, auf Basis von beidem

🔑 „Analysiere das und schreib mir gleich ein Video" liefert messbar schwächeren Text als drei
getrennte Züge. Der Kontext wird sonst zu früh zusammengefaltet.

### 4 — Durchgehen (Chiefing)
Der Schritt, den fast alle überspringen. Drei Brillen, nacheinander:

| Brille | Frage |
|---|---|
| **Klarheit** | Bleibt irgendwo jemand hängen? |
| **Kundensprache** | Stehen hier ihre Wörter oder deine? |
| **Stimme** | Klingt das nach einem Menschen oder nach einer Firma? |

Copy wirkt, wenn man das Gefühl hat, von **einer Person** zu kaufen, nicht von einem Unternehmen.

### 5 — Storyboard
**Hier scheitern die meisten.** Nicht am Modell, nicht am Prompt — daran, dass sie mit einem
fertigen Skript direkt in den Generator gehen und dann stundenlang raten.

Ein Storyboard zerlegt das Skript in Clips. **Jeder Clip braucht vier Angaben plus Länge:**

| Feld | Inhalt |
|---|---|
| **Länge** | Sekunden für diese Generierung — **üblich 6–8, im Zweifel 7** |
| **Sprechertext** | exakt der Satz, der in diesem Clip fällt |
| **Bild-Prompt** | Text-zu-Bild, für das Startbild |
| **Video-Prompt** | Bild-zu-Video, was sich bewegen soll |
| **Ton** | Stimme, Betonung, Geräusch |

⚠️ **Ein Clip = ein Gedanke.** Lieber viele kurze als wenige lange — mehr Schnitte machen die
Anzeige dynamischer und jede einzelne Generierung billiger und treffsicherer.

🔑 **Die Faustregel, die aus dem Prinzip eine nachrechenbare Zerlegung macht: ein Satz des Skripts
= ein bis zwei Clips.** Damit steht die Clipzahl fest, sobald das Skript steht — und damit auch
die Kreditschätzung. Ohne diese Zahl ist das Feld „Länge" beliebig und jede Vorabrechnung haltlos.

### 6 — Erzeugen: erst Bild, dann Video
⛔ **Nicht Text-zu-Video.** Der Umweg über ein Standbild ist kein Umweg, sondern die
Qualitätskontrolle:

1. **Bild-Prompt → Text-zu-Bild**, mehrere Varianten auf einmal (9:16). Aus vier Vorschlägen
   den besten wählen kostet fast nichts.
2. **Gewähltes Bild + Video-Prompt → Bild-zu-Video**, Länge aus dem Storyboard.

🔑 **Der Grund:** Ein misslungenes Bild wirfst du für einen Bruchteil der Kosten weg. Ein
misslungenes Video ist teuer. Und du siehst *vorher*, ob Figur und Bildaufbau stimmen.

⛔ **Das Startbild ist nur die halbe Miete — der Video-Prompt muss genauso sorgfältig sein wie der
Bild-Prompt.** Der häufigste Fehler an dieser Stelle: ein perfektes Standbild mit einer
hingeworfenen Bewegungsanweisung („Kamera fährt heran"). Ergebnis ist ein Clip, in dem sich das
Falsche bewegt. **Schreib hin, was sich bewegt, was stillsteht und was die Kamera macht.**

⚠️ **Sobald das Produkt im Bild ist, läuft das echte Produktfoto als Referenz mit** — die Grenze
und der belegte Schadensfall stehen in `ugc-video`.

Modellwahl und Kreditrechnung: **`ugc-video`**. Faustregel: das teuerste Videomodell lohnt bei
Menge nicht — bei vielen Anzeigen entscheidet der Preis je Generierung, nicht die letzte
Detailstufe.

### 7 — Schneiden
Clips aneinander, Untertitel drauf, fertig. **Der Aufwand ist hier bewusst minimal** — die
visuelle Wirkung steckt schon in den Clips. Wer hier lange bastelt, hat im Storyboard geschlampt.

Untertitel sind Pflicht, nicht Kür: Der Großteil sieht ohne Ton.

---

## Wie es für dieses Sortiment aussieht

Das Beispiel aus dem Video personifiziert eine Krankheit. Die **Machart** ist übertragbar, der
Gegenstand nicht — hier gibt es keine Krankheit, sondern ein Ärgernis. Das funktioniert genauso
gut und ist einfacher zu bebildern.

Personifiziere das Ärgernis, nicht den Körper:

| Figur | Was sie sagt |
|---|---|
| **Der Koffer** | „Ich sehe von außen ordentlich aus. Innen bin ich eine Höhle." |
| **Das Kabelknäuel** | „Ich brauche vier Minuten am Gate. Jedes Mal." |
| **Die vier Mini-Flaschen** | „Wir kullern. Eine von uns ist immer ausgelaufen." |
| **Das Hotelbad** | „Ich habe keine Ablage. Viel Spaß." |

Dann treten die Produkte als Gegenfiguren auf. Derselbe dramaturgische Bau, nur mit einem
Gegenstand, den man zeigen kann.

---

## Wenn es nicht zieht — die drei Ursachen, in dieser Reihenfolge

1. **Der Trichter, nicht das Video.** Gute Anzeigen auf eine schlechte Seite bringen Klicks und
   keine Käufe. → `constraint-diagnose`, `verkaufsseite`
2. **Das Konzept.** Häufigster Fall: **in den Swipe verliebt.** Du hast eine Anzeige nachgebaut,
   von der niemand belegt hat, dass sie funktioniert. Oder es fehlen die tragenden Teile —
   Mechanismus des Problems, Mechanismus der Lösung, eine große Idee.
3. **Die Auswertung.** Bei bezahlter Werbung verlierst du kein Geld, du kaufst Daten. Nur nützt
   das nichts, wenn man sie nicht lesen kann. → `constraint-diagnose`

⚠️ **Für dieses Projekt gilt Punkt 3 derzeit nur eingeschränkt** — es läuft ausschließlich
organische Reichweite, es wird kein Werbebudget ausgegeben. Ohne Klickkosten gibt es keine
Mindest-Kaufquote; die Rückmeldung kommt langsamer und über Aufrufe statt über Kosten.

---

## Prüfliste vor dem Veröffentlichen

1. ⬜ Skript **vor** allen Bildern geschrieben?
2. ⬜ Jeder Clip hat Länge, Sprechertext, Bild-Prompt, Video-Prompt, Ton?
3. ⬜ Ein Gedanke je Clip?
4. ⬜ Bild vor Video erzeugt, nicht direkt Text-zu-Video?
5. ⬜ Untertitel drauf?
6. ⬜ Produkt in jedem Clip gegen das echte Foto geprüft — Fächer, Farbe, Form?
