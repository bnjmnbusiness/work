# Verwaltungs-Cockpit — Fokuwa

*Stand: 19.07.2026 · Pflege: fester Teil der Monatsroutine (Ampeln prüfen, Dokumente ablegen, Fristen-Blick). Ziel: jede Nummer, jedes Dokument, jede Frist in < 30 Sekunden.*

**⚠️ Keine Passwörter in dieser Datei — niemals.** Empfehlung: Passwort-Manager **Bitwarden** (kostenlos) einrichten; ein Eintrag pro Konto unten, Freigabe nur lokal.

## Konten & Registrierungen

| Konto/Registrierung | Zweck | Login/URL | E-Mail | Status | Nummer/Referenz |
|---|---|---|---|---|---|
| Gewerbeanmeldung | Einzelunternehmen Benjamin Zänker | — (Dokument ablegen: `dokumente/gewerbe/`) | — | 🟢 erledigt | [OFFEN: Aktenzeichen eintragen] |
| ELSTER | Steuern (Fragebogen, ESt/EÜR) | elster.de | [OFFEN: welche E-Mail?] | 🟢 aktiviert *(laut Session-0-TODO)* · 🔴 Fragebogen steuerl. Erfassung noch einreichen → `anleitung-fragebogen-steuerliche-erfassung.md` | — |
| LUCID (Verpackungsregister) | Registrierung Marke „Fokuwa" | lucid.verpackungsregister.org | [OFFEN] | 🟢 registriert | [OFFEN: LUCID-Nr. eintragen] |
| Duales System (z. B. Lizenzero) | Verpackungs-Lizenzierung | [OFFEN] | [OFFEN] | 🔴 Vertrag fehlt · Empfehlung 19.07.: Lizenzero (~39–50 €/Jahr Kleinstmengen; Reclay bei <50 kg evtl. günstiger) | — |
| Deutsche Recycling (EAR/WEEE) | Elektro-Registrierung + Batterie | deutsche-recycling.de | [OFFEN] | 🟡 Angebot angefragt, Registrierung läuft — **Launch-Gate!** | [OFFEN: Vorgangs-/WEEE-Nr.] |
| IONOS | Domains fokuwa.de/.com + Mail | ionos.de | info@fokuwa.de | 🟢 läuft · 🟢 .com→.de-Weiterleitung steht (User 19.07.) | — |
| Shopify | **Shop und Frontend** (seit 07.08.2026 — die eigene Website hat kein Hosting mehr) | admin.shopify.com/store/**w1yc0q-6q** | bnjmn.business0@gmail.com | 🟢 Store „Fokuwa" · Claude steuert per Chrome-Admin · ⚠️ **Absender-E-Mail ist noch Gmail** — Shopify verschickt deshalb sichtbar über `store+106330587473@shopifyemail.com`. Sobald fokuwa.de eingerichtet ist: auf `support@fokuwa.de` umstellen | Handle w1yc0q-6q |
| Rechtstexte | Impressum/Datenschutz/AGB/Widerruf/Versand | — | — | 🟢 **erledigt 19.07.** — User-Entscheid: **keine Kanzlei buchen**, eigene bestehende Texte wiederverwendet und auf Fokuwa angepasst. Liegen in Shopify **und** auf der Website (`web/impressum.html` usw.). Details: `legal/rechtstexte-fokuwa.md` | — |
| PayPal Business + Shopify Payments | Zahlungen | paypal.com | bnjmn.business0@gmail.com | 🟢 **aktiv** (User 19.07.) — Karten, Apple/Google Pay, Klarna, Shop Pay, PayPal; Auszahlungskonto hinterlegt | — |
| Meta Business Portfolio | Ads + Pixel | business.facebook.com | bnjmn.business0@gmail.com | 🟢 Portfolio **„Zänker Brands"** · 🟢 **Fokuwa-Pixel angelegt 19.07.** · 🔴 **Werbekonto für Fokuwa fehlt** (es gibt nur das Ordvik-Konto) · 🔴 Shopify↔Meta-Vertriebskanal nicht verbunden → **kein Purchase-Event** | Portfolio `1391439959572545` · **Pixel `1250952237031910`** |
| Google Ads / GA4 | Ads (später) + Analytics | ads.google.com | [OFFEN] | 🔴 anlegen | — |
| DSers | AliExpress-Fulfillment | dsers.com | [OFFEN] | 🔴 einrichten (P3) | — |
| ~~Klaviyo~~ | E-Mail-Marketing | — | — | ⛔ **beendet 07.08.2026** — gekündigt, Konto gelöscht. Wird nicht ersetzt. `[OFFEN: Shopify hat eine eigene E-Mail-Funktion — ob sie eingerichtet wird, ist nicht entschieden]` | — |
| ~~Netlify~~ | Hosting der eigenen Website | — | — | ⛔ **beendet 07.08.2026** — gekündigt, Konto gelöscht. Kein Deploy-Ziel mehr; **Shopify ist das Frontend** | — |
| TikTok @fokuwa | Organisch | tiktok.com | [OFFEN] | 🟢 Handle gesichert | — |
| Instagram @fokuwa | Organisch | instagram.com | [OFFEN] | 🟢 Handle gesichert | — |
| YouTube @fokuwa | Organisch | youtube.com | [OFFEN] | 🟢 Handle gesichert | — |
| Pinterest @fokuwa | Organisch | pinterest.com | [OFFEN] | 🟢 Handle gesichert | — |
| Supplier „Fulfill @ Nova" (Ryan/Jenny/Linda) | Phase-2-Fulfillment | WhatsApp-Gruppe | — | 🟡 pausiert bis Validierung, quotet aber | Preisformel: Produkt + Versand DE + 3 €/HS-Code |

## Dokumenten-Ablage
`verwaltung/dokumente/{gewerbe, finanzamt, lucid, ear, vertraege}/` — Namensschema `JJJJ-MM-TT_absender_thema.pdf`. **Regel: Jedes offizielle PDF am Tag des Eingangs ablegen.**

## 📅 Fristen-Kalender — fertig zum Importieren

**Datei: `verwaltung/fokuwa-fristen.ics`** — enthält LUCID-Mengenmeldung (15.05. jährlich), Meldung ans duale System, ESt/EÜR (31.07.), Quartals-Check § 19, Monatsroutine Buchhaltung und das Wochenreview. Erinnerungen jeweils 4 Wochen und 1 Woche vorher.

**So importierst du sie:** Datei auf dein Handy schicken (per Mail an dich selbst) und antippen — iOS und Android fragen dann, in welchen Kalender sie sollen. Am Rechner: in Google Kalender unter Einstellungen → Importieren, oder in Outlook per Doppelklick.

## Fristen (Übersicht)

| Frist | Datum | Erinnerung | Status |
|---|---|---|---|
| Fragebogen steuerliche Erfassung | VOR erstem Umsatz | sofort | 🔴 offen |
| LUCID Jahres-Mengenmeldung | **15.05. jährlich** | 4 Wo + 1 Wo vorher | ⚪ ab 2027 |
| LUCID Planmengenmeldung | bei Registrierung/jährlich | — | [OFFEN: Status klären] |
| Meldungen duales System | je Vertrag | — | ⚪ nach Vertragsschluss |
| EAR-Mengenmeldungen | [OFFEN: übernimmt Deutsche Recycling im Full-Service?] | — | ⚪ |
| ESt-Erklärung + Anlage G + EÜR (2026) | ~31.07.2027 (exakte Frist recherchieren) | 4 Wo + 1 Wo | ⚪ |
| §19-Grenzen-Check | quartalsweise | — | ⚪ ab Umsatz |
| Steuer-Rücklage (25–30 % vom Gewinn) | monatlich | — | ⚪ ab Umsatz |

## ELSTER-Benachrichtigungen
- [ ] Mein ELSTER → Einstellungen → E-Mail-Benachrichtigung bei neuen Nachrichten aktivieren.
- [ ] Dokumentieren: Bescheide ab 2027 elektronisch oder per Brief?
