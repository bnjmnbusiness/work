# SHOP-SETUP — Kelnora

*Stand: 2026-07-23 · Was im Shopify-Backend eingestellt ist. Store-Handle und IDs stehen in `00_FAKTEN.md`.*

> Keiner der Punkte unten ist am Live-System nachgeprüft. Alles stammt aus der
> Projektdokumentation. Vor Livegang einmal im Admin durchgehen.

---

## Plan und Status

| Feld | Wert |
|---|---|
| Plan | **Basic** — regulär ~36,00 €/Monat |
| Aktionspreis | 1,00 €/Monat bis **2026-10-14** |
| Zahlungen | 🔴 Shopify Payments „Setup abschließen" · PayPal „Setup unvollständig" |
| Passwortschutz | 🔴 an, Store steht auf „Opening soon" |

⚠️ **Ab 2026-10-15 kostet dieser Store das 36-Fache.** Die Frist steht in
`..\..\00_FIRMA\02_FRISTEN.md`. Wenn bis dahin kein Umsatz läuft, ist die ehrliche Frage nicht
„welcher Plan", sondern ob der Store weiterlaufen soll.

## Versand

| Zone | Methode | Preis | Laufzeit |
|---|---|---|---|
| Deutschland | Kostenloser Versand | 0,00 € | 10–15 Werktage |

Bewusst **nur Deutschland**. EU- und International-Zone wurden am 2026-07-14 gelöscht. Grund:
EU-weiter Versand zieht OSS-Pflichten ab 10.000 € sowie GPSR- und Verpackungspflichten je Land
nach sich — für einen Shop ohne ersten Verkauf ein reiner Kostenblock ohne Nutzen.
Express- und 5,99-€-Optionen sind entfernt.

⚠️ **Die 10–15 Werktage sind eine Pflichtangabe, keine Marketingzahl.** Sie stehen so in der
Versandrichtlinie, auf den Produktseiten und im Wertekasten der Startseite. Kein Text darf
schnellere Lieferung suggerieren („sofort lieferbar", „gleich morgen") — bei Direktversand aus
China ist das irreführende Werbung. Ordvik hat genau diesen Satz wieder streichen müssen.

⚠️ **Versandprofil und Lagerort:** Bei Ordvik deckte das Profil „1 Standort von 2" ab, weil
DSers einen eigenen Fulfillment-Standort anlegt. Liegt Bestand auf dem DSers-Standort und ist
dieser nicht im Versandprofil, findet der Checkout **keinen Tarif** und der Kunde kann nicht
bezahlen. `[OFFEN: für Kelnora nicht geprüft — vor Live ansehen]`

## Steuern

Kleinunternehmer § 19 UStG → je Produkt **„Steuer erheben: Nein"** (`taxable:false`).
Preise sind Endpreise. Auf der Website **kein „inkl. MwSt."**, auf Rechnungen kein
Umsatzsteuerausweis. Der Fußzeilentext lautet: *„Gemäß § 19 UStG wird keine Umsatzsteuer
erhoben und ausgewiesen. Preise sind Endpreise."*

⚠️ Der § 19-Hinweis gehört nach der Sipra-Rechtsprüfung **sichtbar an den Preis auf der
Produktseite**, nicht nur in die Fußzeile und die AGB. Steht in `50_recht.md` §4.

## Produktvoreinstellungen

- **Inventar-Verfolgung: aus** — Produkte bleiben immer kaufbar.
- **Auswahl (Farbe/Größe):** beim Blanket Hoodie **echte Shopify-Varianten**, bei den vier
  übrigen Produkten **Warenkorb-Eigenschaft**. Cart-Link-Muster in `00_FAKTEN.md` §3.
- Bilder liegen auf dem Shopify-CDN, je 6 Stück.

⚠️ **Die Inventar-Regel weicht bewusst vom Rest des Hauses ab — und ist die schwächere Hälfte
eines Kompromisses.** Sie stammt vom 13.07. als Reparatur nach dem DSers-Vorfall: Ohne
verfolgten Bestand kann kein Sync ein Produkt still auf 0 setzen und unverkäuflich machen.
Der Preis dafür ist, dass **Überverkauf nicht verhindert wird** — Shopify weiß nichts über die
Lagerbestände des AliExpress-Verkäufers.

