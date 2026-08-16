# Shopify-Setup & Launch-Fahrplan

*Stand: 2026-08-16 · Gilt für jeden neuen Store. Die Reihenfolge, nicht die Menüpfade, ist der Wert.*

> 🔴 **Seit 07.08.2026 gibt es keine extern gehostete Landingpage mehr.**
> Netlify ist gekündigt und das Konto gelöscht, die selbstgebauten Websites sind aufgegeben —
> **Shopify ist das Frontend.** Damit entfallen der externe Hosting-Schritt, Cart-Permalinks von
> einer fremden Domain und jede Verdrahtung von Varianten-IDs in HTML.
> ⚠️ Der Skill `store-start` sagt, **womit man anfängt und was Zeitverschwendung ist** — diese
> Datei sagt nur, in welcher Reihenfolge die Klicks kommen. Bei Widerspruch gilt der Skill.

## Wie alles zusammenhängt

```
Shopify-Storefront (Produktseite im Shop selbst)
      │  Klick auf „In den Warenkorb"
      ▼
Shopify-Checkout  ──►  Bestellung geht in Shopify ein
      ▼
Bestellung beim Lieferanten auslösen (DSers oder CSV-Ablauf)
      ▼
Lieferant versendet direkt an den Kunden
      ▼
Tracking-Nummer zurück in Shopify eintragen → Kunde bekommt die Versandmail
```

🔑 **Der letzte Schritt ist der, der vergessen wird** — ohne ihn wartet der Kunde ohne Nachricht
und fragt nach. Details im CSV-Ablauf (`fulfillment-csv-ablauf.md`).

---

## Schritt 1: Store anlegen (ca. 30 Min)

