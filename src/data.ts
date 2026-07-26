/**
 * @deprecated Adapter zwischen dem neuen Domänenmodell und der bestehenden Oberfläche.
 *
 * Vorher: hier lagen die Daten. Jetzt: hier werden die validierten Daten aus
 * `src/data/*.json` in die alten Formen übersetzt, damit `App.tsx` bis auf die
 * zentrale Suche unverändert weiterläuft. Neue Features greifen direkt auf
 * `src/domain/registry` zu.
 */
import { companionRules as domainRules, cropPlants, plantById as domainById } from "./domain/registry";
import { monthsShort as domainMonths, rolesFor } from "./domain/labels";
import type { Polarity as DomainPolarity } from "./domain/schema";
import { visualFor } from "./ui/plantVisuals";
import type { BedPlan, CompanionRule, Plant, PlantId, Polarity } from "./types";

const polarityMap: Record<DomainPolarity, Polarity> = {
  good: "gut",
  neutral: "neutral",
  avoid: "unguenstig",
};

/** IDs aus alten localStorage-Ständen, die umbenannt wurden. */
const idAliases: Record<string, string> = {
  rote_bete: "rote-bete",
};

export function canonicalPlantId(id: PlantId): PlantId {
  return idAliases[id] ?? id;
}

const legacyIdsByCanonical = new Map<string, string[]>();
for (const [legacyId, canonicalId] of Object.entries(idAliases)) {
  const aliases = legacyIdsByCanonical.get(canonicalId) ?? [];
  aliases.push(legacyId);
  legacyIdsByCanonical.set(canonicalId, aliases);
}

const searchAliases: Record<string, string[]> = {
  basilikum: ["Kräuter"],
  dill: ["Kräuter"],
  borretsch: ["Kräuter"],
};

export const plants: Plant[] = cropPlants.map((plant) => {
  const visual = visualFor(plant.id);
  return {
    id: plant.id,
    name: plant.names.de,
    familie: plant.family,
    rolle: rolesFor(plant),
    beschreibung: plant.description,
    iconColor: visual.color,
    glyph: visual.glyph,
    saison: {
      vorziehen: plant.season.sowIndoor,
      aussaat: plant.season.sowOutdoor,
      pflanzen: plant.season.plant,
      ernte: plant.season.harvest,
      hinweis: plant.season.note,
    },
  };
});

const byId: Record<PlantId, Plant> = Object.fromEntries(plants.map((plant) => [plant.id, plant]));

// Alte IDs weiter auflösbar halten, damit gespeicherte Beetpläne nicht brechen.
for (const [oldId, newId] of Object.entries(idAliases)) {
  if (byId[newId]) byId[oldId] = byId[newId];
}

/** Enthält alle Pflanzen aus der Palette plus Aliase für umbenannte IDs. */
export const plantById = byId;

export const companionRules: CompanionRule[] = domainRules
  .filter((rule) => domainById[rule.a] && domainById[rule.b])
  .flatMap((rule) => {
    const aIds = [rule.a, ...(legacyIdsByCanonical.get(rule.a) ?? [])];
    const bIds = [rule.b, ...(legacyIdsByCanonical.get(rule.b) ?? [])];
    return aIds.flatMap((a) =>
      bIds.map((b) => ({
        a,
        b,
        polarity: polarityMap[rule.polarity],
        tags: rule.tags,
        begruendung: rule.rationale,
      })),
    );
  });

function normalizeSearchText(value: string): string {
  return value
    .toLocaleLowerCase("de-DE")
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss");
}

/** Durchsucht den UI-Adapter einschließlich stabiler IDs und alter Suchbegriffe. */
export function searchPlants(query: string): Plant[] {
  const needle = normalizeSearchText(query.trim());
  if (!needle) return plants;

  return plants.filter((plant) => {
    const domainPlant = domainById[plant.id];
    const searchable = [
      plant.id,
      plant.name,
      plant.familie,
      ...plant.rolle,
      ...(domainPlant?.names.aliases ?? []),
      ...(searchAliases[plant.id] ?? []),
    ].join(" ");
    return normalizeSearchText(searchable).includes(needle);
  });
}

export const monthsShort = domainMonths;

export const defaultPlan: BedPlan = {
  name: "Kleingarten-Beet",
  cols: 6,
  rows: 4,
  widthMeters: 3,
  depthMeters: 1.2,
  location: "sonnig, windgeschützt",
  notes: "Kompost vor Starkzehrern einarbeiten. Nach Eisheiligen frostempfindliche Pflanzen setzen.",
  cells: new Array(24).fill(null),
};

export const exampleCells: Array<PlantId | null> = [
  "tomate", "basilikum", "moehren", "zwiebeln", "erdbeeren", "knoblauch",
  "tomate", "basilikum", "moehren", "dill", null, "borretsch",
  "mais", "bohnen", "kuerbis", "gurken", "dill", null,
  "mais", "bohnen", "kuerbis", null, null, null,
];
