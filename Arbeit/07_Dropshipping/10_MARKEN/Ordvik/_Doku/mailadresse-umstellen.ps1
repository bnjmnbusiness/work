# Ordvik — Kontaktadresse umstellen (bnjmn.business0@gmail.com -> support@ordvik.de)
#
# WANN AUSFUEHREN: erst wenn ordvik.de wirklich E-Mail EMPFANGEN kann.
# Das Skript prueft das selbst und bricht sonst ab — siehe "Warum" unten.
#
# WARUM DIE SPERRE: Das Impressum muss nach § 5 DDG Angaben enthalten, die eine
# "schnelle elektronische Kontaktaufnahme" ermoeglichen. Eine Adresse, an die keine
# Mail zugestellt werden kann, ist schlimmer als die Gmail-Adresse: sie sieht
# professionell aus und verschluckt jede Kundenanfrage stillschweigend.
#
# Stand 30.07.2026: ordvik.de hat KEINEN MX-Record. Das Postfach support@ordvik.de
# existiert bei IONOS (Mail Basic, 2 von 5 belegt), aber die Domain nutzt fremde
# Nameserver (dns1-4.p01.nsone.net = Netlify). IONOS' eigene DNS-Zone wird also
# uebergangen, und in der Netlify-Zone fehlen die Mail-Records. Mangels MX fallen
# absendende Server auf den A-Record zurueck — der zeigt auf Netlifys Webserver,
# der kein SMTP spricht. Mail an support@ordvik.de bounct.
#
# WAS VORHER IN DIE NETLIFY-DNS-ZONE MUSS (Werte abgelesen an fokuwa.de, der
# Domain im selben IONOS-Konto, deren DNS bei IONOS liegt und die funktioniert):
#
#   Typ    Name     Wert                                    Prioritaet
#   MX     @        mx00.ionos.de                           10
#   MX     @        mx01.ionos.de                           10
#   TXT    @        v=spf1 include:_spf-eu.ionos.com ~all    -
#   CNAME  _dmarc   dmarc.ionos.de                          -
#
# Danach 15-60 Minuten warten (IONOS nennt bis zu 48 h) und pruefen:
#   Resolve-DnsName ordvik.de -Type MX
#
# AUFRUF (in PowerShell, im Ordner 10_MARKEN\Ordvik\_Doku):
#   .\mailadresse-umstellen.ps1 -Testlauf      # zeigt nur, was passieren wuerde
#   .\mailadresse-umstellen.ps1                # echt, mit MX-Pruefung
#   .\mailadresse-umstellen.ps1 -OhnePruefung  # Notausgang, MX-Pruefung ueberspringen

param(
  [string]$Alt = 'bnjmn.business0@gmail.com',
  [string]$Neu = 'support@ordvik.de',
  [switch]$Testlauf,
  [switch]$OhnePruefung
)

$ErrorActionPreference = 'Stop'

$Web = Join-Path (Split-Path $PSScriptRoot -Parent) 'website'
if (-not (Test-Path $Web)) { throw "Ordner nicht gefunden: $Web" }

Write-Host ""
Write-Host "  Ordvik — Kontaktadresse umstellen" -ForegroundColor Cyan
Write-Host "  $Alt  ->  $Neu"
if ($Testlauf) { Write-Host "  TESTLAUF — es wird nichts geschrieben" -ForegroundColor Yellow }
Write-Host ""