1. Auf [shopify.com/de](https://www.shopify.com/de) registrieren (Basic-Plan reicht).
2. **Einstellungen → Allgemein**: Firmenname, Adresse, Währung **EUR**, Standard-Land Deutschland.
3. **Einstellungen → Sprachen**: Deutsch als Store-Sprache — sonst droht ein englischer
   „Pay now"-Button gegenüber deutschen Verbrauchern, und das ist ein Fehlerfall nach § 312j BGB.
4. **Einstellungen → Märkte**: nur Deutschland. EU-weit zöge OSS und GPSR/EPR je Land nach sich.

## Schritt 2: Produkte anlegen (ca. 1 Std)

1. Produkte anlegen — **Steuer aus** (`taxable:false`), **Inventar nicht verfolgen**,
   `inventoryPolicy: CONTINUE`. Modellcode `[KÜRZEL]-[Typ][Nr.]` als SKU.
2. Titel und Beschreibung auf Deutsch, im Wording der Marke.
3. **Farben als echte Shopify-Varianten**, nicht als Warenkorb-Eigenschaft. Jeder Variante ihr
   Bild zuordnen — sonst sieht der Kunde Grau und im Warenkorb liegt Schwarz.
4. **Versandprofil**: nur Deutschland, kostenlos, ehrliche Lieferzeit. ⚠️ Die Standardzone
   „Deutschland" enthält bei Shopify 26 EU-Länder — Zone auf `DE` beschränken.
5. **Kollektionen im Vertriebskanal veröffentlichen** (`publishablePublish`), sonst „page not
   found" in der Navigation.

⛔ **In DSers niemals „Push to Shopify"** — der Push setzt Preise auf Einkaufspreise zurück und
vergibt alle Varianten-IDs neu. Die Preisautomatik steht auf „Nichts tun". Details in
`dsers-betrieb.md`.

## Schritt 3: Shop live stellen

1. Eigene Domain beim Registrar kaufen und in Shopify unter **Einstellungen → Domains**
   verbinden (`A @ → 23.227.38.65`, `CNAME www → shops.myshopify.com`). SSL kommt von Shopify.
   ⚠️ **MX-Einträge nicht anfassen** — ein gelöschter MX kostet den gesamten Mailempfang und
   damit die Adresse aus dem Impressum.
2. Impressum, Datenschutz, AGB und Widerruf müssen im **Fußzeilen-Menü** verlinkt sein
   (§ 5 DDG: leicht erkennbar, unmittelbar erreichbar, ständig verfügbar).
3. Passwortschutz aus, sobald alles steht → **[USER]**.

## Schritt 4: Zahlungen aktivieren (ca. 30 Min + Wartezeit)

1. **Einstellungen → Zahlungen → Shopify Payments**: Identitätsnachweis, Gewerbedaten, Bankkonto.
   Damit gibt es Kreditkarte, Apple Pay, Google Pay, Klarna.
2. **PayPal** zusätzlich verbinden — in Deutschland kaufen viele nur damit.
3. Checkout-Test über den Testmodus oder einen 100-%-Rabattcode.

## Schritt 5: Rechtliches für Deutschland (nicht überspringen)

1. **Gewerbe anmelden**, Fragebogen zur steuerlichen Erfassung, **§ 19 UStG** prüfen.
2. **Rechtstexte** aus `00_FIRMA\10_Recht\10_master-rechtstexte.md` ausrollen — **alle sechs**,
   Firmenbezeichnung immer „<Marke> – Inh. Benjamin Nino Zänker".
   ⛔ Nie aus einem anderen Store kopieren, sonst wandert der alte Markenname mit.
3. **Lieferzeit angeben** — dieselbe Zahl überall. Keine „sofort lieferbar"-Aussagen.
4. **LUCID / Verpackungsgesetz**: Registrierung plus Lizenzierung der Mengen. Gilt praktisch
   immer auch für Dropshipper. **Die Marke muss in der Registrierung einzeln eingetragen sein.**
5. **GPSR**: Herstellerangaben auf **jeder** Produktseite — Name, Anschrift, E-Mail, Produktart,
   Modellbezeichnung, Warnhinweise auf Deutsch. Ein Link auf das Impressum genügt nicht.
   Musterformulierung in `recht-onlineshop-pflichten-2026.md`.
6. **Platzhalter raus — Pflicht vor dem Livegang:**
   - ⛔ Erfundene Bewertungen, „4,8/5 aus 2.400+", Kundenzitate mit erfundenen Namen und
     „Bekannt aus"-Logos sind irreführende Werbung (§ 5b UWG). Eine Fußnote „Platzhalter"
     rettet das **nicht**.
   - ⛔ Streichpreise ohne echte 30-Tage-Preishistorie (§ 11 PAngV).
   - ⛔ „Nur noch X auf Lager", solange der Bestand nicht verfolgt wird — es gibt dann keine
     Knappheit, und die Aussage ist § 5 UWG.
7. **Produktbilder**: Lieferantenfotos sind rechtlich Grauzone und ein Margenthema — eine
   Rückwärtssuche führt vom eigenen Preis zum Originalangebot. **Jedes Lieferantenbild einzeln
   ansehen**, nicht zählen: gefunden wurden eingebrannter englischer Text, Wasserzeichen und
   fremde Markenlogos.

## Schritt 6: Muster bestellen & Testlauf (1–2 Wochen parallel)

1. Von jedem Produkt **1 Stück selbst bestellen**: Qualität prüfen, echte Lieferzeit messen,
   Verpackung sehen.
2. Damit eigene Fotos und kurze Videos drehen — die braucht man für Anzeigen ohnehin.
3. Den kompletten Bestellfluss einmal durchspielen: Produktseite → Checkout → Bestellung beim
   Lieferanten → Tracking-Mail.

## Schritt 7: Marketing starten

- **Meta Ads**: eine Kampagne, breites Targeting, das Creative entscheidet →
  `meta-ads-playbook.md` und die Skills `meta-auslieferung` und `bildanzeigen`.
- **Organisch**: kurze Videos, die besten bewerben.
- **E-Mail**: Shopify Messaging — Willkommensmail mit Double-Opt-In, Warenkorbabbrecher,
  Nachkauf-Mail. Kostet nichts extra.
  🔴 **Automatisierung aktiv und E-Mail im Entwurf sieht in der Liste grün aus und verschickt
  trotzdem nichts.** Immer beide Ebenen prüfen.

## Checkliste vor dem Livegang

- [ ] Produkte angelegt, Steuer aus, Inventar nicht verfolgt, SKUs nach Schema
- [ ] Versand kostenlos, Zone nur DE, Lieferzeit überall dieselbe
- [ ] Varianten und Farben korrekt, Kaufweg einmal komplett durchgeklickt
- [ ] Mengenstaffel angelegt **und im echten Warenkorb gegen `/cart.js` nachgerechnet**
- [ ] Shop am Handy geprüft: Produktseite lesbar, Kaufknopf und Auswahl bedienbar
- [ ] Domain verbunden, SSL aktiv, MX unverändert, Passwortschutz aus
- [ ] Shopify Payments + PayPal aktiv, Testbestellung erfolgreich
- [ ] Alle sechs Rechtstexte hinterlegt und im Fußzeilen-Menü verlinkt
- [ ] GPSR-Angaben auf jeder Produktseite
- [ ] Gewerbe angemeldet, LUCID erledigt und die Marke darin eingetragen
- [ ] Erfundene Bewertungen, „Bekannt aus" und Knappheitsbehauptungen entfernt
- [ ] Muster bestellt, eigene Fotos gemacht
- [ ] Ampel-Prüfbericht nach Skill `launch-pruefung` grün
