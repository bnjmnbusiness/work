---
name: meta-setup
description: Meta Business einrichten — Portfolio, Werbekonto, Datensatz/Pixel, USt-IdNr., Reverse Charge und die vier Einstellungen, die sich nicht mehr rückgängig machen lassen. Gilt für jede Marke. Laden bei Business Manager, Portfolio, Werbekonto, Pixel, Datensatz, Conversions API, Domain-Verifizierung oder Ads-Abrechnung.
---

# Meta einrichten — firmenweit

**Kampagnenzahlen, Ziel-CPA und Kill-Regeln stehen in der `CLAUDE.md` der Marke**, in keinem Skill.
**Wie Meta ausliefert** — Auktion, Wertgleichung, Zielgruppen, Lernphase — steht in
**`meta-auslieferung`**. Hier steht nur, was bei **jeder** Marke gleich ist — und was man **einmal
falsch macht und dann behält**.

---

## ⛔ Die vier Einstellungen, die man nicht zurücknehmen kann

Diese vier stehen vor allem anderen, weil ein Fehler hier ein **neues Werbekonto** bedeutet:

| Einstellung | Warum unumkehrbar | Richtig |
|---|---|---|
| **Währung** | nach der ersten Abrechnung fest | **EUR** |
| **Zeitzone** | fest; verzerrt danach jeden Tagesbericht | **Europe/Berlin** |
| **Werbekonto → Portfolio verschieben** | rein geht leicht, **raus praktisch nicht** | vorher sicher sein, dass dieses Portfolio das Dach bleibt |
| **USt-IdNr.** | nachträglich korrigiert Meta **alte Rechnungen nicht** | **vor dem ersten Euro** eintragen |

