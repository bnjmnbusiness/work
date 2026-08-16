# Fulfillment per CSV — der Ablauf je Bestellung

*Stand: 2026-08-03 · Gilt für jeden Supplier, der ohne Shopify-Zugang beliefert wird.*
*Entscheidung vom 03.08.2026: **kein Shopify-Zugang für den Supplier.** Austausch per Datei.*

> **Warum dieser Weg:** Bei etwa fünf Bestellungen im Monat kostet der manuelle Weg rund zehn
> Minuten — Automatisierung löst hier ein Problem, das es noch nicht gibt. Und es ist der einzige
> Weg, bei dem außer dir niemand Zugriff auf den Shop hat.
> **Die Tür bleibt offen:** Wenn das Volumen steigt, installierst du **Dianxiaomi** selbst aus dem
> Shopify App Store — die App lädt Sendungsnummern mit einem Klick zurück in den Shop. Dann
> braucht der Supplier weiterhin **kein** Benutzerkonto, sondern verbindet nur sein ERP.

---

## Der Ablauf, fünf Schritte

### 1. Bestellung exportieren
Shopify → **Bestellungen** → die neue Bestellung auswählen → **Exportieren** → *Ausgewählte
Bestellungen* → **CSV für Excel** → Export.

### 2. Spalten reduzieren — das ist der wichtige Schritt
Shopifys Export enthält **deutlich mehr, als der Supplier bekommen darf**: E-Mail-Adresse,
Bestellwert, Zahlungsart, Rabattcodes, teils die IP-Adresse.

**Behalten:**

| Spalte | Warum |
|---|---|
| `Name` (Bestellnummer, z. B. #1001) | Zuordnung |
| `Shipping Name` | Empfänger |
| `Shipping Street`, `Shipping Zip`, `Shipping City`, `Shipping Country` | Zustellung |
| `Lineitem sku`, `Lineitem quantity` | was gepackt wird |
| `Shipping Phone` | ⚠️ **nur wenn der Zusteller sie verlangt** |

**Löschen — ausnahmslos:**
`Email` · `Financial Status` · `Total` · `Subtotal` · `Discount Code` · `Payment Method` ·
`Billing …` (die Rechnungsadresse braucht er nicht) · `Notes` · alles Übrige.

⛔ **Niemals mitsenden: E-Mail-Adresse, Bestellwert, Zahlungsdaten.** Art. 5 Abs. 1 lit. c DSGVO —
was nicht übermittelt wird, muss auch nicht abgesichert werden. Und der Supplier rechnet ohnehin
**seine** Preise ab, nicht deine Verkaufspreise; der Bestellwert geht ihn nichts an.

### 3. Datei senden
Über den bestehenden WhatsApp-Kanal. Er rechnet daraus seine Tagesrechnung.

### 4. Sendungsnummer eintragen — der Schritt, der vergessen wird
Er schickt die Tracking-Nummer zurück.
Shopify → Bestellung → **Ausführen** → Sendungsnummer + Versanddienst eintragen → speichern.

🔑 **Erst dieser Schritt löst die Versandbestätigung an den Kunden aus.** Ohne ihn wartet der Kunde
ohne Nachricht — und fragt nach. Das ist die eine Handlung, die den ganzen manuellen Weg trägt.

### 5. Beleg ablegen
Seine Rechnung nach `00_FIRMA\20_Finanzen\2026\` mit Dateinamen nach dem Muster
`JJJJ-MM-TT_supplier_<marke>_<betrag>EUR.pdf`.

---

## ⛔ Voraussetzung, die vor der ersten Datei stehen muss

**Der AV-Vertrag muss unterschrieben sein.** Eine CSV mit Namen und Adressen zu verschicken ist
rechtlich exakt dasselbe wie Zugriff zu geben — Auftragsverarbeitung nach Art. 28 DSGVO plus
Drittlandtransfer nach Art. 44 ff. Der Übertragungsweg ändert an der Pflicht nichts.
📄 `[OFFEN: Die Vorlage lag unter 10_Recht\20_av-vertrag-supplier.md und ist nicht mehr da —
neu anlegen, bevor die erste Kundenadresse das Haus verlässt.]`

## Wann auf Automatisierung wechseln

**Faustregel: ab etwa 20 Bestellungen im Monat.** Dann kostet der manuelle Weg mehr als eine
Stunde und die Fehlerquote beim Eintragen der Sendungsnummern steigt.

Dann: **Dianxiaomi selbst installieren** (offizieller Shopify App Store, kostenlos), Supplier
verbindet sein ERP-Konto.
⚠️ **Damit kommt ein zweiter Auftragsverarbeiter ins Spiel** — die ERP-Plattform selbst. Der muss
dann ebenfalls vertraglich abgedeckt sein. Das ist der eigentliche Grund, warum es sich erst ab
echtem Volumen lohnt, nicht die Einrichtungszeit.

⛔ **Was in keinem Fall nötig ist: ein Gastzugang mit App-Rechten.** Der Supplier hat am
03.08.2026 behauptet, für die Verbindung müssten „alle Berechtigungen" an sein und ließen sich
danach reduzieren. **Das stimmt nicht** — und Reduzieren macht ohnehin nichts rückgängig:
installierte Apps behalten ihren API-Zugriff, erzeugte Tokens ihre Scopes, exportierte
Kundenlisten sind aus dem Haus. Einzelheiten im Skill `shopify-handgriffe`.
