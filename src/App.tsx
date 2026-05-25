import { useEffect, useMemo, useState } from "react";
import { companionRules, defaultPlan, exampleCells, monthsShort, plantById, plants } from "./data";
import type { BedPlan, CompanionRule, PairResult, Plant, PlantId, Polarity } from "./types";

const STORAGE_KEY = "permakultur-beetplaner:v1";
const seasonRows = [
  ["vorziehen", "Vorziehen"],
  ["aussaat", "Aussaat"],
  ["pflanzen", "Pflanzen"],
  ["ernte", "Ernte"],
] as const;

const mulchGuides = [
  {
    type: "Gemueseebeet",
    depth: "5-8 cm",
    volume: "ca. 50-80 Liter/m2",
    material: "Laub, Stroh, feiner Rasenschnitt, halbreifer Kompost, zerkleinertes Pflanzenmaterial",
    note: "Rasenschnitt lieber duenn schichten, sonst wird er schnell matschig.",
  },
  {
    type: "Obstbereich",
    depth: "5-10 cm",
    volume: "ca. 50-100 Liter/m2",
    material: "Laub, Holzhaecksel, Stroh, Kompost, Schnittgut",
    note: "Unter Baeumen und Straeuchern am Stamm etwas Abstand lassen, damit nichts fault.",
  },
  {
    type: "Wege",
    depth: "8-15 cm",
    volume: "ca. 80-150 Liter/m2",
    material: "Holzhackschnitzel, Haeckselgut, grober Strauchschnitt",
    note: "Wege duerfen dicker belegt werden als Beete.",
  },
] as const;

const mulchStartAmounts = [
  ["10 m2 Gemueseebeet", "ca. 0,5-0,8 m3 Mulch"],
  ["10 m2 Obstbereich", "ca. 0,5-1,0 m3 Mulch"],
  ["10 m2 Weg", "ca. 0,8-1,5 m3 grobes Material"],
] as const;

function normalizePlan(plan: BedPlan): BedPlan {
  const size = plan.cols * plan.rows;
  return {
    ...plan,
    cells: [...plan.cells.slice(0, size), ...new Array(Math.max(0, size - plan.cells.length)).fill(null)],
  };
}

function loadPlan(): BedPlan {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultPlan;
    return normalizePlan({ ...defaultPlan, ...JSON.parse(raw) });
  } catch {
    return defaultPlan;
  }
}

function pairKey(a: PlantId, b: PlantId) {
  return [a, b].sort().join("|");
}

const ruleMap = new Map(companionRules.map((rule) => [pairKey(rule.a, rule.b), rule]));

function ruleFor(a: PlantId, b: PlantId): CompanionRule {
  if (a === b) {
    return { a, b, polarity: "neutral", tags: [], begruendung: "Gleiche Art - kein Mischkultureffekt, aber Sortenmischung ist moeglich." };
  }
  return (
    ruleMap.get(pairKey(a, b)) ?? {
      a,
      b,
      polarity: "neutral",
      tags: [],
      begruendung: "Keine starke Wechselwirkung in der Tabelle - als neutrale Nachbarschaft behandeln.",
    }
  );
}

function neighbors(index: number, cols: number, total: number) {
  const row = Math.floor(index / cols);
  const col = index % cols;
  const result: number[] = [];
  if (col > 0) result.push(index - 1);
  if (col < cols - 1 && index + 1 < total) result.push(index + 1);
  if (row > 0) result.push(index - cols);
  if (index + cols < total) result.push(index + cols);
  return result;
}

