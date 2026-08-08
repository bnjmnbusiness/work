# Ausrollstand der Rechtstexte

*Stand: 2026-07-23 · Verhindert, dass fünf Shops fünf verschiedene Fassungen zeigen.*

**Lesart:** Ist der Master **jünger** als das Ausrolldatum einer Marke → dort besteht Handlungsbedarf.

---

## Master-Texte
Liegen in `10_master-rechtstexte.md`. Enthalten Impressum, Kontakt, Versand, Widerruf (14 Tage)
und AGB inklusive §19-Klausel. Personendaten kommen aus `..\01_STAMMDATEN.md`, nur der
Markenname wird je Shop getauscht.

**Master zuletzt geändert:** 2026-07-23 (Fristbeginn bei Teillieferungen ergänzt; § 19 in
AGB § 3 (1) ist jetzt der Standardtext statt der Alternative)

## Stand je Marke

**Seit 07.08.2026 gibt es nur noch eine Ausfertigung je Marke: die Shopify-Richtlinien.**
Die Spalte „eigene Rechtsseiten" ist entfallen — die selbstgebauten Websites sind aufgegeben,
Netlify ist gekündigt. Damit fällt auch die Doppelpflege weg, die bisher die häufigste Ursache
für zwei verschiedene Fassungen desselben Textes war.

| Marke | Shopify-Richtlinien | Vom Nutzer freigegeben |
|---|---|---|
| Ordvik | 2026-07-23 | `[OFFEN]` |
| Sipra | 2026-07-23 | `[OFFEN]` |
| Kelnora | 2026-07-23 (als Mysvik ausgerollt) | `[OFFEN]` |
| Fokuwa 🔒 | eigene Doku | eigene Doku |
| ~~Kvistra~~ | eingestellt 01.08.2026 | — |

⬜ **Zu prüfen:** Ob in den Shopify-Richtlinien der Marken noch auf eigene Rechtsseiten der
alten Domains verlinkt wird. Solche Links laufen jetzt ins Leere.

*Lyftra ist am 22.07.2026 aufgelöst und in Ordvik aufgegangen — siehe `10_MARKEN/Ordvik/CLAUDE.md`.*

⚠️ **Sipra stand bis 23.07. gar nicht in dieser Tabelle** und hatte deshalb denselben Fehler
unbemerkt live. Bei jedem neuen Store: **hier eine Zeile anlegen**, sonst fällt er durchs Raster.

## Wichtige Festlegungen
- **Widerruf: 14 Tage**, gesetzlich. Bewusst **kein** freiwilliges 30-Tage-Recht — wurde am
  13.07.2026 überall entfernt.
- **Fristbeginn: drei Absätze, nicht einer.** Das amtliche Muster (Anlage 1 zu Art. 246a § 1
  Abs. 2 Satz 2 EGBGB, Gestaltungshinweis 1) hat je einen Textbaustein für eine Ware b), für
  mehrere getrennt gelieferte Waren c) und für eine Ware in mehreren Teilsendungen d). Solange
  AGB § 5 (2) und die Versandbedingungen Teilsendungen ankündigen, sind **alle drei Pflicht** —
  am 23.07.2026 in Master, Mysvik, Kvistra, Ordvik und Sipra nachgezogen. Variante e)
  (regelmäßige Lieferung) entfällt, solange es keine Abos gibt.
- **§ 19 UStG ist der Normalfall, nicht die Ausnahme.** Im Master steht die § 19-Fassung seit
  23.07.2026 als Standardtext in AGB § 3 (1); die MwSt.-Fassung nur noch als eckiger
  Alternativblock für den Fall, dass die Kleinunternehmerregelung wegfällt. Live führen alle
  vier Stores bereits die § 19-Fassung (23.07. geprüft).
- **Shopifys AGB-Automatik nicht verwenden.** Die erzeugt US-Recht und ist für Deutschland untauglich.
- **Datenschutzerklärung** steht bei allen Stores noch auf Shopifys Automatik. Eine eigene,
  die die tatsächlich eingesetzten Dienste benennt, fehlt.
  → `[OFFEN]`, gehört ins TODO jeder Marke.
  **Tatsächlich eingesetzt sind, Stand 07.08.2026: Shopify** (Shop, Warenkorb, Kasse, Hosting)
  **und der Meta-Pixel.** `[OFFEN: vollständige Liste der Empfänger und Auftragsverarbeiter — erst prüfen, dann eintragen]`
- 🔴 **Klaviyo und Netlify dürfen in keinem Rechtstext mehr auftauchen** (gekündigt, Konten
  gelöscht am 07.08.2026). Eine Datenschutzerklärung, die einen Empfänger nennt, an den keine
  Daten mehr fließen, ist unrichtig. **Netlify entfällt als Hoster ersatzlos — Shopify hostet.**
  ⬜ Bei jedem Store und in jedem Rechtstext gegenprüfen, ob die beiden noch drinstehen.

## Hinweis zur Haftung
Diese Texte sind sorgfältige Vorlagen, **keine Rechtsberatung**. Vor dem Livegang sollte ein
Rechtstexte-Dienst (z. B. IT-Recht-Kanzlei, Händlerbund, ~10 €/Monat) eingebunden werden —
der aktualisiert automatisch bei Gesetzesänderungen und haftet mit. Das ist die günstigste
Versicherung im ganzen Projekt.
