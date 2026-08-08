# Sipra — Router

## 🔄 KURSWECHSEL 23.07.2026: Sipra bekommt doch eine eigene `website/`

**Die alte Festlegung „kein `website/`" ist aufgehoben.** Der Inhaber hat sie am 23.07.
ausdrücklich zurückgenommen: *„wir ändern jetzt um weil ich shopify NICHT verstehe …
orientiere dich also an meinen anderen websites und baue dementsprechend auch eine website
für den verkauf"*.

**Was das heißt — und was es NICHT heißt:**
- **Shopify bleibt.** Es wird von der Storefront zur **reinen Kasse** degradiert, genau wie
  bei Mysvik, Kvistra und Ordvik. Kauf-Buttons zeigen auf
  `sipra-5870.myshopify.com/cart/<VARIANTEN-ID>:1`.
- Damit bleiben Zahlungen, Checkout, Bestellbestätigung, Widerrufsbelehrung und §19-Handhabung
  dort, wo sie rechtssicher funktionieren. **Der Theme-Editor wird nie wieder gebraucht.**
- Neu nötig: `website/` mit `brand.css`, `index.html`, Produktseiten, **`consent.js`**
  (Cookie-Banner + Pixel erst nach Einwilligung) — Muster bei den Schwestermarken.
- Die Shopify-Produkte bleiben unverändert. **Set-Größen bleiben echte Varianten** (nicht
  Warenkorb-Eigenschaften), weil die Cart-Links dann je Variante direkt funktionieren.

**⚠️ Der eine reale Nachteil, den die alte Notiz zu Recht nannte: zwei Schaufenster.**
Lösung wie bei den Schwestern: Die eigene Domain zeigt auf Netlify, die myshopify-Adresse
wird **nirgends verlinkt** und dient nur noch dem Checkout. Nicht beide bewerben.

**⚠️ R6 gilt ab sofort auch hier:** Zu Netlify geht **nur** der Unterordner `website/`.
`20_produkte.md` enthält Einkaufspreise und Lieferanten-Item-IDs — die dürfen nie ins Netz.
Vor jedem Upload: `.\00_FIRMA\50_Skripte\deploy.ps1 -Marke Sipra`

## Was diese Marke ist

Sipra verkauft **wiederverwendbare Trinkhalme in Glasoptik aus Kunststoff** („splittert
nicht wie Glas" — nie „bruchsicher", siehe Verbot 3) an
Frauen zwischen 18 und 40, die Eiskaffee, Matcha und Tumbler-Getränke zuhause trinken.
Der Anlass ist ein laufender TikTok-Diskurs über splitternde Glasstrohhalme.

**Ton:** klar, sachlich, freundlich. Erklärt statt zu beschwören.
**Ausdrücklich nicht:** Angstmache mit Verletzungsbildern, Öko-Belehrung, Clean-Girl-Kitsch.
Die Marke gewinnt, indem sie einen echten Nachteil von Glas benennt — nicht, indem sie
Angst verkauft.

## Wo was steht

| Frage | Datei |
|---|---|
| IDs, Preise, Handles, Pixel | `00_FAKTEN.md` ← **die Wahrheit** |
| Was ist noch zu tun / Launch-Gates | `01_TODO.md` |
| Marken-Optik und Tonfall | `10_marke.md` |
| Produkte: Quelle, Kalkulation, Specs | `20_produkte.md` |
| Zielgruppe, TikTok-Plan, Anzeigentexte | `40_marketing.md` |
| Influencer-Programm: Staffel, Kalkulation | `41_influencer.md` |
| DM- und E-Mail-Vorlagen für Creator | `42_outreach-nachrichten.md` |
| Vertrag, Onboarding, Creator-FAQ | `43_influencer-vertrag.md` |
| Domain- und Handle-Verfügbarkeit | `44_domain-handles.md` |
| KI-Videotools + KI-Kennzeichnungspflicht | `45_ki-videotools.md` |
| **Erste TikTok-Anzeige: Skript, Tools, KI-Darsteller** | **`48_erste-tiktok-ad.md`** |
| **Conversion-Bauanleitung (7 Audits, geprüft)** | **`49_conversion-spec.md`** |
| GPSR, Claim-Verbote, Stanley-Markenrecht | `50_recht.md` |
| Einfügefertige Shopify-Texte | `51_shopify-texte.md` |
| Namensprüfung DPMA/EUIPO | `namensrecherche.md` |
| Person, Steuer, Register, Fristen | `..\..\00_FIRMA\` |
| Handgriffe (Shopify, DSers, Bilder) | `..\..\00_FIRMA\40_Wissen\` |

## Arbeitsregeln
Es gelten R1–R14 aus `..\..\00_FIRMA\04_ARBEITSREGELN.md`. Besonders:
**R5** nichts erfinden · **R7** Sicherheitsgrenze · **R9** Entscheidungen mit Kosten begründen ·
**R13** kein DSers-Push.

## Verbote dieser Marke

1. **Keine Materialaussage ohne schriftlichen Lieferantennachweis.** Weder „Tritan" noch
   „BPA-frei" noch „lebensmittelecht" noch „spülmaschinenfest". Details in `50_recht.md`.
2. **„Stanley" nur als Bestimmungsangabe** („passend für Stanley® 30/40 oz"), nie im
   Produkttitel-Anfang, nie als Logo, nie als Shop-Name.
3. **Keine Gesundheits- oder Verletzungsversprechen.** Der Vergleich lautet
   „splittert nicht wie Glas" — eine Materialeigenschaft, kein Sicherheitsversprechen.
4. **Kein Streichpreis zum Launch.** Omnibus-Regel: durchgestrichen darf nur werden, was in
   den 30 Tagen davor tatsächlich verlangt wurde. Zum Start gab es keinen Vorpreis.
5. **Keine erfundenen Bewertungen.** Gilt firmenweit (R8), hier besonders, weil ein
   Sicherheitsprodukt beworben wird.

## Sicherheitsgrenze
Login, Passworteingabe, Zahlung, Identitätsnachweis, OAuth-Freigaben, Domain-/Plan-Käufe,
Werbung schalten und rechtliche Freigaben macht **nur der Nutzer**. Im TODO als `[USER]`.

## Sitzungs-Protokoll
**Start:** `01_TODO.md` lesen, dann `00_FAKTEN.md`.
**Ende (drei Handgriffe):** Fakten korrigieren · erledigte TODOs löschen · drei Zeilen ins LOG.
