import type {
  EcoFunction,
  Feeder,
  Layer,
  Lifespan,
  Observation,
  Plant,
  PlantStatus,
  Source,
} from "./schema";

/**
 * Einzige Stelle für die Übersetzung technischer Enum-Werte in Anzeigetexte.
 * Enums bleiben englisch und ASCII, die Oberfläche bleibt deutsch.
 */

export const layerLabels: Record<Layer, string> = {
  canopy: "Kronenschicht",
  understory: "Niedrige Baumschicht",
  shrub: "Strauchschicht",
  herb: "Krautschicht",
  groundcover: "Bodendeckerschicht",
  rhizosphere: "Wurzelschicht",
  vine: "Kletter- und Rankpflanzen",
};

export const ecoFunctionLabels: Record<EcoFunction, string> = {
  "nitrogen-fixing": "Stickstoffbindung",
  "pollinator-forage": "Bestäuberweide",
  biomass: "Biomasse",
  "pest-confusion": "Schädlingsverwirrung",
  "pest-trap": "Fangpflanze",
  habitat: "Habitat",
  "soil-loosening": "Bodenlockerung",
  "nutrient-mining": "Nährstofferschließung",
  "ground-cover": "Bodenbedeckung",
  windbreak: "Windschutz",
  trellis: "Rankhilfe",
  "edible-yield": "Essbarer Ertrag",
};

export const feederLabels: Record<Feeder, string> = {
  heavy: "Starkzehrer",
  medium: "Mittelzehrer",
  light: "Schwachzehrer",
};

export const lifespanLabels: Record<Lifespan, string> = {
  annual: "Einjährig",
  biennial: "Zweijährig",
  perennial: "Mehrjährig",
  woody: "Verholzend",
};

export const statusLabels: Record<PlantStatus, string> = {
  crop: "Kultur",
  "wild-beneficial": "Wildpflanze, erhaltenswert",
  "wild-manage": "Wildpflanze, kontrollbedürftig",
  "green-manure": "Gründüngung",
  unknown: "Bestimmung offen",
};

export const decisionLabels: Record<Observation["decision"], string> = {
  keep: "Erhalten",
  observe: "Beobachten",
  limit: "Begrenzen",
  remove: "Entfernen",
};

export const confidenceLabels: Record<Observation["confidence"], string> = {
  high: "Sicher",
  medium: "Wahrscheinlich",
  low: "Unsicher",
};

export const sourceLabels: Record<Source["type"], string> = {
  literature: "Literatur",
  experience: "Erfahrungswert",
  assumption: "Annahme",
};

export const polarityLabels = {
  good: "Gut",
  neutral: "Neutral",
  avoid: "Ungünstig",
} as const;

export const rootDepthLabels = {
  shallow: "Flachwurzler",
  medium: "Mitteltief",
  deep: "Tiefwurzler",
} as const;

export const rootArchitectureLabels = {
  taproot: "Pfahlwurzel",
  fibrous: "Faserwurzel",
  rhizome: "Rhizom",
  tuber: "Knolle",
  bulb: "Zwiebel",
  woody: "Verholzt",
} as const;

export const waterLabels = { low: "Trocken", medium: "Mittel", high: "Feucht" } as const;
export const lightLabels = { "full-sun": "Volle Sonne", "part-shade": "Halbschatten", shade: "Schatten" } as const;

export const monthsShort = [
  "Jan", "Feb", "Mär", "Apr", "Mai", "Jun",
  "Jul", "Aug", "Sep", "Okt", "Nov", "Dez",
];

/**
 * Kurze Rollenbeschreibung, abgeleitet statt doppelt gepflegt.
 * Ersetzt das frühere frei getippte Feld `rolle`.
 */
export function rolesFor(plant: Plant): string[] {
  const roles: string[] = [];
  if (plant.feeder) roles.push(feederLabels[plant.feeder]);
  roles.push(lifespanLabels[plant.lifespan]);
  for (const fn of plant.functions) {
    if (fn !== "edible-yield") roles.push(ecoFunctionLabels[fn]);
  }
  return roles;
}
