# START HIER — Arbeitsanweisung für die neue Sitzung

*Diese Datei ist der Einstieg. Wer hier anfängt, braucht die vorherige Unterhaltung nicht.*
*Stand: 23.07.2026*

---

## An Claude: So gehst du vor

**Lies in dieser Reihenfolge:**

1. `CLAUDE.md` — Verbote und Fallen dieser Marke
2. `50_recht.md` — **zuerst**, dort stehen zwei Blocker
3. `00_FAKTEN.md` — was feststeht
4. `01_TODO.md` — die Gates
5. `10_marke.md` und `20_produkte.md` — wenn du an Design oder Produkt arbeitest

**Bevor du irgendetwas baust, prüfe die drei offenen Gate-0-Punkte in `01_TODO.md`.**
Website, Logo und Shop zu bauen, bevor Name, Lieferbarkeit und Traffic geklärt sind, ist
verlorene Arbeit. Genau das ist bei zwei Vorprojekten passiert.

**Arbeitsweise, die in diesem Haus gilt:**
- Behaupte nichts, was du nicht geprüft hast. Schreib „ungeprüft" hin.
- Wenn du etwas im Browser prüfst, prüf es wirklich — der Vorschau-Renderer liefert
  gecachte Dateien, also Cache-Buster verwenden.
- Jede Zahl, die in eine Entscheidung geht, gehört in `00_FAKTEN.md`.
- Wenn du einen Fehler in deiner eigenen früheren Arbeit findest: sag es, korrigier ihn,
  weiter. Nicht verschweigen.
- Deutsche Texte, du-Form, keine Marktschreierei, keine KI-Floskeln.

---

## Die Lage in fünf Zeilen

Neue Einzelprodukt-Marke um einen **Regenschirm in Katana-Form**. Farbwelt Schwarz-Weiß-Rot.
Später mehr Produkte derselben Ästhetik, aber **ohne Elektronik**.
Budget: rund 1.300 € gesamt, plus 100–200 € monatlich.
**Vermarktung: TikTok organisch.** Keine bezahlten Ads — die sind für dieses Produkt gesperrt.
Der Markenname steht noch nicht fest.

---

> **Stand 23.07.2026 — Gate 0 ist zu.** Name: **KUROGANE**. Lieferant: **1005008816954916**,
> 7–14 Tage, landed 26,16 €. VK 44,95 €. Der Bauplan für die Website liegt fertig in `60_bauplan.md`.
> Blocker 2 unten ist damit erledigt; Blocker 1 gilt unverändert weiter.

## 🔴 Die zwei Blocker, die vor allem anderen kommen

**1. Bezahlte Werbung ist für dieses Produkt gesperrt.**
Meta und TikTok verbieten Werbung für Schwerter kategorisch, TikTok nennt *„swords"* wörtlich
und stellt klar: nicht verhandelbar. Die Prüfung läuft bildbasiert — „Regenschirm" in der
Beschreibung hilft nicht.
**Entscheidung des Inhabers: TikTok organisch.** Das ist ein anderes Regelwerk (Community
Guidelines statt Advertising Policy) und bei diesem Budget ohnehin der realistische Weg.
⚠️ **Trotzdem gilt: niemals bezahlte Ads für dieses Produkt schalten.** Ein Konto-Bann würde
das gemeinsame Meta-Business-Portfolio treffen — also auch Kvistra, Mysvik und Ordvik.

**2. Das Listing liefert möglicherweise nicht nach Deutschland.**
Beim Aufruf mit Standort Berlin: *„Leider ist dieser Artikel an Ihrem Standort derzeit nicht
verfügbar."* Ob AliExpress waffenähnliche Artikel sperrt oder ob es nur dieser Verkäufer ist:
**ungeklärt.** Muss vor allem anderen geprüft werden — sonst gibt es kein Produkt.

**Entwarnung beim Waffenrecht:** Der Schirm ist weder Waffe noch Anscheinswaffe, Verkauf und
Führen sind zulässig. Begründung mit Normzitaten in `50_recht.md`. Das war die ursprüngliche
Sorge und hat sich erledigt.

---

## Die Architektur — so wird gebaut

**Eigene Website + Shopify nur als Kasse.** Genau wie bei Fokuwa und Ordvik.

```
Kunde → eigene Website (HTML auf Netlify)
      → eigener Warenkorb (JavaScript, localStorage)
      → beim Klick auf „Zur Kasse":
        shop.myshopify.com/cart/clear?return_to=
          /cart/add?id=…&quantity=…&return_to=
            /checkout
```

**Warum so:** Der Kunde bleibt bis zur Kasse auf der eigenen Marke. Shopify liefert nur
Bezahlung, Bestellverwaltung und Rechtssicherheit beim Checkout.

**Nicht neu bauen — übernehmen:**

| Was | Quelle | Warum |
|---|---|---|
| Warenkorb + Kassenkette | `Fokuwa/web/cart.js` | Erprobt. Enthält teuer gelernte Details: `/cart/clear` zuerst (sonst summiert sich der Korb), Bereinigung toter Varianten, Verhalten bei gesperrtem Browser-Speicher, `href` als No-JS-Rückfallebene |
| Consent-Banner | `Fokuwa/web/consent.js` | DSGVO-fest, Widerruf eingebaut, lädt nichts vor der Einwilligung |
| Galerie-Umschaltung | `Fokuwa/web/app.js` | |
| Creative-Generator | `Fokuwa/assets/bildbearbeitung/creative.sh` | ImageMagick, baut Ad-Creatives aus Produktfoto + Hook |
| Freisteller | `Fokuwa/assets/bildbearbeitung/freistellen.sh` | |
| Rechtstexte-Master | `00_FIRMA/10_Recht/` | |
| Deploy | `00_FIRMA/50_Skripte/deploy.ps1` | |

