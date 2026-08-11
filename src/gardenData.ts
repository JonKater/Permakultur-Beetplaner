export type GardenZoneId = "randzone" | "kernzone" | "teichzone" | "laube";

export interface GardenZone {
  id: GardenZoneId;
  name: string;
  purpose: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
}

export interface GardenMarker {
  id: number | "H" | "E";
  name: string;
  type: "tree" | "herb" | "flower" | "building" | "entrance";
  x: number;
  y: number;
  zone: GardenZoneId;
  note: string;
}

export const garden = {
  name: "Jons Garten",
  widthMeters: 8,
  lengthMeters: 27.6,
  orientation: {
    top: "Westen",
    bottom: "Osten",
    left: "Norden",
    right: "Süden",
  },
  goal: "Pflegearmer, mehrjähriger essbarer Waldgarten",
};

export const gardenZones: GardenZone[] = [
  {
    id: "laube",
    name: "Lauben- und Arbeitszone",
    purpose: "Gartenlaube, Lagerung, Anzucht und häufig genutzte Arbeitsfläche",
    x: 18,
    y: 3,
    width: 64,
    height: 18,
    color: "#d9c8aa",
  },
  {
    id: "randzone",
    name: "Randzone",
    purpose: "Windschutz, mehrjährige Stauden, Blühpflanzen und strukturgebende Gehölze",
    x: 4,
    y: 23,
    width: 92,
    height: 20,
    color: "#dce9c7",
  },
  {
    id: "kernzone",
    name: "Kernzone",
    purpose: "Obstbäume, essbare Waldgarten-Schichten, Gemüseinseln und Hauptwege",
    x: 8,
    y: 45,
    width: 84,
    height: 34,
    color: "#c9dfb2",
  },
  {
    id: "teichzone",
    name: "Teichzone",
    purpose: "Wasserbiotop, Feuchtegradient, Nützlingshabitat und Mikroklima",
    x: 20,
    y: 81,
    width: 60,
    height: 14,
    color: "#b9dce3",
  },
];

export const gardenMarkers: GardenMarker[] = [
  { id: "H", name: "Gartenlaube", type: "building", x: 50, y: 12, zone: "laube", note: "H in der Handskizze." },
  { id: 1, name: "Pfirsich", type: "tree", x: 27, y: 51, zone: "kernzone", note: "Bestehender Obstbaum." },
  { id: 2, name: "Apfel", type: "tree", x: 69, y: 58, zone: "kernzone", note: "Bestehender Obstbaum." },
  { id: 3, name: "Zitronenverbene", type: "herb", x: 20, y: 31, zone: "randzone", note: "Aromatische, frostempfindliche Duft- und Teepflanze." },
  { id: 4, name: "Weicher Frauenmantel", type: "flower", x: 36, y: 35, zone: "randzone", note: "Bodendeckende Staude." },
  { id: 5, name: "Balkan-Storchschnabel", type: "flower", x: 53, y: 30, zone: "randzone", note: "Robuster Bodendecker." },
  { id: 6, name: "Kuckucks-Lichtnelke", type: "flower", x: 72, y: 36, zone: "randzone", note: "Blühstaude für Insekten." },
  { id: 7, name: "Taglilie", type: "flower", x: 82, y: 49, zone: "kernzone", note: "Mehrjährige, essbare Blütenstaude." },
  { id: 8, name: "Kanadisches Berufkraut", type: "flower", x: 18, y: 69, zone: "kernzone", note: "Spontanvegetation; Ausbreitung beobachten." },
  { id: 9, name: "Vielblättrige Lupine", type: "flower", x: 38, y: 72, zone: "kernzone", note: "Stickstoffsammler; Standort und Ausbreitung prüfen." },
  { id: 10, name: "Großblütige Braunelle", type: "flower", x: 61, y: 68, zone: "kernzone", note: "Niedrige, insektenfreundliche Staude." },
  { id: 11, name: "Gold-Wolfsmilch", type: "flower", x: 78, y: 73, zone: "kernzone", note: "Zier- und Strukturstaude; Milchsaft reizend." },
  { id: 12, name: "Meer-Leimkraut", type: "flower", x: 35, y: 87, zone: "teichzone", note: "Bestätigter Bestand aus der Legende." },
  { id: "E", name: "Eingang", type: "entrance", x: 50, y: 98, zone: "teichzone", note: "Eingang an der Ostseite unten." },
];
