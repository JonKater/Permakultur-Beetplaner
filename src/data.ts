import type { BedPlan, CompanionRule, Plant, PlantId } from "./types";

export const plants: Plant[] = [
  {
    id: "tomate",
    name: "Tomate",
    familie: "Nachtschattengewaechse",
    rolle: ["Fruchtgemuese", "Starkzehrer", "Waermeliebend"],
    beschreibung:
      "Sonnenhungrig und regenempfindlich an den Blaettern. Profitiert von windgeschuetzter Lage und gleichmaessiger Wassergabe.",
    iconColor: "0 70% 50%",
    glyph:
      '<circle cx="16" cy="18" r="9" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M16 9 L13 5 M16 9 L19 5 M16 9 L16 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/>',
    saison: { vorziehen: [3, 4], pflanzen: [5], ernte: [7, 8, 9, 10], hinweis: "Erst nach den Eisheiligen ins Freiland." },
  },
  {
    id: "basilikum",
    name: "Basilikum",
    familie: "Lippenbluetler",
    rolle: ["Kraeuter", "Duftpflanze", "Bestäuber-Magnet"],
    beschreibung:
      "Aromatischer Waermeliebhaber. Passt klimatisch sehr gut zu Tomaten und bringt Blueten fuer Nuetzlinge.",
    iconColor: "140 50% 38%",
    glyph:
      '<path d="M16 6 C20 10 22 14 22 18 C22 23 19 26 16 26 C13 26 10 23 10 18 C10 14 12 10 16 6 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M16 6 L16 26" stroke="currentColor" stroke-width="1.4"/>',
    saison: { vorziehen: [3, 4], pflanzen: [5, 6], aussaat: [5, 6], ernte: [6, 7, 8, 9], hinweis: "Frostempfindlich, warme Naechte abwarten." },
  },
  {
    id: "moehren",
    name: "Moehren",
    familie: "Doldenbluetler",
    rolle: ["Wurzelgemuese", "Mittelzehrer", "Tiefenlockerer"],
    beschreibung:
      "Lockere, steinfreie Boeden bevorzugt. Zwiebel- oder Lauchpartner helfen gegen die Moehrenfliege.",
    iconColor: "25 80% 50%",
    glyph:
      '<path d="M12 8 L20 8 L17 26 Q16 28 15 26 Z" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/><path d="M12 8 L10 4 M16 8 L16 3 M20 8 L22 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
    saison: { aussaat: [3, 4, 5, 6], ernte: [6, 7, 8, 9, 10, 11], hinweis: "Fruehe Saetze ab Maerz unter Vlies, spaete Saetze fuer Lager." },
  },
  {
    id: "zwiebeln",
    name: "Zwiebeln",
    familie: "Lauchgewaechse",
    rolle: ["Wurzelgemuese", "Schwachzehrer", "Schaedlingsabwehr"],
    beschreibung:
      "Steckzwiebeln zeitig ins Beet. Der Geruch verwirrt Moehrenfliege und einige Blattschaedlinge.",
    iconColor: "270 25% 55%",
    glyph:
      '<path d="M16 11 C11 11 9 16 9 20 C9 24 12 27 16 27 C20 27 23 24 23 20 C23 16 21 11 16 11 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M14 11 L13 5 M16 11 L16 4 M18 11 L19 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
    saison: { pflanzen: [3, 4], aussaat: [3, 4], ernte: [7, 8, 9], hinweis: "Steckzwiebeln im Fruehjahr, Saatzwiebeln frueher." },
  },
  {
    id: "bohnen",
    name: "Bohnen",
    familie: "Huelsenfruechtler",
    rolle: ["Fruchtgemuese", "Stickstoffbinder", "Kletterstruktur"],
    beschreibung:
      "Knöllchenbakterien fixieren Luftstickstoff und verbessern den Boden fuer Folgekulturen.",
    iconColor: "120 35% 35%",
    glyph:
      '<path d="M10 22 C10 12 14 6 22 6 C22 14 18 22 10 22 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M10 22 L7 28" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    saison: { aussaat: [5, 6, 7], ernte: [7, 8, 9, 10], hinweis: "Aussaat erst, wenn der Boden warm ist." },
  },
  {
    id: "kuerbis",
    name: "Kuerbis",
    familie: "Kuerbisgewaechse",
    rolle: ["Fruchtgemuese", "Starkzehrer", "Bodenbedecker"],
    beschreibung:
      "Beschattet mit grossen Blaettern den Boden, haelt ihn feucht und unkrautfrei. Braucht viel Platz und Kompost.",
    iconColor: "30 75% 50%",
    glyph:
      '<path d="M5 19 C5 13 9 9 16 9 C23 9 27 13 27 19 C27 24 23 27 16 27 C9 27 5 24 5 19 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M11 11 L11 25 M16 9 L16 27 M21 11 L21 25" stroke="currentColor" stroke-width="1.2"/><path d="M16 9 L18 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
    saison: { vorziehen: [4], pflanzen: [5, 6], ernte: [9, 10], hinweis: "Frostempfindlich. Volle Sonne, viel Kompost." },
  },
  {
    id: "zucchini",
    name: "Zucchini",
    familie: "Kuerbisgewaechse",
    rolle: ["Fruchtgemuese", "Starkzehrer", "Anfaengerfreundlich"],
    beschreibung:
      "Sehr ertragreich und unkompliziert. Braucht Waerme, naehrstoffreichen Boden und dank grosser Blaetter eine gemulchte, feuchte Basis.",
    iconColor: "115 45% 38%",
    glyph:
      '<path d="M8 22 C8 14 13 8 23 8 C23 16 18 23 8 22 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M10 20 C14 17 18 13 22 9" stroke="currentColor" stroke-width="1.2" fill="none"/><path d="M23 8 L26 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
    saison: { vorziehen: [4], aussaat: [5, 6], pflanzen: [5, 6], ernte: [7, 8, 9, 10], hinweis: "Regelmaessig jung ernten, dann setzt die Pflanze staendig neue Fruechte an." },
  },
  {
    id: "rote_bete",
    name: "Rote Bete",
    familie: "Fuchsschwanzgewaechse",
    rolle: ["Wurzelgemuese", "Mittelzehrer", "Robust"],
    beschreibung:
      "Robuste Knolle fuer Einsteiger. Kommt mit kuehleren Phasen zurecht und liefert essbare Blaetter plus lagerfaehige Knollen.",
    iconColor: "340 65% 42%",
    glyph:
      '<circle cx="16" cy="18" r="8" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M16 10 L13 5 M16 10 L16 4 M16 10 L20 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M16 26 L16 29" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
    saison: { aussaat: [4, 5, 6, 7], ernte: [7, 8, 9, 10, 11], hinweis: "Nicht zu eng stehen lassen; junge Blaetter koennen laufend mitgeerntet werden." },
  },
  {
    id: "kartoffeln",
    name: "Kartoffeln",
    familie: "Nachtschattengewaechse",
    rolle: ["Knollengemuese", "Starkzehrer", "Bodenlockerer"],
    beschreibung:
      "Pflegeleicht, robust und sehr saettigend. Lockert den Boden beim Anhaeufeln und eignet sich gut zur Beet-Erschliessung.",
    iconColor: "38 45% 42%",
    glyph:
      '<path d="M9 18 C9 12 13 8 18 9 C23 10 25 14 24 19 C23 25 18 28 13 26 C10 25 8 22 9 18 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M14 15 L14 15 M19 18 L19 18 M15 22 L15 22" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    saison: { pflanzen: [4, 5], ernte: [7, 8, 9, 10], hinweis: "Vorgekeimte Knollen legen und spaeter anhaeufeln; Tomatennachbarschaft wegen gleicher Familie meiden." },
  },
  {
    id: "mangold",
    name: "Mangold",
    familie: "Fuchsschwanzgewaechse",
    rolle: ["Blattgemuese", "Mittelzehrer", "Mehrfachernte"],
    beschreibung:
      "Schnitt- und Blattgemuese mit langer Erntezeit. Aussenblaetter ernten, das Herz stehen lassen, dann treibt er wieder nach.",
    iconColor: "150 45% 35%",
    glyph:
      '<path d="M16 6 C21 10 23 15 22 20 C21 25 18 27 16 27 C14 27 11 25 10 20 C9 15 11 10 16 6 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M16 7 L16 28 M12 14 L16 18 M20 14 L16 18" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" fill="none"/>',
    saison: { aussaat: [4, 5, 6, 7], pflanzen: [5, 6, 7], ernte: [6, 7, 8, 9, 10, 11], hinweis: "Aussenblaetter schneiden statt die ganze Pflanze zu ziehen." },
  },
  {
    id: "salat",
    name: "Salate",
    familie: "Korbbluetler",
    rolle: ["Blattgemuese", "Schnellwachsend", "Mehrfachernte"],
    beschreibung:
      "Schnelle Kultur fuer Luecken im Beet. Pflueck- und Schnittsalate lassen sich mehrfach beernten und beschatten den Boden frueh.",
    iconColor: "95 50% 45%",
    glyph:
      '<path d="M8 20 C9 13 13 9 16 14 C19 9 23 13 24 20 C21 25 11 25 8 20 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M11 20 C13 17 15 16 16 14 C17 16 19 17 21 20" stroke="currentColor" stroke-width="1.2" fill="none"/>',
    saison: { vorziehen: [2, 3, 4, 8], aussaat: [3, 4, 5, 6, 7, 8, 9], pflanzen: [3, 4, 5, 6, 7, 8, 9], ernte: [4, 5, 6, 7, 8, 9, 10], hinweis: "In kleinen Saetzen nachsaeen; im Hochsommer schossfeste Sorten waehlen." },
  },
  {
    id: "radieschen",
    name: "Radieschen",
    familie: "Kreuzbluetler",
    rolle: ["Wurzelgemuese", "Schnellwachsend", "Lueckenfueller"],
    beschreibung:
      "Sehr schnelle und sichere Ernte. Ideal zum Markieren langsamer Saatreihen und fuer freie Plaetze zwischen Jungpflanzen.",
    iconColor: "350 70% 55%",
    glyph:
      '<circle cx="16" cy="17" r="7" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M16 10 L13 5 M16 10 L16 4 M16 10 L20 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M16 24 L14 28 M16 24 L18 28" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
    saison: { aussaat: [3, 4, 5, 6, 7, 8, 9], ernte: [4, 5, 6, 7, 8, 9, 10], hinweis: "Gleichmaessig feucht halten; nach 4 bis 6 Wochen ernten, bevor sie holzig werden." },
  },
  {
    id: "mais",
    name: "Mais",
    familie: "Suessgraeser",
    rolle: ["Fruchtgemuese", "Starkzehrer", "Rankhilfe"],
    beschreibung:
      "Klassische Rankhilfe fuer Stangenbohnen in der Drei-Schwestern-Mischkultur. In Bloecken pflanzen.",
    iconColor: "45 85% 50%",
    glyph:
      '<path d="M16 6 L16 28" stroke="currentColor" stroke-width="1.8"/><path d="M12 10 C14 11 16 12 16 14 M20 10 C18 11 16 12 16 14 M11 16 C13 17 16 18 16 20 M21 16 C19 17 16 18 16 20" stroke="currentColor" stroke-width="1.4" fill="none"/>',
    saison: { vorziehen: [4], aussaat: [5], pflanzen: [5, 6], ernte: [8, 9, 10], hinweis: "Im Block pflanzen fuer die Windbestaeubung." },
  },
  {
    id: "knoblauch",
    name: "Knoblauch",
    familie: "Lauchgewaechse",
    rolle: ["Wurzelgemuese", "Schwachzehrer", "Schaedlingsabwehr"],
    beschreibung:
      "Im Herbst gesteckt und winterhart. Wirkt durch aetherische Oele abschreckend auf einige Schaedlinge.",
    iconColor: "260 20% 60%",
    glyph:
      '<path d="M16 10 C12 10 10 14 10 18 C10 24 13 27 16 27 C19 27 22 24 22 18 C22 14 20 10 16 10 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M16 10 L16 27 M13 13 L13 26 M19 13 L19 26" stroke="currentColor" stroke-width="1.2"/><path d="M16 10 L16 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
    saison: { pflanzen: [10, 11, 3], ernte: [7, 8], hinweis: "Herbstpflanzung bringt hoehere Ertraege als Fruehjahr." },
  },
  {
    id: "erdbeeren",
    name: "Erdbeeren",
    familie: "Rosengewaechse",
    rolle: ["Bodendecker", "Mehrjaehrig", "Frucht"],
    beschreibung:
      "Mehrjaehrig. Profitiert von Knoblauch- oder Zwiebel-Begleitung gegen Pilzdruck. Mulch haelt Fruechte sauber.",
    iconColor: "350 70% 50%",
    glyph:
      '<path d="M16 8 C10 8 7 13 9 18 C10 22 13 26 16 27 C19 26 22 22 23 18 C25 13 22 8 16 8 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M13 14 L13 14 M16 16 L16 16 M19 14 L19 14 M14 19 L14 19 M18 19 L18 19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 8 L13 5 M16 8 L16 4 M20 8 L19 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
    saison: { pflanzen: [3, 4, 8, 9], ernte: [5, 6, 7], hinweis: "Pflanzung Spaetsommer fuer volle Ernte im Folgejahr." },
  },
  {
    id: "gurken",
    name: "Gurken",
    familie: "Kuerbisgewaechse",
    rolle: ["Fruchtgemuese", "Starkzehrer", "Rankpflanze"],
    beschreibung:
      "Waerme- und feuchtigkeitsliebend. Profitiert von Dill und Borretsch in der Naehe.",
    iconColor: "100 50% 40%",
    glyph:
      '<path d="M9 22 C9 14 13 8 22 8 C22 16 18 22 9 22 Z" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M12 18 L13 18 M16 14 L17 14 M19 12 L20 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    saison: { vorziehen: [4], aussaat: [5, 6], pflanzen: [5, 6], ernte: [7, 8, 9], hinweis: "Frostempfindlich, moeglichst geschuetzt anbauen." },
  },
  {
    id: "dill",
    name: "Dill",
    familie: "Doldenbluetler",
    rolle: ["Kraeuter", "Bestäuber-Magnet", "Duftpflanze"],
    beschreibung:
      "Lockt Schwebfliegen und parasitische Wespen an. Verträgt sich nicht gut mit Moehren.",
    iconColor: "80 50% 40%",
    glyph:
      '<path d="M16 6 L16 26" stroke="currentColor" stroke-width="1.6"/><path d="M16 10 L11 7 M16 10 L21 7 M16 14 L10 12 M16 14 L22 12 M16 18 L11 17 M16 18 L21 17" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
    saison: { aussaat: [4, 5, 6, 7, 8], ernte: [6, 7, 8, 9], hinweis: "Mehrere Saetze fuer stetige Ernte; gerne als Selbstaussaat." },
  },
  {
    id: "borretsch",
    name: "Borretsch",
    familie: "Raublattgewaechse",
    rolle: ["Kraeuter", "Bestäuber-Magnet", "Bodenverbesserer"],
    beschreibung:
      "Tiefe Pfahlwurzel lockert den Boden. Blaue Blueten ziehen Hummeln und Bienen an.",
    iconColor: "215 60% 50%",
    glyph:
      '<path d="M16 16 L11 8 M16 16 L21 8 M16 16 L9 14 M16 16 L23 14 M16 16 L11 24 M16 16 L21 24" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><circle cx="16" cy="16" r="2.5" stroke="currentColor" stroke-width="1.4" fill="none"/>',
    saison: { aussaat: [4, 5, 6, 7], ernte: [6, 7, 8, 9], hinweis: "Saet sich gerne selbst aus - im Beet einplanen." },
  },
];