🔑 **Portfolio-Stand 15.08.2026, im Konto gemessen — nicht aus Notizen:**
Das aktive Portfolio ist **`1760415518470831`** (Konto `bnjmn.business0`). Ein Aufruf mit der
früher notierten ID `1391439959572545` („Zänker Brands") **leitet dorthin um.**
⛔ **Die alte Notiz „Zugang über ein Konto ohne Adminrechte" gilt für dieses Portfolio nicht.**
`bnjmn.business0` ist dort Eigentümer des einzigen vorhandenen Werbekontos
(**`1059216810416062`**, unter dem Namen Ordvik angelegt — die Marke ist aufgegeben, **das Konto
besteht weiter und ist das einzige im Portfolio**), und die Einstellungsseite „MCP-Server für
Werbung" wird angezeigt — Meta blendet sie ohne Zugriff aus.
⚠️ Was daran stimmte: Beim **Umhängen eines Shopify-Vertriebskanals** ist das am 30.07.2026 an
fehlenden Rechten gescheitert. Das ist ein Rechte-Problem am *verknüpften Unternehmen*, nicht am
Portfolio. Vor jeder Aussage über Rechte: nachsehen, nicht erinnern.

---

## 🔑 Meta hat einen eigenen MCP-Server für Werbung

**Kein Drittanbieter, keine eigene App, kein System-User-Token, kein App Review.**
Veröffentlicht 29.04.2026, seit 16.07.2026 für alle offen, kostenlos. **Claude Code ist
offiziell unterstützt** (neben ChatGPT, Claude und Perplexity).

```
https://mcp.facebook.com/ads
```

Eintragen mit `claude mcp add --transport http meta-ads https://mcp.facebook.com/ads --scope user`,
danach `/mcp` → authentifizieren. **Der Assistent bestätigt das OAuth nicht.**

🔴 **Im Zustimmungsdialog drei Stufen — nimm die kleinste, die reicht:**
nur lesen · lesen + schreiben · lesen + schreiben + finanziell.
➡️ **Standard ist „nur lesen".** Der Assistent legt ohnehin keine Kampagne an und gibt kein Geld
aus — ein Schreibrecht wäre eine Fähigkeit, die per Regel nie benutzt werden darf. Reines Risiko
ohne Gegenwert.

✅ **Warum der offizielle Weg sicherer ist als jeder Community-Server:** Es liegt **kein Token auf
der Festplatte**. OAuth läuft zwischen Claude und Meta, verfällt nach rund 60 Tagen von selbst und
ist bei Meta einzeln widerrufbar. Ein vergessener Zugang stirbt also von allein.
⛔ **Zum Vergleich, warum die Community-Server ausscheiden:** Der meistgenutzte (`pipeboard`) läuft
über einen **fremden gehosteten Dienst** mit eigenem Login, das Werbekonto bleibt dort dauerhaft
verbunden, und das Token steht laut dessen eigener Anleitung **im Klartext in der URL**. Eine
fremde Firma zwischen dir und dem Werbebudget.
⛔ Und generell: Ein Token in `claude mcp add -e …` landet **im Klartext** in `~/.claude.json`
**und in der PowerShell-Historie**. Geltungsbereich dann zwingend `local` oder `user`, **nie
`project`** — das schreibt `.mcp.json` in den Markenordner, und der ist ein Git-Repo.

**Was der Agent darf, wird bei Meta gesteuert, nicht im Client:**
Business Suite → Einstellungen → **Integrationen → MCP-Server für Werbung** → Werbekonto wählen →
Aktionen zulassen oder blockieren. Zwei eingebaute Bremsen:
- **Erstellte Anzeigen sind standardmäßig pausiert**, bis der Inhaber sie live schaltet.
- **Budgetänderungen lassen sich deckeln** („Ändere Budgets über diesem Betrag → Blockiert").

⚠️ **Der MCP ist kein Startwerkzeug.** Er liest und schreibt Kampagnendaten — solange eine Marke
kein Werbekonto, keinen Pixel und keine laufende Anzeige hat, liefert er nichts. Nutzen entsteht
etwa **zwei bis drei Wochen nach dem Anzeigenstart**, wenn es Zahlen auszuwerten gibt.

---

## 🔴 Steuer — der Punkt, der echtes Geld kostet

**Meta rechnet aus Irland ab.** Damit greift **§ 13b UStG (Reverse Charge)**, und der nimmt
Kleinunternehmer nach § 19 UStG **ausdrücklich mit auf**.

➡️ **Zwei Pflichten, die zusammen gehören:**
1. **USt-IdNr. beim Bundeszentralamt für Steuern beantragen** und **im Werbekonto eintragen**.
   Ohne Nummer schlägt Meta zusätzlich **19 % Umsatzsteuer** auf die Rechnung.
2. **Die § 13b-Schuld besteht trotzdem** — sie hängt am Leistungsort, nicht an der Nummer. Und
   als Kleinunternehmer gibt es **keinen Vorsteuerabzug**.

⛔ **Ohne Nummer zahlt man deshalb doppelt:** 19 % an Meta *und* 19 % ans Finanzamt.

🔑 **Und die Zahl, die in jede Budgetplanung gehört:** 20 €/Tag sind nicht 600 €/Monat, sondern
**~714 € real**. Jede ROAS-Rechnung, die den Reverse Charge weglässt, ist um 19 % zu optimistisch.
Deshalb wird immer gegen **„BE-ROAS real"** gemessen (= BE-ROAS × 1,19), nie gegen den Rohwert.

⚠️ **Das gilt nicht nur für Meta.** **Shopify rechnet ebenfalls aus Irland ab** — dieselbe
Mechanik, dieselbe Anmeldepflicht.

---

## Reihenfolge der Einrichtung

1. **Portfolio** — Marke als Asset, Facebook-Seite hineinholen.
2. **Domain verifizieren** (Portfolio → Markensicherheit). Voraussetzung für Aggregated Event
   Measurement; ohne sie ist die Zuordnung nach iOS-Zustimmungsabfrage löchrig.
3. **Datensatz/Pixel je Marke anlegen** — ⛔ **nie den Pixel einer anderen Marke mitbenutzen.**
   Vermischte Datensätze sind später nicht trennbar.
4. **Werbekonto** anlegen: EUR, Europe/Berlin, USt-IdNr. → dann Zahlungsmethode.
5. **Shopify-Vertriebskanal** verbinden, damit serverseitige Events laufen.
6. **Pixel im Shopify-Kanal hinterlegen**, nicht im Theme-Code.
   ⛔ **Kein `consent.js`, kein eigenes Skript.** Seit dem 07.08.2026 gibt es keine selbstgebaute
   Website mehr — Shopify ist das Frontend. Die Einwilligung steuert Shopify selbst unter
   **Einstellungen → Kundendatenschutz**; der Kanal feuert erst danach. Ein von Hand eingebautes
   Pixel umgeht genau diese Sperre und wäre ein Datenschutzverstoß, kein Feature.

**Pixel-IDs je Marke** stehen in `07_Dropshipping\CLAUDE.md`. Stand 08/2026 existiert genau ein
Pixel: **`2475060593004232`** (unter dem Namen Ordvik angelegt, die Marke ist aufgegeben —
**der Datensatz besteht weiter**). Für Katzenkorb ist noch keiner angelegt.
⚠️ Die alte ID `1695156551761856` ist **tot und im Konto nicht mehr vorhanden** — sie
taucht in älteren Notizen noch auf. **Nicht wiederbeleben, keinen Kanal deswegen deinstallieren.**

---

## ⛔ Tracking gilt erst als belegt, wenn ein Kauf angekommen ist

Der häufigste Selbstbetrug: „Datensatz empfängt Events" wird für funktionierendes Tracking
gelesen. Es beweist nur, dass **`PageView`** ankommt.

**Belegt ist das Tracking erst, wenn im Events Manager `Purchase` steht.** Bis dahin:
- Die **Testbestellung ist der Funktionsnachweis** — nicht nur die Warenprüfung.
- „Connection pending" bei der **Conversions API** heißt: serverseitig läuft noch nichts.
- Ohne `Purchase` optimiert Meta auf ein Ereignis, das es nie sieht. Man zahlt für Klicks und
  kauft sich blinde Daten.

⛔ **Conversions-API-Gateway nicht buchen.** Das ist ein selbst gehosteter AWS-Server auf eigene
Kosten. Die CAPI ist beim Datensatz ohnehin aktiv, der Shopify-Kanal liefert serverseitig.

---

## ⛔ Was der Assistent nicht tut

- **keine Kampagne anlegen**
- **nichts bezahlen**, keine Zahlungsmethode hinterlegen
- **kein OAuth bestätigen**, keine Nutzungsbedingungen akzeptieren

**Vorbereiten bis zum letzten Klick, dann übergeben.** Für alles, was nur der Inhaber klicken
kann: nummerierte Anleitung mit **exakten Menünamen**, keine Prosa.
