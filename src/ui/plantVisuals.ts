/**
 * Darstellung ist bewusst von den Wissensdaten getrennt:
 * plants.json bleibt dadurch schlank, menschen- und agentenlesbar.
 * Pflanzen ohne Eintrag bekommen automatisch ein neutrales Symbol
 * und eine aus der ID abgeleitete Farbe. Neue Pflanzen brauchen kein Icon.
 */

export interface PlantVisual {
  color: string;
  glyph: string;
}

/** Neutrales Blattsymbol als Rückfallebene. */
const FALLBACK_GLYPH =
  '<path d="M16 5 C22 10 25 15 24 21 C23 26 19 28 16 28 C13 28 9 26 8 21 C7 15 10 10 16 5 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M16 7 L16 28" stroke="currentColor" stroke-width="1.3"/>';

export const plantVisuals: Record<string, PlantVisual> = {
  "tomate": {
    color: "0 70% 50%",
    glyph:
      '<circle cx="16" cy="18" r="9" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M16 9 L13 5 M16 9 L19 5 M16 9 L16 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/>',
  },
  "basilikum": {
    color: "140 50% 38%",
    glyph:
      '<path d="M16 6 C20 10 22 14 22 18 C22 23 19 26 16 26 C13 26 10 23 10 18 C10 14 12 10 16 6 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M16 6 L16 26" stroke="currentColor" stroke-width="1.4"/>',
  },
  "moehren": {
    color: "25 80% 50%",
    glyph:
      '<path d="M12 8 L20 8 L17 26 Q16 28 15 26 Z" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/><path d="M12 8 L10 4 M16 8 L16 3 M20 8 L22 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  },
  "zwiebeln": {
    color: "270 25% 55%",
    glyph:
      '<path d="M16 11 C11 11 9 16 9 20 C9 24 12 27 16 27 C20 27 23 24 23 20 C23 16 21 11 16 11 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M14 11 L13 5 M16 11 L16 4 M18 11 L19 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  },
  "bohnen": {
    color: "120 35% 35%",
    glyph:
      '<path d="M10 22 C10 12 14 6 22 6 C22 14 18 22 10 22 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M10 22 L7 28" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  },
  "kuerbis": {
    color: "30 75% 50%",
    glyph:
      '<path d="M5 19 C5 13 9 9 16 9 C23 9 27 13 27 19 C27 24 23 27 16 27 C9 27 5 24 5 19 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M11 11 L11 25 M16 9 L16 27 M21 11 L21 25" stroke="currentColor" stroke-width="1.2"/><path d="M16 9 L18 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  },
  "zucchini": {
    color: "115 45% 38%",
    glyph:
      '<path d="M8 22 C8 14 13 8 23 8 C23 16 18 23 8 22 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M10 20 C14 17 18 13 22 9" stroke="currentColor" stroke-width="1.2" fill="none"/><path d="M23 8 L26 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  },
  "rote-bete": {
    color: "340 65% 42%",
    glyph:
      '<circle cx="16" cy="18" r="8" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M16 10 L13 5 M16 10 L16 4 M16 10 L20 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M16 26 L16 29" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  },
  "kartoffeln": {
    color: "38 45% 42%",
    glyph:
      '<path d="M9 18 C9 12 13 8 18 9 C23 10 25 14 24 19 C23 25 18 28 13 26 C10 25 8 22 9 18 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M14 15 L14 15 M19 18 L19 18 M15 22 L15 22" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  },
  "mangold": {
    color: "150 45% 35%",
    glyph:
      '<path d="M16 6 C21 10 23 15 22 20 C21 25 18 27 16 27 C14 27 11 25 10 20 C9 15 11 10 16 6 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M16 7 L16 28 M12 14 L16 18 M20 14 L16 18" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" fill="none"/>',
  },
  "salat": {
    color: "95 50% 45%",
    glyph:
      '<path d="M8 20 C9 13 13 9 16 14 C19 9 23 13 24 20 C21 25 11 25 8 20 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M11 20 C13 17 15 16 16 14 C17 16 19 17 21 20" stroke="currentColor" stroke-width="1.2" fill="none"/>',
  },
  "radieschen": {
    color: "350 70% 55%",
    glyph:
      '<circle cx="16" cy="17" r="7" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M16 10 L13 5 M16 10 L16 4 M16 10 L20 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M16 24 L14 28 M16 24 L18 28" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
  },
  "mais": {
    color: "45 85% 50%",
    glyph:
      '<path d="M16 6 L16 28" stroke="currentColor" stroke-width="1.8"/><path d="M12 10 C14 11 16 12 16 14 M20 10 C18 11 16 12 16 14 M11 16 C13 17 16 18 16 20 M21 16 C19 17 16 18 16 20" stroke="currentColor" stroke-width="1.4" fill="none"/>',
  },
  "knoblauch": {
    color: "260 20% 60%",
    glyph:
      '<path d="M16 10 C12 10 10 14 10 18 C10 24 13 27 16 27 C19 27 22 24 22 18 C22 14 20 10 16 10 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M16 10 L16 27 M13 13 L13 26 M19 13 L19 26" stroke="currentColor" stroke-width="1.2"/><path d="M16 10 L16 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  },
  "erdbeeren": {
    color: "350 70% 50%",
    glyph:
      '<path d="M16 8 C10 8 7 13 9 18 C10 22 13 26 16 27 C19 26 22 22 23 18 C25 13 22 8 16 8 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M13 14 L13 14 M16 16 L16 16 M19 14 L19 14 M14 19 L14 19 M18 19 L18 19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 8 L13 5 M16 8 L16 4 M20 8 L19 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  },
  "gurken": {
    color: "100 50% 40%",
    glyph:
      '<path d="M9 22 C9 14 13 8 22 8 C22 16 18 22 9 22 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M12 18 L13 18 M16 14 L17 14 M19 12 L20 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  },
  "dill": {
    color: "80 50% 40%",
    glyph:
      '<path d="M16 6 L16 26" stroke="currentColor" stroke-width="1.6"/><path d="M16 10 L11 7 M16 10 L21 7 M16 14 L10 12 M16 14 L22 12 M16 18 L11 17 M16 18 L21 17" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
  },
  "borretsch": {
    color: "215 60% 50%",
    glyph:
      '<path d="M16 16 L11 8 M16 16 L21 8 M16 16 L9 14 M16 16 L23 14 M16 16 L11 24 M16 16 L21 24" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><circle cx="16" cy="16" r="2.5" stroke="currentColor" stroke-width="1.4" fill="none"/>',
  },
};

/** Stabile Farbe aus der ID, damit gleiche Pflanzen immer gleich aussehen. */
function hashHue(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash * 31 + id.charCodeAt(i)) % 360;
  }
  return hash;
}

export function visualFor(id: string): PlantVisual {
  return plantVisuals[id] ?? { color: `${hashHue(id)} 40% 42%`, glyph: FALLBACK_GLYPH };
}
