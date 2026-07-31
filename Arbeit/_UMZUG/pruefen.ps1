# =============================================================================
#  BACKUP PRUEFEN  —  auf dem NEUEN Rechner ausfuehren
#
#  Rechnet jede Datei erneut durch und vergleicht sie mit MANIFEST.txt.
#  Erst wenn hier "0 Abweichungen, 0 fehlend" steht, darf der alte Rechner
#  geloescht werden. Vorher nicht.
#
#  Warum Pruefsummen und nicht nur Dateizahlen: Eine abgebrochene Kopie legt die
#  Datei trotzdem an — nur halb. Sie zaehlt dann mit, ist aber unbrauchbar.
#  Bei einer 40-KB-JSON faellt das nicht auf, bis man sie braucht.
#
#  Aufruf:
#     .\pruefen.ps1                      -> prueft den Ordner, in dem es liegt
#     .\pruefen.ps1 -Ordner E:\_UMZUG_…  -> prueft einen bestimmten Ordner
#
#  Kodierung: UTF-8 MIT BOM (PowerShell 5.1 liest .ps1 sonst als ANSI).
# =============================================================================
[CmdletBinding()]
param([string] $Ordner)

$ErrorActionPreference = 'Stop'
if (-not $Ordner) { $Ordner = $PSScriptRoot }
$manifest = Join-Path $Ordner 'MANIFEST.txt'

Write-Host ''
Write-Host '  BACKUP-PRUEFUNG' -ForegroundColor Cyan
Write-Host "  Ordner: $Ordner"
Write-Host ('  ' + ('-' * 68))

if (-not (Test-Path $manifest)) {
  Write-Host "  ABBRUCH — kein MANIFEST.txt in $Ordner" -ForegroundColor Red
  Write-Host '  Ohne Manifest ist keine Aussage moeglich, ob das Backup vollstaendig ist.' -ForegroundColor Red
  exit 1
}

# Manifestzeilen: <64 Hex>  <Bytes>  <relativer Pfad>
$soll = @{}
foreach ($z in (Get-Content $manifest -Encoding utf8)) {
  if ($z -match '^([0-9A-Fa-f]{64})\s+(\d+)\s+(.+)$') {
    $soll[$Matches[3]] = @{ Hash = $Matches[1].ToUpper(); Bytes = [int64]$Matches[2] }
  }
}
Write-Host ("  Manifest listet {0:N0} Dateien" -f $soll.Count)
if ($soll.Count -eq 0) { Write-Host '  ABBRUCH — Manifest unlesbar.' -ForegroundColor Red; exit 1 }

$fehlend = @(); $abweichend = @(); $ok = 0; $i = 0
foreach ($rel in $soll.Keys) {
  $i++
  if ($i % 200 -eq 0) { Write-Progress -Activity 'Pruefe' -Status "$i / $($soll.Count)" -PercentComplete ($i*100/$soll.Count) }
  $pfad = Join-Path $Ordner $rel
  if (-not (Test-Path $pfad)) { $fehlend += $rel; continue }
  # Groesse zuerst — billig, faengt abgebrochene Kopien sofort
  $f = Get-Item $pfad -Force
  if ($f.Length -ne $soll[$rel].Bytes) { $abweichend += "$rel  (Groesse $($f.Length) statt $($soll[$rel].Bytes))"; continue }
  if ((Get-FileHash $pfad -Algorithm SHA256).Hash -ne $soll[$rel].Hash) { $abweichend += "$rel  (Inhalt weicht ab)"; continue }
  $ok++
}
Write-Progress -Activity 'Pruefe' -Completed

# Dateien, die da sind, aber nicht im Manifest stehen — meist harmlos, aber sichtbar machen
$vorhanden = Get-ChildItem $Ordner -Recurse -File -Force | ForEach-Object { $_.FullName.Substring($Ordner.Length+1) }
$zusatz = @($vorhanden | Where-Object { $_ -ne 'MANIFEST.txt' -and -not $soll.ContainsKey($_) })

Write-Host ''
Write-Host ("  in Ordnung:   {0,6:N0}" -f $ok) -ForegroundColor Green
Write-Host ("  fehlend:      {0,6:N0}" -f $fehlend.Count)      -ForegroundColor $(if($fehlend.Count){'Red'}else{'Green'})
Write-Host ("  abweichend:   {0,6:N0}" -f $abweichend.Count)   -ForegroundColor $(if($abweichend.Count){'Red'}else{'Green'})
Write-Host ("  zusaetzlich:  {0,6:N0}" -f $zusatz.Count)       -ForegroundColor DarkGray

if ($fehlend.Count)    { Write-Host ''; Write-Host '  FEHLEND:' -ForegroundColor Red;    $fehlend    | Select-Object -First 25 | ForEach-Object { Write-Host "    $_" } }
if ($abweichend.Count) { Write-Host ''; Write-Host '  ABWEICHEND:' -ForegroundColor Red; $abweichend | Select-Object -First 25 | ForEach-Object { Write-Host "    $_" } }

Write-Host ''
if ($fehlend.Count -eq 0 -and $abweichend.Count -eq 0) {
  Write-Host '  ============================================================' -ForegroundColor Green
  Write-Host '   VOLLSTAENDIG UND UNVERSEHRT.' -ForegroundColor Green
  Write-Host '   Jetzt darf der alte Rechner geloescht werden — aber erst,' -ForegroundColor Green
  Write-Host '   wenn diese Pruefung auf einer ZWEITEN Kopie ebenfalls lief.' -ForegroundColor Green
  Write-Host '  ============================================================' -ForegroundColor Green
  exit 0
} else {
  Write-Host '  ============================================================' -ForegroundColor Red
  Write-Host '   NICHT VOLLSTAENDIG — alten Rechner NICHT loeschen.' -ForegroundColor Red
  Write-Host '   Kopiervorgang wiederholen, dann erneut pruefen.' -ForegroundColor Red
  Write-Host '  ============================================================' -ForegroundColor Red
  exit 1
}
