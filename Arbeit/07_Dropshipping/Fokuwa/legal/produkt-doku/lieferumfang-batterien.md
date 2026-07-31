# Lieferumfang & Batterien je Produkt

*Pflichtdokumentation nach BRIEFING Teil 11: „Lieferumfang pro Produkt beim Seller abfragen und in `legal/produkt-doku/` dokumentieren."*
*Grund: Das Batteriegesetz (BattG) greift nur bei Produkten, die **mit** Batterie oder Akku geliefert werden. Ohne mitgelieferte Batterie entsteht keine Registrierungspflicht für dieses Produkt — die ElektroG-/WEEE-Pflicht für das Gerät selbst bleibt davon unberührt.*

Stand: 19.07.2026

| SKU | Produkt | Elektronik | Stromquelle | Batterie im Lieferumfang | BattG-Pflicht | Quelle |
|---|---|---|---|---|---|---|
| **FW-LB01** | Timer-Box groß | ja | 2 × AA | **NEIN** ✅ | **entfällt** | User-Bestätigung 19.07. + Herstellerlisting |
| **FW-EP01** | Fokus-Ohrstöpsel | **keine** | — | nein | **entfällt** | Listing-Spezifikation: „Elektronisch: Nein", „Sind Batterien im Lieferumfang enthalten? no" |
| **FW-PT01** | Fokus-Würfel | ja | **fest eingebauter Akku** | **entfällt** (nicht wechselbar) | **JA — BattG greift** | ✅ **geklärt 19.07.** (User-Bestätigung + USB-C-Buchse auf Produktbild `FW-PT01-3` sichtbar). Gerät lädt über USB-C, Akku ist nicht entnehmbar |
| **FW-LB02** | Timer-Box klein | ja | [OFFEN] | **[OFFEN]** ⚠️ | **[OFFEN]** | Listing macht keine Angabe — beim Verkäufer abfragen |

## Was daraus folgt

**Für Deutsche Recycling / die Registrierung:**
- **ElektroG/WEEE** wird für alle drei elektronischen Geräte (FW-LB01, FW-PT01, FW-LB02) gebraucht — unabhängig von der Batteriefrage. Läuft bereits.
- **BattG** wird für FW-LB01 **nicht** gebraucht (Batterien liegen nicht bei). Für **FW-PT01 wird es gebraucht** — der Akku ist fest eingebaut, und ein Gerätealtakku ist eine Batterie im Sinne des BattG, auch wenn er nicht entnehmbar ist. Für **FW-LB02 weiterhin offen**.
- ⚠️ **Folge für den Rücknahme-Hinweis:** Weil der Akku des Würfels nicht wechselbar ist, muss das Gerät am Ende **komplett** in die Elektro-Altgeräte-Sammlung — nicht in die Batterietonne. Genau so steht es im GPSR-Block auf `web/fokus-wuerfel.html`.
- FW-EP01 ist kein Elektrogerät und fällt aus beidem heraus.

**Nächster Schritt:** Nur noch **FW-LB02** ist offen — beim Verkäufer nachfragen, ob Batterien beiliegen oder ein Akku verbaut ist.

**An Deutsche Recycling weitergeben (Stand 19.07.):** FW-PT01 hat einen **fest eingebauten, wiederaufladbaren Akku (Ladung über USB-C)**. Das gehört in die Registrierung, weil die Anfrage bisher von „Batterie ja/nein" ausging. Ein nicht entnehmbarer Geräteakku wird anders behandelt als lose Wechselbatterien.

**Auf der Website ist es bereits korrekt abgebildet:** Bei der großen Box steht im Datenblatt „2 × AA-Batterien — nicht im Lieferumfang" und in der FAQ eine klare Antwort. Bei den beiden offenen Produkten steht kein Wort zur Stromversorgung — bewusst, statt zu raten.
