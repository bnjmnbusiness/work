# Rechtstexte-Plan — Fokuwa

*Stand: 19.07.2026 · **ENTSCHEIDUNG GEÄNDERT:** Der User hat bereits fertige Rechtstexte (im Einsatz bei Ordvik/Kvistra/Mysvik) und will diese wiederverwenden. Der frühere Vorschlag „IT-Recht Kanzlei 9,90 €/Monat" ist damit **hinfällig** — kein Kauf nötig.*

## Was gilt jetzt
- **Quelle:** `_Doku/shopify-richtlinien-texte.md` (die Master-Vorlage hinter den anderen Shops).
- **Fokuwa-Fassung (fertig angepasst, einfügefertig):** **`legal/rechtstexte-fokuwa.md`**
- Angepasst wurde: Marke → Fokuwa · Kundenkontakt → **support@fokuwa.de** · Lieferzeit → **8–14 Tage** (statt 10–15 Werktage) · § 3 AGB → **Kleinunternehmer § 19** (keine USt.) · USt-IdNr.-Zeile entfernt · Adresse Hindenburgdamm 135, 12203 Berlin.

## Offene Punkte (siehe Flags in `rechtstexte-fokuwa.md`)
1. **Namensform bestätigen:** „Benjamin Nino Zänker" (Ordvik-Impressum) vs. „Benjamin Zänker" (Fokuwa-BRIEFING) — muss der Gewerbeanmeldung entsprechen. Aktuell eingesetzt: Benjamin Nino Zänker.
2. **Telefonnummer:** ⚠️ **korrigiert 20.07.** — optional nur im Impressum; als Fernabsatz-Pflichtangabe nach Art. 246a § 1 EGBGB seit 28.05.2022 erforderlich. Noch weggelassen, wartet auf Freigabe.
3. **Datenschutzerklärung:** ⚠️ Shopify-„Automatisiert" reicht nicht, sobald Meta-Pixel/GA4 + Consent-Banner live sind — das ist bei Fokuwa geplant. Vor dem ersten Ad brauchen wir eine Erklärung, die diese Tools namentlich nennt. Die eigene Fassung liegt in `legal/datenschutzerklaerung-fokuwa.md`. 🔴 **Sie ist am 07.08.2026 geändert worden (Klaviyo gestrichen, Konto gelöscht) und muss in Shopify neu eingesetzt werden.**

## Risiko-Vermerk (einmal dokumentiert, keine Wiederholung)
Das BRIEFING (Teil 11, Gate 1) verlangte ursprünglich Texte „vom Profi (Händlerbund/IT-Recht-Kanzlei)" mit Haftungsübernahme und Auto-Update. Die wiederverwendeten Texte sind selbst erstellte Vorlagen — die Master-Datei sagt das selbst: „keine Rechtsberatung und ohne Gewähr … mittelfristig auf Texte der IT-Recht Kanzlei o. ä. umstellen". Das ist eine bewusste Entscheidung des Inhabers; Restrisiko liegt bei ihm. Empfehlung bleibt: nach den ersten Umsätzen (wenn Geld reinkommt) auf ein Profi-Abo umstellen, v. a. AGB + Datenschutz.

## Ablauf
1. ✅ Texte auf Fokuwa angepasst (`legal/rechtstexte-fokuwa.md`)
2. 🟡 Claude fügt sie in Shopify ein (Einstellungen → Richtlinien, Store `w1yc0q-6q`)
3. ⬜ User bestätigt Namensform + Telefon → Claude korrigiert falls nötig
4. ⬜ Vor Ads: Datenschutzerklärung mit Tracking-Tools erstellen (Gate 1)
5. ⬜ P8.5-Qualitätsprüfung: alle Richtlinien live + im Checkout verlinkt
