# ORDVIK — Flanken schließen (Schritt 3, Klick-Anleitung)
*Stand 04.08.2026 · Ich habe vorbereitet, du klickst. Nichts davon schließt ein Abo ab oder löst eine Zahlung aus — außer wo ausdrücklich markiert.*

---

## 1 · DSers deinstallieren (beide Shops prüfen)

1. Shopify Admin → **Einstellungen → Apps und Vertriebskanäle**.
2. Falls DSers gelistet: vor dem Entfernen prüfen — keine offenen/unerfüllten Bestellungen in DSers (gibt es bei 0 Bestellungen nicht), AliExpress-Verknüpfung in DSers trennen.
3. **Deinstallieren** → App-Zugriff wird damit widerrufen.
4. Danach: **Produkte** öffnen — die fünf ORDVIK-Produkte müssen unverändert da sein (Importe bleiben in Shopify, nur die Sync-Funktion fällt weg — die bricht ohnehin, weil der Lieferant nicht mehr über DSers läuft).
5. Zweiten Shop (KELNORA) genauso prüfen.

## 2 · 2FA überall (20 Minuten, einmalig)

| Konto | Wo |
|---|---|
| Shopify Shop 1 + 2 | Profil oben rechts → **Konto verwalten → Sicherheit → Zwei-Schritt-Authentifizierung** |
| E-Mail-Konto (privat/geschäftlich) | Kontoeinstellungen → Sicherheit |
| GitHub | Settings → Password and authentication → 2FA |
| Netlify | User settings → Security → 2FA |
| Meta Business | Business-Einstellungen → Sicherheitscenter |
| TikTok | Einstellungen → Sicherheit |
| Klaviyo | Account → Sicherheit |
| Domain-Registrar ordvik.de | **[OFFEN: wer ist der Registrar? Dort ebenfalls 2FA]** |

Regeln: Authenticator-App (TOTP), **keine SMS**. Backup-Codes ausdrucken → physischer Tresor/Ordner, **nicht** in den Obsidian-Vault.

## 3 · Shop-Namen korrigieren

„My Store 4 - entity" steht so in deinen Unterlagen — das ist der interne Shopify-Name.
1. **Einstellungen → Allgemein → Shop-Details → Name:** `ORDVIK` (Shop 2: `KELNORA`, falls dort ebenfalls ein Standardname steht).
2. Die `ordvik-store.myshopify.com`-URL bleibt — die sieht kaum ein Kunde; Kasse auf eigener (Sub-)Domain kommt mit dem Umbau, kein Handlungsbedarf heute.

## 4 · support@ordvik.de einrichten

**Entscheidung (von mir getroffen, kannst du ändern): Zoho Mail Forever Free — 0 €.**
- 5 Nutzer, 5 GB je Nutzer, eine eigene Domain, Webmail + Mobile Apps [^1^][^2^]
- Einschränkungen: kein IMAP/POP (nur Zoho-Oberfläche/App), keine Weiterleitung, keine Aliase [^2^]
- **Upgrade-Auslöser:** sobald du Mails in einem anderen Client willst → mailbox.org Standard (Business: 4 € netto/Monat ab 01.09.2026, 20 GB) [^3^] oder Google Workspace Starter (~6,80–8,10 €/Monat) [^4^]. Vorher nichts zahlen.

**Setup (~30 Minuten):**
1. zoho.com/mail → Forever Free → Domain `ordvik.de` angeben.
2. Domain verifizieren: TXT-Record beim Registrar setzen (Zoho zeigt den Wert).
3. MX-Records setzen (Zoho zeigt: `mx.zoho.eu` etc.), SPF (`v=spf1 include:zoho.eu ~all`), DKIM (Selector in Zoho erzeugen → TXT setzen).
4. Postfach `support@ordvik.de` anlegen, 2FA aktivieren, Testmail hin und zurück.

**DMARC (Pflicht seit Google/Yahoo Feb 2024 für Versender, gehört dazu):**
- TXT-Record auf `_dmarc.ordvik.de`: `v=DMARC1; p=none; rua=mailto:support@ordvik.de`
- `p=none` = Beobachtungsphase. Nach ~4 Wochen sauberen Reports auf `p=quarantine` erhöhen.
- **Klaviyo:** Einstellungen → Domains → Branded Sending Domain für ordvik.de einrichten (Klaviyo gibt dir NS-/CNAME-Records). Erst dann Kampagnen-Mails verschicken.

## 5 · Retoureweg (festgelegt)

