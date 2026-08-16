# ordvik.de von IONOS auf Shopify zeigen lassen

Stand 24.09.2026. Die Domain bleibt bei IONOS, nur drei Einträge zeigen danach auf Shopify. Die
Mail bei IONOS läuft weiter, solange die **MX-Einträge unangetastet** bleiben.

Werte laut Shopify-Hilfe, gelesen am 24.09.2026
([help.shopify.com](https://help.shopify.com/de/manual/domains/add-a-domain/connecting-domains/connect-domain-manual)):

| Typ | Name | Wert |
|---|---|---|
| **A** | `@` | `23.227.38.65` |
| **AAAA** | `@` | `2620:0127:f00f:5::` |
| **CNAME** | `www` | `shops.myshopify.com` |

⚠️ Erst **nach** dem Veröffentlichen des Themes und dem Entfernen des Passwortschutzes ist die
Domain für Kunden sinnvoll. Verbinden kann man sie vorher schon.

## Teil 1: Shopify, 2 Minuten

1. Shopify-Admin → **Einstellungen** → **Domains**
2. **Bestehende Domain verbinden**
3. `ordvik.de` eingeben, ohne `www` → **Weiter**
4. Shopify zeigt die Einträge oben. Das Fenster offen lassen.

## Teil 2: IONOS, 10 Minuten

1. IONOS-Kundenbereich anmelden → **Domains & SSL**
2. Bei `ordvik.de` auf das **Zahnrad** → **DNS**
3. **A-Eintrag für `@`:** den vorhandenen Eintrag bearbeiten, Wert auf `23.227.38.65`.
   Falls IONOS fragt, ob die Domain künftig „extern" genutzt wird: bestätigen.
4. **AAAA-Eintrag für `@`:** den vorhandenen bearbeiten, Wert `2620:0127:f00f:5::`. Gibt es
   keinen, **Record hinzufügen** → AAAA.
5. **`www`:** Steht dort ein A- oder AAAA-Eintrag für `www`, diesen **löschen**, sonst lässt sich
   kein CNAME anlegen. Dann **Record hinzufügen** → **CNAME**, Hostname `www`, Zeigt auf
   `shops.myshopify.com`.
6. ⛔ **Nicht anfassen:** alle **MX**-Einträge (`mx00.ionos.de`, `mx01.ionos.de`) und
   TXT-Einträge mit `v=spf1`. Das ist die Mail.
7. **Speichern.** IONOS meldet, dass die Änderung bis zu einer Stunde dauern kann.

## Teil 3: zurück zu Shopify

1. Im offenen Fenster **Verbindung überprüfen**. Klappt es nicht sofort: bis zu 48 Stunden
   warten, dann erneut.
2. Wenn verbunden: **Einstellungen** → **Domains** → bei `ordvik.de` die drei Punkte →
   **Als primäre Domain festlegen**.
3. Das SSL-Zertifikat stellt Shopify selbst aus. Unter **Domains** steht danach „SSL aktiv".

## Teil 4, empfohlen: Absender-Mail absichern

Damit Bestellmails von `@ordvik.de` nicht im Spam landen:

1. Shopify → **Einstellungen** → **Benachrichtigungen** → **Absender-E-Mail**
2. Adresse eintragen (Firmenmuster: `support@ordvik.de` kundenseitig)
3. Shopify zeigt **CNAME-Einträge zur Authentifizierung**. Jeden davon bei IONOS unter **DNS** →
   **Record hinzufügen** → **CNAME** eintragen, Name und Wert genau wie angezeigt.
4. In Shopify **Überprüfen**.

## Prüfen

- [ ] `https://ordvik.de` zeigt den Shop
- [ ] `https://www.ordvik.de` leitet auf `https://ordvik.de`
- [ ] eine Testmail an `support@ordvik.de` kommt bei IONOS an
- [ ] Bestellbestätigung eines Testkaufs kommt nicht im Spam an