function analyze(cells: Array<PlantId | null>, cols: number) {
  const seen = new Set<string>();
  const pairs: PairResult[] = [];
  const counts: Record<Polarity, number> = { gut: 0, neutral: 0, unguenstig: 0 };

  cells.forEach((plant, index) => {
    if (!plant) return;
    for (const neighbor of neighbors(index, cols, cells.length)) {
      const other = cells[neighbor];
      if (!other) continue;
      const id = `${Math.min(index, neighbor)}-${Math.max(index, neighbor)}`;
      if (seen.has(id)) continue;
      seen.add(id);
      const rule = ruleFor(plant, other);
      counts[rule.polarity] += 1;
      pairs.push({ a: plant, b: other, rule, cellA: Math.min(index, neighbor), cellB: Math.max(index, neighbor) });
    }
  });

  const score = pairs.length === 0 ? null : Math.round(((counts.gut * 2 - counts.unguenstig * 2) / (pairs.length * 2)) * 100);
  return { pairs, counts, score };
}

function PlantIcon({ plant, size = 28 }: { plant: Plant; size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" dangerouslySetInnerHTML={{ __html: plant.glyph }} />
  );
}

function App() {
  const [plan, setPlan] = useState<BedPlan>(loadPlan);
  const [selectedPlant, setSelectedPlant] = useState<PlantId>("tomate");
  const [month, setMonth] = useState<number | null>(new Date().getMonth() + 1);
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
  }, [plan]);

  const analysis = useMemo(() => analyze(plan.cells, plan.cols), [plan.cells, plan.cols]);
  const plantedIds = useMemo(() => [...new Set(plan.cells.filter(Boolean))] as PlantId[], [plan.cells]);
  const filteredPlants = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return plants;
    return plants.filter((plant) => `${plant.name} ${plant.familie} ${plant.rolle.join(" ")}`.toLowerCase().includes(query));
  }, [search]);
  const cellArea = ((plan.widthMeters * plan.depthMeters) / (plan.cols * plan.rows)).toFixed(2);

  function updatePlan(patch: Partial<BedPlan>) {
    setPlan((current) => normalizePlan({ ...current, ...patch }));
  }

  function place(index: number, plant: PlantId | null = selectedPlant) {
    setPlan((current) => {
      const cells = current.cells.slice();
      cells[index] = plant;
      return { ...current, cells };
    });
  }

  function resize(cols: number, rows: number) {
    updatePlan({ cols, rows });
  }

  function loadExample() {
    updatePlan({ cols: 6, rows: 4, cells: exampleCells, name: "Beispiel: Drei Schwestern + Tomatenrand" });
  }

  function clearBed() {
    updatePlan({ cells: new Array(plan.cols * plan.rows).fill(null) });
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(plan, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${plan.name.toLowerCase().replace(/[^a-z0-9]+/gi, "-")}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-mark">B</div>
        <div>
          <strong>Permakultur-Beetplaner</strong>
          <span>Kleingarten, Mischkultur, Saison</span>
        </div>
        <button type="button" onClick={() => window.print()} className="ghost-button">Drucken</button>
      </header>

      <main>
        <section className="hero">
          <div>
            <p className="eyebrow">Lokal weiterentwickelbar</p>
            <h1>Plane dein Beet so, dass es im Garten wirklich hilft.</h1>
            <p>
              Jetzt als Vite/React-Projekt: speichert lokal, kennt Beetmasse, zeigt Nachbarschaften und macht aus dem
              alten Export eine bearbeitbare Arbeitsgrundlage.
            </p>
          </div>
          <div className="hero-actions">
            <button type="button" onClick={loadExample}>Beispiel laden</button>
            <button type="button" onClick={clearBed} className="secondary">Beet leeren</button>
            <button type="button" onClick={exportJson} className="secondary">JSON exportieren</button>
          </div>
        </section>

        <section className="workspace">
          <aside className="panel palette-panel">
            <div className="section-heading">
              <h2>Pflanzen</h2>
              <span>{plants.length} Kulturen</span>
            </div>
            <input
              className="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Suchen: Tomate, Kraeuter..."
            />
            <div className="plant-list" role="listbox" aria-label="Pflanzenpalette">
              {filteredPlants.map((plant) => (
                <button
                  type="button"
                  key={plant.id}
                  className={selectedPlant === plant.id ? "plant-button active" : "plant-button"}
                  onClick={() => setSelectedPlant(plant.id)}
                  role="option"
                  aria-selected={selectedPlant === plant.id}
                >
                  <span className="icon-box" style={{ color: `hsl(${plant.iconColor})` }}>
                    <PlantIcon plant={plant} />
                  </span>
                  <span>
                    <strong>{plant.name}</strong>
                    <small>{plant.rolle.slice(0, 2).join(" · ")}</small>
                  </span>
                </button>
              ))}
            </div>
          </aside>

          <section className="panel bed-panel">
            <div className="section-heading">
              <div>
                <h2>{plan.name}</h2>
                <span>{plan.cols} x {plan.rows} Felder · ca. {cellArea} m2 je Feld</span>
              </div>
            </div>

            <div className="form-grid">
              <label>
                Name
                <input value={plan.name} onChange={(event) => updatePlan({ name: event.target.value })} />
              </label>
              <label>
                Standort
                <input value={plan.location} onChange={(event) => updatePlan({ location: event.target.value })} />
              </label>
              <label>
                Breite m
                <input type="number" min="0.5" step="0.1" value={plan.widthMeters} onChange={(event) => updatePlan({ widthMeters: Number(event.target.value) })} />
              </label>
              <label>
                Tiefe m
                <input type="number" min="0.5" step="0.1" value={plan.depthMeters} onChange={(event) => updatePlan({ depthMeters: Number(event.target.value) })} />
              </label>
              <label>
                Spalten
                <input type="number" min="2" max="10" value={plan.cols} onChange={(event) => resize(Number(event.target.value), plan.rows)} />
              </label>
              <label>
                Reihen
                <input type="number" min="2" max="8" value={plan.rows} onChange={(event) => resize(plan.cols, Number(event.target.value))} />
              </label>
            </div>

            <div className="bed-grid" style={{ gridTemplateColumns: `repeat(${plan.cols}, minmax(44px, 1fr))` }} aria-label="Beetraster">
              {plan.cells.map((plantId, index) => {
                const plant = plantId ? plantById[plantId] : null;
                return (
                  <button
                    type="button"
                    key={index}
                    className={plant ? "bed-cell filled" : "bed-cell"}
                    onClick={() => place(index)}
                    onContextMenu={(event) => {
                      event.preventDefault();
                      place(index, null);
                    }}
                    aria-label={`Zelle ${index + 1}: ${plant?.name ?? "leer"}`}
                    title="Klick setzt Auswahl, Rechtsklick leert"
                  >
                    {plant ? (
                      <>
                        <span className="cell-icon" style={{ color: `hsl(${plant.iconColor})` }}><PlantIcon plant={plant} size={24} /></span>
                        <span>{plant.name}</span>
                      </>
                    ) : (
                      <span className="empty-cell">+</span>
                    )}
                  </button>
                );
              })}
            </div>

            <label className="notes">
              Beetnotizen
              <textarea value={plan.notes} onChange={(event) => updatePlan({ notes: event.target.value })} />
            </label>
          </section>

          <aside className="panel score-panel">
            <div className="section-heading">
              <h2>Verträglichkeit</h2>
              <span>{analysis.pairs.length} Nachbarschaften</span>
            </div>
            <div className={`score-card ${analysis.score != null && analysis.score < 0 ? "bad" : ""}`}>
              <small>Score</small>
              <strong>{analysis.score == null ? "-" : `${analysis.score > 0 ? "+" : ""}${analysis.score}`}</strong>
              <span>{analysis.counts.gut} gut · {analysis.counts.unguenstig} unguenstig · {analysis.counts.neutral} neutral</span>
            </div>
            <div className="pair-list">
              {analysis.pairs.length === 0 ? (
                <p className="muted">Setze mindestens zwei benachbarte Pflanzen.</p>
              ) : (
                analysis.pairs
                  .slice()
                  .sort((a, b) => polarityRank(a.rule.polarity) - polarityRank(b.rule.polarity))
                  .map((pair) => (
                    <article key={`${pair.cellA}-${pair.cellB}`} className={`pair-card ${pair.rule.polarity}`}>
                      <strong>{plantById[pair.a].name} + {plantById[pair.b].name}</strong>
                      <span>{labelFor(pair.rule.polarity)}</span>
                      <p>{pair.rule.begruendung}</p>
                    </article>
                  ))
              )}
            </div>
          </aside>
        </section>

        <section className="calendar-section">
          <div className="section-heading wide">
            <div>
              <h2>Saisonkalender</h2>
              <span>{plantedIds.length ? "Nur Pflanzen aus deinem Beet" : "Alle Pflanzen"}</span>
            </div>
            <div className="month-filter">
              <button type="button" className={month == null ? "active" : ""} onClick={() => setMonth(null)}>Jahr</button>
              {monthsShort.map((label, index) => (
                <button type="button" className={month === index + 1 ? "active" : ""} key={label} onClick={() => setMonth(index + 1)}>{label}</button>
              ))}
            </div>
          </div>
          <div className="calendar-grid">
            {(plantedIds.length ? plantedIds.map((id) => plantById[id]) : plants).map((plant) => (
              <article className="calendar-card" key={plant.id}>
                <header>
                  <span className="icon-box" style={{ color: `hsl(${plant.iconColor})` }}><PlantIcon plant={plant} /></span>
                  <div>
                    <strong>{plant.name}</strong>
                    <small>{plant.familie}</small>
                  </div>
                </header>
                {seasonRows.map(([key, label]) => (
                  <div className="season-row" key={key}>
                    <span>{label}</span>
                    <div className="months">
                      {monthsShort.map((short, index) => {
                        const active = plant.saison[key]?.includes(index + 1);
                        return <i key={short} className={active ? "on" : month === index + 1 ? "focus" : ""} title={short} />;
                      })}
                    </div>
                  </div>
                ))}
                {plant.saison.hinweis && <p>{plant.saison.hinweis}</p>}
              </article>
            ))}
          </div>
        </section>

        <section className="mulch-section">
          <div className="section-heading wide">
            <div>
              <h2>Mulch nach Beettyp</h2>
              <span>Faustregel fuer Kleingarten und Permakultur-Stil</span>
            </div>
            <p className="mulch-rule">5-10 cm Mulchschicht entsprechen grob 40-80 Liter pro m2.</p>
          </div>

          <div className="mulch-grid">
            {mulchGuides.map((guide) => (
              <article className="mulch-card" key={guide.type}>
                <header>
                  <strong>{guide.type}</strong>
                  <span>{guide.depth}</span>
                </header>
                <dl>
                  <div>
                    <dt>Menge</dt>
                    <dd>{guide.volume}</dd>
                  </div>
                  <div>
                    <dt>Materialien</dt>
                    <dd>{guide.material}</dd>
                  </div>
                </dl>
                <p>{guide.note}</p>
              </article>
            ))}
          </div>

          <div className="mulch-summary">
            <div>
              <h3>Startmenge nach Flaeche</h3>
              <ul>
                {mulchStartAmounts.map(([area, amount]) => (
                  <li key={area}>
                    <span>{area}</span>
                    <strong>{amount}</strong>
                  </li>
                ))}
              </ul>
            </div>
            <div className="memory-card">
              <h3>Merksatz</h3>
              <p>Beete: 5-8 cm. Obstflaechen: 5-10 cm. Wege: 8-15 cm.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function polarityRank(polarity: Polarity) {
  return polarity === "unguenstig" ? 0 : polarity === "gut" ? 1 : 2;
}

function labelFor(polarity: Polarity) {
  return polarity === "unguenstig" ? "Unguenstig" : polarity === "gut" ? "Gut" : "Neutral";
}

export default App;
