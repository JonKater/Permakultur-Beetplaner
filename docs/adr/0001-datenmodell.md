# ADR 0001 – Einheitliches Domänenmodell für Pflanzen, Beobachtungen und Regeln

- **Status:** angenommen
- **Datum:** 2026-07-27
- **Betrifft:** PKB-001, PKB-003, PKB-005; Vorarbeit für PKB-002 und PKB-004

## Kontext

Das Projekt hatte drei Pflanzendatensätze, die nichts voneinander wussten:

| Quelle | Inhalt | Problem |
|---|---|---|
| `src/data.ts` | 18 Kulturpflanzen | Wissen, UI-Icons und Saison in einem Objekt vermischt |
| `src/gardenData.ts` (Branch `garden-overview`) | 14 Marker der Handskizze | Taxon-Wissen und Standort vermischt, Position in Prozent |
| `00_INBOX/…2026-07-22.json` | 16 real bestimmte Pflanzen inkl. Wildvegetation | nie in den Code überführt |

Zusätzlich war `PlantId` ein hartcodierter Union-Typ. Jede neue Pflanze erforderte
eine Typänderung – ein Blocker für das Ziel „Saatgut- und Pflanzeninventar
vervollständigen" und für den geplanten Inbox-Import.

Die Vision verlangt Felder, die im alten Modell schlicht fehlten: Permakultur-Schichten,
Wurzeltiefe getrennt von Wurzelarchitektur, Zehrerklasse, ökologische Funktionen,
Bestimmungsstatus und Evidenzgrad.

## Entscheidungen

### 1. JSON ist die Quelle der Wahrheit, Zod definiert das Schema

Die Daten liegen in `src/data/*.json`, das Schema in `src/domain/schema.ts`.
TypeScript-Typen werden per `z.infer` abgeleitet, nicht doppelt gepflegt.

*Warum:* Die Vision fordert JSON-Exportierbarkeit, und der Inbox-Import (PKB-004)
braucht ohnehin Laufzeitvalidierung. Ein Validator statt zwei.

*Verworfen:* Daten weiter in `.ts` halten – keine Laufzeitvalidierung, für Agenten
und Menschen schlechter lesbar, nicht ohne Build exportierbar.

### 2. `PlantId` ist ein Slug-String, kein Union-Typ

Format `^[a-z0-9]+(?:-[a-z0-9]+)*$`, zur Laufzeit geprüft.

*Warum:* Neue Pflanzen sind reine Dateneinträge. Der Test
„nimmt eine neue Pflanze ohne Codeänderung an" sichert das ab.

*Preis:* Tippfehler in IDs fängt der Compiler nicht mehr. Dafür prüft
`checkIntegrity()` alle Fremdschlüssel, und der Test schlägt fehl.

### 3. Drei getrennte Konzepte statt einem Objekt

- **`plants.json`** – allgemeingültiges Artwissen. Gilt überall, nicht nur in Torgelow.
- **`observations.json`** – was konkret im Garten steht, mit Position, Entscheidung
  (erhalten/beobachten/begrenzen/entfernen), Begründung, Sicherheit und Datum.
- **`src/ui/plantVisuals.ts`** – Farbe und SVG-Glyph.

*Warum:* Ein Pfirsichbaum als Art ist etwas anderes als *der* Pfirsichbaum bei 2,2 m / 14,1 m.
Die Trennung ist Voraussetzung dafür, dieselbe Art mehrfach im Garten zu verorten (PKB-002).

Die Icons liegen getrennt, weil ein SVG-Glyph 200–300 Zeichen hat. Bei 43 Pflanzen
würde das die Wissensdatei unlesbar machen. Pflanzen ohne Icon bekommen automatisch
ein neutrales Blattsymbol und eine aus der ID abgeleitete Farbe.

### 4. Enum-Werte englisch und ASCII, Anzeigetexte deutsch mit Umlauten

Vorher kollidierten transliterierte Quelldaten („Moehren", `"unguenstig"`) mit
den echten Umlauten des Inbox-JSON. Jetzt: `"avoid"` im Datensatz, „Ungünstig"
in der Oberfläche, Übersetzung ausschließlich in `src/domain/labels.ts`.

### 5. Quellentyp pro Aussage, Evidenzgrad pro Datensatz

Jede Nachbarschaftsregel trägt `source.type`: `literature`, `experience` oder `assumption`.
Jeder Pflanzendatensatz trägt `evidence.level` und `evidence.basis`.

*Warum:* Das README forderte „Begründungen mit Quellen trennen von Erfahrungswerten",
die Design-Prinzipien fordern „Unsicherheit und Evidenzgrad explizit speichern".

**Ehrliche Einordnung des Ist-Standes:** Die angereicherten Felder (Wurzeltiefe,
Zehrerklasse, Wuchsmaße) beruhen auf Gartenbau-Allgemeinwissen und sind als
`medium` / „nicht quellenbelegt" markiert. Von 45 Regeln sind 17 als reine
Annahme gekennzeichnet. Das ist bewusst sichtbar statt geglättet.

### 6. Adapter statt Big-Bang-Refactor

`src/types.ts` und `src/data.ts` bleiben als `@deprecated` markierte Übergangsschicht
bestehen und übersetzen das neue Modell in die alten Formen. `App.tsx` nutzt lediglich
die zentrale Adapter-Suche; der restliche UI-Aufbau bleibt unverändert.

*Warum:* Kleinste wirksame Intervention – dasselbe Prinzip, das im Garten gilt.
Datenmodell und UI-Refactor bleiben getrennt reviewbar.

Alte localStorage-Stände bleiben lesbar: `rote_bete` wird über eine Alias-Tabelle
auf `rote-bete` aufgelöst.

## Konsequenzen

**Gewonnen**
- 18 → 43 Pflanzen, alle drei Altquellen zusammengeführt
- Wildvegetation und Gründüngung sind erstmals im Modell
- 27 Bestandsentscheidungen mit Begründung und Sicherheitsgrad
- Aussamungsrisiko ist abfragbar (`seedRiskWarnings`) → Grundlage für Warnungen
- Saatgutinventar verknüpft, unbestätigte Sortennamen als `verified: false`
- 25 Tests, vorher keine

**Verloren / Preis**
- Bundle wächst von 55 auf 82 kB gzip (Zod plus Daten). Vertretbar, aber messbar.
  Falls das stört: Validierung in ein Prebuild-Skript ziehen, dann fällt Zod
  aus dem Browser-Bundle.
- Compiler prüft Pflanzen-IDs nicht mehr; dafür Tests und `checkIntegrity()`.
- Zwei Dateien tragen `@deprecated` und müssen mit dem UI-Refactor verschwinden.

## Offene Punkte

- **Ordnerstruktur:** App-Daten liegen unter `src/data/`, nicht in der geplanten
  GTD-Struktur (`03_RESOURCES/`). Grund war die tsconfig-Reibung. Bewusst offen –
  entspricht der Frage „Wie sieht die verbindliche Root-Ordnerstruktur aus?"
- **Zonen** (`randzone`, `kernzone`, `teichzone`, `laube`) sind in Beobachtungen
  referenziert, aber noch nicht als eigene Datei modelliert. Kommt mit PKB-002.
- 17 Regeln sind Annahmen und brauchen Quellenbelege oder Erfahrungswerte.
- Fotos sind im Schema vorgesehen (`observation.photos`), aber noch nicht angebunden.
