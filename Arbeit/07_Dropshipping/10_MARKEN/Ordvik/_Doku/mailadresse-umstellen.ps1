# ⛔ FUNKTIONSLOS SEIT 07.08.2026 — nicht ausfuehren.
#
# Dieses Skript ersetzte die Kontaktadresse in den Dateien des Ordners 'website\'.
# Die selbstgebaute Website ist aufgegeben, Netlify ist gekuendigt und das Konto
# geloescht — es gibt keine Dateien mehr, in denen etwas zu ersetzen waere.
# Die Kontaktadresse steht kuenftig in den Shopify-Seiten (Impressum usw.).
#
# WAS AUS DEM ALTEN KOPF WEITER GILT — die Mail-Records fuer support@ordvik.de:
#
# ordvik.de hatte KEINEN MX-Record; das Postfach support@ordvik.de existiert bei
# IONOS (Mail Basic). Die Domain nutzte die Netlify-Nameserver (dns1-4.p01.nsone.net);
# diese Zone ist mit dem geloeschten Konto tot. Bei der Domainumstellung auf Shopify
# (Punkt U1 in ..\00_LAUNCH-CHECKLISTE.md) muessen diese Records in die dann
# zustaendige DNS-Zone, sonst bouncen Kundenmails und die Impressumsadresse ist tot.
# [OFFEN: wo die DNS-Zone nach der Umstellung liegt — Shopify, IONOS oder anderer Anbieter]
#
# Werte (abgelesen an fokuwa.de, Domain im selben IONOS-Konto, funktioniert):
#
#   Typ    Name     Wert                                     Prioritaet
#   MX     @        mx00.ionos.de                            10
#   MX     @        mx01.ionos.de                            10
#   TXT    @        v=spf1 include:_spf-eu.ionos.com ~all    -
#   CNAME  _dmarc   dmarc.ionos.de                           -
#
# Danach 15-60 Minuten warten (IONOS nennt bis zu 48 h) und pruefen:
#   Resolve-DnsName ordvik.de -Type MX
#
# Und danach in Shopify: Einstellungen -> Benachrichtigungen -> Absender-E-Mail auf
# support@ordvik.de stellen; Shopify verlangt dann eine Domain-Verifizierung (weitere
# DNS-Records) — erst dann verschwindet 'store+...@shopifyemail.com' aus den Kundenmails.
# Zum Schluss eine Testmail an support@ordvik.de schicken und im IONOS-Webmail nachsehen.

Write-Host "Dieses Skript ist seit dem 07.08.2026 funktionslos — es gibt keine eigene Website mehr." -ForegroundColor Red
Write-Host "Die weiterhin gueltigen DNS-Werte fuer support@ordvik.de stehen im Kopf dieser Datei." -ForegroundColor Yellow
exit 1
