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
npm.cmd run typecheck
npm.cmd run build
```

## Aktueller Funktionsumfang

- Vite + React + TypeScript
- Pflanzen- und Mischkulturdaten in `src/data.ts`
- änderbares Beetraster
- Beetmasse, Standort und Notizen
- lokale Speicherung im Browser
- JSON-Export und Druckansicht
- Pflanzenpalette mit 12 Pflanzen
- Antippen zum Platzieren, Rechtsklick zum Leeren
- Beispielbeet
- Mischkultur-Score mit guten, neutralen und unguenstigen Nachbarschaften
- Saisonkalender mit Monatsfilter

## Gepruefter Stand

`npm.cmd run typecheck` und `npm.cmd run build` laufen erfolgreich. Die App wurde lokal unter `http://127.0.0.1:5173/` geoeffnet. Das Beispielbeet laedt, Score und Nachbarschaften werden berechnet, und es gab keine sichtbaren Konsolenfehler.

## Sinnvolle naechste Schritte

1. Praxisdaten fuer den Kleingarten
   - Standort/Frostzone, Licht, Wasserbedarf und Bodenart pro Beet.
   - Aussaat-, Pflanz- und Ernteaufgaben als Monatsliste.
   - Notizen pro Pflanze und Saison.
   - Vorjahresbelegung fuer Fruchtfolge und Stark-/Mittel-/Schwachzehrer.

2. Mobile Bedienung verbessern
   - Untere Aktionsleiste fuer ausgewaehlte Pflanze.
   - Groessere Rasterzellen und weniger Scroll-Wege.
   - Rueckgaengig/Wiederholen.
   - Direkte Suche in der Pflanzenpalette.

3. Inhaltlich wertvoller machen
   - Mehr Pflanzen fuer DACH/Kleingarten: Salate, Kohl, Kartoffeln, Erbsen, Radieschen, Mangold, Ringelblume, Tagetes, Kapuzinerkresse.
   - Begruendungen mit Quellen trennen von Erfahrungswerten.
   - Warnungen fuer problematische Wiederholungen, z. B. Tomaten/Kartoffeln und Kohlfolge.

## Alter Export

Der Perplexity-Export liegt weiterhin in `assets/` und kann bei Bedarf als Referenz dienen. Die aktive App wird jetzt aus `src/` gebaut.
