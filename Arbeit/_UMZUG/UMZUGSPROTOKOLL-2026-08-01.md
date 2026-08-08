# Umzugsprotokoll — 01.08.2026, Rechner `DESKTOP-U8PKBIG`

Ergänzt `UMZUGSPROTOKOLL-neuer-pc.md` (31.07.2026). **Das ist ein zweiter Durchlauf auf einem
anderen bzw. neu aufgesetzten Rechner** — nicht dieselbe Maschine wie im Protokoll vom 31.07.

## Ausgangslage beim Start

| Merkmal | Wert |
|---|---|
| Rechnername | `DESKTOP-U8PKBIG` (im Protokoll vom 31.07 stand `DESKTOP`) |
| Benutzerprofil `benin` angelegt | 31.07.2026 23:57:32 — **nach** der Zielprüfung von 22:46 |
| `C:\Users\benin\Desktop` | leer bis auf `_UMZUG_2026-07-31`, Chrome-Verknüpfung, `desktop.ini` |
| `~\.claude\projects` | 1 Ordner (die laufende Sitzung), 0 wiederhergestellte Verläufe |
| `~\.gitconfig`, `~\.claude\settings.json` | fehlten |

`ZUERST-LESEN.txt` und `ZIEL-PRUEFBERICHT.txt` in der Sicherung melden eine abgeschlossene
Wiederherstellung nach `C:\Users\benin\Desktop`. Diese Dateien beschreiben den Stand vom
31.07.2026 22:46 auf einem Profil, das es hier nicht mehr gibt. **Auf diesem Rechner war zum
Startzeitpunkt nichts zurückgespielt.** Kein Datenverlust — Sicherung auf `F:` und die Kopie
unter `Desktop\_UMZUG_2026-07-31` waren vollständig.

## Prüfungen — alle bestanden

| Prüfung | Ergebnis |
|---|---|
| `pruefen.ps1` gegen `C:\Users\benin\Desktop\_UMZUG_2026-07-31` | 3476/3477 bitidentisch, 0 fehlend, 0 Zusatzdateien |
| `pruefen.ps1` gegen `F:\_UMZUG_2026-07-31` (Stick) | 3476/3477 bitidentisch, 0 fehlend, 0 Zusatzdateien |
| `pruefen-ziel.ps1` gegen die zurückgespielten Dateien | 3474 bitidentisch, **0 fehlend**, 2 erklärte Abweichungen |
| `NACHTRAG-MANIFEST.txt` (17 Dateien) | 17/17 bitidentisch, 0 Abweichungen |

Die beiden Abweichungen der Zielprüfung, beide erwartet:

1. `work\.git\index` — reine Git-Cache-Datei, gleiche Größe, keine Nutzdaten. Erklärung im
   Protokoll vom 31.07.
2. `work\Arbeit\07_Dropshipping\CLAUDE.md` — 45.550 statt 43.710 Bytes. Das ist **gewollt**:
   die neuere Fassung aus `08_NACHTRAG`, Prüfsumme stimmt mit `NACHTRAG-MANIFEST.txt` überein.

## Stichproben wirklich geöffnet

- Alle 5 PDFs in `Desktop\Dokumente`: `%PDF-` Kopf, `%%EOF` vorhanden, Seitenzahl aus
  `/Count` gelesen — `Q2 Ges Block.pdf` 87 Seiten, `Lebenslauf` 2, beide Angebote je 2.
- Vier WhatsApp-Bilder über `System.Drawing` dekodiert: 945×2048, 24 bpp, fehlerfrei.
- Größte Verlaufsdatei (185,9 MB): erste Zeilen als JSON geparst, gültig.
- Markdown aus `gruender-basis` im Klartext gelesen.

## Zurückgespielt

