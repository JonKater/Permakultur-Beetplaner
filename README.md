# Permakultur-Beetplaner

Lokales Vite/React-Projekt zum Planen von Mischkultur-Beeten fuer Mitteleuropa.

## Lokal entwickeln

Abhaengigkeiten installieren:

```powershell
npm.cmd install
```

Dev-Server starten:

```powershell
npm.cmd run dev
```

Build pruefen:

```powershell
npm.cmd run check
```

## Aktueller Funktionsumfang

- Vite + React + TypeScript
- 43 validierte Pflanzendatensätze in `src/data/*.json`
- Zod-Domänenmodell für Pflanzen, Beobachtungen, Saatgut und Mischkulturregeln
- änderbares Beetraster
- Beetmasse, Standort und Notizen
- lokale Speicherung im Browser
- JSON-Export und Druckansicht
- Pflanzenpalette mit 28 anbaubaren Kulturen
- Antippen zum Platzieren, Rechtsklick zum Leeren
- Beispielbeet
- Mischkultur-Score mit guten, neutralen und unguenstigen Nachbarschaften
- Saisonkalender mit Monatsfilter

## Gepruefter Stand

`npm.cmd run check` führt Typecheck, 25 Tests und den Produktionsbuild erfolgreich aus. Ein Browser-Smoke-Test prüft das Beispielbeet, die Suche, alte `rote_bete`-Speicherstände und die Nachbarschaftsbewertung ohne Konsolenfehler.

## Sinnvolle naechste Schritte

1. Praxisdaten fuer den Kleingarten
   - Zonen und Beete als eigene Datensätze modellieren.
   - Aussaat-, Pflanz- und Ernteaufgaben als Monatsliste.
   - Notizen pro Pflanze und Saison.
   - Vorjahresbelegung fuer Fruchtfolge und Stark-/Mittel-/Schwachzehrer.

2. Mobile Bedienung verbessern
   - Untere Aktionsleiste fuer ausgewaehlte Pflanze.
   - Groessere Rasterzellen und weniger Scroll-Wege.
   - Rueckgaengig/Wiederholen.
   - Filter nach Schicht, Funktion und Standortanspruch.

3. Inhaltlich wertvoller machen
   - Die 17 als Annahme markierten Mischkulturregeln mit Quellen oder Erfahrungswerten belegen.
   - Beobachtungsfotos und Inbox-Import anbinden.
   - Warnungen fuer problematische Wiederholungen, z. B. Tomaten/Kartoffeln und Kohlfolge.

## Alter Export

Der Perplexity-Export liegt weiterhin in `assets/` und kann bei Bedarf als Referenz dienen. Die aktive App wird jetzt aus `src/` gebaut.
