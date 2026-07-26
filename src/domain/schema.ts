import { z } from "zod";

/**
 * Single Source of Truth für das Domänenmodell.
 *
 * Konventionen:
 * - Enum-Werte sind englisch und ASCII-only (stabil für JSON, Sortierung, URLs).
 * - Alle Anzeigetexte sind deutsch mit echten Umlauten (UTF-8).
 * - IDs sind stabile Slugs, keine Union-Typen: neue Pflanzen brauchen keine Codeänderung.
 */

export const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "ID muss ein Kleinbuchstaben-Slug sein");

export const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Datum muss ISO-Format YYYY-MM-DD haben")
  .refine((value) => {
    const [year, monthValue, day] = value.split("-").map(Number);
    const date = new Date(Date.UTC(year, monthValue - 1, day));
    return (
      date.getUTCFullYear() === year &&
      date.getUTCMonth() === monthValue - 1 &&
      date.getUTCDate() === day
    );
  }, "Datum muss ein gültiger Kalendertag sein");

export const month = z.number().int().min(1).max(12);

/** Die sieben Permakultur-Schichten. Eine Pflanze kann mehreren angehören. */
export const layerSchema = z.enum([
  "canopy", // Kronenschicht
  "understory", // Niedrige Baumschicht
  "shrub", // Strauchschicht
  "herb", // Krautschicht
  "groundcover", // Bodendeckerschicht
  "rhizosphere", // Wurzelschicht
  "vine", // Kletter- und Rankpflanzen
]);

/** Ökologische Funktionen — bewusst mehrfach zuweisbar. */
export const ecoFunctionSchema = z.enum([
  "nitrogen-fixing",
  "pollinator-forage",
  "biomass",
  "pest-confusion",
  "pest-trap",
  "habitat",
  "soil-loosening",
  "nutrient-mining",
  "ground-cover",
  "windbreak",
  "trellis",
  "edible-yield",
]);

/** Zehrerklasse. */
export const feederSchema = z.enum(["heavy", "medium", "light"]);

export const lifespanSchema = z.enum(["annual", "biennial", "perennial", "woody"]);

/** Wurzeltiefe und -architektur getrennt modelliert (Anforderung aus dem Inbox-Input). */
export const rootSchema = z.object({
  depth: z.enum(["shallow", "medium", "deep"]),
  architecture: z.enum(["taproot", "fibrous", "rhizome", "tuber", "bulb", "woody"]),
});

export const siteSchema = z.object({
  light: z.array(z.enum(["full-sun", "part-shade", "shade"])).min(1),
  water: z.enum(["low", "medium", "high"]),
  soil: z.array(z.string()).default([]),
});

/** Wuchsmaße in cm als [min, max]. */
export const rangeCm = z
  .tuple([z.number().nonnegative(), z.number().nonnegative()])
  .refine(([minimum, maximum]) => minimum <= maximum, "Minimum darf Maximum nicht überschreiten");

export const seasonSchema = z.object({
  sowIndoor: z.array(month).default([]),
  sowOutdoor: z.array(month).default([]),
  plant: z.array(month).default([]),
  harvest: z.array(month).default([]),
  note: z.string().default(""),
});

/**
 * Evidenzgrad pro Datensatz. Macht sichtbar, worauf eine Angabe beruht,
 * statt alles gleich sicher aussehen zu lassen.
 */
export const evidenceSchema = z.object({
  level: z.enum(["high", "medium", "low"]),
  basis: z.string(),
  verifiedAt: isoDate.nullable().default(null),
});

/** Rolle der Pflanze im Projektkontext. */
export const plantStatusSchema = z.enum([
  "crop", // bewusst angebaute Kultur
  "wild-beneficial", // Spontanvegetation, erhaltenswert
  "wild-manage", // Spontanvegetation, kontrollbedürftig
  "green-manure", // Gründüngung
  "unknown", // Bestimmung offen
]);

