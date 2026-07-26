import { describe, expect, it } from "vitest";
import * as dataModule from "./data";
import type { Plant } from "./types";

function pairKey(a: string, b: string): string {
  return [a, b].sort().join("|");
}

describe("UI-Adapter", () => {
  it("kanonisiert alte Pflanzen-IDs vor der weiteren Verarbeitung", () => {
    const canonicalPlantId = (
      dataModule as typeof dataModule & { canonicalPlantId?: (id: string) => string }
    ).canonicalPlantId;

    expect(canonicalPlantId).toBeTypeOf("function");
    if (!canonicalPlantId) return;

    expect(canonicalPlantId("rote_bete")).toBe("rote-bete");
    expect(canonicalPlantId("rote-bete")).toBe("rote-bete");
  });

  it("bewertet die alte Rote-Bete-ID mit den kanonischen Regeln", () => {
    const rule = dataModule.companionRules.find(
      (candidate) => pairKey(candidate.a, candidate.b) === pairKey("rote_bete", "zwiebeln"),
    );

    expect(rule?.polarity).toBe("gut");
  });

  it("erhält die dokumentierten ASCII-Suchbegriffe", () => {
    const searchPlants = (
      dataModule as typeof dataModule & { searchPlants?: (query: string) => Plant[] }
    ).searchPlants;

    expect(searchPlants).toBeTypeOf("function");
    if (!searchPlants) return;

    expect(searchPlants("Kraeuter").map((plant) => plant.id)).toEqual(
      expect.arrayContaining(["basilikum", "dill", "borretsch"]),
    );
    expect(searchPlants("Moehren").map((plant) => plant.id)).toContain("moehren");
    expect(searchPlants("Kuerbis").map((plant) => plant.id)).toContain("kuerbis");
  });
});
