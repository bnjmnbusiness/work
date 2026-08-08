# =============================================================================
#  WIEDERHERSTELLEN  —  auf dem NEUEN Rechner ausfuehren
#
#  Spielt das Umzugs-Backup zurueck und faengt dabei die Falle ab, die sonst
#  still zuschlaegt:
#
#  Claude Code legt seine Sitzungsverlaeufe unter ~/.claude/projects/ in Ordnern
#  ab, deren NAME der absolute Projektpfad ist — mit : \ _ . jeweils durch "-"
#  ersetzt. Beispiel (am 31.07.2026 an drei Ordnern verifiziert):
#
#     C:\Users\Burpe\Desktop\work\Arbeit
#       ->  C--Users-Burpe-Desktop-work-Arbeit
#
#  Der BENUTZERNAME steckt also mitten im Ordnernamen. Heisst der Benutzer auf
#  dem neuen Rechner anders, sucht Claude Code unter einem anderen Namen — die
#  Verlaeufe liegen da, sind aber unsichtbar. Man merkt es nicht an einem
#  Fehler, sondern nur daran, dass die Projekthistorie leer wirkt.
#
#  Zweite Falle: Auf vielen Windows-11-Installationen liegt der Desktop nicht
#  unter C:\Users\<X>\Desktop, sondern unter ...\OneDrive\Desktop. Dann stimmt
#  der Pfad ebenfalls nicht mehr. Das Skript liest den echten Desktop-Pfad aus,
#  statt ihn zu raten.
#
#  Aufruf:
#     .\wiederherstellen.ps1 -Quelle E:\_UMZUG_VOLL_2026-07-31
#     .\wiederherstellen.ps1 -Quelle E:\... -NurPruefen     (zeigt nur, was passiert)
#
#  Kodierung: UTF-8 MIT BOM.
# =============================================================================
[CmdletBinding()]
param(
  [Parameter(Mandatory=$true)][string] $Quelle,
  [string] $AlterBenutzer = 'Burpe',
  [switch] $NurPruefen
)

$ErrorActionPreference = 'Stop'
$NeuerBenutzer = $env:USERNAME
$Desktop       = [Environment]::GetFolderPath('Desktop')
$Heim          = $env:USERPROFILE

Write-Host ''
Write-Host '  WIEDERHERSTELLUNG' -ForegroundColor Cyan
Write-Host "  Quelle:  $Quelle"
Write-Host "  Benutzer: $AlterBenutzer  ->  $NeuerBenutzer"
Write-Host "  Desktop:  $Desktop"
Write-Host ('  ' + ('-' * 68))

if (-not (Test-Path $Quelle)) { Write-Host "  ABBRUCH — $Quelle nicht gefunden." -ForegroundColor Red; exit 1 }
if (-not (Test-Path (Join-Path $Quelle 'MANIFEST.txt'))) {
  Write-Host '  ABBRUCH — kein MANIFEST.txt. Erst pruefen.ps1 laufen lassen.' -ForegroundColor Red; exit 1 }

# --- Warnung, wenn der Desktop umgeleitet ist --------------------------------
$erwartet = Join-Path $Heim 'Desktop'
if ($Desktop -ne $erwartet) {
  Write-Host ''
  Write-Host '  ACHTUNG: Dein Desktop liegt NICHT unter dem Standardpfad.' -ForegroundColor Yellow
  Write-Host "    erwartet: $erwartet" -ForegroundColor Yellow
  Write-Host "    echt:     $Desktop" -ForegroundColor Yellow
  Write-Host '    (meist OneDrive-Ordnerumleitung)' -ForegroundColor Yellow
  Write-Host '    Das aendert den Projektpfad und damit die Namen der Verlaufsordner.' -ForegroundColor Yellow
  Write-Host '    Ueberlege, die Umleitung VOR der Wiederherstellung abzuschalten —' -ForegroundColor Yellow
  Write-Host '    sonst synchronisiert OneDrive 1,2 GB Arbeitsdaten mit.' -ForegroundColor Yellow
}

# --- Zuordnung Quelle -> Ziel ------------------------------------------------
$Plan = @(
  @{ Von='01_GESCHAEFT\work';           Nach=(Join-Path $Desktop 'work') }
  @{ Von='02_GRUENDER-BASIS\gruender-basis'; Nach=(Join-Path $Desktop 'gruender-basis') }
  @{ Von='03_BILDER-ROH\fafafa';        Nach=(Join-Path $Desktop 'fafafa') }
  @{ Von='03_BILDER-ROH2\fafafabilder'; Nach=(Join-Path $Desktop 'fafafabilder') }
)

