<!-- Ergebnis der Mehrfach-Recherche vom 31.07.2026: 9 Agenten, 4 Themenfelder,
     jedes Ergebnis durch einen Skeptiker gegengeprueft.

     ACHTUNG: Drei Behauptungen daraus habe ich selbst nachgemessen.
       - "GitHub-Repo ist oeffentlich"      -> BESTAETIGT (API: private=False)
       - "auf D: liegt Geschaeftliches"     -> WIDERLEGT (nur die Backups selbst)
       - "Downloads sind nicht nur Installer" -> BESTAETIGT (6 Dokumente, 14,4 MB)
     Der Rest des Plans ist NICHT einzeln nachgemessen. -->
# Ablaufplan PC-Verkauf — 31.07.2026

## Der Befund, der über allem steht

**Es gibt aktuell kein Backup. Das gesamte Geschäft — fünf Marken plus die Kundenwebsite Dogmenti — existiert ausschließlich auf den beiden SSDs in dem PC, der morgen verkauft wird.**

Das ist keine Zuspitzung, sondern nachgemessen:

- Das GitHub-Repo `bnjmnbusiness/work` ist **leer**: `git ls-remote origin` liefert Exit 0 und **null Referenzen**. Nicht einmal eine README liegt dort. Null Bytes des Geschäfts sind außerhalb dieser Platte.
- Der lokale Commit `b88d880` „Backup: kompletter Geschäftsordner" **existiert** (1086 nachverfolgte Dateien, Arbeitsbaum sauber) — aber `git branch -vv` meldet `[origin/main: gone]`. Er wurde **nie gepusht**. Er stirbt mit der Platte. Das Wort „Backup" im Commit-Text täuscht Sicherheit vor.
- Der Ordner `D:\_UMZUG_2026-07-31` (124 MB, mit SHA256-Manifest) liegt auf **D:, also auf Disk 0 — der zweiten internen SSD im selben Gehäuse**. Ein Backup auf D: ist bei einem Geräteverkauf kein Backup, sondern eine zweite Kopie im Karton des Käufers.
- Die Datei `C:\Users\Burpe\Desktop\work\Arbeit\_UMZUG\LIESMICH.md` behauptet, der Commit „liegt fertig im Repo und braucht nur noch einen Push". Er liegt im **lokalen** Repo. Dieselbe Datei behauptet außerdem, auf D: liege „nichts Geschäftliches" und in Downloads seien „fast ausschließlich Installer" — beides ist durch Messung widerlegt.

Solange kein Push verifiziert und keine Kopie auf einem Medium außerhalb des Gehäuses geprüft ist, darf **nichts** gelöscht, formatiert, zurückgesetzt oder ausgebaut werden.

---

## Die eine Entscheidung, die den Tag entlastet

**Beide SSDs vor dem Verkauf ausbauen und behalten. PC ohne Datenträger übergeben.**

Warum das der stabilste Weg ist: Er löst gleichzeitig das fehlende Backup und das Datenschutzproblem, braucht 15 Minuten und einen Schraubendreher, keine Adminrechte, kein Internet, und er kann nicht „fehlschlagen". Jeder Software-Löschweg hängt dagegen an einer Vorbedingung, die heute nicht gesichert ist (Adminrechte, WinRE-Status, BIOS-Funktionsumfang, mehrstündige Laufzeit).

Zu klären, bevor der Käufer kommt (USER): Preisminderung 60–100 EUR, Änderung des Lieferumfangs **vor** Vertragsschluss mitteilen, im Inserat und Übergabeprotokoll „ohne Datenträger, ohne Betriebssystem" vermerken. Eine nachträgliche Änderung des Lieferumfangs ist ein Mangel.

Auch bei diesem Weg gilt: Die zweite Kopie (GitHub, USB) ist trotzdem Pflicht — eine ausgebaute Platte überlebt keinen Transportschaden und keinen Wohnungsbrand.

---

# 1. HEUTE ZUERST — Datenrettung

Zeitbudget realistisch 3–4 Stunden. Reihenfolge ist nach Wichtigkeit sortiert; wenn die Zeit knapp wird, fällt von unten weg, nicht von oben.