**Entscheidung:** Retouren gehen an deine Impressumsadresse in Berlin — die ist als Einzelunternehmer ohnehin öffentlich, ein separater Retourenservice kostet nur Geld. **Niemals Retouren nach China** (Porto frisst Wareneinsatz, Zollchaos).
1. **Widerrufsbelehrung** ergänzen/anpassen: Rücksendeadresse + Satz „Sie tragen die unmittelbaren Kosten der Rücksendung der Waren." (Dann trägt der Kunde das Rücksendeporto — ohne den Satz zahlst du.)
2. **Ablauf bei eingehender Retoure:** Zustand prüfen (unbenutzt? vollständig?) → Erstattung binnen 14 Tagen ab Widerruf auf denselben Zahlungsweg (Shopify Admin → Bestellung → Erstatten) → Ware: einwandfrei = wieder einlagern; defekt = Lieferanten-Reklamation mit Foto.
3. Retourenquote notieren (ab dem Tag, an dem es Retouren gibt) — frühes Qualitätssignal.

## 6 · Rechnungsweg (festgelegt)

**Entscheidung:** Shopify Order Printer (kostenlos) reicht in der Kleinunternehmer-Phase.
1. Order Printer öffnen → Vorlage „Rechnung" anpassen: Pflichtangaben — dein vollständiger Name + Anschrift, Kundenname/-anschrift, Rechnungsdatum, **fortlaufende Rechnungsnummer**, Menge/Bezeichnung/Preis je Position, Gesamtpreis.
2. Rechnungsnummer im Liquid-Template: `RG-{{ order.created_at | date: "%Y" }}-{{ order.name | remove: "#" }}`
3. **Pflichtsatz einfügen:** „Kein Ausweis von Umsatzsteuer, da Kleinunternehmer gemäß § 19 UStG."
4. Haken im Kalender: **ab Regelbesteuerung** (Plan: erste UVA 10.10.2026) Vorlage mit USt-Ausweis tauschen — sonst sind die Rechnungen falsch.

## 7 · Produkthaftpflicht — vor dem ersten Verkauf Pflicht

**Deine Rechtslage:** Du importierst aus einem Nicht-EU-Land → produkthaftungsrechtlich giltst du **wie ein Hersteller** (§ 4 Abs. 2 ProdHaftG). Genau deshalb schließen viele Standard-Tarife dich aus — das ist der Punkt, an dem du nicht raten darfst.

**Kriterien für Angebote:**
- Fernost-Import / Dropshipping **ausdrücklich eingeschlossen** (schriftlich, nicht mündlich)
- Deckungssumme ≥ 3 Mio € pauschal für Personen-/Sachschäden
- Kein Ausschluss für Taschen/Reisezubehör/Textilien
- Geltungsbereich EU (Verkauf nur EU)
- Selbstbeteiligung ≤ 500 €
- Produktliste (5 Artikel) offengelegt und im Vertrag benannt

**Preise/Anbieter:** [OFFEN: Schnellsuche ergab 0 belastbare Treffer — Angebote bei 2–3 gewerblichen Spezialmaklern einholen (z. B. über einen Versicherungsmakler für E-Commerce). Kein Abschluss ohne schriftliche Bestätigung des Fernost-Imports.]

## 8 · AV + SCC mit dem Lieferanten

Vorlagen liegen fertig in der Datei **„Ordvik — AV und SCC Lieferant (Vorlagen).md"**.
1. Platzhalter ausfüllen (deine Firmierung, Lieferanten-Firmierung).
2. EN-Version + SCC-Anhang an den Lieferanten, Rücklauf abwarten.
3. Gegenzeichnung, Ablage im Vault (nicht öffentlich).
4. Kein Versand von Kundendaten an den Lieferanten, bevor das nicht unterschrieben ist — die erste echte Bestellung ohne AV/SCC wäre ein DSGVO-Problem (Drittland, China).

---

[^1^]: Zoho Mail Pricing — zoho.com/mail/zohomail-pricing.html (Forever Free Plan: 5 Nutzer, 5 GB, keine IMAP/POP)
[^2^]: „Is Zoho Email Still Free in 2026?" — codroiditlabs.com, 14.03.2026
[^3^]: heise online: „mailbox.org increases prices – and doubles storage", 17.07.2026 (Business Standard 4 € netto ab 01.09.2026)
[^4^]: emailtooltester.com/de/blog/google-workspace-preise (Business Starter 6,80–8,10 €/Monat)