| Aus der Sicherung | Neuer Ort | Dateien |
|---|---|---|
| `01_GESCHAEFT\work` | `Desktop\work` | 1157 |
| `02_GRUENDER-BASIS\gruender-basis` | `Desktop\gruender-basis` | 9 |
| `03_BILDER-ROH\fafafa` | `Desktop\fafafa` | 8 |
| `03_BILDER-ROH2\fafafabilder` | `Desktop\fafafabilder` | 9 |
| `06_DESKTOP-LOSE` | `Desktop\` | 3 |
| `07_DOKUMENTE` | `Desktop\Dokumente\` | 6 |
| `05_VERLAEUFE\projects` | `~\.claude\projects\` | 2282 (1082 `.jsonl`) |
| `04_CLAUDE-CONFIG\settings.json` | `~\.claude\settings.json` | 1 |
| `04_CLAUDE-CONFIG\.gitconfig` | `~\.gitconfig` | 1 |
| `08_NACHTRAG\work` | `Desktop\work` (Überlagerung) | 17 |
| `04_CLAUDE-CONFIG\.claude.json` | **bewusst nicht übernommen** | — |

Quelle war die Kopie auf `C:`, weil sie vorher gegen das Manifest geprüft wurde und ein
lokales Laufwerk schneller ist als der Stick. Die 14 Verlaufsordner wurden dabei von `-Burpe-`
auf `-benin-` umgeschrieben.

**Kein OneDrive-Problem auf diesem Rechner.** Der Desktop-Pfad in der Registry ist
`C:\Users\benin\Desktop`, `OneDrive\Desktop` existiert nicht. Die Ordner liegen also sichtbar
auf dem Desktop — die Empfehlung aus dem Protokoll vom 31.07 entfällt hier.

## Verlaufsordner auf die echten Projektpfade ausgerichtet

Claude Code legt pro Arbeitsverzeichnis einen Ordner an, dessen Name der Pfad ist, in dem
jedes Zeichen außer `A-Z a-z 0-9` durch `-` ersetzt wurde. Acht Ordner trugen noch Schlüssel
aus der Zeit vor dem Umzug in das Repo (`Desktop\Arbeit\…` statt `Desktop\work\Arbeit\…`) und
wären beim Öffnen des Projekts nicht aufgetaucht. Umbenannt:

| alt | neu |
|---|---|
| `…-Desktop-Arbeit-07-Dropshipping` | `…-Desktop-work-Arbeit-07-Dropshipping` |
| `…-Arbeit-07-Dropshipping-10-MARKEN-Ordvik--Doku` | `…-work-Arbeit-07-Dropshipping-10-MARKEN-Ordvik--Doku` |
| `…-Arbeit-07-Dropshipping-10-MARKEN-Ordvik-website` | zusammengeführt mit dem vorhandenen `…-work-…-Ordvik-website` |
| `…-Arbeit-07-Dropshipping-10-MARKEN-Sipra` | `…-work-Arbeit-07-Dropshipping-10-MARKEN-Sipra` |
| `…-Arbeit-07-Dropshipping-10-MARKEN-Sipra-website` | `…-work-Arbeit-07-Dropshipping-10-MARKEN-Sipra-website` |
| `…-Arbeit-07-Dropshipping-Fokuwa` | `…-work-Arbeit-07-Dropshipping-Fokuwa` |
| `…-Arbeit-07-Dropshipping-Fokuwa-web` | `…-work-Arbeit-07-Dropshipping-Fokuwa-web` |
| `…-Arbeit-07-Dropshipping-Ordvik` | `…-work-Arbeit-07-Dropshipping-Ordvik` |

Vorher/nachher: 1083 `.jsonl` und 2283 Dateien, unverändert. Vollständige Zuordnung in
`VERLAUFSORDNER-AUSGERICHTET.txt`.

### Nachtrag Ordvik — 231 Chats hingen an einem leeren Ordner

Beim Gegenprüfen aufgefallen: der Schlüssel `…-work-Arbeit-07-Dropshipping-Ordvik` trug
**231 Chats**, der zugehörige Ordner `work\Arbeit\07_Dropshipping\Ordvik` war aber **leer**
(0 Dateien). Die eigentliche Marke liegt seit der Umstellung auf `10_MARKEN\` unter
`work\Arbeit\07_Dropshipping\10_MARKEN\Ordvik` — 442 Dateien, 52 MB, `CLAUDE.md` mit 176 KB,
zwei eigene Skills — und hatte **null Chats**. Wer Ordvik geöffnet hätte, hätte eine leere
Historie gesehen.

Der leere Ordner stammt aus der Sicherung: Git speichert keine leeren Verzeichnisse, aber
`robocopy /E` legt sie an. Behoben — Verlaufsordner auf den echten Markenpfad umbenannt
(231 vorher, 231 nachher), leerer Überrest entfernt.

Danach zeigt jeder der elf Verlaufsordner mit Projektbezug auf ein Verzeichnis, in dem
tatsächlich Dateien liegen. Die Bedienregeln stehen in `work\PROJEKTE.md`.

Drei Ordner bleiben absichtlich ohne passenden Projektordner, weil die Projekte am 31.07.2026
bewusst nicht mitgenommen wurden — `Arbeit-01-Firma-Webdesign` (19 Chats),
`Arbeit-03-Roblox-03-Scripts` (103), `Dogmenti-Hundeschule` (26). Die Verläufe sind vollständig
da und über die Gesamtübersicht aller Projekte erreichbar.

## Repo-Zustand

`Desktop\work`: HEAD `b88d880`, Remote `https://github.com/bnjmnbusiness/work.git`,
`git fsck` ohne Fehler (nur dangling blobs, das ist normal).
`main` steht auf `[origin/main: gone]` — **der Push ist nie gelaufen.**

