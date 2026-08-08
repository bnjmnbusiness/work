# Rechts-Checkliste — Fokuwa (Launch-Gates)

*Stand: 19.07.2026 · Quelle: BRIEFING Teil 11 · Diese Gates sind nicht verhandelbar. Ads gehen erst an, wenn Gate 1 UND Gate 2 grün sind.*

## Gate 1 — vor Ads

| Punkt | Status | Notiz |
|---|---|---|
| LUCID-Registrierung (Marke „Fokuwa") | 🟢 erledigt | Nr. in `verwaltung/cockpit.md` eintragen [OFFEN] |
| Lizenzvertrag duales System | 🔴 offen | Empfehlung (19.07., recherchiert): **Lizenzero** ~39–50 €/Jahr bei Kleinstmengen (Reclay bei <50 kg evtl. günstiger) — Abschluss = Mensch, ~15 Min online |
| Rechtstexte eingebunden | 🟢 **erledigt 19.07.** | **User-Entscheid: eigene bestehende Texte wiederverwenden** (Master `_Doku/shopify-richtlinien-texte.md`, wie bei Ordvik) statt IT-Recht Kanzlei zu kaufen. Auf Fokuwa angepasst (support@fokuwa.de, 8–14 Tage, §19) und **in Shopify eingefügt + verifiziert**: Impressum, Kontakt, Widerruf, AGB, Versand. Details: `legal/rechtstexte-fokuwa.md`. ⚠️ Abweichung vom BRIEFING-Gate-1 („vom Profi") — bewusste, dokumentierte User-Entscheidung |
| **Datenschutz mit Tracking-Tools** | 🔴 **erneut offen seit 07.08.2026** | Eigene deutsche Erklärung erstellt und am 19.07. in Shopify eingesetzt (Automatik AUS — Shopifys Auto-Version war englisch und ohne Pixel). Nennt Meta-Pixel + CAPI, TikTok-Pixel, GA4, Consent Mode v2, Drittlandtransfer China/DSers. Datei: `legal/datenschutzerklaerung-fokuwa.md`. **Der Klaviyo-Abschnitt ist am 07.08.2026 gestrichen worden (Konto gelöscht) — die Fassung in Shopify nennt ihn noch und ist damit unrichtig. Neu einsetzen, dann wieder grün.** |
| Consent-Banner | 🟢 **erledigt 19.07.** | Eigene Lösung in `web/consent.js`, auf allen 12 Seiten eingebunden. **Im Browser gegengeprüft:** ohne Einwilligung ist `fbq` undefined, es existiert kein Facebook-Skript und keine `fokuwaTrack`-Funktion — nachweislich trackingfrei. Nach „Einverstanden" lädt der Pixel mit der korrekten Kennung. Keine Cookie-App, keine Fremdsoftware, kein zusätzlicher Drittanbieter |
| **Widerruf der Einwilligung** | 🟢 **erledigt 19.07.** | ⚠️ **Das fehlte vorher komplett** — einmal „Einverstanden" war endgültig, obwohl die Datenschutzerklärung Widerruf zusagte. Verstoß gegen Art. 7 Abs. 3 DSGVO (Widerruf muss so einfach sein wie die Einwilligung). Jetzt: Link **„Cookie-Einstellungen"** in der Fußzeile jeder Seite, öffnet das Banner erneut. Bei Widerruf werden die Meta-Cookies `_fbp`/`_fbc` gelöscht und die Seite neu geladen — der Pixel lässt sich im laufenden Dokument nicht sauber entladen |
| Meta-Pixel angelegt | 🟢 **erledigt 19.07.** | Datensatz „Fokuwa", **ID `1250952237031910`**, im Events Manager des Portfolios „Zänker Brands" (1391439959572545). Bewusst **kein Werbekonto verknüpft** — es existiert nur das Ordvik-Konto, und Fokuwa-Daten gehören nicht dorthin |
| Consent Mode v2 | ⚪ offen | Erst relevant, wenn Google-Dienste dazukommen (GA4/Ads). Aktuell läuft kein Google-Dienst auf der Seite |

## Gate 2 — Elektro (= Launch-Termin!)

| Punkt | Status | Notiz |
|---|---|---|
| WEEE-Nr. bestätigt (Deutsche Recycling) | 🟡 läuft | Angebot angefragt, **noch keine E-Mail erhalten (Stand 19.07.)** → nach ~1 Woche Funkstille: nachhaken (Claude formuliert die Mail in P1) |
| Batterie-Registrierung (BattG) | 🟡 läuft mit | für Würfel-Timer + Boxen mit Batterie |
| Lieferumfang je Produkt (Batterie ja/nein) | 🟡 fast geklärt | **`legal/produkt-doku/lieferumfang-batterien.md`** · **FW-LB01 ohne Batterie → BattG entfällt** · **FW-PT01 fest eingebauter Akku, USB-C → BattG greift** (User-Bestätigung 19.07.; **an Deutsche Recycling nachmelden**, die Anfrage ging von Wechselbatterien aus) · **FW-EP01 laut Datenblatt keine Elektronik** — ⚠️ aber die Lieferantenbilder zeigen Lochgitter und Metallplatte, siehe `_Doku/bild-audit.md`; falls doch Elektronik, wird das Produkt WEEE-pflichtig · ⚠️ **FW-LB02 noch offen** |
| NFC-Karten ElektroG-Einstufung | 🔴 anfragen | verbindlich klären lassen; erst danach verkaufsfähig |
| **GPSR-Angaben auf der Website** | 🟢 **erledigt 19.07.** | Block „Produktsicherheit" auf allen 4 Produktseiten: Verantwortlicher in der EU (B. N. Zänker, Berliner Anschrift, support@fokuwa.de), Produkt + Modellcode + Material, Warnhinweise. Produktspezifisch: **Timer-Boxen** — niemals Personen oder Tiere einschließen, keine Notentriegelung, nichts einschließen was kurzfristig gebraucht wird (Medikamente/Schlüssel/Ausweise); **Ohrstöpsel** — Kleinteile/Erstickungsgefahr + ausdrückliche Abgrenzung „kein geprüfter Gehörschutz nach PSA-VO (EU) 2016/425"; **Würfel** — kein Spielzeug, nicht öffnen/verbrennen, keine Sicherheitseinrichtung. Wo Angaben fehlen (Material Ohrstöpsel + kleine Box, Batterien bei Würfel + kleiner Box) steht das ehrlich als „noch offen" statt einer Erfindung — **beim Lieferanten nachfragen und dann ersetzen** |

## Registrierungs-Scope Deutsche Recycling (einmal vollständig statt nachregistrieren)

**Pflicht-Set (ohne Diskussion):** 1. Zeitgesteuerte Aufbewahrungs-/Lockboxen (batteriebetrieben, mit/ohne Display) · 2. Digitale Timer & LED-Würfel-Timer (Batterie/Akku) · 3. Wecker/Lichtwecker & White-Noise-Geräte

**Wunsch-Set (Preisfrage im Angebot):** 4. Leuchtmittel/kleine Leuchten/Nachtlichter/Lightbars · 5. USB-Ladegeräte & Ladestationen · 6. Akku-Massagegeräte · 7. Luftbefeuchter & kleine Haushalts-Elektro · 8. Matratzen-/Handstaubsauger · 9. Messgeräte (z. B. CO₂-Monitor) · 10. E-Ink-Schreibtablets & LCD-Schreibtafeln

- [ ] **Beauftragungs-Mail an Deutsche Recycling formulieren** (Pflicht-Set fix, Wunsch-Set als Preisfrage) — Claude, P1
- [ ] NFC-Einstufungsanfrage in dieselbe Mail aufnehmen

## Dauerregeln (jede Copy, jede Ad — auch in den Skills verankert)
- Keine Heilversprechen/ADHS-Claims („mehr Fokus, weniger Ablenkung" ist die Grenze)
- Ohrstöpsel NIE als Gehörschutz, keine dB-/SNR-Angaben
- Streichpreise nur Omnibus-konform · keine Fake-Reviews/-Verknappung/-Countdowns
- Lieferzeit ehrlich 8–14 Werktage auf PDP + Checkout (einheitlich seit 19.07.)
- Kleinunternehmer-/IOSS-Fragen → Steuerberater-Flag, nie selbst entscheiden

## Steuer-Status
- 🟢 ELSTER-Konto aktiviert
- 🔴 **Fragebogen zur steuerlichen Erfassung: VOR erstem Umsatz einreichen** — Klick-Anleitung: `verwaltung/anleitung-fragebogen-steuerliche-erfassung.md` *(Status „offen" laut Session-0-TODO — falls inzwischen eingereicht, bitte melden)*
- ⚪ USt-/§19-Bestätigung durch Steuerberater [OFFEN: Steuerberater vorhanden?]