⚠️ **Nur `website/` geht ins Netz.** Alles andere in diesem Ordner enthält Einkaufspreise und
interne Vermerke — beim Deploy wäre das öffentlich abrufbar. Nie den Markenordner
per Drag-and-Drop hochladen.

---

## Fehler aus den Vorprojekten, die hier nicht nochmal passieren

Das sind echte, teuer bezahlte Fehler. Jeder einzelne ist passiert.

| Fehler | Folge | Regel daraus |
|---|---|---|
| Marke „Lyftra" gebaut, dann Kollision mit EU-Marke „LIFTA" entdeckt | Marke aufgelöst, Wochen Arbeit weg | **Namensprüfung vor allem anderen.** DPMA **und** EUIPO, Klasse 18 |
| Produktseite bot Farbe „Weiß" an, die es beim Hersteller nicht gab | Kunde hätte Weiß bestellt und Blau bekommen | Erst Lieferantenangaben, dann Auswahlmöglichkeiten |
| Alter Warenkorb im Browser trug tote Farbe zur Kasse | falsche Bestellung, unsichtbar | `saeubern()` in `cart.js` — schon eingebaut |
| Hero-Bild stand dauerhaft schief, wenn JavaScript nicht lief | kaputte Seite bei Hintergrund-Tabs | Animationen als CSS mit `both`, nie per Klassenwechsel |
| Ad-Creative zeigte „31 der unter 40-Jährigen" statt „31 %" | ImageMagick frisst `%` | Generierte Bilder **immer ansehen**, nicht nur auf Exit-Code prüfen |
| Werbebudget geplant, das größer war als das Gesamtkapital | — | Jede Budgetzahl gegen das echte Kapital rechnen |
| Reverse Charge auf Meta-Werbung übersehen | 19 % Mehrkosten in allen Rechnungen | § 13b UStG mitrechnen, § 19 schützt nicht |
| Widerrufsbelehrung ohne Teillieferungs-Absatz | abmahnfähig | ✅ **Erledigt 23.07.:** Der Absatz fehlte **im Master selbst** — dort sind jetzt alle drei Fristbeginn-Varianten drin (Ware / letzte Ware / letzte Teilsendung), gegen den amtlichen Mustertext geprüft. Live nachgezogen bei Mysvik, Kvistra, Ordvik **und Sipra**. „Master nehmen, nicht neu schreiben" gilt damit wieder — aber **prüfen, dass alle drei Absätze ankommen** |
| Marke geprüft, aber nur exakt | zwei Namen mussten nachträglich verworfen werden | **Immer mit Platzhalter suchen.** Bei DPMAregister ist das `?`. TOBARI und KOSHIRAE galten als „0 Treffer, frei" — beide haben ein aktives Zeichen mit **einem** Buchstaben Abstand |
| Datenschutzerklärung behauptete „IP wird an niemanden übermittelt" | falsch, Hoster fehlte | Erklärung gegen den echten Code prüfen |

---

## Was als Nächstes zu tun ist

**Reihenfolge ist bindend.** Siehe `01_TODO.md` für die vollständigen Gates.

**Gate 0 ist seit 23.07.2026 abgeschlossen:**
- ✅ **Lieferbarkeit** — Item `1005008816954916` liefert nach Berlin, **7–14 Tage**, landed EK 26,16 €
- ✅ **Marge** — VK 44,95 € → DB 15,70 €
- ✅ **Name** — **KUROGANE**, `kurogane.de` frei

**Ab hier:**

1. **Muster bestellen (~48 €)** — von beiden Quellen. Ohne physisches Produkt gibt es keinen
   TikTok-Clip, keine eigenen Fotos und keine Aussage über die Qualität. Das ist der Gatekeeper.
2. **`kurogane.de` kaufen** — war am 23.07. frei, Domains werden täglich vergeben
3. **Geschäftsadresse entscheiden** — blockiert 11 Platzhalter in 4 Rechtstexten.
   Recherche liegt in `Fokuwa/legal/geschaeftsadresse.md`. **Vor** den Rechtstexten, nicht danach.
4. **Logo bauen** — Konzepte und Testprotokoll in `10_marke.md`
5. **Website bauen** — Schritt-für-Schritt-Anleitung liegt fertig in **`60_bauplan.md`**
6. **Shopify anlegen**, Produkt, Versand, Zahlungen
7. **LUCID: Markennamen ergänzen** — kostenlos, aber ⚠️ nach Eingabe nicht mehr editierbar
8. **TikTok-Kanal aufbauen** — organisch, bevor der Shop live geht

---

## Firmenweites liegt woanders

Steuer, Fristen, Konten, Belege, LUCID-Zugang, Rechtstext-Master → **`00_FIRMA/`**
Einstieg: `00_FIRMA/00_COCKPIT.md`

⚠️ Die **§ 19-Umsatzgrenze von 25.000 €** gilt für alle Marken zusammen, nicht je Marke.
