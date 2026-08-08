# ORDVIK — Kimi Code arbeitet ab jetzt auf deinem PC
*Stand 04.08.2026 · So läuft die Zusammenarbeit ab heute — einmal einrichten, dann immer dasselbe Spiel.*

---

## Das Prinzip (3 Schritte, immer gleich)

1. **Ich (Chat)** plane, recherchiere und schreibe dir eine fertige Anleitung + einen fertigen **Prompt**.
2. **Du** legst die Datei aus dem Chat in deinen Projektordner und pastest den Prompt in Kimi Code.
3. **Kimi Code** führt es auf deinem PC aus — Dateien ändern, Befehle laufen lassen — und zeigt dir jeden Schritt zur Bestätigung.

Mehr musst du nicht können. Kein Code lesen, keine Befehle auswendig wissen.

**Ehrlichkeit dazu:** Kimi Code arbeitet nicht von allein im Hintergrund. Du startest es pro Aufgabe, es fragt bei jedem Schritt. Das ist Absicht — das ist genau deine „letzter Klick"-Regel, eingebaut.

---

## Einmal-Setup heute (~15 Minuten)

1. **Dateien in den Projektordner legen.** Lade aus diesem Chat herunter und lege in den Ordner mit deinen 17 HTML-Dateien:
   - `REGELN.md` (die Hausordnung — liegt als eigene Datei bei)
   - `Ordvik — Messung und UTM.md`
   - `Ordvik — Muster-Ankunfts-Protokoll.md`
   - `Ordvik — Flanken schließen (Anleitung).md`
   - `Ordvik — Kimi Code auf deinem PC.md` (diese Datei)
   - `Ordvik — Wand-Übersicht.md`
   
   ⚠️ **NIEMALS in diesen Ordner:** `KIMI-UEBERGABE.md` — da stehen Einkaufspreise und Lieferantendaten drin, und alles im Projektordner kann zum Modell-Server geschickt werden. Die Übergabe bleibt im Obsidian-Vault. Die REGELN.md ist die bereinigte Version ohne Geheimzahlen.

