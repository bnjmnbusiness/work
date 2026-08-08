# TODO — Sipra

*Stand: 2026-07-31 · Nur Zukunft. Erledigtes wird gelöscht, nicht abgehakt.*

> **31.07.: Website komplett auf das Ordvik-Muster umgebaut** (1:1, Inhaber-Auftrag).
> Details im LOG. Live ist noch der ALTE violette Stand → Deploy ist jetzt Punkt 1.
*`[USER]` = Sicherheitsgrenze, macht nur der Inhaber. `[CLAUDE]` = mache ich.*

---

## ✅ Live-Stand (26.07. verifiziert, nicht geraten)

**Der Shop verkauft.** `sipra.shop` liegt auf Netlify und antwortet mit 200. Der
Shopify-Checkout ist offen: deutsch, Kreditkarte + PayPal + Klarna aktiv, kein
Passwortschutz. Damit sind erledigt und aus dieser Liste gelöscht: Domain, Netlify-Site,
Geschäftsadresse, Plan, Zahlungen, Passwortschutz, canonical/og:url, myshopify-Verlinkung
(nirgends verlinkt außer Cart-Links — geprüft).

**Gelöscht wurden auch alle Shopify-Theme-Aufgaben** (Hero-Bild, Footer entenglischen,
image_ratio, Bilder normalisieren, Theme veröffentlichen, custom-liquid prüfen,
Passwortseite entenglischen): Seit dem Kurswechsel vom 23.07. ist Shopify nur noch Kasse —
kein Kunde sieht das Theme mehr. Wer eine davon wiederfinden will: Git-Historie bzw.
Stand dieser Datei vom 25.07.

---

## 🔴 JETZT — kleine Handgriffe, die den Verkauf direkt betreffen

| | Aufgabe | Wer |
|---|---|---|
| ☐ | 🔴 **Neu deployen — der Ordvik-Umbau vom 31.07. ist nur lokal.** Freigegebener Ordner liegt bereit: `C:\Users\Burpe\AppData\Local\Temp\deploy-Sipra` (64 Dateien). Live ist bis dahin noch die alte violette Seite | `[USER]` |
| ☐ | 🔴 **Nach dem Deploy: Live-Testkauf.** Warenkorb mit 2 verschiedenen Produkten (davon 1× Riffelglas Gewellt) → „Zur Kasse" → prüfen: beide Positionen da, Mengenrabatt korrekt, Variante stimmt. Die Kette (/cart/clear → /cart/add → /checkout) ist das bei Ordvik erprobte Muster, aber für Sipra noch nicht live geklickt | `[USER]` |
| ☐ | **Klaviyo-Konto für Sipra anlegen** → Liste + Double-Opt-In, Rabattcode WILLKOMMEN5 in Shopify, dann Schlüssel in `newsletter.js` eintragen (Anleitung steht im Dateikopf). Bis dahin blendet sich das Newsletter-Band selbst aus — die Seite verspricht nichts, was es nicht gibt. Danach `datenschutz.html` um einen Klaviyo-Abschnitt ergänzen | `[USER]`/`[CLAUDE]` |
| ☐ | **Cloudflare Web Analytics für sipra.shop anlegen** (cookiefrei) → Beacon-Token in alle Seiten (Kommentar am Ende von index.html zeigt die Stelle). Ordviks Token darf nicht mitbenutzt werden | `[USER]` |
| ☐ | **Checkout-Button prüfen/umbenennen:** Live heißt er „**Bestellung abschließen**" (26.07. im echten Checkout gesehen). Die eigene Rechtsrecherche verlangt „Zahlungspflichtig bestellen"/„Kaufen" (BGH I ZR 159/24: falscher Button = kein Vertrag). Ändern: Shopify Admin → Einstellungen → Checkout → Sprache/Übersetzungen | `[USER]` |
| ☐ | **TikTok-Pixel anlegen** und ID in `consent.js` eintragen (`var TIKTOK='TIKTOK_PLATZHALTER'`, Zeile 11) — ohne ihn misst die erste Anzeige nichts. Danach neu deployen | `[USER]` |
| ☐ | **Rechtstexte freigeben** (Impressum, AGB, Widerruf gegenlesen) — Freigabe ist Inhaber-Sache | `[USER]` |
| ☐ | **W-IdNr. beim BZSt prüfen** → falls zugeteilt, ins Impressum (wahrscheinlichster Abmahnpunkt 2026) | `[USER]` |
| ☐ | Marke beim dualen System mitmelden (LUCID läuft firmenweit, Sipra als Marke ergänzen) | `[USER]` |
| ☐ | GPSR-Kennzeichnung am **physischen Produkt** klären (Name/Anschrift/Charge) — Muster aus Fokuwa | `[USER]` |
| ☐ | Shopify-Datenschutz-Automatik prüfen: **kein OS-Plattform-Link** (seit 20.07.2025 tot) | `[CLAUDE]` |