export const plantSchema = z.object({
  id: slug,
  names: z.object({
    de: z.string().min(1),
    scientific: z.string().nullable().default(null),
    aliases: z.array(z.string()).default([]),
  }),
  family: z.string().default(""),
  status: plantStatusSchema,
  lifespan: lifespanSchema,
  layers: z.array(layerSchema).min(1),
  functions: z.array(ecoFunctionSchema).default([]),
  feeder: feederSchema.nullable().default(null),
  root: rootSchema,
  site: siteSchema,
  size: z.object({ height: rangeCm, width: rangeCm }),
  season: seasonSchema,
  evidence: evidenceSchema,
  description: z.string().default(""),
});

/** Herkunft einer fachlichen Aussage — trennt Literatur von Erfahrungswert. */
export const sourceSchema = z.object({
  type: z.enum(["literature", "experience", "assumption"]),
  ref: z.string().nullable().default(null),
});

export const companionRuleSchema = z.object({
  a: slug,
  b: slug,
  polarity: z.enum(["good", "neutral", "avoid"]),
  tags: z.array(z.string()).default([]),
  rationale: z.string(),
  source: sourceSchema,
});

/**
 * Eine reale Beobachtung im Garten — bewusst getrennt vom Taxon-Wissen.
 * plantId ist nullable, weil unbestimmte Funde trotzdem erfasst werden müssen.
 */
export const observationSchema = z.object({
  id: slug,
  plantId: slug.nullable().default(null),
  label: z.string().min(1),
  zone: slug.nullable().default(null),
  position: z.object({ xMeters: z.number(), yMeters: z.number() }).nullable().default(null),
  decision: z.enum(["keep", "observe", "limit", "remove"]),
  reason: z.string().default(""),
  confidence: z.enum(["high", "medium", "low"]),
  seedRisk: z.boolean().default(false),
  observedAt: isoDate.nullable().default(null),
  photos: z.array(z.string()).default([]),
});

export const seedItemSchema = z.object({
  id: slug,
  name: z.string().min(1),
  plantId: slug.nullable().default(null),
  category: z.enum(["vegetable", "herb", "flower", "green-manure", "unknown"]),
  varieties: z.array(z.string()).default([]),
  verified: z.boolean().default(false),
  note: z.string().default(""),
});

function uniqueBy<T>(
  items: T[],
  keyFor: (item: T) => string,
  label: string,
  context: z.RefinementCtx,
): void {
  const seen = new Set<string>();
  items.forEach((item, index) => {
    const key = keyFor(item);
    if (seen.has(key)) {
      context.addIssue({ code: "custom", message: `Doppelter ${label}: ${key}`, path: [index] });
    }
    seen.add(key);
  });
}

export const plantsFileSchema = z.array(plantSchema).superRefine((items, context) => {
  uniqueBy(items, (plant) => plant.id, "Pflanzenschlüssel", context);
});
export const companionsFileSchema = z.array(companionRuleSchema).superRefine((items, context) => {
  uniqueBy(items, (rule) => [rule.a, rule.b].sort().join("|"), "Regelpaar", context);
});
export const observationsFileSchema = z.array(observationSchema).superRefine((items, context) => {
  uniqueBy(items, (observation) => observation.id, "Beobachtungsschlüssel", context);
});
export const seedsFileSchema = z.array(seedItemSchema).superRefine((items, context) => {
  uniqueBy(items, (seed) => seed.id, "Saatgutschlüssel", context);
});

export type Layer = z.infer<typeof layerSchema>;
export type EcoFunction = z.infer<typeof ecoFunctionSchema>;
export type Feeder = z.infer<typeof feederSchema>;
export type Lifespan = z.infer<typeof lifespanSchema>;
export type Evidence = z.infer<typeof evidenceSchema>;
export type PlantStatus = z.infer<typeof plantStatusSchema>;
export type Plant = z.infer<typeof plantSchema>;
export type Source = z.infer<typeof sourceSchema>;
export type CompanionRule = z.infer<typeof companionRuleSchema>;
export type Observation = z.infer<typeof observationSchema>;
export type SeedItem = z.infer<typeof seedItemSchema>;
export type Polarity = CompanionRule["polarity"];

/** Plant-ID ist jetzt ein String, kein Union-Typ mehr. */
export type PlantId = string;
