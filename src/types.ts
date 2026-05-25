export type PlantId =
  | "tomate"
  | "basilikum"
  | "moehren"
  | "zwiebeln"
  | "bohnen"
  | "kuerbis"
  | "zucchini"
  | "rote_bete"
  | "kartoffeln"
  | "mangold"
  | "salat"
  | "radieschen"
  | "mais"
  | "knoblauch"
  | "erdbeeren"
  | "gurken"
  | "dill"
  | "borretsch";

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
