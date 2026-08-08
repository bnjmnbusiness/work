# Umzugsprotokoll — neuer Rechner

**Ausgeführt am 31.07.2026** auf `DESKTOP` / Benutzer `benin`.
Quelle: `F:\_UMZUG_2026-07-31` (3477 Dateien, 1304,3 MB, vom alten Rechner `DESKTOP-7RM4QLJ` / Benutzer `Burpe`).

---

## Bewusst nicht mitgenommen — Entscheidung vom 31.07.2026

Vier Projektordner sind in dieser Sicherung nicht enthalten, weder als Datei noch in der
Git-Historie. Nur die Gesprächsverläufe dazu liegen vor. **Benjamin hat am 31.07.2026
entschieden, dass diese Ordner nicht gebraucht werden** — sie werden nicht nachgesichert:

| Nicht gesichert | Was davon da ist |
|---|---|
| `Desktop\Arbeit\01_Firma\Webdesign` (Kundenwebsite Hundeschule Dogmenti) | 43 Verlaufsdateien, 12 MB |
| `Desktop\Dogmenti Hundeschule` | 54 Verlaufsdateien, 6,5 MB |
| `Desktop\Arbeit\03_Roblox\03_Scripts` | 219 Verlaufsdateien, 17 MB |
| `Desktop\Webdesign Zänker` | nur Eintrag in `.claude.json`, kein Verlaufsordner |

