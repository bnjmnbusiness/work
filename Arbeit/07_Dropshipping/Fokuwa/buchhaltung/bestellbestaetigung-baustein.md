# Textbaustein für die Shopify-Bestellbestätigung

Dieser Block gehört in die E-Mail, die jeder Kunde direkt nach der Bestellung bekommt.
Er macht die Bestätigung **nicht** zu einer Rechnung — dafür fehlen Steuernummer und
fortlaufende Rechnungsnummer. Er sorgt aber dafür, dass die Pflichtangaben zum Anbieter
und der § 19-Hinweis beim Kunden ankommen, statt nur im Impressum zu stehen.

## Wo einfügen

Shopify-Admin → **Einstellungen → Benachrichtigungen → Kundenbenachrichtigungen →
Bestellabwicklung → Bestellbestätigung** → oben rechts **„Code bearbeiten"**.

Den Block ans Ende einfügen, direkt vor dem schließenden `</body>`-Bereich der Vorlage
(nach dem Footer-Abschnitt, den Shopify mitliefert).

## Der Block

```html
<table class="row" style="width:100%;border-collapse:collapse">
  <tr>
    <td style="padding:24px 0 0 0;border-top:1px solid #e5e5e5">
      <p style="margin:0 0 12px 0;font-size:13px;line-height:1.5;color:#555">
        <strong>Fokuwa</strong><br>
        Inhaber Benjamin Nino Zänker<br>
        Hindenburgdamm 135, 12203 Berlin, Deutschland<br>
        support@fokuwa.de
      </p>
      <p style="margin:0 0 12px 0;font-size:13px;line-height:1.5;color:#555">
        Gemäß § 19 UStG wird keine Umsatzsteuer erhoben und ausgewiesen.
        Alle Preise sind Endpreise.
      </p>
      <p style="margin:0;font-size:13px;line-height:1.5;color:#555">
        Lieferzeit 8–14 Werktage · Versand innerhalb Deutschlands kostenlos ·
        14 Tage Widerrufsrecht, Rücksendeadresse ist Berlin.
        Die Widerrufsbelehrung findest du unter fokuwa.de/widerruf.html.
      </p>
    </td>
  </tr>
</table>
```

## Warum genau dieser Wortlaut

- **„Gemäß § 19 UStG wird keine Umsatzsteuer erhoben und ausgewiesen."** — identisch mit
  der Formulierung in der Fußzeile der Website und in den Shopify-Richtlinien. Überall
  derselbe Satz, damit nichts auseinanderläuft.
- **„Alle Preise sind Endpreise."** — nimmt der Frage vorweg, ob noch etwas draufkommt.
- **Lieferzeit 8–14 Werktage** — dieselbe Zahl wie auf der Produktseite, in den AGB und im
  Shopify-Versandprofil. Diese Zahl ist an vier Stellen gepflegt; wird sie geändert, müssen
  alle vier mit.
- **Rücksendeadresse Berlin** — der häufigste Einwand bei Dropshipping. Steht deshalb
  schon in der Bestätigung, nicht erst im Widerrufsfall.

## Noch nicht drin, weil noch nicht möglich

| Fehlt | Grund |
|---|---|
| **Steuernummer** | Der Fragebogen zur steuerlichen Erfassung ist noch nicht eingereicht. Ohne Steuernummer keine vollständige Rechnung. Anleitung: `verwaltung/anleitung-fragebogen-steuerliche-erfassung.md` |
| **Fortlaufende Rechnungsnummer** | Shopify vergibt Bestellnummern, keine Rechnungsnummern. Ein lückenloser Nummernkreis braucht ein Tool oder eine Liste — siehe `buchhaltung/rechnungssystem.md` |

## ⚠️ Absender-Adresse

Shopify verschickt aktuell sichtbar über **`store+106330587473@shopifyemail.com`**, weil als
Absender eine Gmail-Adresse hinterlegt ist und öffentliche Anbieter keinen eigenen Versand
zulassen. Für eine Marke, die mit „nichts geht nach China" wirbt, ist eine
`shopifyemail.com`-Adresse in der Bestellbestätigung ein unnötiger Vertrauensbruch.

**Sobald fokuwa.de eingerichtet ist:** Einstellungen → Benachrichtigungen →
Absender-E-Mail-Adresse auf `support@fokuwa.de` ändern und die von Shopify angezeigten
DNS-Einträge bei IONOS hinterlegen.
