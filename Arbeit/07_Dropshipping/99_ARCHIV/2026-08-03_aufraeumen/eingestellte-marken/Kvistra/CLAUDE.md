# Kvistra — Router

## ⚠️ DEPLOY
Zu Netlify geht **ausschließlich** der Unterordner `website\` — niemals der Markenordner.
`20_produkte.md` enthält Einkaufspreise und Lieferantennummern; öffentlich wäre das die
Kalkulation für jeden Mitbewerber. Freigabe prüfen mit:
`.\00_FIRMA\50_Skripte\deploy.ps1 -Marke Kvistra`

## ⚠️ ALTLAST: Die Marke hieß bis zum 13.07.2026 anders

Umbenannt wegen eines Konflikts mit einer bestehenden Marke gleichen Namens. Kundenseitig
ist alles umgestellt, intern nicht. **Folgen, die eine spätere Sitzung kennen muss:**

- Der **Rabattcode** trägt weiter den alten Markennamen (→ `00_FAKTEN.md` §4). Er bleibt so:
  ein neuer Code müsste in Shopify angelegt *und* in der Website nachgezogen werden, der alte
  bliebe trotzdem in Umlauf. Kunden sehen ihn nur im Warenkorb.
- Die **Lieferantenbilder** in `assets\lieferantenbilder\` tragen den alten Namen im Dateinamen.
- Der **DSers-Produktname** ebenfalls.
- **Nicht blind suchen-und-ersetzen.** Wer den Rabattcode in den Dateien umbenennt, ohne ihn
  vorher in Shopify anzulegen, macht die Duo-Kauf-Buttons still kaputt — der Link führt dann
  auf einen Code, den es nicht gibt, und der Rabatt fällt kommentarlos weg.
- Die alten Store-Handles leiten weiter. In Dateien gilt trotzdem nur der neue aus `00_FAKTEN.md`.

## Was diese Marke ist

Kvistra verkauft **sanfte Haar-Beauty**: ein Set für Locken über Nacht ohne Hitze und
Satin-Zubehör für Haar und Schlaf. Zielgruppe laut `..\..\00_FIRMA\40_Wissen\meta-ads-playbook.md`
sind Frauen zwischen 18 und 45 mit Interesse an Haarpflege und Locken. Der Kaufgrund ist
mechanisch, nicht kosmetisch: Hitze und Reibung strapazieren Haar — beides lässt sich
vermeiden, ohne auf das Ergebnis zu verzichten.

**Ton:** warm, ruhig, konkret. Beschreibt einen Vorgang, statt ein Ergebnis zu versprechen.
**Ausdrücklich nicht:** Wirkversprechen, Vorher-Nachher-Dramatik, Selbstoptimierungsdruck,
medizinischer Anstrich, Beauty-Superlative. Die Marke verkauft eine Methode, keine Verwandlung.

## Wo was steht

| Frage | Datei |
|---|---|
| IDs, Preise, Handles, Pixel | `00_FAKTEN.md` ← **die Wahrheit** |
| Was ist noch zu tun / Launch-Gates | `01_TODO.md` |
| Was ist passiert, was haben wir gelernt | `02_LOG.md` |
| Marken-Optik, Claim, Tonfall | `10_marke.md` |
| Produkte: Quelle, Kalkulation, Specs | `20_produkte.md` |
| Shopify-Einstellungen, Versand, Fulfillment | `30_shop.md` |
| GPSR, Wirkversprechen, Bildrechte | `50_recht.md` |
| Die ausgelieferte Website | `website\` |
| Lieferantenbilder | `assets\lieferantenbilder\` |
| Person, Steuer, Register, Fristen | `..\..\00_FIRMA\` |
| Handgriffe (Shopify, DSers, Bilder) | `..\..\00_FIRMA\40_Wissen\` |

## Arbeitsregeln
Es gelten R1–R14 aus `..\..\00_FIRMA\04_ARBEITSREGELN.md`. Besonders:
**R5** nichts erfinden · **R6** `website\` ist öffentlich · **R7** Sicherheitsgrenze ·
**R8** Ehrlichkeit ist Systembestandteil · **R13** kein DSers-Push.

## Verbote dieser Marke

1. **Keine Wirkversprechen.** Nicht „repariert", „stoppt Haarbruch", „verhindert Spliss",
   „gesünderes Haar". Erlaubt ist die überprüfbare Materialeigenschaft — Satin gleitet,
   der Curler arbeitet ohne Hitze. Formulierungen in `50_recht.md` §1.
2. **Keine Vorher-Nachher-Bilder ohne Beleg** und keine fremden Ergebnisfotos. Ein
   Lockenbild darf zeigen, was das Produkt tut, nicht, was es angeblich bewirkt hat.
   `50_recht.md` §2.
3. **Keine erfundenen Bewertungen, keine „Bekannt aus"-Logos.** Wurde am 14.07.2026 einmal
   entfernt und darf nicht zurückkommen (R8, § 5b UWG).
4. **Kein Vergleichspreis.** Das Feld „Vergleichspreis" in Shopify bleibt leer, bis es eine
   echte 30-Tage-Preishistorie gibt. Ein automatisierter Import hat hier schon einmal einen
   erfundenen Streichpreis gesetzt. `50_recht.md` §5.
5. **Kein „Push to Shopify" in DSers.** Ein solcher Push hat das Hauptprodukt dieser Marke
   bereits einmal vollständig zerstört: Preise auf Einkaufsniveau, Titel wieder englisch,
   alle Varianten-IDs neu und damit jeder Kauf-Button tot. Firmenweit R13, hier mit Vorgeschichte.

## Sicherheitsgrenze
Login, Passworteingabe, Zahlung, Identitätsnachweis, OAuth-Freigaben, Domain- und Plan-Käufe,
Werbung schalten und rechtliche Freigaben macht **nur der Nutzer**. Im TODO als `[USER]`.

## Sitzungs-Protokoll
**Start:** `01_TODO.md` lesen, dann `00_FAKTEN.md`.
**Ende (drei Handgriffe):** Fakten korrigieren · erledigte TODOs löschen · drei Zeilen ins LOG.