Festgehalten, damit später niemand danach sucht: Das ist kein Kopierfehler, sondern gewollt.
Die Memory-Dateien dieser Projekte liegen weiterhin unter `_UMZUG\memory-alt\`.

Zur DSGVO-Seite: Für Dogmenti bist du Auftragsverarbeiter nach Art. 28. Dass die Dateien nicht
mitkommen, steht dem nicht entgegen — ein AV-Vertrag verlangt typischerweise Rückgabe *oder*
Löschung; das vollständige Löschen des alten Rechners erfüllt die Löschvariante. Falls der
Vertrag eine **Löschbestätigung** vorsieht, ist sie nach dem Wipe an Dogmenti zu geben
(gleicher Nachweis wie das Löschprotokoll aus Punkt 3.10 des Ablaufplans).

Ebenfalls nicht in der Sicherung (laut Ablaufplan Zeile 438, hier bestätigt):
`~\.claude\plugins`, `~\.claude\backups`, `.claude.json.backup` und `%APPDATA%\Claude`
vollständig. Der Ablaufplan bewertet die Plugins als leicht ersetzbar — die
`claude_desktop_config.json` aus `%APPDATA%\Claude` wäre aber praktisch.

## Was vor dem Löschen des alten Rechners bleibt

Nur noch ein Punkt aus deiner eigenen Freigabe-Regel: **die zweite Kopie fehlt.** Alles
existiert derzeit genau zweimal — auf `F:` und auf `C:` dieses Rechners. Sobald der Push
durch ist (Befehl unten unter „Offene Punkte"), sind alle drei Bedingungen erfüllt:
Prüfung 0 Abweichungen ✓, Stichprobe geöffnet ✓, zweite Kopie ⟶ offen.

---

## Prüfung der Sicherung — 0 Abweichungen

`pruefen.ps1` (im Sicherungsordner; die im Manifest angekündigte Datei lag dort nicht und
wurde neu geschrieben), Laufzeit 1,0 Minuten:

```
Manifest-Einträge : 3477
Hash identisch    : 3476
Fehlend           : 0
Falsche Größe     : 0
Zusatzdateien     : 0
Hash-Abweichung   : 1   -> 01_GESCHAEFT\work\.git\index
```

**Die eine Abweichung habe ich selbst verursacht.** Ich habe im Sicherungsordner `git status`
laufen lassen, um den Repo-Zustand zu prüfen. Git schreibt dabei seinen Stat-Cache in
`.git\index` zurück — gleiche Größe (167.545 Bytes), anderer Hash. Gegengeprüft: der Index ist
inhaltlich identisch mit Commit `b88d880` (`git diff --cached HEAD` ist leer), 1086 Einträge,
`git fsck` meldet keinen Fehler. Es ist eine reine Cache-Datei, keine Nutzdaten — die
Objektdatenbank ist unberührt und alle 3476 anderen Dateien sind bitidentisch. Für künftige
Prüfläufe: im Sicherungsordner keine Git-Befehle ausführen, oder `--no-optional-locks` setzen.

## Prüfung am Ziel — 0 Abweichungen

`pruefen-ziel.ps1` prüft die **zurückgespielten** Dateien an ihrem neuen Ort gegen dasselbe
Manifest — das ist der eigentliche Nachweis, dass der Umzug angekommen ist:

```
Manifest-Einträge         : 3477
Am Ziel bitidentisch      : 3475
Fehlend am Ziel           : 0
Falsche Größe             : 0
Hash-Abweichung           : 1   -> .git\index (dieselbe wie oben)
Bewusst nicht übernommen  : 1   -> .claude.json (siehe unten)
```

Stichproben wirklich geöffnet, nicht nur gezählt: `Lebenslauf.pdf` (%%EOF vorhanden, /Count 2),
`Q2 Ges Block.pdf` (87 Seiten), beide Angebote, zwei WhatsApp-Bilder per ImageMagick
(945×2048, sRGB, dekodiert sauber), Markdown-Dateien im Klartext. Das Git-Repo am neuen Ort
liefert Commit `b88d880`, korrektes Remote, `git fsck` ohne Befund.

---

## Wo jetzt was liegt

| Aus der Sicherung | Neuer Ort | Dateien |
|---|---|---|
| `01_GESCHAEFT\work` | `C:\Users\benin\Desktop\work` | 1157 |
| `02_GRUENDER-BASIS` | `C:\Users\benin\Desktop\gruender-basis` | 9 |
| `03_BILDER-ROH` | `C:\Users\benin\Desktop\fafafa` | 8 |
| `03_BILDER-ROH2` | `C:\Users\benin\Desktop\fafafabilder` | 9 |
| `06_DESKTOP-LOSE` | `C:\Users\benin\Desktop\` | 3 |
| `07_DOKUMENTE` | `C:\Users\benin\Desktop\Dokumente\` | 6 |
| `05_VERLAEUFE\projects` | `C:\Users\benin\.claude\projects\` | 2282 (1083 `.jsonl`) |
| `04_CLAUDE-CONFIG\settings.json` | `C:\Users\benin\.claude\settings.json` | 1 |
| `04_CLAUDE-CONFIG\.gitconfig` | `C:\Users\benin\.gitconfig` | 1 |
| `04_CLAUDE-CONFIG\.claude.json` | **bewusst nicht übernommen** | — |

### Warum `C:\Users\benin\Desktop` und nicht der sichtbare Desktop

Der Desktop dieses Rechners ist auf **OneDrive umgeleitet** (`C:\Users\benin\OneDrive\Desktop`)
— genau die zweite Falle aus `LIESMICH.md`. Dorthin zurückzuspielen hätte 1,2 GB mit
Einkaufspreisen, Lieferantenquellen und Shopify-/Klaviyo-Kundendaten in die Microsoft-Cloud
synchronisiert. Der Ablaufplan nennt das in Zeile 352 eine „so nicht geplante Verarbeitung".

Deshalb liegt alles im **echten** Ordner `C:\Users\benin\Desktop`. Vorteil: die Pfade sind
identisch zum alten Rechner, nur der Benutzername unterscheidet sich — dadurch passen die
Verlaufsordner ohne weitere Anpassung. Nachteil: solange die Umleitung aktiv ist, siehst du die
Ordner nicht auf dem Desktop-Hintergrund, sondern nur im Explorer unter `C:\Users\benin\Desktop`.

**Empfehlung:** OneDrive-Symbol → Zahnrad → Einstellungen → *Synchronisieren und sichern* →
*Sicherung verwalten* → Desktop **aus**. Danach ist es der normale Desktop und alles liegt
sichtbar am richtigen Platz. Es muss nichts umkopiert werden.

---

## Verlaufsordner — umbenannt, mit einer bekannten Einschränkung

Alle 14 Ordner wurden von `-Burpe-` auf `-benin-` umgeschrieben. Der Ablaufplan warnt in 4.4
zu Recht, dass `$env:USERNAME` und der Profilpfad auseinanderfallen können — hier geprüft:
`$env:USERPROFILE` ist `C:\Users\benin`, beide stimmen überein.

**Einschränkung, die dein Plan in 4.6/4.7 schon beschreibt:** Sechs Ordner tragen Schlüssel wie
`C--Users-benin-Desktop-Arbeit-07-Dropshipping`, gearbeitet wird aber unter
`Desktop\work\Arbeit\07_Dropshipping`. Diese Verläufe erscheinen im Session-Picker deshalb erst
nach **Strg+A** (alle Projekte der Maschine), nicht automatisch im aktuellen Ordner. Kein
Datenverlust — alle 1083 `.jsonl` sind da und bitidentisch.

## Memory pfadunabhängig gemacht (Plan 4.7)

Auto-Memory hängt am Projektpfad und wäre unter den alten Schlüsseln stillschweigend nicht mehr
geladen worden. Übertragen:

- **`07_Dropshipping\CLAUDE.md`** — Abschnitt „Aus dem Auto-Memory übernommen" ergänzt. Inhalt:
  die Arbeitsregel *selbst entscheiden statt fragen* (23.07.2026) im Wortlaut samt Begründung
  und Grenzen. Der Produktstand war laut Memory selbst nur Kurzüberblick, autoritativ ist
  ohnehin die `CLAUDE.md` — deshalb dort nur ein Verweis statt einer Dublette.
- **`07_Dropshipping\Fokuwa\CLAUDE.md`** — neu angelegt. Verweist auf `BRIEFING.md` als
  Wahrheitsquelle und hält die festen Regeln fest (`support@fokuwa.de`, keine neuen Rechtstexte,
  Phasen P0–P9, Skills laden) sowie den Stand Phase 0.
- **`_UMZUG\memory-alt\`** — alle 14 Original-Memory-Dateien aus fünf Projekten, damit sie nicht
  in 1,1 GB Verlaufsdaten vergraben bleiben. Darunter auch die zu Dogmenti und Roblox, deren
  Projektordner fehlen.

---

## Was ich sonst verändert habe

- `winget install ImageMagick.ImageMagick` und `Gyan.FFmpeg` — beide erfolgreich. Git war schon
  da. Der msstore-Quellenserver liefert ein falsches Zertifikat (`0x8a15005e`), deshalb mit
  `--source winget` installiert. **Terminal neu öffnen**, damit `magick` und `ffmpeg` im Pfad sind.
- Zwei Prüfskripte im Sicherungsordner: `pruefen.ps1` und `pruefen-ziel.ps1`, dazu
  `PRUEFBERICHT.txt` und `ZIEL-PRUEFBERICHT.txt`.
- Sonst nichts. Keine Datei in der Sicherung gelöscht oder überschrieben.

### `.claude.json` bewusst nicht zurückgespielt
Wie dein Plan in 4.3 schreibt: Claude Code legt beim ersten Start eine frische Datei mit neuer
`machineID`/`userID` an; eine darüberkopierte kollidiert mit dem laufenden Zustand. Geprüft: die
alte Datei enthält **keinen einzigen `mcpServers`-Eintrag** — es geht also nichts verloren
außer der Projektliste. Die MCP-Connectors hängen ohnehin am Konto und kommen über `/mcp` →
*Authenticate* zurück.

---

## Offene Punkte

### Vor dem Löschen des alten Rechners
1. **Zweite Kopie herstellen.** Aktuell existiert alles genau zweimal: auf `F:` und auf `C:`.
   Der Commit `b88d880` liegt fertig im Repo und braucht nur den Push — ich habe ihn **nicht**
   ausgeführt, dafür fehlt die Anmeldung und es ist deine Entscheidung:
   ```
   cd C:\Users\benin\Desktop\work
   git push -u origin main
   ```
   Danach mit `git ls-remote origin` **und** im Browser prüfen. Das Repo muss **privat**
   bleiben — es enthält Einkaufspreise und Lieferantenquellen.
3. Nach dem Push: die in `_UMZUG\memory-alt\` und in den beiden `CLAUDE.md` ergänzten Inhalte
   sind noch nicht committet. `git status` zeigt sie als neu bzw. geändert.

### Auf dem alten Rechner (geht nach dem Löschen nicht mehr)
- Aktive Sitzungen abmelden: Shopify, Meta, Klaviyo, Netlify, IONOS, Cloudflare, Google.
- Microsoft-Konto vom Gerät lösen.
- MetaMask / Phantom in Chrome-Profil 2 einmal öffnen. Kommt eine Passwortabfrage statt
  „Wallet erstellen", brauchst du die Seed-Phrase auf Papier — danach ist sie weg.
- Löschen heißt Windows-Zurücksetzen mit „Laufwerk vollständig bereinigen", **beide** Laufwerke.
  Laut Ablaufplan Zeile 155 liegen auch auf `D:` und in `Downloads` personenbezogene Daten
  (Bildschirmaufnahmen mit Kundennamen), anders als `LIESMICH.md` behauptet.

### Neu einzurichten (nicht kopierbar, laut Plan 4.5)
MCP-Connectors über `/mcp`; Blender-Extension über das Extension-Verzeichnis; Chrome-Kopplung
neu koppeln; Plugin-Marktplatz neu hinzufügen (Quelle steht in `settings.json`); 21
Chrome-Erweiterungen einzeln neu anmelden.

### Sachliche Korrektur an `LIESMICH.md`
Die Tabelle „Was in dieser Sicherung liegt" führt `07_DOKUMENTE` nicht auf, und
`wiederherstellen.ps1` spielt weder `06_DESKTOP-LOSE` noch `07_DOKUMENTE` zurück — beim Lauf
mit dem Originalskript wären neun Dateien liegengeblieben, darunter Lebenslauf und Angebote.
Hier von Hand ergänzt.
