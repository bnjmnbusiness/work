# Website veröffentlichen (Netlify)

*Stand: 2026-07-19*

---

## Der Ablauf — immer gleich

**1. Freigabe prüfen.** Im Ordner `07_Dropshipping` in PowerShell:
```powershell
.\00_FIRMA\50_Skripte\deploy.ps1 -Marke Ordvik
```

**2. Ergebnis lesen:**
- **STOPP (rot)** → nicht hochladen. Die genannten Stellen zuerst reparieren.
- **WARNUNG (gelb)** → hochladen erlaubt, aber als TODO notieren.
- **FREIGABE (grün)** → das Skript öffnet automatisch einen Ordner im Explorer.

**3. Nur den geöffneten Ordner hochladen.** Netlify → die Site → „Deploys" → den Ordner ins
Drag-and-Drop-Feld ziehen.

## Warum nicht direkt den Markenordner?

Weil bei Netlify **alles öffentlich abrufbar** wird, was im hochgeladenen Ordner liegt. Läge
`20_produkte.md` daneben, könnte jeder unter `ordvik.de/20_produkte.md` deine Einkaufspreise
und Lieferanten-Item-IDs lesen. Konkurrenten suchen genau danach.

Deshalb kopiert das Skript nur den geprüften Inhalt in einen Temp-Ordner. Wer den hochlädt,
kann den Fehler technisch nicht mehr machen.

## Was das Skript prüft

| Prüfung | Wirkung |
|---|---|
| Dateitypen außerhalb der Whitelist (`.md`, `.ps1`, …) | **blockiert** |
| AliExpress-Item-IDs (`1005…`), „Einkaufspreis", Admin-Links, IBAN, Privat-Mail, Werbekonto-ID | **blockiert** |
| Platzhalter `VARIANTE`, `META_PIXEL_ID`, `{{ }}` | **blockiert** |
| alicdn-Hotlinks, `TIKTOK_PIXEL_ID` | Warnung |

`TIKTOK_PIXEL_ID` blockiert bewusst nicht: `consent.js` prüft selbst ab und lädt dann nichts.

## Nach dem Deploy prüfen
1. Seite im **privaten Fenster** öffnen (sonst siehst du den Cache)
2. Cookie-Banner erscheint → „Akzeptieren" → im Meta-Events-Manager muss der PageView ankommen
3. Einen Kauf-Button klicken: landet der richtige Artikel mit dem richtigen Preis im Warenkorb?

## Wenn Änderungen nicht sichtbar werden
Netlify cached aggressiv. Erst privates Fenster, dann `Strg+F5`. Wenn es dann immer noch der
alte Stand ist, wurde der falsche Ordner hochgeladen — im Deploy-Log nachsehen, welche Dateien
angekommen sind.