## 🖼 Bilder & Inhalt

| | Aufgabe | Wer |
|---|---|---|
| ☐ | 🔴 **Auf der Halm-Seite ist genau EIN echtes Produktfoto** (die anderen zwei: Maßzeichnung + KI-Bild). Lieferantenfotos scheiden aus — fast alle tragen das fremde Wasserzeichen `cn15303 27617zwce` (im Thumbnail unsichtbar, in 800 px deutlich). **Nur eigene Fotos lösen das.** Sobald das Muster da ist: weißer Grund + im Getränk | `[USER]` |
| ☐ | **Mehr Bilder für Matcha-Set** — hat nur 2. Beim Lieferanten nachsehen (Wasserzeichen-Falle beachten!) oder freistellen | `[CLAUDE]` |
| ☐ | **Entscheiden: `og:image` der Halm-Seite.** Steht auf der Maßzeichnung (= Titelbild, deine Entscheidung vom 26.07.). Beim Teilen in WhatsApp/IG/TikTok wäre das Eiskaffee-Bild stärker. Einzeiler in `trinkhalme.html` | `[USER]` |
| ☐ | **KI-Kennzeichnung ab 02.08.2026** (Art. 50 KI-VO) im Blick: `img/halme-eiskaffee.jpg` (auch Hero der Startseite) ist KI-erzeugt. Im Impressum unter „Bildnachweise" steht es bereits; bei Verwendung in ADS kennzeichnen + Plattform-Schalter setzen | `[USER]` |
| ☐ | **Checkout-Branding auf Sipra-Lila `#5B2EE6`** (Einstellungen → Checkout → Anpassen) — der Shop läuft seit 31.07. im Ordvik-Layout mit Lila-Palette, der Checkout ist noch im alten Warmton | `[USER]` |
| ☐ | Social-Links im Footer nachtragen, sobald das TikTok-/IG-Handle existiert | `[CLAUDE]` |

## 🧹 Aufräumen

