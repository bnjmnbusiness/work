# =============================================================================
#  UMZUGS-BACKUP  —  erstellt am 31.07.2026
#
#  Sammelt alles Geschaeftsrelevante an EINEN Ort, rechnet ueber jede Datei eine
#  SHA-256-Pruefsumme und legt ein Manifest an. Das Manifest ist der Punkt:
#  ohne Pruefsummen weiss man nach dem Kopieren NICHT, ob alles heil ankam —
#  und der alte Rechner ist dann schon verkauft.
#
#  Aufruf:
#     .\backup-erstellen.ps1                     -> Standardziel D:\_UMZUG_<Datum>
#     .\backup-erstellen.ps1 -Ziel E:\Umzug      -> auf einen USB-Stick
#     .\backup-erstellen.ps1 -MitVerlaeufen      -> inkl. 1,1 GB Claude-Sitzungen
#
#  Kodierung: UTF-8 MIT BOM (Windows PowerShell 5.1 liest .ps1 sonst als ANSI
#  und stolpert ueber die Umlaute — in diesem Projekt schon einmal passiert).
# =============================================================================
[CmdletBinding()]
param(
  [string] $Ziel,
  [switch] $MitVerlaeufen,
  [switch] $NurPruefen
)

$ErrorActionPreference = 'Stop'
$H = 'C:\Users\Burpe'
if (-not $Ziel) { $Ziel = "D:\_UMZUG_$(Get-Date -Format 'yyyy-MM-dd')" }

# --- Was mitkommt. Reihenfolge = Wichtigkeit. ---------------------------------
# "Pflicht" heisst: fehlt es, ist Arbeit unwiederbringlich verloren.
$Posten = @(
  @{ Nr='01_GESCHAEFT';      Quelle="$H\Desktop\work";            Pflicht=$true
     Zweck='Alle 5 Marken, Websites, Doku, Rechtstexte, Kalkulationen' }
  @{ Nr='02_GRUENDER-BASIS'; Quelle="$H\Desktop\gruender-basis";  Pflicht=$true
     Zweck='Person, Geschaeftsmodell, Recht/Registrierungen, Finanzen — liegt AUSSERHALB von work' }
  @{ Nr='03_BILDER-ROH';     Quelle="$H\Desktop\fafafa";          Pflicht=$false
     Zweck='WhatsApp-Rohbilder' }
  @{ Nr='03_BILDER-ROH2';    Quelle="$H\Desktop\fafafabilder";    Pflicht=$false
     Zweck='WhatsApp-Rohbilder' }
  @{ Nr='04_CLAUDE-CONFIG';  Quelle="$H\.claude\settings.json";   Pflicht=$false; Datei=$true
     Zweck='Claude-Code-Einstellungen' }
  @{ Nr='04_CLAUDE-CONFIG';  Quelle="$H\.claude.json";            Pflicht=$false; Datei=$true
     Zweck='MCP-Server + Konfiguration — ENTHAELT ZUGANGSTOKEN, NICHT auf GitHub!' }
  @{ Nr='04_CLAUDE-CONFIG';  Quelle="$H\.gitconfig";              Pflicht=$false; Datei=$true
     Zweck='Git-Identitaet' }
)
if ($MitVerlaeufen) {
  $Posten += @{ Nr='05_VERLAEUFE'; Quelle="$H\.claude\projects"; Pflicht=$false
                Zweck='Claude-Sitzungsverlaeufe (~1,1 GB) — Projektgedaechtnis, kein Muss' }
}

# --- Lose Desktop-Dateien einzeln, ohne den ganzen Desktop mitzuschleppen ------
$LoseDateien = Get-ChildItem "$H\Desktop" -File -Force -EA SilentlyContinue |
  Where-Object { $_.Extension -notmatch '^\.(lnk|url|ini)$' }

# --- Dokumente aus Downloads --------------------------------------------------
# Nachtrag 31.07.2026: Downloads waren zunaechst als "fast nur Installer"
# abgehakt worden — 2,4 GB .exe, GTA-Dateien, Spiel-Archive. Das stimmte fuer
# das VOLUMEN, aber nicht fuer den INHALT: dazwischen lagen zwei Angebote,
# ein Quartalsdokument, eine Tabelle und der Lebenslauf.
#
# Die Lehre: Bei "was muss mit?" ist die Groessenverteilung das falsche Mass.
# 14 MB Dokumente verschwinden neben 4 GB Installern, sind aber genau das,
# was man nicht wiederbeschaffen kann. Deshalb hier nach TYP gefiltert,
# nicht nach Groesse — und Installer-Endungen ausdruecklich ausgeschlossen.
$DownloadDokumente = Get-ChildItem "$H\Downloads" -File -Force -EA SilentlyContinue |
  Where-Object { $_.Extension -match '^\.(pdf|docx|doc|xlsx|xls|odt|rtf|eml|msg|pptx)$' -and $_.Length -gt 2KB }

Write-Host ''
Write-Host '  UMZUGS-BACKUP' -ForegroundColor Cyan
Write-Host "  Ziel: $Ziel"
Write-Host ('  ' + ('-' * 68))

# --- Vorabpruefung: existiert alles Pflichtige? -------------------------------
$fehlt = @()
foreach ($p in $Posten) { if ($p.Pflicht -and -not (Test-Path $p.Quelle)) { $fehlt += $p.Quelle } }
if ($fehlt.Count) {
  Write-Host '  ABBRUCH — Pflichtquelle fehlt:' -ForegroundColor Red
  $fehlt | ForEach-Object { Write-Host "    $_" -ForegroundColor Red }
  exit 1
}