Write-Host ''
Write-Host '  ARBEITSDATEIEN' -ForegroundColor White
foreach ($p in $Plan) {
  $von = Join-Path $Quelle $p.Von
  if (-not (Test-Path $von)) { Write-Host ("    fehlt in der Sicherung: {0}" -f $p.Von) -ForegroundColor DarkGray; continue }
  $n = (Get-ChildItem $von -Recurse -File -Force -EA SilentlyContinue).Count
  if (Test-Path $p.Nach) {
    Write-Host ("    UEBERSPRUNGEN {0}  (existiert bereits — von Hand pruefen)" -f $p.Nach) -ForegroundColor Yellow
    continue }
  Write-Host ("    {0,5:N0} Dateien -> {1}" -f $n, $p.Nach) -ForegroundColor Green
  if (-not $NurPruefen) { Copy-Item $von -Destination $p.Nach -Recurse -Force }
}

# --- Sitzungsverlaeufe, mit Umbenennung --------------------------------------
$verlaeufeQ = Join-Path $Quelle '05_VERLAEUFE\projects'
if (Test-Path $verlaeufeQ) {
  $zielProjects = Join-Path $Heim '.claude\projects'
  Write-Host ''
  Write-Host '  SITZUNGSVERLAEUFE' -ForegroundColor White
  if (-not $NurPruefen -and -not (Test-Path $zielProjects)) { New-Item -ItemType Directory -Path $zielProjects -Force | Out-Null }

  foreach ($o in (Get-ChildItem $verlaeufeQ -Directory)) {
    $neu = $o.Name
    if ($AlterBenutzer -ne $NeuerBenutzer) { $neu = $o.Name -replace ('-' + [regex]::Escape($AlterBenutzer) + '-'), ('-' + $NeuerBenutzer + '-') }
    $nachOrdner = Join-Path $zielProjects $neu
    $mark = if ($neu -ne $o.Name) { '  (umbenannt)' } else { '' }
    if (Test-Path $nachOrdner) { Write-Host ("    UEBERSPRUNGEN {0}  (existiert)" -f $neu) -ForegroundColor Yellow; continue }
    Write-Host ("    {0}{1}" -f $neu, $mark) -ForegroundColor Green
    if (-not $NurPruefen) { Copy-Item $o.FullName -Destination $nachOrdner -Recurse -Force }
  }
  if ($AlterBenutzer -ne $NeuerBenutzer) {
    Write-Host ''
    Write-Host "    Benutzername weicht ab — Ordner wurden von '-$AlterBenutzer-' auf '-$NeuerBenutzer-' umgeschrieben." -ForegroundColor Cyan
    Write-Host '    Liegt der Arbeitsordner zusaetzlich an einem ANDEREN Pfad als vorher,' -ForegroundColor Cyan
    Write-Host '    muessen die Namen zusaetzlich von Hand angepasst werden. Regel:' -ForegroundColor Cyan
    Write-Host '      voller Pfad, darin : \ _ . jeweils durch - ersetzen.' -ForegroundColor Cyan
  }
}

# --- Konfiguration: bewusst NICHT automatisch ---------------------------------
Write-Host ''
Write-Host '  KONFIGURATION — bewusst nicht automatisch zurueckgespielt' -ForegroundColor White
Write-Host "    $Quelle\04_CLAUDE-CONFIG\"
Write-Host '      .claude.json     -> MCP-Server + Konto. Enthaelt Zugangstoken, die an den'
Write-Host '                          ALTEN Rechner gebunden sein koennen. Claude Code auf dem'
Write-Host '                          neuen PC ZUERST starten, anmelden, beenden — und erst dann'
Write-Host '                          die MCP-Eintraege bei Bedarf von Hand uebernehmen.'
Write-Host '                          Wer die Datei vorher drueberkopiert, riskiert, dass sie'
Write-Host '                          beim ersten Start ueberschrieben wird.'
Write-Host '      settings.json    -> nach ~\.claude\settings.json, unkritisch'
Write-Host '      .gitconfig       -> nach ~\.gitconfig, unkritisch'

Write-Host ''
if ($NurPruefen) { Write-Host '  TESTLAUF — es wurde nichts geschrieben.' -ForegroundColor Yellow }
else {
  Write-Host '  Fertig. Jetzt pruefen.ps1 gegen die QUELLE laufen lassen und' -ForegroundColor Cyan
  Write-Host '  erst danach den alten Rechner loeschen.' -ForegroundColor Cyan
}
Write-Host ''