export const plantById = Object.fromEntries(plants.map((plant) => [plant.id, plant])) as Record<PlantId, Plant>;

export const companionRules: CompanionRule[] = [
  { a: "tomate", b: "basilikum", polarity: "gut", tags: ["Duftverwirrung", "Bestäubung", "Platznutzung"], begruendung: "Klassische Mischkultur: beide moegen denselben warmen Standort, Basilikum lockt Nuetzlinge an." },
  { a: "moehren", b: "zwiebeln", polarity: "gut", tags: ["Schaedlingsabwehr"], begruendung: "Zwiebelduft verwirrt die Moehrenfliege, Moehrenduft die Zwiebelfliege." },
  { a: "moehren", b: "knoblauch", polarity: "gut", tags: ["Schaedlingsabwehr"], begruendung: "Wie Zwiebeln wirkt Knoblauch geruchlich abschreckend auf Moehrenfliegen." },
  { a: "moehren", b: "dill", polarity: "unguenstig", tags: ["Familienkonflikt"], begruendung: "Beide gehoeren zu den Doldenbluetlern und foerdern aehnliche Probleme." },
  { a: "bohnen", b: "mais", polarity: "gut", tags: ["Stickstoffbindung", "Rankhilfe"], begruendung: "Drei Schwestern: Bohnen duengen mit Stickstoff, Mais dient als Rankhilfe." },
  { a: "bohnen", b: "kuerbis", polarity: "gut", tags: ["Stickstoffbindung"], begruendung: "Kuerbis beschattet den Boden, Bohnen reichern Stickstoff an." },
  { a: "mais", b: "kuerbis", polarity: "gut", tags: ["Bodenbedeckung"], begruendung: "Kuerbis bedeckt den Boden unter dem Mais und reduziert Verdunstung." },
  { a: "bohnen", b: "zwiebeln", polarity: "unguenstig", tags: ["Konkurrenz"], begruendung: "Lauchgewaechse hemmen erfahrungsgemaess die Stickstoffbindung der Bohnen." },
  { a: "bohnen", b: "knoblauch", polarity: "unguenstig", tags: ["Konkurrenz"], begruendung: "Knoblauch stoert wie andere Lauchgewaechse Bohnen." },
  { a: "tomate", b: "mais", polarity: "unguenstig", tags: ["Konkurrenz"], begruendung: "Beide sind starkzehrend und konkurrieren in kleinen Beeten stark." },
  { a: "tomate", b: "gurken", polarity: "unguenstig", tags: ["Pilzdruck"], begruendung: "Tomaten moegen luftigeres Klima, Gurken feucht-warm; gemeinsam steigt der Pilzdruck." },
  { a: "gurken", b: "dill", polarity: "gut", tags: ["Bestäubung"], begruendung: "Dill lockt Nuetzlinge wie Schwebfliegen an." },
  { a: "gurken", b: "borretsch", polarity: "gut", tags: ["Bestäubung"], begruendung: "Borretsch verbessert die Bestäubung der Gurkenblueten." },
  { a: "gurken", b: "zwiebeln", polarity: "gut", tags: ["Schaedlingsabwehr"], begruendung: "Zwiebelduft haelt einige Blattlaeuse und Kaefer fern." },
  { a: "erdbeeren", b: "knoblauch", polarity: "gut", tags: ["Pilzdruck"], begruendung: "Knoblauch wirkt antimykotisch und vermindert Pilzdruck rund um Erdbeeren." },
  { a: "erdbeeren", b: "zwiebeln", polarity: "gut", tags: ["Schaedlingsabwehr"], begruendung: "Zwiebeln halten manche Schaedlinge fern und stoeren Erdbeeren kaum." },
  { a: "erdbeeren", b: "bohnen", polarity: "gut", tags: ["Stickstoffbindung"], begruendung: "Buschbohnen versorgen Erdbeeren beiläufig mit Stickstoff." },
  { a: "erdbeeren", b: "borretsch", polarity: "gut", tags: ["Bestäubung"], begruendung: "Borretsch lockt Bestäuber an und steigert tendenziell den Fruchtansatz." },
  { a: "tomate", b: "moehren", polarity: "gut", tags: ["Platznutzung"], begruendung: "Moehren nutzen den Wurzelraum unter Tomaten ohne viel Konkurrenz oben." },
  { a: "tomate", b: "knoblauch", polarity: "gut", tags: ["Pilzdruck"], begruendung: "Knoblauch reduziert pilzliche Probleme und haelt einige Insekten von Tomaten fern." },
  { a: "tomate", b: "zwiebeln", polarity: "gut", tags: ["Schaedlingsabwehr"], begruendung: "Zwiebeln passen geruchlich gut zu Tomaten und nutzen den unteren Raum." },
  { a: "tomate", b: "bohnen", polarity: "gut", tags: ["Stickstoffbindung"], begruendung: "Buschbohnen liefern Stickstoff und konkurrieren wenig mit Tomaten in der Hoehe." },
  { a: "kuerbis", b: "borretsch", polarity: "gut", tags: ["Bestäubung"], begruendung: "Borretsch lockt Bestäuber - wichtig, weil Kuerbisblueten nur kurz offen sind." },
  { a: "bohnen", b: "zucchini", polarity: "gut", tags: ["Stickstoffbindung"], begruendung: "Buschbohnen liefern Stickstoff, Zucchini nutzt den Bodenraum mit grossen Blaettern." },
  { a: "mais", b: "zucchini", polarity: "gut", tags: ["Bodenbedeckung"], begruendung: "Zucchini beschattet den Boden zwischen Maispflanzen und reduziert Verdunstung." },
  { a: "tomate", b: "kartoffeln", polarity: "unguenstig", tags: ["Familienkonflikt", "Pilzdruck"], begruendung: "Beide sind Nachtschattengewaechse und koennen Kraut- und Braunfaeule beguenstigen." },
  { a: "kartoffeln", b: "kuerbis", polarity: "unguenstig", tags: ["Konkurrenz"], begruendung: "Beide brauchen viel Platz und Naehrstoffe; Kuerbisranken erschweren das Anhaeufeln der Kartoffeln." },
  { a: "kartoffeln", b: "zucchini", polarity: "unguenstig", tags: ["Konkurrenz"], begruendung: "Beide sind starkzehrend und konkurrieren in kleinen Beeten um Wasser und Naehrstoffe." },
  { a: "erdbeeren", b: "salat", polarity: "gut", tags: ["Platznutzung"], begruendung: "Salate nutzen freie Flaechen zwischen Erdbeeren und sind geerntet, bevor Erdbeeren viel Raum brauchen." },
  { a: "erdbeeren", b: "radieschen", polarity: "gut", tags: ["Platznutzung"], begruendung: "Radieschen sind schnell geerntet und passen gut in Luecken zwischen Erdbeeren." },
  { a: "tomate", b: "salat", polarity: "gut", tags: ["Platznutzung"], begruendung: "Salat nutzt den Fussraum junger Tomaten und ist meist geerntet, bevor Tomaten breit werden." },
  { a: "moehren", b: "radieschen", polarity: "gut", tags: ["Lueckenfueller"], begruendung: "Radieschen markieren die Reihe und sind geerntet, bevor Moehren viel Platz brauchen." },
  { a: "moehren", b: "salat", polarity: "gut", tags: ["Platznutzung"], begruendung: "Salat bedeckt den Boden flach, Moehren nutzen den tieferen Wurzelraum." },
  { a: "zwiebeln", b: "rote_bete", polarity: "gut", tags: ["Schaedlingsabwehr"], begruendung: "Zwiebeln stoeren viele Schaedlinge und konkurrieren nur moderat mit Roter Bete." },
  { a: "knoblauch", b: "rote_bete", polarity: "gut", tags: ["Schaedlingsabwehr"], begruendung: "Knoblauchduft kann Schaedlinge verwirren und passt platzsparend neben Rote Bete." },
  { a: "mangold", b: "salat", polarity: "gut", tags: ["Mehrfachernte"], begruendung: "Salat schliesst fruehe Luecken, waehrend Mangold spaeter gross wird und lange nachtreibt." },
  { a: "mangold", b: "radieschen", polarity: "gut", tags: ["Lueckenfueller"], begruendung: "Radieschen sind geerntet, bevor Mangold seine volle Blattmasse bildet." },
  { a: "rote_bete", b: "salat", polarity: "gut", tags: ["Platznutzung"], begruendung: "Salat nutzt den oberen Raum frueh, Rote Bete entwickelt darunter ihre Knolle." },
  { a: "rote_bete", b: "radieschen", polarity: "neutral", tags: ["Schnellkultur"], begruendung: "Radieschen sind kurz im Beet; mit genug Abstand entsteht kaum Konkurrenz." },
  { a: "salat", b: "radieschen", polarity: "gut", tags: ["Schnellkultur"], begruendung: "Beide wachsen schnell und eignen sich fuer gestaffelte Saetze in Beetluecken." },
  { a: "zucchini", b: "borretsch", polarity: "gut", tags: ["Bestäubung"], begruendung: "Borretsch lockt Bestaeuber an, was den Fruchtansatz von Zucchini verbessern kann." },
  { a: "basilikum", b: "gurken", polarity: "neutral", tags: [], begruendung: "Keine starke Wechselwirkung dokumentiert - beide brauchen Waerme." },
];

export const monthsShort = ["Jan", "Feb", "Maer", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];

export const defaultPlan: BedPlan = {
  name: "Kleingarten-Beet",
  cols: 6,
  rows: 4,
  widthMeters: 3,
  depthMeters: 1.2,
  location: "sonnig, windgeschuetzt",
  notes: "Kompost vor Starkzehrern einarbeiten. Nach Eisheiligen frostempfindliche Pflanzen setzen.",
  cells: new Array(24).fill(null),
};

export const exampleCells: Array<PlantId | null> = [
  "tomate", "basilikum", "moehren", "zwiebeln", "erdbeeren", "knoblauch",
  "tomate", "basilikum", "moehren", "dill", null, "borretsch",
  "mais", "bohnen", "kuerbis", "gurken", "dill", null,
  "mais", "bohnen", "kuerbis", null, null, null,
];