Ordvik und Sipra haben inzwischen den umgekehrten Weg gewählt: Verfolgung **an**, „Verkaufen
wenn nicht vorrätig: Aus", Menge 20 als Notbremse. Beides ist vertretbar, aber es sollte im
Haus eine Regel geben. **Entscheidung offen** (`01_TODO.md` Gate 1).
⚠️ Falls umgestellt wird: Sobald „Verfolgen" gespeichert ist, steht der Bestand auf **0** und
das Produkt ist **sofort unverkäuflich**. Menge unmittelbar danach über Produkte → Inventar
setzen, nicht über die Produktseite.

## Rabatte

Die Werte stehen in `00_FAKTEN.md` §4, die Wirtschaftlichkeit in `20_produkte.md`. Hier nur die
Logik:

**`KUSCHELDUO` — 10,00 € ab 2 Artikeln, Bestellrabatt, Code.**
Der Code hängt an den Bündel-Buttons der Hoodie-Seite und wird über den Cart-Link automatisch
mitgegeben; niemand muss ihn tippen. Er kostet 10 € Umsatz und bringt fast den doppelten
Deckungsbeitrag pro Kunde, weil Versand, Zollpauschale und Grundgebühr nur einmal anfallen.
⚠️ Er gilt ab **2 Artikeln der Bestellung**, nicht ab 2 Hoodies — er wäre also auch auf einen
gemischten Warenkorb anwendbar. `[OFFEN: prüfen, ob eine Produktbedingung hinterlegt ist]`

**„Winter-Duo" — automatisch, kein Code: Kaufe 1, erhalte 1 zu 40 % Rabatt auf die Leggings.**
Der wichtigere der beiden. Die Thermo-Leggings tragen einzeln nur 8,75 € Deckungsbeitrag und
sind damit nicht bewerbbar; im Duo sind es 17,25 €. **Der Rabatt macht das Produkt überhaupt
erst kampagnenfähig** — er ist kein Nachlass, sondern die Geschäftsgrundlage.
Die Produktseite bewirbt ihn korrekt („ab 2 Paar automatisch 10 € ab").

Weitere Rabatte gibt es nicht. `LUNADUO` gehört zu Kvistra.

⚠️ **Kein Streichpreis, nirgends.** Das Feld „Vergleichspreis" bleibt leer (Omnibus-Regel,
`50_recht.md` §6). Beim DSers-Vorfall stand dort einmal der doppelte Einkaufspreis — ein Preis,
den nie jemand verlangt hat.

## Vertriebskanäle

Onlineshop ☑ · Facebook & Instagram ☐ · Shop ☐ · Point of Sale ☐
`[OFFEN: nicht dokumentiert, nur dass der Meta-Kanal NICHT verbunden ist]`

⚠️ Ohne verbundenen Meta-Vertriebskanal gibt es **kein Purchase-Tracking im Checkout**. Der
Pixel sieht PageView und InitiateCheckout, aber nie einen Kauf — Meta kann damit nicht
optimieren. Die Verbindung ist eine OAuth-Freigabe und damit `[USER]`-Sache.

⚠️ **Falle bei API-Anlage** (aus dem Sipra-Projekt): `create-product` legt mit `status: ACTIVE`
an, veröffentlicht aber in **null Kanälen**. Der Admin zeigt „Aktiv", das Produkt ist trotzdem
unsichtbar. Nach jeder API-Produktanlage `publishablePublish` aufrufen.

## Richtlinien-Seiten

