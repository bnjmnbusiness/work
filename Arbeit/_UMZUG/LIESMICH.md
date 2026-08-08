# UMZUG AUF DEN NEUEN PC — lies das zuerst

Erstellt am 31.07.2026, einen Tag vor dem Verkauf des alten Rechners.

---

## Was in dieser Sicherung liegt

| Ordner | Inhalt | Wohin auf dem neuen PC |
|---|---|---|
| `01_GESCHAEFT` | Alle 5 Marken (Ordvik, Sipra, Mysvik, Kvistra, Fokuwa), Websites, Doku, Rechtstexte, Kalkulationen, Behörden-Recherche | `Desktop\work` |
| `02_GRUENDER-BASIS` | Person, Geschäftsmodell, Recht/Registrierungen, Technik, Finanzen | `Desktop\gruender-basis` |
| `03_BILDER-ROH*` | WhatsApp-Rohbilder | `Desktop\fafafa` / `fafafabilder` |
| `04_CLAUDE-CONFIG` | `.claude.json`, `settings.json`, `.gitconfig` | **von Hand**, siehe unten |
| `05_VERLAEUFE` | Claude-Sitzungsverläufe, die gesamte Projekthistorie | `~\.claude\projects` |
| `06_DESKTOP-LOSE` | einzelne Dateien, die direkt auf dem Desktop lagen | `Desktop` |

**`MANIFEST.txt`** enthält für jede Datei eine SHA-256-Prüfsumme. Das ist der Kern:
ohne sie weiß man nach dem Kopieren nicht, ob alles heil ankam — und der alte Rechner
ist dann schon weg.

---

## Reihenfolge auf dem neuen PC

### 1. Prüfen, bevor irgendetwas anderes passiert
```powershell
.\pruefen.ps1 -Ordner E:\_UMZUG_VOLL_2026-07-31
```
Muss **0 fehlend, 0 abweichend** melden. Tut es das nicht: nicht weitermachen,
Kopiervorgang wiederholen.

### 2. Werkzeuge installieren
```
winget install Git.Git
winget install ImageMagick.ImageMagick
winget install Gyan.FFmpeg
```
Danach **Terminal neu öffnen** — sonst sind die Befehle nicht im Pfad.
Claude Code separat installieren.

### 3. Dateien zurückspielen
```powershell
.\wiederherstellen.ps1 -Quelle E:\_UMZUG_VOLL_2026-07-31 -NurPruefen   # erst ansehen
.\wiederherstellen.ps1 -Quelle E:\_UMZUG_VOLL_2026-07-31               # dann wirklich
```

### 4. Claude Code
1. **Zuerst starten und anmelden**, dann beenden.
2. Erst danach aus `04_CLAUDE-CONFIG` übernehmen, was gebraucht wird.

Wer `.claude.json` vorher drüberkopiert, riskiert, dass sie beim ersten Start
überschrieben wird. Die MCP-Server (Shopify, Notion, Google, Canva …) müssen ohnehin
neu autorisiert werden — die Token darin gelten für den alten Rechner.

---

## ⚠️ Die Falle, die still zuschlägt: der Pfad steckt im Ordnernamen

Claude Code legt Sitzungsverläufe unter `~\.claude\projects\` in Ordnern ab, deren
**Name der absolute Projektpfad ist** — mit `:` `\` `_` `.` jeweils durch `-` ersetzt.
Am 31.07.2026 an drei Ordnern verifiziert:

```
C:\Users\Burpe\Desktop\work\Arbeit
  ->  C--Users-Burpe-Desktop-work-Arbeit
```

**Der Benutzername steht mitten im Ordnernamen.** Heißt der Benutzer auf dem neuen
Rechner anders, sucht Claude Code unter einem anderen Namen: Die Verläufe liegen da,
sind aber unsichtbar. Es kommt **keine Fehlermeldung** — die Historie wirkt nur leer.

`wiederherstellen.ps1` schreibt die Namen automatisch um. Nur wenn der Arbeitsordner
zusätzlich an einem anderen Pfad landet, muss von Hand nachgezogen werden.

### Zweite Falle: umgeleiteter Desktop
Auf vielen Windows-11-Installationen liegt der Desktop unter `…\OneDrive\Desktop`
statt `C:\Users\<X>\Desktop`. Dann stimmt der Pfad ebenfalls nicht — und OneDrive
synchronisiert 1,2 GB Arbeitsdaten mit. Das Skript liest den echten Desktop-Pfad aus
und warnt. **Umleitung besser vorher abschalten.**

---

## Was NICHT in dieser Sicherung ist — und warum

| | |
|---|---|
| **Chrome-Profil** (8,7 GB) | Die gespeicherten Passwörter sind an das Windows-Konto des alten Rechners gebunden und nach dem Kopieren unlesbar. Richtiger Weg: Chrome-Sync mit dem Google-Konto. |
| **Programme** | Git, ImageMagick, ffmpeg werden neu installiert (siehe oben). |
| `Arbeit - Kopie` | Geprüft: vollständig überholt. Nur 2 Dateien existieren dort exklusiv (`reise-spender-5.jpg/.webp`), und die wurden am 30.07. bewusst gelöscht. Keine einzige Datei dort ist neuer. |
| **D:** | Nur Spiele (Genshin, Steam) und ein Steam-Client. Nichts Geschäftliches. |
| **Downloads** | Fast ausschließlich Installer und Spieldateien. |

---

## Vor dem Löschen des alten Rechners

Erst wenn **alle drei** Punkte erfüllt sind:

1. `pruefen.ps1` meldet auf dem **neuen** PC 0 Abweichungen.
2. Eine Datei stichprobenartig **geöffnet** — nicht nur „ist da", sondern lesbar.
3. Eine **zweite** Kopie existiert an einem anderen Ort.

Zu Punkt 3: Der GitHub-Commit `b88d880` liegt fertig im Repo `bnjmnbusiness/work`
und braucht nur noch einen Push. Das Repo **muss privat bleiben** — es enthält
Einkaufspreise und Lieferantenquellen.

---

## Nicht vergessen — geht nach dem Löschen nicht mehr

- **Aktive Sitzungen** bei Shopify, Meta, Klaviyo, Netlify, IONOS, Cloudflare, Google
  abmelden. Der Käufer bekommt sonst einen Rechner mit angemeldeten Konten.
- **Microsoft-Konto vom Gerät lösen**, sonst bleibt es dem alten Rechner zugeordnet.
- **MetaMask / Phantom** in Chrome-Profil 2: Am 31.07. geprüft — beide haben keinen
  Datenordner, also sehr wahrscheinlich nie eine Wallet eingerichtet. Einmal öffnen
  und nachsehen. Kommt eine Passwortabfrage statt „Wallet erstellen", brauchst du die
  Seed-Phrase auf Papier. Danach ist sie unwiederbringlich.
- **Löschen heißt nicht löschen.** Papierkorb leeren reicht nicht. Auf der Platte
  liegen Steuerunterlagen, Bankbezug und Kundendaten — letztere machen es
  DSGVO-relevant. Windows-Zurücksetzen mit „Laufwerk vollständig bereinigen",
  und **beide** Laufwerke, nicht nur C:.
