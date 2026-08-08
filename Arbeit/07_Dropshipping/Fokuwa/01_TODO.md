# Fokuwa — offene Arbeit

*Stand: 06.08.2026. Der vollständige Prüfbericht steht in `plan/qa-review.md`.*

⛔ **Die alte `TODO.md` gehört zum eingestellten Fokus-Sortiment.** Diese Datei hier gilt.

🔴 **07.08.2026: Netlify und Klaviyo sind gekündigt, beide Konten gelöscht.** Es gibt
kein Hosting-Ziel und keinen Deploy mehr; **Shopify ist das Frontend**. Punkte, die auf
`web/` (Astro), `netlify.toml`, `deploy.ps1` oder einen Klaviyo-Flow zeigen, sind damit
gegenstandslos. `[OFFEN: ob web/ als Shopify-Theme neu aufgesetzt oder ersatzlos
gelöscht wird — nicht entschieden]`

---

## 🔴 Vor dem Livegang — ohne das geht die Seite nicht online

### [USER] 1. Passwortschutz des Shopify-Stores abschalten

Das ist der harte Blocker. Solange er steht, endet jeder Kaufversuch auf `/password`.

1. Shopify-Admin öffnen, Store **`w1yc0q-6q`** (Anzeigename **Fokuwa**) — Handle **und**
   Anzeigename gegenprüfen, bevor du etwas änderst
2. **Vertriebskanäle → Onlineshop → Einstellungen**
3. Abschnitt **„Passwortschutz"** → Haken bei **„Passwort aktivieren"** entfernen
4. Speichern

Danach gegenprüfen — muss `200` liefern:

```bash
curl -s -o /dev/null -w "%{http_code} -> %{redirect_url}\n" https://w1yc0q-6q.myshopify.com/
```

### [USER] 2. Faserzusammensetzung beim Lieferanten anfordern

Pflichtangabe nach Art. 2 Abs. 2 lit. b VO (EU) 1007/2011 — Schirmbezüge sind
Textilerzeugnissen gleichgestellt, und Anhang V kennt keine Ausnahme für Schirme.
Der Lieferant sagt bisher nur „hochdichtes Polyestergewebe" **ohne Prozentangabe**.

Nachricht an den Verkäufer (AliExpress `1005008248052590`):

> Please confirm the exact fibre composition of the umbrella canopy in percent
> (for example "100% polyester"). We need this in writing for EU textile labelling
> (Regulation (EU) No 1007/2011). Please also confirm whether the tip is blunt and
> that no blade or sharpened edge is included.

Antwort abheften, dann in `web/src/data/produkte.ts` unter `daten.Bezug` eintragen und
`geprueft: true` setzen.

### [CLAUDE] 3. Namensprüfung „Fokuwa" für Klasse 18 und 35 nachholen

Die Identitätssuche ergab am 06.08.2026 **0 Treffer**. Die Ähnlichkeitssuche mit
Platzhaltern fehlt noch, ebenso TMview und Handelsregister.
⚠️ Die frühere Fokuwa-Prüfung galt dem Elektro-Sortiment. **Regenschirme sind Klasse 18.**
Genau diese Lücke hat OVANDA gekostet. Skill `namenspruefung` laden.

### [USER] 4. LUCID gegenprüfen

Prüfen, dass der **Markenname „Fokuwa"** eingetragen ist — nicht nur, dass eine
Registrierung existiert. Im öffentlichen Register über den **Unternehmensnamen** suchen,
nicht über das Feld „Markenname" (dokumentierte Falle).
⚠️ Markennamen sind nach Eingabe **nicht editierbar**. Schreibweise beim ersten Mal exakt.

### [USER] 5. Domain verbinden

`fokuwa.de` liegt bei IONOS und zeigt noch auf die alte statische Seite.
🔴 **Das Netlify-Konto ist am 07.08.2026 gekündigt und gelöscht** — es gibt kein
Hosting-Ziel mehr für `web/`. Die Domain wird stattdessen auf den Shopify-Store
`w1yc0q-6q` gelegt (Shopify-Admin → Einstellungen → Domains → Bestehende Domain
verbinden, dann bei IONOS die von Shopify genannten DNS-Einträge setzen).
`[OFFEN: Termin und Reihenfolge der Umstellung — erst Passwortschutz aus (Punkt 1),
dann Domain, sonst zeigt fokuwa.de auf eine Passwortseite]`

### [CLAUDE] 6. Kaufkette live durchklicken

Erst möglich, wenn 1 erledigt ist. Farbe wählen → In den Warenkorb → Zur Kasse.
In der Kasse muss **„Farbe: Rot"** an der Position stehen. Ohne diesen Durchlauf gilt der
Kaufweg nicht als fertig.

⚠️ **Dabei die Zahlungsarten abgleichen:** Der Warenkorb-Fuß (cart.js, `.cartpays`)
listet „PayPal · Klarna · Visa · Mastercard · Apple Pay" — **ungeprüft aus Ordvik
übernommen**, weil die Kasse hinter dem Passwort nicht einsehbar war. Zeigt die echte
Kasse andere Zahlungsarten, ist die Liste ein gebrochenes Versprechen im letzten
Schritt vor dem Kauf → in cart.js angleichen.

