# Ordvik — Domain umstellen (ordvik.netlify.app -> eigene Domain)
#
# WANN AUSFUEHREN: erst wenn die Domain gekauft, mit Netlify verbunden ist
# UND das SSL-Zertifikat ausgestellt wurde (in Netlify unter Domain management -> HTTPS
# steht dann "Your site has HTTPS enabled").
#
# WARUM: canonical-Tags, og:url und die Sitemap muessen dieselbe Adresse nennen wie
# der Browser. Stimmen sie nicht ueberein, wertet Google die Seite ab und
# Facebook zieht beim Teilen das falsche Vorschaubild.
#
# AUFRUF (in PowerShell, im Ordner 10_MARKEN\Ordvik\_Doku):
#   .\domain-umstellen.ps1 -Domain "ordvik.de"
#   .\domain-umstellen.ps1 -Domain "ordvik.de" -Testlauf     # zeigt nur, was passieren wuerde

param(
  [Parameter(Mandatory = $true)]
  [string]$Domain,

  [switch]$Testlauf
)

$ErrorActionPreference = 'Stop'

# www. und https:// wegschneiden, falls jemand die volle URL eingibt
$Domain = $Domain -replace '^https?://', '' -replace '/$', ''

$Alt = 'ordvik.netlify.app'
$Neu = $Domain

$Web = Join-Path (Split-Path $PSScriptRoot -Parent) 'website'
if (-not (Test-Path $Web)) { throw "Ordner nicht gefunden: $Web" }

Write-Host ""
Write-Host "  Ordvik — Domain umstellen" -ForegroundColor Cyan
Write-Host "  $Alt  ->  $Neu"
if ($Testlauf) { Write-Host "  TESTLAUF — es wird nichts geschrieben" -ForegroundColor Yellow }
Write-Host ""

# --- Sicherung anlegen (nur im Echtlauf) ---
if (-not $Testlauf) {
  $Stamp  = Get-Date -Format 'yyyy-MM-dd_HHmm'
  $Backup = Join-Path (Split-Path $PSScriptRoot -Parent) "_backup_website_vor-domain_$Stamp"
  Copy-Item $Web $Backup -Recurse
  Write-Host "  Sicherung: $Backup" -ForegroundColor DarkGray
  Write-Host ""
}

$Dateien = Get-ChildItem $Web -Include *.html, *.xml, *.txt -File -Recurse
$Gesamt  = 0

foreach ($f in $Dateien) {
  $Inhalt = [IO.File]::ReadAllText($f.FullName)
  $Treffer = ([regex]::Matches($Inhalt, [regex]::Escape($Alt))).Count
  if ($Treffer -eq 0) { continue }

  $Gesamt += $Treffer
  Write-Host ("  {0,-32} {1,3} Stellen" -f $f.Name, $Treffer)

  if (-not $Testlauf) {
    # UTF-8 OHNE BOM schreiben — mit BOM wuerde der Browser im HTML ein
    # unsichtbares Zeichen vor <!DOCTYPE> sehen
    $Neuer = $Inhalt.Replace($Alt, $Neu)
    [IO.File]::WriteAllText($f.FullName, $Neuer, (New-Object Text.UTF8Encoding $false))
  }
}

Write-Host ""
if ($Testlauf) {
  Write-Host "  $Gesamt Stellen wuerden geaendert. Ohne -Testlauf nochmal aufrufen." -ForegroundColor Yellow
} else {
  Write-Host "  $Gesamt Stellen geaendert." -ForegroundColor Green

  # --- Gegenprobe ---
  $Rest = 0
  foreach ($f in $Dateien) {
    $Rest += ([regex]::Matches([IO.File]::ReadAllText($f.FullName), [regex]::Escape($Alt))).Count
  }
  if ($Rest -eq 0) {
    Write-Host "  Gegenprobe: kein '$Alt' mehr vorhanden." -ForegroundColor Green
  } else {
    Write-Host "  ACHTUNG: noch $Rest Reste gefunden!" -ForegroundColor Red
  }

  # Sitemap-Datum mitziehen — ein falsches lastmod ist schlechter als gar keins
  $Sitemap = Join-Path $Web 'sitemap.xml'
  if (Test-Path $Sitemap) {
    $Heute = Get-Date -Format 'yyyy-MM-dd'
    $s = [IO.File]::ReadAllText($Sitemap)
    $s = [regex]::Replace($s, '<lastmod>\d{4}-\d{2}-\d{2}</lastmod>', "<lastmod>$Heute</lastmod>")
    [IO.File]::WriteAllText($Sitemap, $s, (New-Object Text.UTF8Encoding $false))
    Write-Host "  Sitemap-Datum auf $Heute gesetzt." -ForegroundColor Green
  }
}

Write-Host ""
Write-Host "  DANACH NICHT VERGESSEN:" -ForegroundColor Cyan
Write-Host "   1. Ordner 'website' neu zu Netlify hochladen"
Write-Host "   2. In Netlify 'Force HTTPS' einschalten (Domain management -> HTTPS)"
Write-Host "   3. Sitemap bei Google anmelden: search.google.com/search-console"
Write-Host "      -> Property $Neu anlegen -> Sitemap https://$Neu/sitemap.xml"
Write-Host "   4. Klaviyo-Absender auf eine Adresse dieser Domain umstellen"
Write-Host ""
