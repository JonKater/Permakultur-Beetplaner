import companionsRaw from "../data/companions.json";
import observationsRaw from "../data/observations.json";
import plantsRaw from "../data/plants.json";
import seedsRaw from "../data/seeds.json";
import {
  companionsFileSchema,
  observationsFileSchema,
  plantsFileSchema,
  seedsFileSchema,
} from "./schema";
import type { CompanionRule, Observation, Plant, PlantId, Polarity, SeedItem } from "./schema";

/**
 * Lädt die Datendateien, validiert sie gegen das Schema und stellt Indexe bereit.
 *
 * Die Validierung läuft bewusst auch im Produktionsbuild: die Daten sollen später
 * aus der Inbox importiert werden, und ein stiller Datenfehler ist teurer als
 * die wenigen Millisekunden beim Start.
 */

function parseOrThrow<T>(
  schema: { safeParse: (input: unknown) => { success: boolean; data?: T; error?: unknown } },
  raw: unknown,
  file: string,
): T {
  const result = schema.safeParse(raw);
  if (!result.success || !result.data) {
    console.error(`Schemafehler in ${file}:`, result.error);
    throw new Error(`Datendatei ${file} entspricht nicht dem Schema.`);
  }
  return result.data;
}

export const plants: Plant[] = parseOrThrow(plantsFileSchema, plantsRaw, "plants.json");
export const companionRules: CompanionRule[] = parseOrThrow(
  companionsFileSchema,
  companionsRaw,
  "companions.json",
);
export const observations: Observation[] = parseOrThrow(
  observationsFileSchema,
  observationsRaw,
  "observations.json",
);
export const seeds: SeedItem[] = parseOrThrow(seedsFileSchema, seedsRaw, "seeds.json");

export const plantById: Record<PlantId, Plant> = Object.fromEntries(
  plants.map((plant) => [plant.id, plant]),
);

/** Nur die Arten, die man aktiv anbaut – für die Beetplanung. */
export const cropPlants: Plant[] = plants.filter(
  (plant) => plant.status === "crop" || plant.status === "green-manure",
);

/** Ungerichteter Schlüssel, damit a+b und b+a dieselbe Regel treffen. */
export function pairKey(a: PlantId, b: PlantId): string {
  return [a, b].sort().join("|");
}

const ruleIndex = new Map(companionRules.map((rule) => [pairKey(rule.a, rule.b), rule]));

export function ruleFor(a: PlantId, b: PlantId): CompanionRule {
  if (a === b) {
    return {
      a,
      b,
      polarity: "neutral",
      tags: [],
      rationale: "Gleiche Art – kein Mischkultureffekt, aber Sortenmischung ist möglich.",
      source: { type: "assumption", ref: null },
    };
  }
  return (
    ruleIndex.get(pairKey(a, b)) ?? {
      a,
      b,
      polarity: "neutral",
      tags: [],
      rationale: "Keine Wechselwirkung erfasst – als neutrale Nachbarschaft behandeln.",
      source: { type: "assumption", ref: null },
    }
  );
}

/** Hat die Regel eine belastbare Quelle oder ist sie nur eine Annahme? */
export function isWellSourced(rule: CompanionRule): boolean {
  return rule.source.type !== "assumption";
}

export const observationsByPlant = new Map<PlantId, Observation[]>();
for (const observation of observations) {
  if (!observation.plantId) continue;
  const list = observationsByPlant.get(observation.plantId) ?? [];
  list.push(observation);
  observationsByPlant.set(observation.plantId, list);
}

/** Bestände, die vor der Samenreife Aufmerksamkeit brauchen (PKB-003). */
export const seedRiskWarnings: Observation[] = observations.filter(
  (observation) => observation.seedRisk && observation.decision !== "remove",
);

/**
 * Prüft, ob alle Fremdschlüssel auflösbar sind. Wird im Test und beim
 * Inbox-Import verwendet; wirft nicht, sondern liefert die Fundstellen.
 */
export function checkIntegrity(): string[] {
  const problems: string[] = [];
  const known = new Set(plants.map((plant) => plant.id));

  for (const rule of companionRules) {
    if (!known.has(rule.a)) problems.push(`Regel verweist auf unbekannte Pflanze: ${rule.a}`);
    if (!known.has(rule.b)) problems.push(`Regel verweist auf unbekannte Pflanze: ${rule.b}`);
  }
  for (const observation of observations) {
    if (observation.plantId && !known.has(observation.plantId)) {
      problems.push(`Beobachtung ${observation.id} verweist auf unbekannte Pflanze: ${observation.plantId}`);
    }
  }
  for (const seed of seeds) {
    if (seed.plantId && !known.has(seed.plantId)) {
      problems.push(`Saatgut ${seed.id} verweist auf unbekannte Pflanze: ${seed.plantId}`);
    }
  }

  const seenPairs = new Set<string>();
  for (const rule of companionRules) {
    const key = pairKey(rule.a, rule.b);
    if (seenPairs.has(key)) problems.push(`Doppelte Regel für Paar: ${key}`);
    seenPairs.add(key);
  }

  return problems;
}

export type { CompanionRule, Observation, Plant, PlantId, Polarity, SeedItem };