# --- Sperre: kann die neue Adresse ueberhaupt Mail empfangen? ---
$Domain = ($Neu -split '@')[1]
if (-not $OhnePruefung) {
  Write-Host "  Pruefe MX-Record von $Domain ..." -NoNewline
  $mx = $null
  try { $mx = Resolve-DnsName $Domain -Type MX -ErrorAction Stop | Where-Object { $_.NameExchange } } catch { }

  if (-not $mx) {
    Write-Host " KEINER" -ForegroundColor Red
    Write-Host ""
    Write-Host "  ABBRUCH. $Domain kann derzeit keine E-Mail empfangen." -ForegroundColor Red
    Write-Host "  Wuerde man jetzt umstellen, stuende im Impressum eine Adresse, an die" -ForegroundColor Red
    Write-Host "  nichts zugestellt wird — und jede Kundenanfrage ginge lautlos verloren." -ForegroundColor Red
    Write-Host ""
    Write-Host "  Zuerst die vier Records in die Netlify-DNS-Zone eintragen." -ForegroundColor Yellow
    Write-Host "  Die Werte stehen oben im Kopf dieser Datei." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "  (Wenn du sicher bist, dass es trotzdem passt: -OhnePruefung)" -ForegroundColor DarkGray
    Write-Host ""
    exit 1
  }

  Write-Host (" OK — " + (($mx | ForEach-Object { $_.NameExchange }) -join ', ')) -ForegroundColor Green

  # SPF ist kein Abbruchgrund, aber ein Hinweis lohnt
  $spf = $null
  try {
    $spf = Resolve-DnsName $Domain -Type TXT -ErrorAction Stop |
           Where-Object { $_.Strings -and (($_.Strings -join '') -like 'v=spf1*') }
  } catch { }
  if (-not $spf) {
    Write-Host "  Hinweis: kein SPF-Record. Mail kommt an, aber ausgehende Mail aus" -ForegroundColor Yellow
    Write-Host "  dem IONOS-Webmail ist nicht authentifiziert. Nachtragen lohnt." -ForegroundColor Yellow
  }
  Write-Host ""
}

# --- Sicherung (nur im Echtlauf) ---
if (-not $Testlauf) {
  $Stamp  = Get-Date -Format 'yyyy-MM-dd_HHmm'
  $Backup = Join-Path (Split-Path $PSScriptRoot -Parent) "_backup_website_vor-mailadresse_$Stamp"
  Copy-Item $Web $Backup -Recurse
  Write-Host "  Sicherung: $Backup" -ForegroundColor DarkGray
  Write-Host ""
}

# .js MUSS mit rein — newsletter.js nennt die Adresse in der Fehler- und in der
# Erfolgsmeldung. Das domain-umstellen.ps1 fasste nur .html/.xml/.txt an; hier waere
# das eine Luecke.
$Dateien = Get-ChildItem $Web -Include *.html, *.js, *.xml, *.txt -File -Recurse
$Gesamt  = 0

foreach ($f in $Dateien) {
  $Inhalt  = [IO.File]::ReadAllText($f.FullName)
  $Treffer = ([regex]::Matches($Inhalt, [regex]::Escape($Alt))).Count
  if ($Treffer -eq 0) { continue }

  $Gesamt += $Treffer
  Write-Host ("  {0,-32} {1,3} Stellen" -f $f.Name, $Treffer)

  if (-not $Testlauf) {
    # UTF-8 OHNE BOM — mit BOM saehe der Browser ein unsichtbares Zeichen vor <!DOCTYPE>
    [IO.File]::WriteAllText($f.FullName, $Inhalt.Replace($Alt, $Neu), (New-Object Text.UTF8Encoding $false))
  }
}

Write-Host ""
if ($Testlauf) {
  Write-Host "  $Gesamt Stellen wuerden geaendert. Ohne -Testlauf nochmal aufrufen." -ForegroundColor Yellow
} else {
  Write-Host "  $Gesamt Stellen geaendert." -ForegroundColor Green

  $Rest = 0
  foreach ($f in $Dateien) {
    $Rest += ([regex]::Matches([IO.File]::ReadAllText($f.FullName), [regex]::Escape($Alt))).Count
  }
  if ($Rest -eq 0) {
    Write-Host "  Gegenprobe: kein '$Alt' mehr vorhanden." -ForegroundColor Green
  } else {
    Write-Host "  ACHTUNG: noch $Rest Reste gefunden!" -ForegroundColor Red
  }
}

Write-Host ""
Write-Host "  DANACH NICHT VERGESSEN:" -ForegroundColor Cyan
Write-Host "   1. Ordner 'website' neu zu Netlify hochladen"
Write-Host "   2. Klaviyo: Absenderadresse auf $Neu umstellen"
Write-Host "      (Listeneinstellungen -> Email sender information, Haken"
Write-Host "       'Use account default' abwaehlen oder den Konto-Standard aendern)"
Write-Host "   3. Shopify: Einstellungen -> Benachrichtigungen -> Absender-E-Mail"
Write-Host "      auf $Neu. Danach verlangt Shopify eine Domain-Verifizierung"
Write-Host "      (weitere DNS-Records) — erst dann verschwindet"
Write-Host "      'store+...@shopifyemail.com' aus den Kundenmails."
Write-Host "   4. Eine Testmail an $Neu schicken und im IONOS-Webmail nachsehen."
Write-Host ""