⚠️ **Und den Duo-Rabatt gegenprüfen:** 2 Schirme in die Kasse — dort müssen von selbst
(ohne Code) **79,90 € statt 89,90 €** stehen, mit der Zeile „Duo-Rabatt: 10 € ab
2 Schirmen". Die Warenkorb-Anzeige verspricht genau das; löst die Kasse es nicht ein,
sofort den automatischen Rabatt in Shopify prüfen (`DiscountAutomaticNode/1829280547153`).

---

## 🟡 Vor dem ersten Werbeeuro

### [CLAUDE] 7. Werbe-Richtlinien belegen

Meta und TikTok führen „Schwerter" in der Verbotsliste, und die Prüfung läuft bildbasiert.
Der Prüfstrang lief am 06.08. in ein Sitzungslimit — die Aussage ist **nicht neu belegt**.
🔴 Das Risiko ist das Konto, nicht die Anzeige: Das Werbekonto hängt am Portfolio
„Zänker Brands" zusammen mit Ordvik und Kelnora.
➡️ Belegen, und einen Test nur über ein Konto fahren, das **nicht** daran hängt.

### [USER] 8. Meta-Datensatz für Fokuwa anlegen

`consent.js` steht auf Platzhaltern, es lädt also kein Pixel.
⛔ **Nicht** die Ordvik-ID eintragen — das macht beide Datensätze wertlos.
⚠️ Ein Datensatz braucht ein **Business-Portfolio** als Eigentümer. Über
`business.facebook.com/events_manager2/list?business_id=<Portfolio-ID>` anlegen; mit
`?act=<Werbekonto>` schluckt Meta den „Weiter"-Klick ohne Fehlermeldung.

### [USER] 9. Datenschutzerklärung ersetzen

Die aktuelle Fassung nennt alle Dienste vollständig, wird aber bei Gesetzesänderungen
nicht nachgeführt. Auf eine gepflegte Erklärung umstellen (IT-Recht Kanzlei o. ä.).

---

## ⬜ Nach dem ersten Wareneingang

### [USER] 10. Muster prüfen — davon hängt die Rechtslage ab

- Ist die Spitze **stumpf**? Ist eine Klinge oder angeschliffene Kante verbaut?
  ⚠️ Sobald eine Klinge in der Hülle steckt, kippt das Produkt in Anlage 2 Abschn. 1
  Nr. 1.3.1 WaffG — **verbotener Gegenstand, Straftat nach § 52 Abs. 3 WaffG.**
  Die gesamte grüne Einordnung steht und fällt damit.
- Maße, Gewicht und Materialien nachmessen, dann in `produkte.ts` auf `geprueft: true`
- Verpackungsgewicht notieren (wird für die LUCID-Mengenmeldung gebraucht)

### [CLAUDE] 11. Marge neu rechnen

Der EK von 18,69 € war ein Aktionspreis; die Aktion lief am 07.08.2026 aus.

### [USER] 12. Beschaffung sichern

Am 06.08. lagen nur **2 Stück Schwarz** beim Lieferanten. Entweder Bestand bestätigen
lassen oder auf die Zweitquelle `1005008816954916` (AJWD Store, 18 Stück Schwarz,
vollautomatisch) wechseln. Bei einem Wechsel ändern sich Streben (8 statt 16), Öffnung
(automatisch statt manuell) und Länge — dann müssen `produkte.ts`, die Bilder und die
Produkttexte mitgezogen werden.

---

## 💡 Später

- **Echte Bewertungen einsammeln, sobald Bestellungen da sind** (Judge.me o. ä. +
  Mail einige Tage nach Zustellung). ⛔ Bis dahin keine Bewertungen auf der Seite und
  kein `aggregateRating` im JSON-LD. AliExpress-Bewertungen übernehmen geht nicht:
  Das sind keine Fokuwa-Käufer (§ 5b Abs. 3 UWG verlangt die Angabe, ob Bewertungen
  von echten Käufern stammen), und die dortige „4.9" ist laut AliExpress selbst über
  „verschiedene Verkäufer für ähnliche Produkte" aggregiert — dasselbe Angebot des
  Verkäufers steht woanders bei 4.3.
- Zweites Produkt. Ein Ein-Produkt-Shop hat keinen Warenkorb über 45 € und keine
  Mengenstaffel. ⚠️ Bei jedem Kandidaten zuerst fragen: **steckt Elektronik drin?**
  Wenn ja, kommt WEEE dazu — genau daran ist das alte Fokuwa-Sortiment gescheitert.
- Eigene Produktfotos. Die Lieferantenbilder stehen unter anderen Markennamen bei
  anderen Händlern.
- Organisches TikTok. Das Aufklappen ist der Hook; man braucht kein Problem zu erklären.
  ⛔ Ohne Anime-, Film- oder Spielebezüge, auch nicht in Hashtags.
