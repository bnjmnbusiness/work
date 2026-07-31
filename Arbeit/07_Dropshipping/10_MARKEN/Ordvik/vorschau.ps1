# Ordvik - lokale Vorschau der Website
#
# WOFUER: Aenderungen an website/ pruefen, BEVOR sie zu Netlify hochgeladen werden.
#
# WARUM UEBERHAUPT EIN SERVER: Die Site direkt per Doppelklick (file://) zu oeffnen
# funktioniert zum Pruefen nicht zuverlaessig - der Browser haelt Bilder, CSS und
# JavaScript aggressiv im Zwischenspeicher, und Aenderungen an brand.css oder
# cart.js werden schlicht nicht sichtbar. Man prueft dann die alte Fassung und
# haelt sie fuer die neue. Dieser Server schickt bei jeder Anfrage ein
# "no-store" mit, deshalb sieht man immer den echten aktuellen Stand.
#
# BENUTZUNG:
#   .\vorschau.ps1
# Danach im Browser oeffnen:  http://localhost:8765/
# Beenden mit Strg+C.
#
# ⚠️ Das hier ist NUR zum Testen auf diesem Rechner. Es ersetzt Netlify nicht und
#    ist von aussen nicht erreichbar.
# ⚠️ Diese Datei liegt bewusst NEBEN website/, nicht darin - sonst waere sie nach
#    dem Deploy oeffentlich abrufbar.

$root = Join-Path $PSScriptRoot 'website'
$port = 8765

if (-not (Test-Path -LiteralPath $root)) {
  Write-Output "FEHLER: Ordner nicht gefunden: $root"
  exit 1
}

$L = New-Object System.Net.HttpListener
$L.Prefixes.Add("http://localhost:$port/")
try {
  $L.Start()
} catch {
  Write-Output "FEHLER: Port $port ist belegt. Laeuft die Vorschau schon in einem anderen Fenster?"
  exit 1
}

Write-Output ""
Write-Output "  Ordvik-Vorschau laeuft."
Write-Output "  Im Browser oeffnen:  http://localhost:$port/"
Write-Output "  Beenden mit Strg+C."
Write-Output ""

$typen = @{
  '.html'='text/html; charset=utf-8'; '.css'='text/css; charset=utf-8'
  '.js'='application/javascript; charset=utf-8'; '.svg'='image/svg+xml'
  '.jpg'='image/jpeg'; '.jpeg'='image/jpeg'; '.png'='image/png'
  '.webp'='image/webp'; '.mp4'='video/mp4'
  '.ttf'='font/ttf'; '.woff'='font/woff'; '.woff2'='font/woff2'
  '.ico'='image/x-icon'; '.json'='application/json; charset=utf-8'
}

while ($L.IsListening) {
  try {
    $ctx = $L.GetContext()
    $rel = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
    if ($rel -eq '') { $rel = 'index.html' }

    # Nicht aus dem website-Ordner herausklettern lassen (../.. im Pfad)
    $pfad = [IO.Path]::GetFullPath((Join-Path $root $rel))
    if (-not $pfad.StartsWith([IO.Path]::GetFullPath($root))) {
      $ctx.Response.StatusCode = 403; $ctx.Response.Close(); continue
    }

    if (Test-Path -LiteralPath $pfad -PathType Leaf) {
      $ext = [IO.Path]::GetExtension($pfad).ToLower()
      $ct = $typen[$ext]; if (-not $ct) { $ct = 'application/octet-stream' }
      $bytes = [IO.File]::ReadAllBytes($pfad)
      $ctx.Response.ContentType = $ct
      $ctx.Response.Headers.Add('Cache-Control','no-store, no-cache, must-revalidate')
      $ctx.Response.ContentLength64 = $bytes.Length
      $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
      Write-Output "  200  $rel"
    } else {
      $ctx.Response.StatusCode = 404
      Write-Output "  404  $rel"
    }
    $ctx.Response.Close()
  } catch { }
}