`git status` zeigt 46 Pfade: 22 geändert, 11 gelöscht, 13 unversioniert. Nachgeprüft: alle 11
als gelöscht gemeldeten Dateien fehlen auch in der Sicherung und im `MANIFEST.txt`. Sie waren
also schon auf dem alten Rechner aus dem Arbeitsverzeichnis entfernt — kein Kopierfehler. Im
Commit `b88d880` liegen sie weiterhin und sind jederzeit wiederherstellbar.

## Zweite Kopie — ohne GitHub gelöst

**Benjamin hat am 01.08.2026 entschieden, den Push nicht zu machen.** Kein Fehler, keine
offene Aufgabe — nicht später danach suchen. Das Repo `bnjmnbusiness/work` bleibt leer,
`main` steht dauerhaft auf `[origin/main: gone]`.

Stattdessen liegt die geprüfte Sicherung jetzt zusätzlich auf der **zweiten physischen
Platte** dieses Rechners:

| Kopie | Datenträger | geprüft |
|---|---|---|
| `F:\_UMZUG_2026-07-31` | Disk 2, SanDisk Cruzer Blade 15 GB (USB) | 3476/3477 ✔ |
| `C:\Users\benin\Desktop\_UMZUG_2026-07-31` | Disk 1, SanDisk SSD PLUS 240 GB | 3476/3477 ✔ |
| `D:\_SICHERUNG_UMZUG_2026-07-31` | Disk 0, Samsung HD103SI 932 GB | 3476/3477 ✔ |
| Arbeitsstand live | Disk 1 | Zielprüfung ✔ |

Das schützt gegen den Ausfall eines einzelnen Datenträgers. Es schützt **nicht** gegen
Wohnungsbrand, Diebstahl oder einen Windows-Reset mit „Alle Laufwerke" — dafür müsste eine
Kopie außer Haus liegen. Der Stick `F:` ist dafür das Mittel der Wahl: abziehen und woanders
lagern. Die Platte in Disk 0 ist eine Samsung HD103SI, ein Modell von etwa 2009 — als
alleinige Sicherung ungeeignet, als dritte Kopie in Ordnung. SMART war ohne
Administratorrechte nicht auslesbar.

## Offen

1. Die Inhalte aus `_UMZUG\memory-alt\`, die beiden `CLAUDE.md` und dieses
   Protokoll sind nicht committet. Ohne Push ist ein lokaler Commit trotzdem sinnvoll —
   dann liegen sie in der Objektdatenbank und wandern bei jeder Ordnerkopie mit.
3. ImageMagick und FFmpeg fehlen auf diesem Rechner (Git ist da).
4. Plugin-Marktplatz: `settings.json` kennt die Quelle, `~\.claude\plugins` existiert nicht.
5. `Desktop\_UMZUG_2026-07-31` belegt 1,3 GB doppelt. Kann weg, sobald die Kopie auf `D:`
   als zweite Kopie akzeptiert ist — der Stick bleibt die dritte.
6. Alter Rechner: Sitzungen abmelden, Microsoft-Konto lösen, Wallets prüfen, beide Laufwerke
   vollständig bereinigen (Details im Protokoll vom 31.07).

## Ungeklärt: welcher Rechner ist welcher

Beim Prüfen der Datenträger aufgefallen und noch nicht beantwortet:

- `C:\Windows.old` existiert, ist aber **leer** (0 Dateien). Also nichts daraus zu retten,
  aber ein Hinweis darauf, dass dieses `C:` neu installiert wurde und nicht ab Werk kommt.
- `D:` enthält `Fortnite` (45 GB, 02/2023), `Epic Games` (05/2022 bis 05/2025) und
  `D:\Clips` (4 Dateien, 114 MB, Oktober 2022). Diese Platte ist seit Jahren in Benutzung.

Der Ablaufplan warnt in Zeile 155 vor `D:\Clips` und `D:\Medal`: Bildschirmaufnahmen können
Kundennamen, Bestellnummern oder Mailadressen zeigen. **Nachgesehen — hier unkritisch.**
`D:\Medal` ist leer, `D:\Clips` enthält zwei Valorant-Aufnahmen vom 14. und 28.10.2022 plus
zwei Vorschaubilder. Nichts Geschäftliches. Der Punkt aus dem Ablaufplan gilt damit nur noch
für die Platten des Rechners, der tatsächlich verkauft wird.
