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

| Marke | Shopify-Richtlinien | eigene Rechtsseiten | Vom Nutzer freigegeben |
|---|---|---|---|
| Mysvik | 2026-07-23 | keine eigenen (verlinkt auf Shopify) | `[OFFEN]` |
| Kvistra | 2026-07-23 | keine eigenen (verlinkt auf Shopify) | `[OFFEN]` |
| Ordvik | 2026-07-23 | 2026-07-23 (`website/widerruf.html`) | `[OFFEN]` |
| Sipra | 2026-07-23 | `[OFFEN: noch keine website/ geprüft]` | `[OFFEN]` |
| Katana (Arbeitstitel) | — (kein Store) | 2026-07-23 (war von Anfang an korrekt) | `[OFFEN]` |
| Fokuwa 🔒 | eigene Doku | eigene Doku | eigene Doku |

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
  die die tatsächlich eingesetzten Dienste (Meta-Pixel, Netlify, Shopify) benennt, fehlt.
  → `[OFFEN]`, gehört ins TODO jeder Marke.

## Hinweis zur Haftung
Diese Texte sind sorgfältige Vorlagen, **keine Rechtsberatung**. Vor dem Livegang sollte ein
Rechtstexte-Dienst (z. B. IT-Recht-Kanzlei, Händlerbund, ~10 €/Monat) eingebunden werden —
der aktualisiert automatisch bei Gesetzesänderungen und haftet mit. Das ist die günstigste
Versicherung im ganzen Projekt.
