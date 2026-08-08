# Hier lag `deploy.ps1` — gelöscht am 07.08.2026

*Stand: 2026-08-07*

## Was weg ist

`deploy.ps1` hat den `website/`- bzw. Astro-`dist/`-Ordner einer Marke geprüft und den
freigegebenen Inhalt in einen Upload-Ordner kopiert. Hochgeladen wurde er anschließend
per Drag&Drop **bei Netlify**.

## Warum es ersatzlos gestrichen ist

**Netlify ist gekündigt und das Konto gelöscht (07.08.2026).** Gleichzeitig ist die
selbstgebaute Website aufgegeben — **Shopify ist ab jetzt das Frontend.** Damit gibt es

- kein Ziel mehr, zu dem deployt werden könnte,
- und keine Quelle mehr, die geprüft werden müsste: die `website/`- und `web/`-Ordner
  werden nicht weitergeführt.

Auch eine abgespeckte Fassung („nur prüfen, nicht hochladen") wäre sinnlos gewesen — sie
hätte einen Ordner geprüft, den es nicht mehr gibt. Ein Skript, das nichts mehr schützt,
aber weiter in Anleitungen auftaucht, führt spätere Sitzungen in die Irre.

## Was an seine Stelle tritt

Nichts Technisches. Inhalte gehen über den **Shopify-Admin** live; es gibt keinen
Upload-Schritt und keinen Freigabe-Lauf mehr.

⚠️ **Die Schutzwirkung des Skripts fällt damit ebenfalls weg.** Es hat verhindert, dass
Einkaufspreise, Lieferanten-Item-IDs, IBAN oder Admin-Links versehentlich öffentlich
werden. Diese Prüfung macht jetzt niemand mehr automatisch — **vor dem Einfügen von Text
oder Bildern in Shopify selbst darauf achten.**

Die alte Fassung des Skripts steht in der Git-Historie (letzter Stand 06.08.2026).
