# Projekte und Chatverläufe

Wie Claude Code die Chats sortiert, und welchen Ordner du wofür öffnest.
Stand 01.08.2026.

## Die einzige Regel

Claude Code legt **pro Arbeitsverzeichnis** einen Verlaufsordner unter `~\.claude\projects` an.
Der Name ist der Pfad, in dem jedes Zeichen außer `A–Z a–z 0–9` durch `-` ersetzt wurde:

```
C:\Users\benin\Desktop\work\Arbeit\07_Dropshipping\Fokuwa
→ C--Users-benin-Desktop-work-Arbeit-07-Dropshipping-Fokuwa
```

Mehr Logik steckt nicht dahinter. Daraus folgt alles:

> **Ein Projekt = ein Ordner. Immer genau diesen Ordner öffnen, nie einen darüber.**

Öffnest du für Fokuwa mal `Fokuwa` und mal `07_Dropshipping`, landen die Chats in zwei
getrennten Töpfen und du findest die Hälfte nicht wieder. Genau so ist der Bruch entstanden,
den ich am 01.08.2026 aufgeräumt habe.

## Welchen Ordner wofür

| Wofür | Ordner öffnen | Chats vorhanden |
|---|---|---|
| Marke **Ordvik** | `work\Arbeit\07_Dropshipping\10_MARKEN\Ordvik` | 231 |
| Marke **Fokuwa** | `work\Arbeit\07_Dropshipping\Fokuwa` | 360 |
| Marke **Sipra** | `work\Arbeit\07_Dropshipping\10_MARKEN\Sipra` | — |
| Marke **Kurogane** | `work\Arbeit\07_Dropshipping\10_MARKEN\Kurogane` | — |
| Marke **Kvistra** | `work\Arbeit\07_Dropshipping\10_MARKEN\Kvistra` | — |
| Marke **Mysvik** | `work\Arbeit\07_Dropshipping\10_MARKEN\Mysvik` | — |
| Markenübergreifend, Firma, Recht, Finanzen | `work\Arbeit\07_Dropshipping` | 201 |
| **Digitale Produkte** (Kurse, E-Books) | `work\Arbeit\08_Digital` | neu |
| Alles quer über `Arbeit` hinweg | `work\Arbeit` | 141 |

Nur bei Bedarf tiefer gehen — `Fokuwa\web`, `Ordvik\website`, `Sipra\website`, `Ordvik\_Doku`
haben eigene Verlaufsordner, weil dort früher schon gearbeitet wurde. Für normale Arbeit
reicht die Markenebene.

## Was den Kontext trägt — nicht der Chatverlauf

Der Verlauf ist Archiv. Wissen, das ein neuer Chat kennen soll, gehört in die `CLAUDE.md`
des Projekts. Die wird beim Start im jeweiligen Ordner automatisch geladen:

| Datei | Größe |
|---|---|
| `07_Dropshipping\CLAUDE.md` | 45 KB |
| `10_MARKEN\Ordvik\CLAUDE.md` | 176 KB |
| `10_MARKEN\Sipra\CLAUDE.md` | 5 KB |
| `10_MARKEN\Kvistra\CLAUDE.md` | 4 KB |
| `10_MARKEN\Mysvik\CLAUDE.md` | 4 KB |
| `10_MARKEN\Kurogane\CLAUDE.md` | 3 KB |
| `Fokuwa\CLAUDE.md` | 2 KB |
| `00_FIRMA\30_Vorlagen\00_MARKE-TEMPLATE\CLAUDE.md` | Vorlage für neue Marken |

Dazu eigene Skills unter `.claude\skills` bei Ordvik (`ordvik-ads`, `ordvik-research`) und
Fokuwa (`fokuwa-ads`, `fokuwa-brand`, `fokuwa-copy`).

Faustregel: was du in einem Chat zum dritten Mal erklärst, gehört in die `CLAUDE.md`.

## Drei Verläufe ohne Projektordner

`Arbeit-01-Firma-Webdesign` (19 Chats), `Arbeit-03-Roblox-03-Scripts` (103) und
`Dogmenti-Hundeschule` (26) haben keinen zugehörigen Ordner — die Projekte wurden am
31.07.2026 bewusst nicht mitgenommen. Die Verläufe sind vollständig erhalten und über die
Gesamtübersicht aller Projekte erreichbar. Nicht wundern, kein Fehler.

## Neue Marke anlegen

Ordner unter `10_MARKEN\` anlegen, `00_MARKE-TEMPLATE\CLAUDE.md` hineinkopieren und
anpassen — ab dem ersten Chat in diesem Ordner hat die Marke ihren eigenen Verlauf.
Siehe auch `gruender-basis\08-neue-marke-checkliste.md`.