2. **Terminal im Projektordner öffnen** (Ordner im Explorer → Rechtsklick → „In Terminal öffnen" bzw. Git Bash/PowerShell dort starten) und Kimi Code starten:
   ```
   kimi
   ```

3. **Einmalig im Kimi-Code-Fenster:**
   ```
   /init
   /import-from-cc-codex
   ```
   `/init` baut die AGENTS.md (Projektgedächtnis). `/import-from-cc-codex` holt deine neun `.claude/skills` mit — Kimi Code liest sie von da an automatisch mit. Danach: AGENTS.md öffnen und am Ende die Zeile ergänzen: `Vor jeder Aufgabe REGELN.md lesen und befolgen.`

4. **Git-Sicherungsnetz** (macht Prompt 1 unten gleich mit — du musst nichts davon verstehen, nur zusehen).

---

## Prompt 1 — Vertrauen aufbauen (nichts wird geändert)

Alles zwischen den Strichen kopieren und in Kimi Code einfügen:

---
```
Arbeite in diesem Projektordner (ordvik.de: 17 statische HTML-Dateien, cart.js, consent.js).
Wichtig: In diesem Lauf änderst du NICHTS am Code.

1. Lies zuerst die Datei REGELN.md und bestätige mir in fünf Sätzen, was du bei jeder Änderung NICHT tun darfst.
2. Prüfe: Gibt es hier schon ein Git-Repo? Falls nein: git init, eine .gitignore mit den üblichen Einträgen, und ein erster Commit „Stand vor Beginn der KI-Arbeit". (Das ist die einzige erlaubte Aktion in diesem Lauf.)
3. Lies consent.js (nur lesen!) und sag mir: In welchem localStorage-Key speichert es die Marketing-Einwilligung, und wie sieht der Wert aus?
4. Liste alle HTML-Dateien und prüfe: Ist consent.js auf jeder Seite eingebunden, und steht es vor dem schließenden </body>-Tag? Berichte Abweichungen.
5. Lies die Datei „Ordvik — Messung und UTM.md" und fasse in drei Sätzen zusammen, was dein nächster Auftrag sein wird.
```
---

**Was du dann siehst:** Kimi Code bestätigt die Regeln, findet den Consent-Key (damit ist der OFFEN-Punkt aus Phase 4 erledigt) und legt das Git-Sicherungsnetz an.

---

## Prompt 2 — Schritt 1 (Messung) umsetzen lassen

Tipp: Schreib vor dem Einfügen einmal `/plan` — dann zeigt Kimi Code dir erst den Plan, du bestätigst, dann läuft es.

---
```
Setze jetzt Schritt 1 aus der Datei „Ordvik — Messung und UTM.md" um:

1. Lege die Datei ordvik-utm.js exakt nach dem Code in der Anleitung an — aber ersetze den Platzhalter CONSENT_KEY durch den echten Key, den du aus consent.js ausgelesen hast.
2. Binde <script src="/ordvik-utm.js" defer></script> auf ALLEN Seiten direkt vor </body> ein — immer NACH dem consent.js-Script-Tag.
3. Du änderst NICHTS an cart.js, consent.js und keiner Zeile der Kaufkette.
4. Danach: git commit „Messung: ordvik-utm.js auf allen Seiten eingebunden".
5. Berichte mir: welche Dateien geändert (mit Zeilen), und beschreib mir in einfachen Worten, wie ich den Test aus Abschnitt 4 der Anleitung selbst mache (Browser, F12, mit und ohne Einwilligung).
```
---

**Danach du:** Den Selbsttest aus Abschnitt 4 der Messungs-Datei abhaken (Checkliste 1–3). Punkt 4–7 (Meta Pixel, Events Manager) bleiben deine Klicks — dauern 15 Minuten, Anleitung steht da.

---

## Prompt 3 — Regel-Check der bestehenden Seite (jederzeit, sicher)

---
```
Prüfe alle Seiten gegen REGELN.md Abschnitt „Inhalte": Suche nach Bewertungen/Sternen/Siegeln/„Bekannt aus", Streichpreisen, Countdowns, „wasserdicht", „Versand aus Deutschland", fremden Marken und Produkt-Claims ohne Nachmessung. Liste Fundstellen mit Datei und Zeile. Du änderst nichts.
```
---

## Was bewusst bei dir bleibt (kein Agent der Welt sollte das klicken)

- **Shopify Admin:** DSers deinstallieren, Shop-Namen, Order Printer — Datei „Flanken schließen", Schritt für Schritt.
- **Zoho-Mail-Anmeldung + DNS beim Registrar** (dein Konto, deine Domain).
- **2FA aktivieren** auf den acht Konten.
- **Muster-Protokoll ausdrucken** und abhaken, wenn das Paket da ist.
- **Versicherung:** Angebote einholen, abschließen — du.

## Sicherheitsrahmen (unverhandelbar)

- `/yolo` und `/afk` bleiben **aus** — immer.
- Keine Passwörter oder Schlüssel in Kimi Code eintippen. Wird danach gefragt: abbrechen, mir schreiben.
- Öffnet sich ein Browser mit „Autorisieren/Verknüpfen": das bist du, nicht der Agent.
- Läuft etwas schief: `git status` bzw. zurück zum letzten Commit — deshalb das Sicherungsnetz aus Prompt 1.

## Aufteilung (unverändert)

- **Claude Code (Max, bis 11.08.):** der große Umbau auf Astro — gleiches Prinzip, ich schreibe die Prompts dafür, wenn es so weit ist. REGELN.md gilt auch dort.
- **Kimi Code:** alles Kleine sofort (Messung, Checks, Fixes) und nach dem 11.08. der Standard für alles Weitere.
- **Ich (Chat):** Planung, Recherche, fertige Prompts, Review deiner Rückmeldungen.

**Wenn du unsicher bist, was Kimi Code dir gerade zeigt:** kopiere die Ausgabe hier in den Chat — ich lese sie und sage dir, ob du bestätigen kannst.
