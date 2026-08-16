# Projekte und Chatverläufe

Wie Claude Code die Chats sortiert, und welchen Ordner du wofür öffnest.
Stand 16.08.2026.

## Die einzige Regel

Claude Code legt **pro Arbeitsverzeichnis** einen Verlaufsordner unter `~\.claude\projects` an.
Der Name ist der Pfad, in dem jedes Zeichen außer `A–Z a–z 0–9` durch `-` ersetzt wurde:

```
C:\Users\benin\Desktop\work\Arbeit\07_Dropshipping\10_MARKEN\Katzenkorb
→ C--Users-benin-Desktop-work-Arbeit-07-Dropshipping-10-MARKEN-Katzenkorb
```

Mehr Logik steckt nicht dahinter. Daraus folgt alles:

> **Ein Projekt = ein Ordner. Immer genau diesen Ordner öffnen, nie einen darüber.**

Öffnest du für eine Marke mal den Markenordner und mal `07_Dropshipping`, landen die Chats in
zwei getrennten Töpfen und du findest die Hälfte nicht wieder. Genau so ist der Bruch
entstanden, den ich am 01.08.2026 aufgeräumt habe.

## Welchen Ordner wofür

| Wofür | Ordner öffnen |
|---|---|
| Marke **Katzenkorb** | `work\Arbeit\07_Dropshipping\10_MARKEN\Katzenkorb` |
| Marke **Ordvik** | `work\Ordvik` |
| Markenübergreifend, Firma, Recht, Finanzen | `work\Arbeit\07_Dropshipping` |
| Alles quer über `Arbeit` hinweg | `work\Arbeit` |

Nur bei Bedarf tiefer gehen — `Katzenkorb\theme` hat einen eigenen Verlaufsordner, weil dort
schon gearbeitet wurde. Für normale Arbeit reicht die Markenebene.

## Was den Kontext trägt — nicht der Chatverlauf

Der Verlauf ist Archiv. Wissen, das ein neuer Chat kennen soll, gehört in die `CLAUDE.md`
des Projekts. Die wird beim Start im jeweiligen Ordner automatisch geladen:

| Datei | Größe |
|---|---|
| `work\CLAUDE.md` | Firmen-Ebene, lädt unter `work\` immer mit |
| `07_Dropshipping\CLAUDE.md` | 27 KB — das Betriebshandbuch |
| `10_MARKEN\Katzenkorb\CLAUDE.md` | 64 KB |
| `00_FIRMA\30_Vorlagen\00_MARKE-TEMPLATE\CLAUDE.md` | Vorlage für neue Marken |

Dazu die Skills unter `07_Dropshipping\.claude\skills` — sie laden sich beim passenden Thema
von selbst. Markeneigene Skills gibt es derzeit keine.

Faustregel: was du in einem Chat zum dritten Mal erklärst, gehört in die `CLAUDE.md`.

## Verläufe ohne Projektordner

Unter `~\.claude\projects` liegen Verlaufsordner, zu denen es **keinen Projektordner mehr
gibt** — die aufgegebenen Marken, dazu `Arbeit-01-Firma-Webdesign`,
`Arbeit-03-Roblox-03-Scripts` und `Dogmenti-Hundeschule`.

🔑 **Ein gelöschter Projektordner löscht seinen Chatverlauf nicht.** Die Verläufe sind
vollständig erhalten und über die Gesamtübersicht aller Projekte erreichbar. Nicht wundern,
kein Fehler.

## Neue Marke anlegen

Ordner unter `10_MARKEN\` anlegen, `00_MARKE-TEMPLATE\CLAUDE.md` hineinkopieren und
anpassen — ab dem ersten Chat in diesem Ordner hat die Marke ihren eigenen Verlauf.
Siehe auch `00_BASIS\08-neue-marke-checkliste.md`.