if ($NurPruefen) {
  Write-Host '  TESTLAUF — es wird nichts geschrieben.' -ForegroundColor Yellow
  Write-Host ''
  foreach ($p in $Posten) {
    if (-not (Test-Path $p.Quelle)) { Write-Host ("    {0,-20} fehlt (optional)" -f $p.Nr) -ForegroundColor DarkGray; continue }
    $m = Get-ChildItem $p.Quelle -Recurse -File -Force -EA SilentlyContinue | Measure-Object Length -Sum
    Write-Host ("    {0,-20} {1,6:N0} Dateien {2,9:N1} MB   {3}" -f $p.Nr, $m.Count, ($m.Sum/1MB), $p.Zweck)
  }
  Write-Host ("    {0,-20} {1,6:N0} Dateien" -f '06_DESKTOP-LOSE', $LoseDateien.Count)
  $dlSum = ($DownloadDokumente | Measure-Object Length -Sum).Sum
  Write-Host ("    {0,-20} {1,6:N0} Dateien {2,9:N1} MB   Angebote, Quartalsdok., Lebenslauf u.a." -f '07_DOKUMENTE', $DownloadDokumente.Count, ($dlSum/1MB))
  Write-Host ''
  exit 0
}

# --- Kopieren -----------------------------------------------------------------
if (Test-Path $Ziel) {
  Write-Host "  ABBRUCH — $Ziel existiert bereits. Anderen Namen waehlen oder loeschen." -ForegroundColor Red
  exit 1
}
New-Item -ItemType Directory -Path $Ziel -Force | Out-Null

foreach ($p in $Posten) {
  if (-not (Test-Path $p.Quelle)) { Write-Host ("  uebersprungen: {0}" -f $p.Nr) -ForegroundColor DarkGray; continue }
  $zielOrdner = Join-Path $Ziel $p.Nr
  if (-not (Test-Path $zielOrdner)) { New-Item -ItemType Directory -Path $zielOrdner -Force | Out-Null }
  if ($p.Datei) {
    Copy-Item $p.Quelle -Destination $zielOrdner -Force
    Write-Host ("  kopiert: {0,-20} {1}" -f $p.Nr, (Split-Path $p.Quelle -Leaf)) -ForegroundColor Green
  } else {
    $name = Split-Path $p.Quelle -Leaf
    Copy-Item $p.Quelle -Destination (Join-Path $zielOrdner $name) -Recurse -Force
    $m = Get-ChildItem (Join-Path $zielOrdner $name) -Recurse -File -Force | Measure-Object Length -Sum
    Write-Host ("  kopiert: {0,-20} {1,6:N0} Dateien {2,9:N1} MB" -f $p.Nr, $m.Count, ($m.Sum/1MB)) -ForegroundColor Green
  }
}

$loseZiel = Join-Path $Ziel '06_DESKTOP-LOSE'
New-Item -ItemType Directory -Path $loseZiel -Force | Out-Null
foreach ($f in $LoseDateien) { Copy-Item $f.FullName -Destination $loseZiel -Force -EA SilentlyContinue }
Write-Host ("  kopiert: {0,-20} {1,6:N0} Dateien" -f '06_DESKTOP-LOSE', $LoseDateien.Count) -ForegroundColor Green

$dokZiel = Join-Path $Ziel '07_DOKUMENTE'
New-Item -ItemType Directory -Path $dokZiel -Force | Out-Null
foreach ($f in $DownloadDokumente) { Copy-Item $f.FullName -Destination $dokZiel -Force -EA SilentlyContinue }
$dlSum = ($DownloadDokumente | Measure-Object Length -Sum).Sum
Write-Host ("  kopiert: {0,-20} {1,6:N0} Dateien {2,9:N1} MB" -f '07_DOKUMENTE', $DownloadDokumente.Count, ($dlSum/1MB)) -ForegroundColor Green

# --- Manifest mit SHA-256 -----------------------------------------------------
Write-Host ''
Write-Host '  Pruefsummen werden gerechnet (dauert bei vielen Dateien einen Moment) ...'
$alle = Get-ChildItem $Ziel -Recurse -File -Force
$zeilen = New-Object System.Collections.Generic.List[string]
$gesamt = 0L
foreach ($f in $alle) {
  $rel = $f.FullName.Substring($Ziel.Length + 1)
  $h = (Get-FileHash $f.FullName -Algorithm SHA256).Hash
  $zeilen.Add(('{0}  {1,12}  {2}' -f $h, $f.Length, $rel))
  $gesamt += $f.Length
}
$kopf = @(
  "UMZUGS-BACKUP  —  erstellt $(Get-Date -Format 'dd.MM.yyyy HH:mm:ss')"
  "Quelle:  $H  (Rechner $env:COMPUTERNAME, Benutzer $env:USERNAME)"
  "Dateien: $($alle.Count)"
  "Groesse: $([math]::Round($gesamt/1MB,1)) MB"
  ''
  'Pruefen auf dem NEUEN Rechner mit pruefen.ps1 — erst wenn dort 0 Abweichungen'
  'stehen, darf der alte Rechner geloescht werden.'
  ''
  ('SHA256' + (' ' * 58) + 'BYTES  PFAD')
  ('-' * 100)
)
($kopf + $zeilen) | Set-Content (Join-Path $Ziel 'MANIFEST.txt') -Encoding utf8

Write-Host ''
Write-Host ('  FERTIG — {0:N0} Dateien, {1:N1} MB' -f $alle.Count, ($gesamt/1MB)) -ForegroundColor Cyan
Write-Host "  Manifest: $Ziel\MANIFEST.txt"
Write-Host ''
Write-Host '  WICHTIG: Dieses Backup liegt noch auf DEMSELBEN Rechner.' -ForegroundColor Yellow
Write-Host '  Es zaehlt erst, wenn eine Kopie AUSSERHALB davon liegt.' -ForegroundColor Yellow
Write-Host ''
