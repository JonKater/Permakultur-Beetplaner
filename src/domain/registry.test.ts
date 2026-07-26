import { describe, expect, it } from "vitest";
import {
  checkIntegrity,
  companionRules,
  cropPlants,
  isWellSourced,
  observations,
  pairKey,
  plantById,
  plants,
  ruleFor,
  seedRiskWarnings,
  seeds,
} from "./registry";
import {
  companionsFileSchema,
  isoDate,
  observationsFileSchema,
  plantSchema,
  plantsFileSchema,
  rangeCm,
  seedsFileSchema,
} from "./schema";
import { rolesFor } from "./labels";

describe("Datenbestand", () => {
  it("lädt und validiert alle Dateien", () => {
    expect(plants.length).toBeGreaterThan(0);
    expect(companionRules.length).toBeGreaterThan(0);
    expect(observations.length).toBeGreaterThan(0);
    expect(seeds.length).toBeGreaterThan(0);
  });

  it("hat keine Integritätsprobleme", () => {
    expect(checkIntegrity()).toEqual([]);
  });

  it("hat eindeutige Pflanzen-IDs", () => {
    const ids = plants.map((plant) => plant.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("liefert für jede Pflanze mindestens eine Schicht", () => {
    for (const plant of plants) {
      expect(plant.layers.length, `${plant.id} ohne Schicht`).toBeGreaterThan(0);
    }
  });

  it("gibt für jede Pflanze einen Evidenzgrad an", () => {
    for (const plant of plants) {
      expect(["high", "medium", "low"]).toContain(plant.evidence.level);
      expect(plant.evidence.basis.length, `${plant.id} ohne Evidenzbasis`).toBeGreaterThan(0);
    }
  });

  it("hat plausible Wuchsmaße (min <= max)", () => {
    for (const plant of plants) {
      expect(plant.size.height[0], `${plant.id} Höhe`).toBeLessThanOrEqual(plant.size.height[1]);
      expect(plant.size.width[0], `${plant.id} Breite`).toBeLessThanOrEqual(plant.size.width[1]);
    }
  });

  it("weist unmögliche Kalenderdaten ab", () => {
    expect(isoDate.safeParse("2026-99-99").success).toBe(false);
    expect(isoDate.safeParse("2026-02-30").success).toBe(false);
  });

  it("weist umgekehrte Wertebereiche ab", () => {
    expect(rangeCm.safeParse([100, 10]).success).toBe(false);
  });

  it("weist doppelte Schlüssel in Datendateien ab", () => {
    expect(plantsFileSchema.safeParse([plants[0], plants[0]]).success).toBe(false);
    expect(observationsFileSchema.safeParse([observations[0], observations[0]]).success).toBe(false);
    expect(seedsFileSchema.safeParse([seeds[0], seeds[0]]).success).toBe(false);
    expect(companionsFileSchema.safeParse([companionRules[0], companionRules[0]]).success).toBe(false);
  });
});

describe("Nachbarschaftsregeln", () => {
  it("findet Regeln unabhängig von der Reihenfolge", () => {
    const rule = companionRules[0];
    expect(ruleFor(rule.a, rule.b)).toEqual(ruleFor(rule.b, rule.a));
  });

  it("behandelt gleiche Arten als neutral", () => {
    expect(ruleFor("tomate", "tomate").polarity).toBe("neutral");
  });

  it("fällt bei unbekannten Paaren auf neutral zurück", () => {
    const rule = ruleFor("tomate", "thymian");
    expect(rule.polarity).toBe("neutral");
    expect(rule.source.type).toBe("assumption");
  });

  it("erzeugt symmetrische Paarschlüssel", () => {
    expect(pairKey("a", "b")).toBe(pairKey("b", "a"));
  });

  it("trennt belegte Aussagen von Annahmen", () => {
    const sourced = companionRules.filter(isWellSourced);
    expect(sourced.length).toBeGreaterThan(0);
    expect(sourced.length).toBeLessThan(companionRules.length);
  });

  it("kennt den bekannten Nachtschatten-Konflikt", () => {
    expect(ruleFor("tomate", "kartoffeln").polarity).toBe("avoid");
  });
});

describe("Bestandsaufnahme", () => {
  it("markiert Bestände mit Aussamungsrisiko", () => {
    expect(seedRiskWarnings.length).toBeGreaterThan(0);
    for (const warning of seedRiskWarnings) {
      expect(warning.seedRisk).toBe(true);
      expect(warning.decision).not.toBe("remove");
    }
  });

  it("erlaubt unbestimmte Funde ohne Pflanzenreferenz", () => {
    const unresolved = observations.filter((observation) => observation.plantId === null);
    expect(unresolved.length).toBeGreaterThan(0);
    for (const observation of unresolved) {
      expect(observation.label.length).toBeGreaterThan(0);
    }
  });

  it("begründet jede Entfernungsentscheidung", () => {
    for (const observation of observations.filter((o) => o.decision === "remove")) {
      expect(observation.reason.length, `${observation.id} ohne Begründung`).toBeGreaterThan(0);
    }
  });
});

describe("Erweiterbarkeit", () => {
  it("nimmt eine neue Pflanze ohne Codeänderung an", () => {
    const result = plantSchema.safeParse({
      id: "pastinake",
      names: { de: "Pastinake", scientific: "Pastinaca sativa" },
      family: "Doldenblütler",
      status: "crop",
      lifespan: "biennial",
      layers: ["rhizosphere"],
      functions: ["edible-yield", "soil-loosening"],
      feeder: "medium",
      root: { depth: "deep", architecture: "taproot" },
      site: { light: ["full-sun"], water: "medium" },
      size: { height: [40, 60], width: [20, 30] },
      season: { sowOutdoor: [3, 4], harvest: [10, 11, 12] },
      evidence: { level: "medium", basis: "Gartenbau-Allgemeinwissen" },
    });
    expect(result.success).toBe(true);
  });

  it("weist fehlerhafte Datensätze ab", () => {
    expect(plantSchema.safeParse({ id: "Groß_Falsch", names: { de: "x" } }).success).toBe(false);
  });

  it("leitet Rollen aus strukturierten Feldern ab", () => {
    const roles = rolesFor(plantById.tomate);
    expect(roles).toContain("Starkzehrer");
    expect(roles).toContain("Einjährig");
  });

  it("stellt nur anbaubare Pflanzen für die Palette bereit", () => {
    expect(cropPlants.length).toBeLessThan(plants.length);
    for (const plant of cropPlants) {
      expect(["crop", "green-manure"]).toContain(plant.status);
    }
  });
});
