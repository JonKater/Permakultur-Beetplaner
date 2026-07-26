/**
 * @deprecated Übergangsschicht für die bestehende Oberfläche.
 *
 * Das verbindliche Domänenmodell liegt in `src/domain/schema.ts`.
 * Diese Datei bildet nur noch die alten Formen ab, damit `App.tsx` beim
 * Datenmodell-Umbau weitgehend unverändert bleiben konnte. Sie entfällt mit dem
 * UI-Refactor (siehe docs/adr/0001).
 */

/** Früher ein hartcodierter Union-Typ, jetzt ein freier Slug. */
export type PlantId = string;

export type Polarity = "gut" | "neutral" | "unguenstig";

export interface Season {
  vorziehen?: number[];
  aussaat?: number[];
  pflanzen?: number[];
  ernte?: number[];
  hinweis?: string;
}

export interface Plant {
  id: PlantId;
  name: string;
  familie: string;
  rolle: string[];
  beschreibung: string;
  iconColor: string;
  glyph: string;
  saison: Season;
}

export interface CompanionRule {
  a: PlantId;
  b: PlantId;
  polarity: Polarity;
  tags: string[];
  begruendung: string;
}

export interface BedPlan {
  name: string;
  cols: number;
  rows: number;
  widthMeters: number;
  depthMeters: number;
  location: string;
  notes: string;
  cells: Array<PlantId | null>;
}

export interface PairResult {
  a: PlantId;
  b: PlantId;
  rule: CompanionRule;
  cellA: number;
  cellB: number;
}
