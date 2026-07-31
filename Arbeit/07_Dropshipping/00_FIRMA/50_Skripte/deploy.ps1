# deploy.ps1 — Freigabe-Pruefung vor dem Netlify-Upload
#
# Aufruf aus dem Ordner 07_Dropshipping:
#     .\00_FIRMA\50_Skripte\deploy.ps1 -Marke Ordvik
#
# Was es macht:
#   1. prueft, ob im website/-Ordner Dateien liegen, die dort nicht hingehoeren
#   2. sucht nach internen Daten, die nie oeffentlich werden duerfen (EK-Preise, Item-IDs, IBAN, Admin-Links)
#   3. sucht nach vergessenen Platzhaltern (VARIANTE, META_PIXEL_ID, {{ }})
#   4. warnt bei alicdn-Hotlinks (erlaubt, aber unschoen und langsam)
#   5. kopiert bei Erfolg NUR den website/-Inhalt in einen TEMP-Ordner und oeffnet ihn
#
# Hochgeladen wird ausschliesslich der geoeffnete TEMP-Ordner.
# Damit ist der versehentliche Upload des ganzen Markenordners technisch ausgeschlossen.

param([Parameter(Mandatory)][string]$Marke)

$ErrorActionPreference = 'Stop'
$repo = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
$src  = Join-Path $repo "10_MARKEN\$Marke\website"

if (-not (Test-Path $src)) {
    # Fallback: Marke liegt noch nicht unter 10_MARKEN
    $alt = Join-Path $repo "$Marke\website"
    if (Test-Path $alt) { $src = $alt } else {
        Write-Host "FEHLER: website-Ordner nicht gefunden fuer '$Marke'" -ForegroundColor Red
        Write-Host "Gesucht: $src" -ForegroundColor DarkGray
        exit 1
    }
}

Write-Host ""
Write-Host "Pruefe: $src" -ForegroundColor Cyan
Write-Host ""

$erlaubt = '.html','.css','.js','.svg','.jpg','.jpeg','.png','.webp','.ico','.woff2','.woff','.xml','.json','.txt'

# 1 — fremde Dateitypen

# Netlify-Konfigurationsdateien ohne Endung, ausdruecklich erlaubt:
# _headers (HTTP-Header) und _redirects (Weiterleitungen). Beide enthalten
# nur Auslieferungsregeln, keine Interna - und beide MUESSEN mit deployt werden.
$netlifyOk = '_headers','_redirects'

$fremd = Get-ChildItem -Path $src -Recurse -File -Force |
    Where-Object { $netlifyOk -notcontains $_.Name } |
    Where-Object { $erlaubt -notcontains $_.Extension.ToLower() }

# 2 — interne Daten, die nie oeffentlich werden duerfen
$webdateien = Get-ChildItem -Path $src -Recurse -File -Include *.html,*.css,*.js,*.json,*.txt
$leakMuster = @(
    '1005\d{9}'            # AliExpress-Item-IDs
    'Einkaufspreis'
    'myshopify\.com/admin' # Admin-Links
    'DE\d{20}'             # IBAN
    'benjamin\.zaenker07'  # Privat-Mail
    'act=\d{10,}'          # Meta-Werbekonto
)
$leak = if ($webdateien) { $webdateien | Select-String -Pattern $leakMuster } else { $null }

# 3 — vergessene Platzhalter
#     -CaseSensitive ist Pflicht: ohne das trifft 'VARIANTE' auch das deutsche Wort "Variante"
#     in ganz normalem Code und blockiert den Deploy grundlos.
$platzMuster = @('\bVARIANTE\b','META_PIXEL_ID','\{\{')
$platz = if ($webdateien) { $webdateien | Select-String -Pattern $platzMuster -CaseSensitive } else { $null }

# 4 — nur Warnung: alicdn-Hotlinks und der TikTok-Platzhalter
#     TIKTOK_PIXEL_ID blockiert bewusst NICHT: consent.js prueft selbst ab
#     (if TIKTOK.indexOf('TIKTOK_')<0), der Platzhalter laedt also nichts.
$warn = if ($webdateien) { $webdateien | Select-String -Pattern 'alicdn','TIKTOK_PIXEL_ID' -CaseSensitive } else { $null }

if ($fremd -or $leak -or $platz) {
    Write-Host "STOPP - NICHT DEPLOYEN" -ForegroundColor Red
    Write-Host ""
    if ($fremd) {
        Write-Host "  Dateien, die nicht ins Netz gehoeren:" -ForegroundColor Red
        $fremd | ForEach-Object { Write-Host "    $($_.FullName.Replace($src,''))" }
        Write-Host ""
    }
    if ($leak) {
        Write-Host "  INTERNE DATEN im Web-Ordner gefunden:" -ForegroundColor Red
        $leak | ForEach-Object { Write-Host "    $($_.Filename):$($_.LineNumber)  $($_.Line.Trim())" }
        Write-Host ""
    }
    if ($platz) {
        Write-Host "  Nicht ersetzte Platzhalter:" -ForegroundColor Red
        $platz | ForEach-Object { Write-Host "    $($_.Filename):$($_.LineNumber)  $($_.Line.Trim())" }
        Write-Host ""
    }
    exit 1
}

if ($warn) {
    Write-Host "WARNUNG (Deploy erlaubt, aber als TODO notieren):" -ForegroundColor Yellow
    $warn | Select-Object -First 8 | ForEach-Object { Write-Host "    $($_.Filename):$($_.LineNumber)  $($_.Matches[0].Value)" }
    if ($warn.Count -gt 8) { Write-Host "    ... und $($warn.Count - 8) weitere" }
    Write-Host ""
}

$ziel = Join-Path $env:TEMP "deploy-$Marke"
if (Test-Path $ziel) { Remove-Item $ziel -Recurse -Force }
Copy-Item $src $ziel -Recurse

$anzahl = (Get-ChildItem $ziel -Recurse -File).Count
Write-Host "FREIGABE erteilt - $anzahl Dateien" -ForegroundColor Green
Write-Host "Diesen Ordner bei Netlify hochladen:" -ForegroundColor Green
Write-Host "  $ziel" -ForegroundColor White
Write-Host ""
explorer $ziel
exit 0