Impressum ☑ · Kontakt ☑ · Versand ☑ · Widerruf (14 Tage) ☑ · AGB ☑ · Datenschutz ⚠️ Automatik
Ausgerollt am 2026-07-13. Quelle: `..\..\00_FIRMA\10_Recht\` — **nicht** Shopifys AGB-Automatik
verwenden, die erzeugt US-Recht.

**Eigene Rechtsseiten in `website/recht/` gibt es nicht.** Der Footer verlinkt auf die
Shopify-Policy-Seiten. Das bedeutet: Wer Impressum oder AGB anklickt, landet auf
`pnucva-jn.myshopify.com` — also im **Shopify-Theme**, nicht im Kelnora-Design.
⚠️ **Der Zustand des Themes ist ungeprüft.** Bei Ordvik stand dort englischer Demo-Inhalt
(„Welcome to our store", Cartoon-Hero) über jedem Rechtstext. `[OFFEN: Theme ansehen]`
Zwei Wege: Theme entenglischen **oder** eigene Rechtsseiten in `website/` anlegen (Ordvik hat
letzteres getan, zahlt dafür aber mit einer Datenschutzerklärung, die sich nicht mehr selbst
aktualisiert).

## Fulfillment

- **Weg: manuell.** Auto-Bestellung ist nicht möglich, solange kein AliExpress-Konto in DSers
  hängt.
- **Manueller Ablauf:** Bestellung kommt rein → gewählte Farbe/Größe aus den
  Warenkorb-Eigenschaften ablesen → AliExpress-Item aus `20_produkte.md` öffnen → mit der
  Lieferadresse des Kunden bestellen → Tracking in Shopify eintragen.
- ⚠️ **Bei den vier Eigenschafts-Produkten steht die Auswahl NICHT im Varianten-Feld**, sondern
  als Eigenschaft an der Position. Wer nur auf die Variante schaut, bestellt die falsche Farbe.

### DSers-Status

| Punkt | Stand |
|---|---|
| Store verbunden | ✅ `pnucva-jn` ist verbunden — bei Kelnora unstrittig |
| Produkte importiert | ✅ alle 5 („Meine Produkte") |
| Lieferanten-Mapping | ⚠️ nur der Blanket Hoodie; die vier neuen stehen auf **„Unmapped"** |
| AliExpress-Konto | 🔴 nicht verbunden → keine Auto-Bestellung |
| Preis-Auto-Update | 🟢 **„Nichts tun"** — muss so bleiben |
| Versandoption Germany | AliExpress Standard, ~14 Tage, ~6,79 $, getrackt |

⚠️ **Widerspruch in der Doku, ungelöst:** Das Kontenregister (19.07.) sagt, die drei
DSers-Gratis-Slots seien durch `pnucva-jn`, `kvistra` und den toten `idgfpn-54` belegt. Die
Ordvik-Doku (20.07., im Konto nachgesehen) sagt, es seien nur noch **zwei** Shops verbunden —
`pnucva-jn` und Ordvik — und ein Slot sei frei. Für Kelnora ändert das nichts, für die Planung
schon. `[OFFEN: in DSers unter Verwaltung der Anwendungen nachsehen]`

⚠️ **Ein DSers-Abo würde über diesen Store abgerechnet.** Die Bestands-Automatik (Advanced,
19,90 $/Monat) hängt am Shopify-Store `pnucva-jn` — also an Kelnora, auch wenn sie für Ordvik
gebraucht würde. Das gehört bei einer Abo-Entscheidung auf Kelnoras Kostenseite.

> ⚠️ **Nie „Push to Shopify" in DSers klicken** (R13). Das hat am 13.07. Preise und
> Varianten-IDs überschrieben und jeden Kauf-Link getötet. Die Geschichte steht in `02_LOG.md`.

## Bekannte Eigenheiten dieses Stores

- **Der Handle `pnucva-jn` ist ein Zufallsname** und wurde nie umbenannt. Er taucht
  kundenseitig im Checkout und in den Policy-Links auf.
- **Der Anzeigename lautet möglicherweise noch „NORDWOLKE"** — ungeprüft, siehe `00_FAKTEN.md` §1.
- **Die Shopify-Optionswerte des Hoodies sind englisch** (Navy/Black/Grey/Wine red/Coffee).
- **Checkout-Branding ist nicht gesetzt** → dort steht Shopify-Blau `#005BD3` statt Clay
  `#8c5236`.
- **Der Store ist der einzige der Firma, der in DSers unstrittig hängt** — er ist damit faktisch
  das DSers-Konto des Hauses, unabhängig davon, welche Marke die Funktion braucht.