### 1.1 Zielmedium festlegen — bevor irgendetwas kopiert wird
**Was:** Ein Datenträger, der **nicht im PC steckt**. Nicht D:, nicht `C:\Users\Burpe\OneDrive`, nicht der Umzugsordner auf D:.
**Achtung, widersprüchliche Messungen:** Eine Messung sieht `E:` als leeren 14,6-GB-FAT32-Stick („ESD-USB"), eine andere sieht **gar kein Wechselmedium** angeschlossen. Also zuerst `Get-Volume` ausführen und nachsehen, was tatsächlich da ist. Falls ein Stick vorhanden ist: FAT32 kann keine Datei über 4 GB — auf exFAT oder NTFS neu formatieren, und vorher klären, ob er noch als Windows-Installationsmedium gebraucht wird. Falls keiner da ist: heute einen besorgen (32 GB genügen, 128 GB sind bequem).
**Warum:** Alle Beispielbefehle in den Vorarbeiten und die Voreinstellung in `Arbeit\_UMZUG\backup-erstellen.ps1` (Zeile 26) zielen auf `D:\_UMZUG_...`. Ein Enter-Druck genügt, um das Backup auf die Löschplatte zu legen.
**Wer:** USER (Medium beschaffen/anschließen) — ASSISTENT (Laufwerke prüfen, Zielpfad setzen).

### 1.2 Krypto-Wallets prüfen — 10 Minuten, danach unumkehrbar
**Was:** Chrome-Profil 2 öffnen, MetaMask und Phantom je einmal starten. Erscheint „Wallet erstellen/importieren" → nichts vorhanden, erledigt. Erscheint eine **Passwortabfrage** → eine Wallet existiert: Seed-Phrase anzeigen lassen und **handschriftlich auf Papier** notieren. Nicht als Screenshot, nicht in eine Datei, nicht ins Backup.
**Warum:** Das ist der einzige Posten auf der gesamten Liste, bei dem ein Fehler durch nichts heilbar ist — kein Support, kein Passwort-Reset, keine Kontowiederherstellung. Die vorhandene LIESMICH.md sagt „sehr wahrscheinlich nie eine Wallet eingerichtet". Bei irreversiblem Totalverlust ist „sehr wahrscheinlich" die falsche Sicherheitsstufe, und ein fehlender Datenordner ist kein Beweis (der Zustand kann im IndexedDB des Profils liegen).
**Wer:** USER.

### 1.3 Das zweite Repo auf dem Desktop stilllegen
**Was:**
```powershell
Rename-Item 'C:\Users\Burpe\Desktop\.git' '.git_alt_20260731'
```
Nur umbenennen, nicht löschen.
**Warum:** `C:\Users\Burpe\Desktop\.git` hat einen eigenen Commit, 16 untracked private Dateien und zeigt auf **dasselbe Remote** wie `Desktop\work`. Da `work\` innerhalb des Desktop-Baums liegt, würde ein Push von dort das Geschäft nur als Gitlink-Zeiger aufnehmen: 16 private Dateien hoch, null Geschäftsinhalt — und der anschließende richtige Push wird als non-fast-forward abgelehnt. Die naheliegende Reaktion um zwei Uhr nachts ist `--force`, und dann gewinnt die falsche Seite.
**Wer:** ASSISTENT.

### 1.4 Sichtbarkeit des GitHub-Repos prüfen — **Gate vor dem Push**
**Was:** `https://github.com/bnjmnbusiness/work` in einem **Inkognito-Fenster ohne Anmeldung** öffnen. Lädt die Seite → das Repo ist öffentlich → Settings → General → Danger Zone → Change visibility → **Private**. Erst danach darf gepusht werden.
**Warum:** Der anonyme `git ls-remote` ist durchgelaufen (Kontrolltest gegen ein nicht existierendes Repo desselben Kontos: Exit 128 „Repository not found"). Das spricht dafür, dass das Repo **öffentlich** ist. Der Commit enthält Einkaufspreise, Lieferantenquellen, Margenkalkulationen und Rechtstexte von fünf Marken. Ein öffentlicher Push ist nicht rückholbar — Forks, Caches und Code-Crawler sind schneller als die Korrektur. Das wäre ein größerer Schaden als der ungelöschte Verkauf des PCs.
**Wer:** USER. Die Sichtbarkeit ist über Git-Bordmittel nicht auslesbar, gh CLI ist nicht installiert, und Zugangsdaten fasse ich nicht an.

### 1.5 Commit aktualisieren, pushen, Push verifizieren
**Was:** Erst nach der Freigabe aus 1.4.
```powershell
git -C 'C:\Users\Burpe\Desktop\work' status --short
git -C 'C:\Users\Burpe\Desktop\work' status --ignored --short   # sehen, was ausgeschlossen wird
git -C 'C:\Users\Burpe\Desktop\work' add -A
git -C 'C:\Users\Burpe\Desktop\work' commit -m 'Stand 2026-07-31'
git -C 'C:\Users\Burpe\Desktop\work' push -u origin main
git -C 'C:\Users\Burpe\Desktop\work' ls-remote origin           # MUSS jetzt einen Ref liefern
```
Zusätzlich vor dem Push ein Secret-Scan:
```powershell
git -C 'C:\Users\Burpe\Desktop\work' grep -nEI "(api[_-]?key|secret|token|password|Bearer |sk-|shpat_|shpss_)" HEAD
```
Bei Abbruch mit `RPC failed; HTTP 400`: `git config --global http.postBuffer 524288000`, dann erneut. Bei `non-fast-forward` **nicht** `--force`, sondern erst `git fetch origin; git log --oneline origin/main` ansehen.
**Warum:** Kein Repo neu anlegen, kein `git init` in `Arbeit`, `work\.git` **nicht** umbenennen — der fertige Commit ist der schnellste Weg von „null Bytes außerhalb" zu einem echten Offsite-Stand. Größte Einzeldatei ist 10,7 MB, Gesamtvolumen 115 MB: kein Git LFS nötig, GitHubs Warnschwelle liegt bei 1 GB. Ein Push, der nicht per `ls-remote` und im Browser verifiziert wurde, gilt als nicht erfolgt.
**Wichtig:** `.gitattributes` (`* -text`) und `.gitignore` liegen auf **work-Ebene**. Beide dürfen nicht verschoben werden. `core.autocrlf` steht systemweit auf `true` — ohne `* -text` wandelt Git beim Klonen LF in CRLF um, und der spätere Prüfsummenvergleich schlägt bei jeder Textdatei an. Die `.gitignore` ist korrekt und schließt `.claude/projects/`, `.claude.json` und Schlüsselmuster aus; sie muss nicht „verbessert" werden. Gegengeprüft: keine der 1084 Dateien trifft ein Ausschlussmuster.
**Wer:** BEIDE — ASSISTENT führt aus, USER gibt nach 1.4 frei.

### 1.6 Claude Desktop beenden, bevor kopiert wird
**Was:** Claude Desktop vollständig beenden (Fenster schließen genügt nicht — im Task-Manager prüfen, dass kein `claude.exe`/`Claude.exe` mehr läuft), alle laufenden Claude-Code-Sessions beenden. Nach dem Kopieren nicht wieder starten.
**Warum:** Die `.jsonl` der laufenden Sitzung ist 194 MB groß und **wächst während des Kopierens weiter** — die Kopie wäre mittendrin abgeschnitten. In `%APPDATA%\Claude` liegen zusätzlich `lockfile`, `Local State`, LevelDB unter `Local Storage`/`IndexedDB` und mehrere `*-wal`-Dateien; im laufenden Betrieb kopierte LevelDB- und WAL-Dateien sind regelmäßig inkonsistent. robocopy meldet das als Fehler oder kopiert stillschweigend einen Zwischenstand.
**Wer:** USER.

### 1.7 Vollkopie auf das externe Medium, mit Manifest
**Was:** (`E:` durch den tatsächlichen Laufwerksbuchstaben ersetzen)
```powershell
$stamp = Get-Date -Format 'yyyy-MM-dd_HHmm'
$stage = "E:\BACKUP_$stamp"
New-Item -ItemType Directory -Force $stage | Out-Null
'test' | Out-File "$stage\schreibtest.txt"

robocopy 'C:\Users\Burpe\Desktop\work'            "$stage\work"            /E /R:1 /W:1 /NP /LOG+:"E:\robocopy_$stamp.log"
robocopy 'C:\Users\Burpe\Desktop\gruender-basis'  "$stage\gruender-basis"  /E /R:1 /W:1 /NP /LOG+:"E:\robocopy_$stamp.log"
robocopy 'C:\Users\Burpe\Desktop\Arbeit - Kopie'  "$stage\Arbeit - Kopie"  /E /R:1 /W:1 /NP /LOG+:"E:\robocopy_$stamp.log"
robocopy 'C:\Users\Burpe\Documents'               "$stage\Documents"       /E /R:1 /W:1 /NP /LOG+:"E:\robocopy_$stamp.log"
```
Claude-Zustand (drei getrennte Orte):
```powershell
robocopy 'C:\Users\Burpe\.claude' "$stage\claude\dot-claude" /E /R:1 /W:1 /XD telemetry shell-snapshots
copy 'C:\Users\Burpe\.claude.json'        "$stage\claude\"
copy 'C:\Users\Burpe\.claude.json.backup' "$stage\claude\"
robocopy 'C:\Users\Burpe\AppData\Roaming\Claude' "$stage\claude\appdata-claude" /E /R:1 /W:1 `
  /XD Cache "Code Cache" GPUCache DawnGraphiteCache DawnWebGPUCache blob_storage Crashpad sentry logs "uv-runtime" claude-code fcache
```
Nach **jedem** Lauf `$LASTEXITCODE` prüfen: 0–7 ist Erfolg, ab 8 Fehler. Log und Manifest liegen bewusst **außerhalb** von `$stage`.
```powershell
function Get-Manifest($root){
  Get-ChildItem $root -Recurse -File -Force | ForEach-Object {
    $rel = $_.FullName.Substring($root.Length).TrimStart('\')
    '{0}  {1}' -f (Get-FileHash $_.FullName -Algorithm SHA256).Hash, $rel } | Sort-Object }
Get-Manifest $stage | Out-File -Encoding utf8 "E:\MANIFEST-SHA256_$stamp.txt"
```
**Warum:** robocopy statt Explorer, damit die drei versteckten `.claude`-Ordner im Arbeitsordner mitkommen. `.claude\backups` (250 KB) **mitnehmen** — dort liegt die einzige Rückfallebene, und auf diesem Rechner ist am 08.07.2026 nachweislich schon einmal eine `.claude.json` zerschossen worden (`.claude.json.corrupted.1783497760496`). `.claude\projects` (1,1 GB, 1078 `.jsonl`) gehört auf das externe Medium, **nicht** ins Git-Repo: Sitzungsverläufe enthalten alles, was je eingefügt wurde, und in einer Git-Historie ist das dauerhaft.
**Wer:** ASSISTENT (Ausführung), USER (Medium).

### 1.8 Die fünf MEMORY.md separat sichern
**Was:**
```powershell
Get-ChildItem 'C:\Users\Burpe\.claude\projects' -Recurse -Filter MEMORY.md | ForEach-Object {
  $z = "E:\BACKUP_$stamp\claude\memory\" + $_.Directory.Parent.Name
  New-Item -ItemType Directory -Force $z | Out-Null
  Copy-Item $_.FullName $z }
```
**Warum:** Die Memory-Dateien liegen unter **alten** Projektschlüsseln (`C--Users-Burpe-Desktop-Arbeit-07-Dropshipping` usw.), während real unter `Desktop\work\Arbeit` gearbeitet wird — sie werden also **schon heute nicht mehr geladen**. Im 1,1-GB-Paket vergraben findet sie später niemand. Auto-Memory ist maschinenlokal, es gibt keine Cloud-Kopie. Die Überführung in die projektlokalen `CLAUDE.md` erfolgt am neuen PC (Punkt 4.7).
**Wer:** ASSISTENT.

### 1.9 `settings.json` in der Sicherung korrigieren
**Was:** Die bereits gesicherte `settings.json` (266 Bytes) enthält `cleanupPeriodDays` nicht. In der **Sicherung** ersetzen durch:
```json
{
  "enableWorkflows": true,
  "skipWorkflowUsageWarning": true,
  "cleanupPeriodDays": 3650,
  "extraKnownMarketplaces": { "claude-plugins-official": { "source": { "source": "git", "url": "https://github.com/anthropics/claude-plugins-official.git" } } }
}
```
**Warum, mit korrekter Dringlichkeit:** Der 30-Tage-Sweep ist real (`.last-cleanup` = 2026-07-31, ältester Transcript 08.07.2026, `firstStartTime` 24.06.2026 — die fehlenden zwei Wochen passen dazu). Aber der älteste Transcript ist heute 23 Tage alt: **beim Umzug morgen verdampft nichts.** Die Schwelle greift erst um den 07.08.2026. Wer die alte `settings.json` zurückkopiert, hat den Schutz allerdings nicht — und bei Verzögerung um ein bis zwei Wochen wird das relevant. Zusätzlich eine unangetastete Kaltkopie der Transcripts behalten, die Claude nie zu sehen bekommt.
Einschränkung: Dass die fehlenden zwei Wochen vom Sweep stammen, ist eine Schlussfolgerung, keine Messung — der Konfigurationsschaden vom 08.07. ist eine ebenso plausible Ursache.
**Wer:** ASSISTENT.

### 1.10 Die blinden Flecken durchsehen
**Was:** Diese Bereiche stehen in keiner der vorhandenen Anleitungen und sind weder gesichert noch als löschbedürftig erfasst:
- `C:\Users\Burpe\Downloads` (4,1 GB / 1301 Dateien) — Filter: `Get-ChildItem C:\Users\Burpe\Downloads -File | Where-Object Extension -notin ".exe",".msi" | Sort-Object LastWriteTime -Descending`. Was übrig bleibt, ist mit hoher Wahrscheinlichkeit Rechnung, Beleg oder Export.
- `D:\Clips` (4,7 GB, Unterordner „Screen Recording"), `D:\Temp` (2,7 GB), `D:\Neuer Ordner` (5,6 GB / 13051 Dateien), `D:\Thumbnails`, `D:\Reels`, `D:\MirrorTo video`, `D:\$RECYCLE.BIN`
- Der Papierkorb existiert **pro Volume** — auf D: also separat.
- `Desktop\Arbeit - Kopie`, `Desktop\gruender-basis` (enthält `03-recht-und-registrierungen.md`, `05-finanzen-und-steuern.md` — außerhalb des Repos), `Desktop\fafafa`, `fafafabilder`, lose Desktop-Dateien.
- `Downloads\fokuwa-projekt` hat **0 Dateien**, ist aber als Arbeitsverzeichnis registriert. Klären, wo die Fokuwa-Substanz tatsächlich liegt, statt den leeren Ordner abzuhaken.
**Warum:** Die eigene `LIESMICH.md` behauptet für D: „Nur Spiele. Nichts Geschäftliches." und für Downloads „fast ausschließlich Installer". Beides ist durch Messung widerlegt. Bildschirmaufnahmen sind personenbezogene Daten, sobald ein Kundenname, eine Bestellnummer oder eine E-Mail-Adresse im Bild ist — eine Aufnahme des Shopify-Admins oder von DSers zeigt genau das, und eine Datei namens `GTA V FiveM.mp4` fällt in keiner Checkliste auf. Doppelter Schaden: nicht gesichert **und** nicht gelöscht.
**Wer:** BEIDE — ASSISTENT listet und filtert, USER entscheidet je Posten.

### 1.11 Steuerunterlagen im Originalformat sichern
**Was:** Rechnungen, Belege, Kontoauszüge, Shopify- und DSers-Bestellexporte, Lieferantenrechnungen, Buchhaltungsdateien — unverändert und maschinell auswertbar.
**Warum:** § 147 AO: 10 Jahre für Bücher, Aufzeichnungen, Inventare und Jahresabschlüsse, 8 Jahre für Buchungsbelege (Viertes Bürokratieentlastungsgesetz), 6 Jahre für Handels- und Geschäftsbriefe; GoBD verlangt unveränderte digitale Vorhaltung. Die Pflicht hängt am Steuerpflichtigen, nicht am Gerät.
**Entwarnung zur Priorisierung:** Was in Shopify, Klaviyo, DSers und beim Bankkonto liegt, bleibt dort und ist vom PC-Verkauf **nicht** bedroht — bedroht ist der *Zugang* dazu (siehe Block 2). Unwiederbringlich sind nur lokal erzeugte Dateien.
**Wer:** BEIDE.

### 1.12 Chrome und Edge: erst Sync prüfen, CSV-Export ist Plan B
**Was:** In **jedem** der vier Chrome-Profile `chrome://settings/syncSetup` öffnen. Steht dort „Synchronisierung ist aktiv" und sind Passwörter eingeschlossen → nichts zu tun. Nur wo Sync aus ist: `chrome://password-manager/settings` → Passwörter exportieren, CSV auf das externe Medium (nicht auf C:, nicht auf D:, **nicht** ins Git-Repo). Lesezeichen pro Profil separat als HTML exportieren. Edge genauso: `edge://settings/passwords` (dort liegen 50 KB „Login Data").
**Zwei Messwarnungen:**
- `sync.has_setup_completed` ist nur bei Profile 2 und Profile 4 gesetzt, bei **Profile 1 und Profile 5 nicht**. Das ist ein Warnsignal, kein Befund (die neuere `sync_to_signin`-Migration setzt den Schlüssel teils nicht mehr) — die Oberfläche entscheidet. Sync **nicht** blind einschalten, ohne vorher zu exportieren: bei einem Konflikt können lokale Einträge überschrieben werden.
- **Profile 1** (`redbenno2007@gmail.com`) hat `cached_passphrase_type = 5`, alle anderen 2. Im Chromium-Sync-Enum entspricht 5 dem **Trusted Vault**: der Entschlüsselungsschlüssel liegt nicht bei Google, sondern auf den vertrauenswürdigen Geräten. Unter `passwords.google.com` prüfen, ob eine Wiederherstellungsmethode eingerichtet ist — **jetzt**, solange dieser PC noch als vertrauenswürdig zählt. Diese Enum-Zuordnung ist Interpretation, nicht am Gerät bestätigt; die Oberfläche ist die verbindliche Quelle.
**Was NICHT tun:** Den 8,7-GB-Ordner `Chrome\User Data` kopieren. `Local State` enthält auf diesem PC sowohl `os_crypt.encrypted_key` (DPAPI, benutzer- und maschinengebunden) als auch `os_crypt.app_bound_encrypted_key` (App-Bound Encryption). Eine Dateikopie ergibt auf dem neuen PC **null Passwörter und null Sitzungen**. Lesezeichen und Verlauf wären portabel — der HTML-Export in Kilobytes ist der bessere Weg.
**Warum die Reihenfolge zählt:** Der Schritt „Chrome-Profil abmelden mit *Daten von diesem Gerät löschen*" darf **nicht** vor dem Export kommen. Bei Profile 1 und 5 ist unklar, ob überhaupt etwas in der Cloud liegt — ein Klick löscht dann die einzige existierende Kopie. Bei einem vollständigen Reset entfällt das Abmelden ohnehin ersatzlos.
**Wer:** USER (Oberfläche, Exportbestätigung per Windows-Anmeldung).

---

# 2. HEUTE DANACH — Zugänge sichern

Zeitbudget 60–90 Minuten. Hier geht es nicht um Datenverlust, sondern um Betriebsstillstand: am neuen PC vor einem Shopify-Login zu sitzen, das eine Bestätigung von einem Gerät verlangt, das dem Käufer gehört.

### 2.1 Passkeys und Windows Hello klären — offene Frage, keine Entwarnung
**Was:** An drei Stellen nachsehen:
- Windows-Einstellungen → Konten → **Passkeys**: welche Passkeys liegen auf diesem Gerät.
- Pro Chrome-Profil im Passwortmanager, ob gerätegebundene Passkeys existieren.
- In **jedem Dienstkonto** die Liste „Passkeys / Sicherheitsschlüssel", bei Google `myaccount.google.com/signinoptions/passkeys`.
Wo ein Passkey oder Windows Hello der **einzige** starke Faktor ist: zuerst Authenticator-App auf dem Handy einrichten und Wiederherstellungscodes ziehen, **dann erst** den Passkey serverseitig entfernen. Nie umgekehrt.
**Warum:** Über Windows Hello erzeugte Passkeys liegen im fTPM des B550-Mainboards und sind nicht exportierbar. Mit Verkauf und TPM-Clear sind sie physisch weg. **Wichtige Korrektur:** Die Aussage „`dsregcmd` meldet `NgcSet: NO`, also gibt es keine Passkeys" ist eine Fehlinterpretation — das Feld beschreibt die NGC-Registrierung im Entra-/Azure-AD-Kontext, und dieser PC ist `AzureAdJoined: NO`, `WorkplaceJoined: NO`. Der NGC-Container selbst ist ohne Adminrechte nicht lesbar (Zugriff verweigert). Es gibt also **keinen Nachweis für „keine Passkeys"**. Nur die Oberfläche klärt das.
**Wer:** USER.

### 2.2 Sechs Google-Konten, nicht vier
**Was:** Mit dieser gemessenen Liste arbeiten, nicht aus dem Gedächtnis:
- Profile 1 „Nino Royal": `redbenno2007@`, `benino2007@`, `ninozanker1@`, `nino.zaenker07@`
- Profile 2 „Daily Psych Kicks": `benino2007@`
- Profile 4 „Benjamin": `benjamin.zaenker07@`
- Profile 5 „Benjamin Zaenker": `bnjmn.business0@`, `benjamin.zaenker07@`, `ninozanker1@`
- dazu das Microsoft-Konto `burpeephilpotts199@hotmail.com` (Edge-Profil Default **und** Windows-Anmeldung laut `cmdkey`: `MicrosoftAccount:target=SSO_POP_User`)

Für **jede** dieser sieben Identitäten: Passwort verfügbar, zweiter Faktor bekannt, Backup-Codes gezogen.
**Warum:** Die Profilnamen aus `Local State` nennen nur vier. Ausgelesen aus `account_info` jedes Profils sind es sechs Google-Konten. Ausgerechnet `ninozanker1@` und `nino.zaenker07@` sind nirgends Hauptidentität — solche Nebenadressen dienen typischerweise als Wiederherstellungs-E-Mail der Hauptkonten. Wer sie verliert, verliert den Reset-Pfad der anderen. Das Hotmail-Konto taucht in keiner Diensteliste auf, ist aber das Konto, an dem das Gerät und ein möglicher BitLocker-Schlüssel hängen.
**Wer:** USER.

### 2.3 Wiederherstellungsketten auflösen
**Was:** Pro Google-Konto unter `myaccount.google.com/security` die hinterlegte Wiederherstellungs-E-Mail und -Telefonnummer notieren. Die Kette auf Papier zeichnen: welches Konto hängt an welchem. Ziel: mindestens ein Konto hat eine Wiederherstellungsadresse, die **nicht** wieder eines dieser Konten ist, plus eine Telefonnummer im physischen Besitz.
**Vorsicht:** Änderungen an Wiederherstellungsdaten lösen bei Google eine mehrtägige Sicherheitsfrist aus, in der die Kontowiederherstellung eingeschränkt ist. Also heute **prüfen** und nur das Nötigste ändern — nicht am Vorabend alles umstellen. (Dass es diese Frist gibt, ist dokumentiertes Verhalten; die genaue Dauer und der Umfang variieren.)
**Wer:** USER.

### 2.4 Backup-Codes ziehen — auf Papier
**Was:** Für alle sechs Google-Konten, das Microsoft-Konto und alle Dienste. Sicher bekannte Pfade: Google `myaccount.google.com/security` → Bestätigung in zwei Schritten → Backup-Codes. Meta → Passwort und Sicherheit → Zweistufige Authentifizierung → Wiederherstellungscodes. Cloudflare → My Profile → Authentication → Download Backup Codes. GitHub `github.com/settings/security`. Microsoft `account.microsoft.com/security`.
Bei **Shopify, Klaviyo, Netlify, IONOS, PayPal und DSers kenne ich Bezeichnung und Menüpfad nicht sicher** — dort die Sicherheitseinstellungen durchgehen und, wo es keine Codes gibt, den offiziellen Wiederherstellungsweg notieren.
**Warum:** Der neue Rechner ist für jeden Dienst ein unbekanntes Gerät und löst die volle 2FA-Prüfung aus, bei mehreren zusätzlich eine E-Mail-Bestätigung. Der Backup-Code ist der einzige Weg, der ohne Support funktioniert.
**Wer:** USER.

### 2.5 Den zweiten Faktor selbst absichern
**Was:** Am Handy abgleichen, welche Authenticator-App welche Einträge hat, gegen: Shopify (2 Stores), Meta Business, Klaviyo, Netlify, IONOS, Cloudflare, GitHub, PayPal, N26, sechs Google-Konten, Microsoft-Konto. Zusätzlich in Google Authenticator die Cloud-Synchronisierung einschalten und notieren, an welches der sechs Konten sie gebunden ist.
**Warum:** Gute Nachricht: auf diesem PC ist kein Passwortmanager und kein Desktop-Authenticator installiert — es liegen also keine TOTP-Geheimnisse auf der verkauften Platte. Kehrseite: der zweite Faktor hängt an genau einem physischen Gerät ohne jede Redundanz. Ein verlorenes Telefon wäre derselbe Totalausfall wie ein verkaufter PC.
**Wer:** USER.

### 2.6 Der Beweistest — der Schritt, der am ehesten übersprungen wird
**Was:** Zuerst die Frage beantworten: **Steht der neue Rechner heute betriebsbereit da?**
- **Ja:** Dort einmal bei allen Diensten vollständig anmelden.
- **Nein:** Ersatzbeweis ist das Telefon. Im **privaten Fenster** (damit keine bestehende App-Sitzung fälschlich Erfolg meldet) bei allen Diensten und allen sechs Google-Konten einmal vollständig anmelden, inklusive zweitem Faktor.

Erst wenn das durchläuft, ist bewiesen, dass Handlungsfähigkeit ohne diesen PC besteht.
**Warum:** Der gesamte Plan hängt an „neuer PC eingerichtet, überall eingeloggt, **erst danach** löschen". Ob der Ersatzrechner überhaupt existiert, geht aus dem Sachverhalt nicht hervor und ist nirgends geprüft. Steht er erst nach der Übergabe da, fällt die Reihenfolge in sich zusammen — dann gilt zwingend der Weg „Platten ausbauen".
**Wer:** USER (Durchführung), BEIDE (Liste abhaken).

### 2.7 SSO-Zuordnung auslesen statt raten
**Was:** Pro Google-Konto `myaccount.google.com/connections` öffnen: dort steht, welche Drittanbieter mit diesem Konto verknüpft sind. Ergänzend `passwords.google.com` pro Konto — die Liste zeigt, wo überhaupt ein echtes Passwort existiert und wo nur SSO.
**Warum:** Bei sechs Konten ist die Zuordnung aus dem Kopf genau die Stelle, an der der Umzug später scheitert. Die Verknüpfungsliste ist nur bequem erreichbar, solange Zugriff auf alle sechs Konten besteht — nach dem Verkauf wird daraus ein Ratespiel. Bei Netlify betrifft das das Deployment der Kundenwebsite Dogmenti.
**Wer:** USER.

### 2.8 Zwei Zugänge mit Sonderbehandlung
**IONOS:** Kundennummer, Vertragsdaten und hinterlegte Kontakt-E-Mail bereitlegen. Sicherstellen, dass diese Kontaktadresse **nicht** über eine Domain läuft, deren DNS bei IONOS liegt — sonst ist der Lockout zirkulär.
**Meta Business:** Heute prüfen, ob eine zweite Person mit Vollzugriff eingetragen ist oder alles an einem Nutzerkonto hängt. Am Umzugstag bei Meta **weder Passwort wechseln noch Massenabmeldung auslösen** — neues Gerät plus neue IP plus Sicherheitsänderungen am selben Tag ist das Standardmuster für eine automatische Kontosperre mit Identitätsprüfung, und ein gesperrtes Werbekonto legt bei fünf Marken den Umsatz sofort still.
(Die Meta-Sperrmechanik ist verbreitet berichtetes, von mir nicht am Konto verifiziertes Verhalten. Die IONOS-Menüpfade kenne ich nicht sicher.)
**Wer:** USER.

### 2.9 BitLocker-Schlüssel **vor** dem Reset nachsehen
**Was:** `account.microsoft.com/devices/recoverykey` bzw. `aka.ms/myrecoverykey` mit `burpeephilpotts199@hotmail.com` öffnen. Ist für dieses Gerät ein Schlüssel hinterlegt, abschreiben oder ausdrucken. Erst **nach** erfolgreichem Reset das Gerät aus dem Konto entfernen und den Schlüssel löschen.
**Warum:** Der BitLocker-Status ist lokal nicht auslesbar (`manage-bde -status C:` bricht ohne Adminrechte ab). Der hinterlegte Schlüssel im Konto ist die einzige verfügbare Information darüber, ob überhaupt verschlüsselt ist — findet sich dort ein Eintrag, war BitLocker aktiv. Das beantwortet nebenbei die offene Frage aus der Bestandsaufnahme. Zweiter Grund: Wenn Gerätever­schlüsselung aktiv ist, kann heute Nacht ein Windows-Update mit Neustart oder ein Hardware-Umbau die Wiederherstellungsabfrage auslösen — dann steht man vor der einzigen existierenden Kopie des Geschäfts und kommt nicht hinein. **Das ist der einzige Weg, wie diese Nacht schiefgehen kann, bevor sie begonnen hat.**
**Wer:** USER.

### 2.10 Den GitHub-Zugang vom Gerät lösen
**Was:** GitHub-Passwort in einen Passwortmanager, 2FA-Wiederherstellungscodes exportieren. Falls der Push Anmeldung verlangt: Git Credential Manager öffnet ein Browserfenster. Fallback: `github.com/settings/tokens`, Fine-grained Token, nur dieses eine Repo, Contents = Read and write. **Den Token gibst DU ein.**
**Widersprüchliche Messung, bitte selbst nachsehen:** Eine Messung findet `LegacyGeneric:target=git:https://github.com` mit Benutzer `bnjmnbusiness` in `cmdkey`, eine zweite findet **keinen** GitHub-Eintrag, eine dritte bekommt über `git credential fill` username und Passwort zurück. Falls ein Token vorhanden ist, liegt es maschinengebunden auf der Platte, die verkauft wird — und hat Schreibrechte auf genau das Repo, in das gerade das Geschäft gesichert wurde.
**Wer:** USER.

---

# 3. VOR DEM VERKAUF — löschen und abmelden

### 3.0 Die Entscheidungsregel — nicht verhandelbar
Zwischen „neuer Zustand verifiziert" und „alter PC wird gelöscht" darf **kein** Löschvorgang liegen.

- Backup verifiziert (Abschnitt „Prüfen, bevor gelöscht wird" vollständig grün) **UND** Ersatzfähigkeit nachgewiesen (2.6) → löschen.
- Eines von beidem offen → **beide SSDs ausbauen, PC ohne Datenträger übergeben.** Der Umzug erfolgt danach in Ruhe vom ausgebauten Medium.

Es gibt keinen Auffangmechanismus: kein Cloud-Backup, kein zweiter Rechner, keine dritte Kopie. Ein Fehler fällt auf, wenn die Platte weg ist.
**Wer:** USER entscheidet.

### 3.1 Weg A (empfohlen): Platten ausbauen
**Was:** Gehäuse öffnen, M.2-Schraube lösen, 970 EVO Plus entnehmen. SATA-Strom und -Daten der 870 QVO abziehen, Platte entnehmen. Beide behalten — sie sind gleichzeitig das Offline-Backup, das nachweislich fehlt, und lassen sich ohne Zeitdruck später firmware-löschen.
**Warum:** 15 Minuten, keine Adminrechte, kein Netz, kein Fehlschlagrisiko. Löst Datenschutz und Backup in einem Zug.
**Wer:** USER.

### 3.2 Weg B: löschen — mit den Vorbedingungen, die zuerst zu prüfen sind
Nur wenn 3.0 grün ist. **Jeder** dieser Wege ist auf diesem Rechner unverifiziert und **muss zuerst** geprüft werden, nicht abends um elf:

**Windows zurücksetzen:** Vorbedingung ist eine funktionierende Wiederherstellungsumgebung. `reagentc /info` bricht hier mit „Vorgang fehlgeschlagen: 5" ab (Adminrechte erforderlich). Als Administrator ausführen; „Windows RE-Status: Enabled" ist Pflicht. Im Dialog **zwei** Auswahlpunkte mit ungeeigneter Voreinstellung ändern: „**Alle Laufwerke**" statt nur das Windows-Laufwerk, und „**Dateien entfernen und Laufwerk bereinigen**" statt „Nur meine Dateien entfernen". Laufzeit bei 688 GB auf C: plus 174 GB auf D: realistisch mehrere Stunden bis über Nacht — das muss **heute Abend** starten. Ob „vollständig bereinigen" auf SSDs einen echten Schreibdurchgang ausführt oder nur TRIM absetzt, ist offen; Microsoft formuliert nur, es mache die Wiederherstellung schwerer. Das ist *Clear*, nicht *Purge*.

**NVMe Secure Erase per Linux-Live-Medium:** Live-Medium **heute** erstellen, und zwar eines mit `nvme-cli` und `hdparm` an Bord (SystemRescue oder GParted Live — **nicht** Ubuntu Desktop Live, dort müsste `nvme-cli` aus dem Netz nachgeladen werden). Dann:
```
sudo nvme list                                  # Seriennummer gegen vorher notierte abgleichen
sudo nvme id-ctrl /dev/nvme0 -H | grep -i -A3 fna   # steht dort "Crypto Erase Supported"?
sudo nvme format /dev/nvme0n1 --ses=2           # nur falls ja, sonst --ses=1
```
**Korrektur:** Dass die 970 EVO Plus eine AES-256-Einheit hat, sagt **nichts** darüber, ob der Controller Crypto Erase über Format NVM anbietet. Bei Samsung-Consumer-NVMe wird `--ses=2` häufig mit „Invalid Field in Command" abgewiesen; verlässlich ist `--ses=1`. Die `fna`-Abfrage ist die Bedingung, keine Formalie. Ein falscher Gerätename löscht die falsche Platte — vorher `lsblk -o NAME,SIZE,MODEL,SERIAL` gegen die notierten Seriennummern abgleichen. **Konflikt:** Es ist höchstens **ein** USB-Stick vorhanden. Er kann nicht gleichzeitig Backup-Ziel, Linux-Live-Medium und Windows-Installationsmedium sein.

**ASUS Secure Erase im UEFI:** Entf → F7 → Menü „Tool" — und zuerst **nachsehen, ob der Punkt überhaupt existiert**. ASUS hat ihn in mehreren AMD-BIOS-Ständen entfernt; der Funktionsumfang in Stand 3002 ist nicht belegbar. Steht er nicht da: Weg verwerfen, nicht suchen. Meldet die Platte „Frozen": der S3-Standby- und der Hotplug-Trick funktionieren **nicht aus dem UEFI heraus** — beide setzen ein laufendes Betriebssystem voraus, das das Gerät neu enumeriert. Dann bleibt nur der Linux-Weg.

**BitLocker als Notlösung:** `Enable-BitLocker -MountPoint C: -PasswordProtector` **schlägt fehl** — auf dem Systemvolume lässt Windows reinen Kennwortschutz standardmäßig nicht zu. Korrekt wäre `-RecoveryPasswordProtector` für C: und `-PasswordProtector` für D:. Vollverschlüsselung ist beim Cmdlet ohnehin Voreinstellung („nur belegter Speicher" ist die Voreinstellung des GUI-Assistenten, nicht des Cmdlets). Der eigentliche Einwand ist die Zeit: 2 × ~1 TB, davon eine QLC-Platte, deren Schreibrate nach Erschöpfen des SLC-Caches stark einbricht — das sprengt den verbleibenden Tag. Ein abgebrochener Verschlüsselungslauf ist schlechter als keiner: er suggeriert Schutz und lässt gerade den freien Bereich unangetastet.
**Wer:** USER.

### 3.3 Löschung verifizieren
**Was:** Noch vom Live-Medium: `lsblk` bzw. `sudo fdisk -l` — keine Partitionen mehr. Dann Stichproben an mehreren Offsets:
```
sudo dd if=/dev/nvme0n1 bs=1M count=4 skip=1000   | strings | head -50
sudo dd if=/dev/nvme0n1 bs=1M count=4 skip=100000 | strings | head -50
sudo dd if=/dev/nvme0n1 bs=1M count=4 skip=400000 | strings | head -50
```
Keine lesbaren Datei- oder Ordnernamen, keine E-Mail-Adressen, keine URLs. Nullen (Format ohne Crypto) oder Zufall (Crypto Erase) sind beide in Ordnung — lesbarer Text ist es nicht. Ergebnis abfotografieren.
**Warum:** Ein abgesetztes Kommando ist kein Nachweis. Ein „Frozen"-Laufwerk quittiert den Befehl teils, ohne ihn auszuführen. Art. 5 Abs. 2 DSGVO verlangt einen Nachweis, keine Behauptung — die Stichprobe ist der einzige, der ohne Labor möglich ist.
**Wer:** USER.

### 3.4 Serverseitig abmelden — priorisiert, nicht vollständig
**Was, in dieser Reihenfolge:**
1. Google, pro Konto: `myaccount.google.com/device-activity` → Gerät entfernen; `myaccount.google.com/permissions` für Drittanbieterzugriffe
2. Shopify (2 Stores), Klaviyo, Netlify, IONOS, Cloudflare, Meta Business, DSers → „alle Sitzungen beenden" / „von allen Geräten abmelden". Cloudflare zusätzlich `dash.cloudflare.com/profile/api-tokens`
3. GitHub: `settings/sessions` und `settings/tokens`
4. Microsoft: `account.microsoft.com/devices` (erst **nach** dem Reset, siehe 2.9)
5. Adobe (`account.adobe.com`), Steam (Steam Guard → alle anderen Geräte deautorisieren), Discord

**Nicht** abarbeiten: Riot/Vanguard, Lunar Client, TeamSpeak, Logitech G HUB, Medal, Roblox, NVIDIA App, Epic, EA, Rockstar. Das erledigt der Wipe; ein serverseitiger Widerruf ist dort ohne Wert und kostet am letzten Tag Zeit, die für Backup, 2FA und Wallet fehlt.
**Warum:** Ein Sitzungscookie ist serverseitig gültig, bis der Dienst es verwirft — weder Dateilöschen noch der Reset teilt Shopify oder Meta mit, dass der PC den Besitzer gewechselt hat. Das ist der einzige Schritt, der auch dann wirkt, wenn beim Löschen etwas schiefgeht. **Einordnung:** Bei vollständig gelöschtem Datenträger ist das Sorgfalt, kein Notfall.
Zum Steam-Punkt: Die Behauptung, `ssfn`-Dateien plus `loginusers.vdf` ermöglichten Anmeldung ohne zweiten Faktor, beschreibt den Stand **vor** der Umstellung auf JWT-Refresh-Tokens (2023). Wirksam ist die Deautorisierung, nicht das Löschen der Dateien.
**Wer:** USER.

### 3.5 Passwortwechsel gestaffelt, nicht als Rundumschlag
**Was:** Nur dort wechseln, wo (a) keine Sitzungsliste existiert **und** (b) der Dienst geschäftskritisch ist — realistisch IONOS und die Shopify-Zugänge. Und erst **mehrere Stunden nach** dem erfolgreichen Login vom neuen Gerät, nicht in derselben Sitzung. Bei Meta gar nicht am Umzugstag. Alles Übrige auf die Woche danach.
**Warum:** Ein Passwortwechsel invalidiert bei den meisten Diensten serverseitig alle Sitzungen — das stimmt. Aber neues Gerät plus neue Signatur plus Passwortwechsel plus Massenabmeldung innerhalb einer Stunde ist die Signatur eines Kontodiebstahls. Genau dann greift die Automatik, die aussperrt.
**Wer:** USER.

### 3.6 Zugangsdaten rotieren
**Was:** Nach dem Umzug neu erzeugen: Shopify (beide Stores, inkl. Admin-API-Zugriffstoken und Custom-App-Keys), Klaviyo Private API Keys, Netlify PATs und Deploy Keys, IONOS, Cloudflare API-Token und Global Key, Meta System User Tokens, DSers, Google, GitHub PATs und SSH-Keys. Alle MCP-Connectors am neuen PC **neu autorisieren** statt `.claude.json` zu übernehmen — das Backup-Skript vermerkt selbst „ENTHÄLT ZUGANGSTOKEN, NICHT auf GitHub!".
**Warum:** Rotation wirkt unabhängig davon, ob der Wipe technisch vollständig war. Ein rotiertes Token macht jede rekonstruierte Kopie wertlos. Ein einziger übersehener Shopify-Admin-Token gibt dauerhaften, unbemerkten Vollzugriff auf Bestellungen, Kundendaten und Auszahlungseinstellungen.
**Wer:** BEIDE.

### 3.7 TPM leeren und BIOS zurücksetzen — **nach** dem Wipe und **nach** dem 2FA-Umzug
**Was:** (1) fTPM im ASUS-UEFI unter Advanced → AMD fTPM configuration zurücksetzen. (2) F5 „Load Optimized Defaults" und speichern — MSI Afterburner ist installiert, es können Undervolt- oder OC-Profile im BIOS liegen. (3) Etwaiges UEFI-Administrator- oder Benutzerpasswort entfernen. (4) Secure Boot auf Standard belassen.
**Warum:** Im fTPM verbleiben sonst Windows-Hello-Schlüssel, Passkey-Material und mögliche BitLocker-Protektoren in einem Chip, der einem Fremden gehört. Die Reihenfolge ist entscheidend: ein TPM-Clear **vor** dem 2FA-Umzug sperrt einen selbst aus. Ein vergessenes UEFI-Passwort macht das Board für den Käufer unbrauchbar.
**Wer:** USER.

### 3.8 Übergabezustand vorher festlegen
**Was:** Vor dem Verkaufsgespräch entscheiden und dem Käufer sagen: (a) ohne Datenträger, (b) mit leeren, unformatierten Laufwerken, oder (c) mit frisch installiertem Windows. Für (c) wird ein Installationsmedium gebraucht, das heute erstellt werden müsste — und das kollidiert mit der Nutzung desselben Sticks als Backup-Ziel oder Live-Medium.
**Warum:** Nach einem Firmware-Erase startet der PC nicht mehr, er bleibt im UEFI stehen. Stand im Inserat „lauffähig, Windows 11 installiert", ist das ein Sachmangel. Die OEM-Lizenz ist an das Mainboard gebunden und aktiviert sich nach einer Neuinstallation auf derselben Hardware automatisch — ein Produktschlüssel muss **nicht** gesichert werden. (Der oft empfohlene Befehl `wmic path SoftwareLicensingService get OA3xOriginalProductKey` ist doppelt sinnlos: das Feld ist leer, und `wmic` ist in aktuellen Windows-11-Builds nicht mehr verfügbar.)
**Wer:** USER.

### 3.9 Kaufrecht: Es ist **kein** Privatverkauf
**Was:** Im Übergabeprotokoll **nicht** „Privatverkauf unter Ausschluss jeglicher Gewährleistung" schreiben. Zulässig: Zustand beschreiben (Alter, bekannte Mängel, „gebraucht", ggf. „ohne Datenträger, ohne Betriebssystem") und die Verjährung nach § 476 Abs. 2 BGB **ausdrücklich und gesondert vor Vertragsschluss** auf ein Jahr verkürzen. Ist der Käufer selbst Unternehmer, ist ein Ausschluss möglich — das dann im Protokoll festhalten.
**Warum:** Benjamin Zaenker ist Einzelunternehmer, der PC ist Betriebsvermögen. Verkauft ein Unternehmer (§ 14 BGB) an einen Verbraucher, liegt ein Verbrauchsgüterkauf vor; § 476 Abs. 1 BGB macht einen vollständigen Ausschluss unwirksam. Ein Ausschluss im Protokoll erzeugt Scheinsicherheit.
**Wer:** USER.

### 3.10 Löschprotokoll und Übergabeprotokoll
**Was:** **Vor** dem Wipe Seriennummern notieren: `Get-PhysicalDisk | Select FriendlyName,SerialNumber,MediaType`. Danach ein einseitiges Löschprotokoll: Datum/Uhrzeit, Mainboard-Seriennummer 210179746600720, beide SSD-Modelle mit Seriennummern, angewandtes Verfahren mit Normbezug (NIST SP 800-88 Rev. 1), Ergebnis der Verifikationsstichprobe, Foto des Abschlussbildschirms, Unterschrift. Mindestens 3 Jahre aufbewahren. Getrennt davon das Übergabeprotokoll: Datum, Gerätebeschreibung, Lieferumfang, Bestätigung, dass keine Daten des Verkäufers verbleiben, Hinweis auf die mitgehende OEM-Lizenz, Verjährungsverkürzung nach 3.9.
**Warum:** Art. 5 Abs. 2 i. V. m. Abs. 1 lit. f DSGVO legt die Nachweislast beim Verantwortlichen. Das Übergabeprotokoll dokumentiert zusätzlich den Zeitpunkt, ab dem keine Verfügungsgewalt mehr bestand.
**Wer:** USER.

### 3.11 DSGVO realistisch einordnen
**Was und warum:** Materielle Pflicht besteht: Art. 5 Abs. 1 lit. f, Art. 24, Art. 32 DSGVO kennen keine Größenschwelle, Stand der Technik für SSDs ist Purge nach NIST SP 800-88 Rev. 1 bzw. Vernichtung nach DIN 66399.
Die **Meldepflicht** nach Art. 33 gilt aber **nicht automatisch**: Abs. 1 nimmt ausdrücklich aus, wenn die Verletzung „voraussichtlich nicht zu einem Risiko" führt. Ein ordnungsgemäß gelöschter, dann verkaufter Datenträger ist keine Verletzung. Meldepflichtig wird der Fall, wenn der PC **tatsächlich mit lesbaren Daten übergeben** wurde — dann binnen 72 Stunden ab eigener Kenntnis an die Berliner Beauftragte für Datenschutz und Informationsfreiheit. Der oft zitierte Bußgeldrahmen (10 Mio EUR / 2 %) ist die gesetzliche Obergrenze, nicht der Erwartungswert; Art. 83 Abs. 2 verlangt Verhältnismäßigkeit.
**Zusatz, der in keiner Vorarbeit stand:** Für die Kundenwebsite **Dogmenti** ist er nicht Verantwortlicher, sondern **Auftragsverarbeiter** nach Art. 28 DSGVO. Prüfen, ob ein AV-Vertrag existiert und was er zu Löschung und Rückgabe sagt. Im Schadensfall verpflichtet Art. 33 Abs. 2 DSGVO ihn, **den Kunden unverzüglich zu informieren** — die Behördenmeldung macht dann Dogmenti, nicht er. Die meisten AV-Verträge verlangen zudem eine Löschbestätigung; das ist derselbe Nachweis wie das Löschprotokoll aus 3.10.
**Wer:** BEIDE (Einordnung), USER (AV-Vertrag prüfen).

---

# 4. AUF DEM NEUEN PC

### 4.1 Windows-Ersteinrichtung: lokales Konto und OneDrive ablehnen
**Was:** Bei der Netzwerkabfrage „Ich habe kein Internet" → „Eingeschränkte Einrichtung" → **lokales Konto namens `Burpe`** anlegen. Microsoft-/Google-Konto erst danach verbinden. Den OneDrive-Ordnerschutz („Ordner sichern" / Known Folder Move) **aktiv ablehnen**. Danach prüfen:
```powershell
[Environment]::GetFolderPath('Desktop')   # MUSS C:\Users\Burpe\Desktop ergeben
```
Ergibt es `C:\Users\<name>\OneDrive\Desktop`: OneDrive → Einstellungen → Sicherung → Sicherung beenden, Ordner zurücklegen, **erst danach** den Arbeitsordner wiederherstellen.
**Warum:** Zwei Effekte. (a) Der Windows-Profilordner ist **nicht** der Anmeldename: bei Einrichtung mit einem Microsoft-Konto bildet Windows 11 ihn aus den ersten 5 Zeichen der E-Mail — aus `benjamin.zaenker07@gmail.com` würde `C:\Users\benja`. Das lokale Konto spart die gesamte Umbenennerei. (b) Ist KFM aktiv, lautet der Projektschlüssel `C--Users-<name>-OneDrive-Desktop-work-Arbeit`, und **kein einziger** der 14 kopierten Projektordner passt — auch nicht nach dem Umbenennen des Benutzernamens, weil dort das eingeschobene OneDrive-Segment fehlt. Zweitens würden 115 MB Einkaufspreise, Lieferanten- und Kundendaten automatisch in die Microsoft-Cloud synchronisiert — bei Shopify-/Klaviyo-Kundendaten eine so nicht geplante Verarbeitung.
**Wer:** BEIDE.

### 4.2 Arbeitsordner wiederherstellen
**Was:** `robocopy` vom externen Medium nach `C:\Users\Burpe\Desktop\work` (nicht per Explorer-Drag&Drop, damit die versteckten `.claude`-Ordner mitkommen). Alternativ `git clone` des Repos — dann darauf achten, dass `.gitattributes` mitkommt.
**Wer:** ASSISTENT.

### 4.3 Claude installieren, aber **nicht starten**
**Was, in dieser Reihenfolge:**
1. Claude Desktop installieren, **nicht** starten
2. `.claude.json`, `.claude.json.backup` und den kompletten `.claude`-Ordner ins Profil kopieren
3. `settings.json` mit `cleanupPeriodDays: 3650` einsetzen
4. Falls der Profilordner doch abweicht, Projektordner umbenennen (4.4)
5. `%APPDATA%\Claude\claude_desktop_config.json` zurückkopieren
6. **Erst jetzt** starten, einloggen, Trust-Dialog pro Ordner bestätigen

**Warum:** Beim ersten Start legt Claude eine frische `.claude.json` mit neuer machineID/userID an und migriert sie (aktuell migrationVersion 13). Eine später darüberkopierte Datei kollidiert mit dem laufenden Zustand. Zur Klarstellung: Die verbreitete Begründung, `.claude\backups` enthalte „Kopien vor jeder Migration", stimmt nicht — die fünf Backups tragen Zeitstempel 30.07. 16:44, 16:50 und 31.07. 18:49, 18:56, 18:57 (drei davon in acht Minuten), das sind Routine-Sicherungen. Die Reihenfolge-Empfehlung bleibt trotzdem richtig.
**Wer:** BEIDE.

### 4.4 Projektordner umbenennen — nur falls nötig, mit korrigiertem Skript
**Was:**
```powershell
$neu = ($env:USERPROFILE -replace '^C:\\Users\\','')
Get-ChildItem "$env:USERPROFILE\.claude\projects" -Directory |
  Where-Object Name -like 'C--Users-Burpe-*' |
  ForEach-Object { Rename-Item $_.FullName ($_.Name -replace '^C--Users-Burpe-', "C--Users-$neu-") -WhatIf }
```
Erst mit `-WhatIf` laufen lassen, dann ohne. **Vor** dem ersten Start von Claude ausführen.
**Warum:** Das verbreitete Skript benutzt `$env:USERNAME` — kodiert ist aber der **Profilpfad**, der abweichen kann. Dann wird auf einen Pfad umbenannt, den es nicht gibt, und der Picker bleibt leer, bei gleichzeitigem Glauben, den Schritt erledigt zu haben.
**Wer:** ASSISTENT.

### 4.5 Was neu eingerichtet werden muss (nicht kopierbar)
- **MCP-Connectors** (Shopify, Notion, Google Drive/Kalender/Gmail, Canva, Supermetrics, Windsor): nichts übertragen, nach dem Login `/mcp` öffnen und pro Connector ggf. „Authenticate" klicken. Sie hängen am Konto und kommen mit dem Login zurück.
- **Blender-Extension:** die 93 MB `Claude Extensions` **nicht** kopieren. Der Zustand hängt zusätzlich an `extensions-installations.json`, `Claude Extensions Settings` und `extensions-blocklist.json`; ein kopierter Ordner ohne Registrierung wird nicht geladen. Über das Extension-Verzeichnis der App neu installieren.
- **Chrome-Extension-Kopplung** (`pairedDeviceId a1a9c32e-…`, „Browser 1"): gerätegebunden, einmal neu koppeln.
- **Plugin-Marktplatz:** einfach neu hinzufügen, Quelle steht in der eigenen `settings.json`. `~/.claude/plugins` enthält nur `known_marketplaces.json` plus einen Git-Klon des öffentlichen Anthropic-Marktplatzes — kein individueller Besitzstand, in einer Minute neu gezogen.
- **21 Chrome-Erweiterungen** (Profile 1: 2, Profile 2: 12, Profile 4: 3, Profile 5: 4): Chrome-Sync überträgt die **Liste**, nicht den internen Anmeldezustand. Jede muss neu angemeldet werden. Zeitbedarf realistisch einplanen.
**Wer:** BEIDE.

### 4.6 Erwartung an den Session-Picker
**Was:** Der Picker zeigt zunächst nur das aktuelle Verzeichnis. **Strg+A** weitet auf alle Projekte der Maschine aus. Wenn er nach dem Umzug leer wirkt: erst Strg+A drücken, bevor irgendetwas als kaputt gilt — und **niemals** das Backup löschen, bevor das geprüft ist.
**Warum:** Das `cwd`-Feld in den `.jsonl` zeigt noch auf die alten Pfade; die Zuordnung macht aber der Ordnername, nicht das Feld. Kein Datenverlust, nur Fehlinterpretation — die aber zur falschen Löschentscheidung führen kann.
**Wer:** ASSISTENT.

### 4.7 Memory-Inhalte pfadunabhängig machen
**Was:** Die Inhalte der fünf `MEMORY.md` in die **projektlokalen `CLAUDE.md`** unter `Desktop\work\Arbeit\07_Dropshipping\` usw. übertragen — nicht nur die Ordner umbenennen.
**Warum:** Die alten Schlüssel lauten `C--Users-Burpe-Desktop-Arbeit-07-Dropshipping`, gearbeitet wird unter `Desktop\work\Arbeit`. Ein Umbenennen nur des Benutzernamenssegments erzeugt `C--Users-<neu>-Desktop-Arbeit-07-Dropshipping` — einen Pfad, in dem am neuen PC nie gearbeitet wird. In den projektlokalen `CLAUDE.md` sind die Inhalte pfadunabhängig und reisen mit dem Ordner.
**Wer:** ASSISTENT.

### 4.8 Steuerliche Behandlung des Verkaufs
**Was:** Verkaufserlös als **Betriebseinnahme** erfassen, PC aus dem Anlagevermögen ausbuchen (bei GWG entsprechend). Bei Regelbesteuerung: steuerpflichtige Lieferung, Rechnung mit ausgewiesener Umsatzsteuer — auch an eine Privatperson. Soll der PC stattdessen ins Privatvermögen entnommen und dann privat verkauft werden: das ist eine unentgeltliche Wertabgabe nach § 3 Abs. 1b UStG mit Umsatzsteuerfolge, nicht einfach „privat verkaufen".
**Warum:** Ein betrieblich angeschafftes und abgeschriebenes Wirtschaftsgut kann nicht steuerneutral verschwinden. Der Vorgang fällt spätestens bei der Betriebsprüfung auf, weil das Anlagegut noch geführt wird, aber physisch fehlt — und der Käufer hat eine Quittung.
**Wer:** USER (ggf. mit Steuerberater).

### 4.9 Damit das nie wieder passiert
**Was:** (1) Arbeitsordner bleibt Git-Repo, am Ende jedes Arbeitstags `git add -A; git commit -m 'Stand JJJJ-MM-TT'; git push` — zwei Minuten. (2) Cloud-Sync so einrichten, dass er ohne Nachdenken läuft, und **einmal im Browser nachsehen**, dass die Dateien wirklich oben liegen. (3) Wöchentlich eine externe Kopie per Aufgabenplanung: `robocopy '...\work' 'E:\BACKUP\work' /MIR /R:1 /W:1 /LOG+:'E:\BACKUP\log.txt'` — Achtung, `/MIR` löscht im Ziel, was in der Quelle fehlt, also niemals als einzige Sicherung. (4) Einmal im Quartal eine echte Rückspielprobe.
**Warum:** Der jetzige Zustand ist nicht durch eine falsche Entscheidung entstanden. Es gab sogar einen fertigen Commit — nur der Push fehlte. Das ist das Muster: Der letzte Schritt, der aus einer Kopie ein Backup macht, ist der, den man verschiebt.
**Wer:** BEIDE.

---

# Nach dem Löschen nicht mehr nachholbar

Diese Dinge sind weg, sobald die Platten gelöscht oder übergeben sind. Kein Support, kein Anbieter, kein Datenrettungsdienst holt sie zurück.

| Was | Warum unwiederbringlich |
|---|---|
| **Seed-Phrase einer MetaMask-/Phantom-Wallet** | Es gibt keine Wiederherstellung über einen Anbieter. Der einzige Posten mit vollständig irreversiblem Wertverlust. |
| **Gerätegebundene Passkeys / Windows Hello** | Liegen im fTPM des Mainboards, nicht exportierbar. Mit TPM-Clear und Verkauf physisch weg. Ist ein Passkey der einzige starke Faktor eines Dienstes, ist das Konto danach nur noch über Support erreichbar (Shopify, Meta: Wochen). |
| **1078 Claude-Sitzungsverläufe (1,1 GB)** | Kein Cloud-Backup, maschinenlokal. |
| **Die fünf `MEMORY.md`** | Auto-Memory ist ausdrücklich maschinenlokal. |
| **Lokal erzeugte Steuer- und Geschäftsdateien** | Nach Firmware-Erase auch für jeden Datenrettungsdienst endgültig. |
| **In Chrome/Edge gespeicherte Passwörter ohne Sync und ohne Export** | DPAPI plus App-Bound Encryption sind an Windows-Konto **und** Maschine gebunden. Bei Profile 1 zusätzlich Trusted Vault: ohne eingerichtete Wiederherstellungsmethode bleiben die Passwörter in der Cloud dauerhaft unentschlüsselbar. |
| **Der lokale Commit `b88d880`** | Existiert nur in `Desktop\work\.git`. Ohne Push ist er mit der Platte tot. |
| **Der Windows-BitLocker-Wiederherstellungsschlüssel** | Nach dem Entfernen des Geräts aus dem Microsoft-Konto nicht mehr abrufbar — deshalb **vor** dem Reset notieren. |
| **`Downloads`, `D:\Clips`, `D:\Temp`, `D:\Neuer Ordner`, `Arbeit - Kopie`, Papierkorb beider Volumes** | Von keiner der vorhandenen Anleitungen erfasst. |

Umgekehrt gilt die Entwarnung: Was in Shopify, Klaviyo, DSers, Netlify, Cloudflare und beim Bankkonto liegt, bleibt dort. Bedroht ist nicht der Datenbestand, sondern der **Zugang** — deshalb ist Block 2 kein Nebenschauplatz.

---

# Was oft falsch gemacht wird

**Über das Backup**

- **„D: ist ein Backup-Ziel."** D: ist Disk 0, eine interne Samsung SSD 870 QVO am SATA-Bus, im selben Gehäuse wie C: (Disk 1, NVMe 970 EVO Plus). Ein Backup auf D: wird mitverkauft. Das Skript `backup-erstellen.ps1` zielt in Zeile 26 per Voreinstellung genau dorthin.
- **„Der Umzug ist schon halb erledigt."** `D:\_UMZUG_2026-07-31\04_CLAUDE-CONFIG` enthält **drei Dateien** (`.claude.json`, `.gitconfig`, `settings.json`). Es fehlen: `projects` (1,1 GB), `plugins`, alle fünf `MEMORY.md`, `.claude.json.backup`, `backups`, und `%APPDATA%\Claude` vollständig. Das mitgelieferte MANIFEST kann nur prüfen, was drin ist — und erzeugt dadurch genau das gefährliche Gefühl von Vollständigkeit.
- **„Der Commit heißt Backup, also ist gesichert."** Er liegt lokal. `[origin/main: gone]`.
- **„Auf GitHub liegt wenigstens die README."** Null Refs. Es liegt dort nichts.
- **„Ein privates Repo ist sicher."** Privat heißt Zugriffskontrolle, nicht Verschlüsselung — und die Sichtbarkeit ist **vor** dem Push zu prüfen, nicht danach.
- **„Ordner-Sync ist ein Backup."** Sync repliziert Löschungen. Hier kommt hinzu: **OneDrive.exe läuft gar nicht**, nur `OneDrive.Sync.Service` (die Komponente für Dateien-bei-Bedarf). Wer jetzt nach `C:\Users\Burpe\OneDrive` kopiert, erzeugt eine Kopie, die nirgends hochgeht — ohne Fehlermeldung, ohne Sync-Symbole. Das ist die tückischste Variante: fühlt sich wie Erfolg an.
- **„`Compress-Archive -Path D:\BACKUP\*` packt alles."** Mit Platzhalter überspringt es versteckte Einträge stillschweigend — also genau die `.git`-Verzeichnisse und Punktdateien. Ordnerpfad ohne `\*` verwenden und die Eintragszahl im ZIP nachzählen.
- **„`Compare-Object` der Manifeste muss leer sein."** Kann es konstruktionsbedingt nicht, wenn Manifest und Logdatei **innerhalb** des gehashten Ordners liegen. Der schlimmere Effekt ist nicht der Fehlalarm, sondern die Gewöhnung daran, Abweichungen als normal abzutun.
- **„`.gitattributes` ist Kosmetik."** `core.autocrlf` steht systemweit auf `true`. Ohne `* -text` wandelt Git beim Klonen LF in CRLF um — dann schlägt der Prüfsummenvergleich bei jeder Textdatei an, und man weiß nicht, ob es Umwandlung oder Schaden ist.
- **„Erwartung ~1082 Dateien."** Gemessen: **1084** Dateien in `work\Arbeit`, **1086** nachverfolgte Dateien im Repo (die zwei Mehr sind `.gitignore` und `.gitattributes` auf work-Ebene).

**Über Zugänge**

- **„Vier Chrome-Profile, vier Google-Konten."** Sechs Google-Konten plus ein Microsoft-Konto.
- **„Chrome-Profil kopieren hält mich eingeloggt."** Beide Schutzschichten sind aktiv (`encrypted_key` und `app_bound_encrypted_key`). Neue Maschine = neue SID = null Passwörter, null Sitzungen. Dasselbe Microsoft-Konto ändert daran nichts.
- **„Chrome-Sync nimmt meine Anmeldungen mit."** Sync repliziert Kontodaten, niemals Cookies oder Sitzungen. Das ist Design.
- **„2FA hängt am PC."** Nein — der zweite Faktor liegt am Telefon. Am PC hängt das „Diesem Browser vertrauen"-Cookie, das die Abfrage wochenlang überspringt. Genau deshalb fällt ein fehlender TOTP-Eintrag erst auf dem neuen Rechner auf.
- **„Windows zurücksetzen loggt mich überall aus."** Serverseitige Sitzungen überleben jedes lokale Löschen.
- **„`NgcSet: NO` heißt: keine Passkeys."** Fehlinterpretation. Das Feld gilt im Entra-/Azure-AD-Kontext, dieser PC ist `AzureAdJoined: NO`. Es gibt keinen Nachweis für „keine Passkeys".
- **„Passwortwechsel überall als Ersatz für fehlende Sitzungslisten."** Technisch richtig, operativ am Umzugstag gefährlich: neues Gerät + neue Signatur + Passwortwechsel + Massenabmeldung in einer Stunde ist die Signatur eines Kontodiebstahls.
- **„Chrome-Profile abmelden mit *Daten von diesem Gerät löschen*."** Bei Profile 1 und 5 ist der Sync-Zustand unklar — ein Klick löscht dann die einzige existierende Kopie.

**Über das Löschen**

- **„Löschen, Papierkorb, Schnellformatierung reichen."** Nein. TRIM ist kein Löschverfahren. Mehrfachüberschreiben ist auf Flash kein Gewinn (NIST SP 800-88 Rev. 1). „Laufwerk vollständig bereinigen" ist *Clear*, nicht *Purge*.
- **„Die 970 EVO Plus hat AES-256, also geht `--ses=2`."** Eine vorhandene Verschlüsselungs-Engine sagt nichts darüber, ob der Controller Crypto Erase über Format NVM anbietet. Erst `fna` prüfen.
- **„Frozen-Zustand mit S3-Standby oder Hotplug aufheben."** Aus dem UEFI heraus nicht ausführbar — beide Verfahren brauchen ein laufendes Betriebssystem.
- **„`Enable-BitLocker -MountPoint C: -PasswordProtector`."** Schlägt auf dem Systemvolume fehl. Und `-UsedSpaceOnly:$false` ist beim Cmdlet ohnehin die Voreinstellung; das Problem ist nicht der Parameter, sondern die Laufzeit von 2 × 1 TB.
- **„`claude project purge` einfach ausführen."** Der Befehl existiert (verifiziert an claude.exe 2.1.219, mit `--all`, `--dry-run`, `-y`, `-i`), aber `claude` ist **nicht im PATH**. Der Aufruf muss lauten: `& "$env:APPDATA\Claude\claude-code\2.1.219\claude.exe" project purge --all --dry-run`. Wichtiger: Purge ist unwiderruflich, und bei einem vollständigen Reset ist er überflüssig. Er ist nur das richtige Werkzeug, wenn der PC **nicht** zurückgesetzt wird — und dann erst, wenn der neue Rechner läuft.
- **„Ein unzureichend gelöschter Verkauf ist automatisch nach Art. 33 meldepflichtig."** Nicht automatisch — die Meldepflicht setzt ein Risiko für die Betroffenen voraus. Bei sauberem Purge entfällt sie; bei ungelöschter Übergabe wäre das Risiko allerdings schwer zu bestreiten.
- **„Gewährleistungsausschluss beim Privatverkauf."** Es ist kein Privatverkauf. § 476 Abs. 1 BGB macht ihn unwirksam.
- **„Riot Vanguard, Lunar Client, TeamSpeak, Medal, Roblox alle abmelden."** Verbraucht am letzten Tag Zeit, die für Wallet, 2FA und Backup fehlt. Der Wipe erledigt das.
- **„Erst platt machen, dann prüfen."** Die häufigste Totalverlust-Reihenfolge überhaupt.

---

# Prüfen, bevor gelöscht wird

Kein Löschvorgang, bevor **alle** Zeilen grün sind. Wenn eine Zeile nicht grün wird: Platten ausbauen statt löschen.

### A) Noch am alten PC

**A1 — Zählung**
```powershell
(Get-ChildItem 'C:\Users\Burpe\Desktop\work\Arbeit' -Recurse -File -Force).Count   # Erwartung 1084
(Get-ChildItem 'C:\Users\Burpe\Desktop\work' -Recurse -Force -Include CLAUDE.md).Count      # 7
(Get-ChildItem 'C:\Users\Burpe\Desktop\work' -Recurse -Force -Include SKILL.md).Count       # 5
(Get-ChildItem 'C:\Users\Burpe\Desktop\work' -Recurse -Force -Directory -Filter .claude).Count  # 3
(Get-ChildItem 'C:\Users\Burpe\.claude\projects' -Recurse -Filter *.jsonl).Count            # 1078
```
Diese Zahlen sind unabhängig nachgezählt. Sie gelten für die **Quelle** und müssen auf jedem Ziel wieder herauskommen.

**A2 — Pruefsummen**
Manifest über die Sicherung erzeugen (Funktion aus 1.7), Manifest und Log **außerhalb** des gehashten Ordners ablegen. Dann:
```powershell
$a = Get-Content "E:\MANIFEST-SHA256_$stamp.txt"
$b = Get-Manifest 'E:\BACKUP_...'
Compare-Object $a $b
```
Jetzt bedeutet leere Ausgabe wirklich bitidentisch.

**A3 — robocopy-Exitcodes**
Nach jedem Lauf `$LASTEXITCODE`: 0–7 Erfolg, ab 8 Fehler. Die Bildschirmausgabe allein genügt nicht.

**A4 — GitHub echt prüfen, nicht im Webinterface klicken**
```powershell
git clone https://github.com/bnjmnbusiness/work.git "$env:TEMP\verify_clone"
(Get-ChildItem "$env:TEMP\verify_clone" -Recurse -File -Force | Where-Object { $_.FullName -notlike '*\.git\*' }).Count   # Erwartung 1086
git -C "$env:TEMP\verify_clone" check-attr text -- 'Arbeit/README.md'
```
Dann drei Dateien **wirklich öffnen** — eine `.md`, ein `.jpg`, ein `.mp4` — und mindestens eine Textdatei per `Get-FileHash` gegen das Original vergleichen (bestätigt, dass `* -text` greift). Alles davon, **solange das Original noch existiert**.

**A5 — Externes Medium**
Einige Dateien **vom Medium** öffnen, nicht aus dem Explorer-Cache. Vor dem Abziehen sauber auswerfen.

**A6 — Cloud, falls genutzt**
Auf `onedrive.live.com` bzw. `drive.google.com` im Browser stichprobenartig öffnen. Ein hochgeladenes ZIP einmal **herunterladen** und die Größe vergleichen — ein abgebrochener Browser-Upload erzeugt gern eine Datei mit richtigem Namen und falscher Größe. Kontingent vorher ablesen (Registry lieferte keinen Wert; Freikonto 5 GB, M365 1 TB).

**A7 — Zugänge**
Der Beweistest aus 2.6 ist bestanden: alle Dienste, alle sechs Google-Konten, im privaten Fenster, mit zweitem Faktor.

**A8 — Wallet**
Punkt 1.2 ist abgeschlossen und dokumentiert (entweder „keine Wallet vorhanden" oder Seed-Phrase auf Papier).

### B) Am neuen PC, vor dem Löschen des alten

1. `claude doctor` bzw. `/doctor` ohne Fehler
2. `/status` zeigt `benjamin.zaenker07@gmail.com` und die richtige Login-Methode
3. `/mcp` listet Shopify (2 Stores), Notion, Google, Canva, Supermetrics, Windsor
4. In `...\Desktop\work\Arbeit`: `/resume` öffnen, **Strg+A** — Sessions aus allen Projekten sichtbar
5. `/context` in `...\Arbeit\07_Dropshipping\Fokuwa`: die `CLAUDE.md` tauchen unter „Memory files" auf
6. Dateizahlen aus A1 stimmen auf dem neuen Rechner
7. **Ein echter Arbeitsvorgang je Marke** läuft durch (z. B. eine Shopify-Abfrage für Ordvik und für Fokuwa)
8. Ein `git push` vom neuen Rechner funktioniert
9. Netlify-Deployment der Dogmenti-Website erreichbar

### C) Erst danach
C: zurücksetzen bzw. Platten löschen → D: separat behandeln (der Reset erfasst D: **nur** bei aktiver Auswahl „Alle Laufwerke") → Verifikation 3.3 → TPM/BIOS 3.7 → übergeben.

---

# Offene Punkte und widersprüchliche Messungen

Diese Dinge sind nicht geklärt. Sie zu glätten wäre an diesem Tag der teuerste Fehler.

1. **Existiert der neue PC heute?** Geht aus nichts hervor. Wenn nein, ist die gesamte Löschreihenfolge nicht ausführbar und es bleibt nur „Platten ausbauen".
2. **Ist ein USB-Stick angeschlossen?** Eine Messung sieht `E:` (14,6 GB, FAT32, leer, Label „ESD-USB"), eine zweite sieht gar kein Wechselmedium. `Get-Volume` klärt das in Sekunden — vorher keine Befehle mit `E:` ausführen.
3. **Liegt ein GitHub-Token in der Anmeldeinformationsverwaltung?** Zwei Messungen sagen ja (`LegacyGeneric:target=git:https://github.com`, `git credential fill` liefert Zugangsdaten), eine sagt nein. Praktisch: Wenn der Push ohne Eingabe durchläuft, war ein Token da — und dann gehört es nach dem Verkauf widerrufen.
4. **Ist das Repo öffentlich?** Der anonyme `ls-remote` spricht dafür, ist aber kein Beweis. Ohne gh CLI lokal nicht bestimmbar. **Muss** im Inkognito-Fenster geprüft werden, bevor 115 MB Einkaufspreise hochgehen.
5. **BitLocker-Status.** Lokal nicht auslesbar. Einzige verfügbare Information ist der Eintrag im Microsoft-Konto.
6. **Passkeys auf diesem Gerät.** Der NGC-Container ist ohne Adminrechte nicht lesbar. Keine Entwarnung möglich, nur Prüfung in der Oberfläche.
7. **Trusted Vault bei Profile 1.** `cached_passphrase_type = 5` ist meine Interpretation des Chromium-Enums, nicht am Gerät bestätigt. `passwords.google.com` entscheidet.
8. **Ob `ASUS Secure Erase` in BIOS-Stand 3002 existiert.** Nicht belegbar. Erst nachsehen, dann planen.
9. **Menüpfade für Backup-Codes und Sitzungslisten bei Shopify, Klaviyo, Netlify, IONOS, PayPal und DSers.** Kenne ich nicht sicher — dort selbst durch die Sicherheitseinstellungen gehen.
10. **Ob die fehlenden Transcripts vom 24.06.–08.07. dem 30-Tage-Sweep oder dem Konfigurationsschaden vom 08.07. zum Opfer fielen.** Nicht entscheidbar, für den Plan aber folgenlos.
11. **Wo die Fokuwa-Substanz liegt.** `Downloads\fokuwa-projekt` ist als Arbeitsverzeichnis registriert und hat 0 Dateien. Das heißt entweder „nie befüllt" oder „Inhalt verschoben oder verloren". Vor dem Verkauf klären.