| | Aufgabe | Wer |
|---|---|---|
| ☐ | **Ordner-Dublette:** `Desktop\Arbeit - Kopie\` ist eine vollständige Kopie des aktiven `Desktop\work\Arbeit\` (identische Zeitstempel). Löschen oder eindeutig als Backup benennen — sonst arbeitet irgendwann jemand in der falschen | `[USER]` |
| ☐ | `44_domain-handles.md` + „Zurückgestellt"-Begründungen an die Realität anpassen: `sipra.shop` ist gekauft und live, `getsipra.de`-Empfehlung ist überholt | `[CLAUDE]` |

## 📣 Social & Handles — verfällt, wenn man wartet

| | Aufgabe | Wer |
|---|---|---|
| ☐ | **`@sipra` auf Instagram sichern** — verifiziert FREI (23.07.), auf TikTok vergeben. Kostet nichts, ist weg sobald es jemand nimmt | `[USER]` |
| ☐ | TikTok-Handle-Entscheidung (nur alle 30 Tage änderbar) → Konto anlegen, Bio + Link — `44_domain-handles.md` | `[USER]` |
| ☐ | Judge.me installieren (Gratis-Tarif), Anfrage **4 Tage nach Zustellung**, Echtheitshinweis an — `46_bewertungen-newsletter.md` | `[USER]` |

## 🚦 GATE 2 — bevor der erste Werbe-Euro fließt

| | Aufgabe | Wer |
|---|---|---|
| ☐ | **Muster bestellen** (5er-Variante) — ohne Muster kein Videomaterial | `[USER]` |
| ☐ | Lieferantenanfrage Material + Lebensmittelkontakt-Zertifikat + Durchmesser | `[USER]` |
| ☐ | Am Muster nachmessen: Innen-/Außendurchmesser, Gewicht → `20_produkte.md` | `[CLAUDE]` |
| ☐ | Testbestellung über DSers durchspielen — **Choice-Artikel, Auto-Order kann scheitern** | `[USER]` |
| ☐ | Eigener Testkauf im Shop: Variante, Preis, Versand, Bestätigungsmail mit AGB-PDF, **Button-Text** | `[USER]` |
| ☐ | **Reverse-Charge § 13b klären, BEVOR das erste KI-Abo läuft** — Auslands-Abos lösen bei Kleinunternehmern eigene USt-Schuld aus. Steuerberatung fragen | `[USER]` |
| ☐ | Bildsprache-Verbote in jedes Videoskript übernehmen: kein Fallen/Aufprall, keine Spülmaschine, kein heißes Getränk, keine erfundenen Siegel — `45_ki-videotools.md` §5.4 | `[CLAUDE]` |
| ☐ | Kooperationsvereinbarung **anwaltlich prüfen lassen** — vor dem ersten Creator | `[USER]` |
| ☐ | Tracking-Tabelle + Gutschrift-Vorlage anlegen — `43_influencer-vertrag.md` §4 | `[CLAUDE]` |
| ☐ | Ersatz-Halme Stanley-kompatibel als eigenes Produkt anlegen (`1005008519337152`) — erst wenn das Kernprodukt zieht | `[CLAUDE]` |

## 🚦 GATE 3 — laufender Betrieb

| | Aufgabe | Wer |
|---|---|---|
| ☐ | 10 TikTok-Videos nach `40_marketing.md` §4 drehen und veröffentlichen | `[USER]` |
| ☐ | Nach 7 Tagen auswerten: Watch-Through, Speicherungen → Gewinner bestimmen | `[CLAUDE]` |
| ☐ | Spark Ad auf den Gewinner, 20 €/Tag | `[USER]` |
| ☐ | Bestand im Blick: Milchaufschäumer ~19 Stück, 5PCS-Halme 12 Stück beim Lieferanten (Stand 25.07.) — bei 0 ist das Produkt still unverkäuflich | `[USER]` |
| ☐ | Umsatz in `..\..\00_FIRMA\20_Finanzen\2026\00_JAHRESUEBERSICHT.md` eintragen (§19-Grenze!) | `[CLAUDE]` |
| ☐ | Rechnungs-Präfix für Sipra vergeben | `[CLAUDE]` |
| ☐ | Mit Tom Tom klären: +3 € je Sendung oder je Position? Schon in der DE-Spalte? | `[USER]` |

## Zurückgestellt — bewusst nicht jetzt

| Was | Warum |
|---|---|
| Meta-Ads | Deckungsbeitrag trägt den Kaltstart-CPA nicht. Erst nach organischem Beweis |
| Eigenes Logo | Ein schlechtes Logo schadet mehr als keines. Wortmarke reicht |
| Newsletter / Klaviyo | Erst ab regelmäßigen Bestellungen sinnvoll |
| Sortimentsausbau | Erst wenn ein Produkt zieht |
| 1688/Alibaba-Wechsel | Erst ab ~20 Bestellungen/Tag (siehe `20_produkte.md`) |
| Kling AI testen | Gratis-Tarif ist nicht-kommerziell — nichts davon veröffentlichen |

## Entschieden

**30 cm bleibt.** Die Halme sind mit der Schere kürzbar (Lieferantenbild `halm-05.jpg`) —
die lange Variante deckt hohe Becher UND normale Gläser ab. Ersatzlieferanten in `20_produkte.md`.

**Titelbild Halm-Seite = Maßzeichnung.** Inhaber-Entscheidung vom 26.07., nicht umkehren.
