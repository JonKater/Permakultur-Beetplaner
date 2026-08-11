import { useMemo, useState } from "react";
import { garden, gardenMarkers, gardenZones, type GardenMarker, type GardenZoneId } from "./gardenData";
import "./gardenOverview.css";

const markerSymbols: Record<GardenMarker["type"], string> = {
  tree: "●",
  herb: "◆",
  flower: "✿",
  building: "H",
  entrance: "↧",
};

function GardenOverview() {
  const [selectedZone, setSelectedZone] = useState<GardenZoneId | "all">("all");
  const [selectedMarker, setSelectedMarker] = useState<GardenMarker | null>(gardenMarkers[0]);

  const visibleMarkers = useMemo(
    () => selectedZone === "all" ? gardenMarkers : gardenMarkers.filter((marker) => marker.zone === selectedZone),
    [selectedZone],
  );

  return (
    <section className="garden-section">
      <div className="section-heading wide">
        <div>
          <p className="eyebrow">Digitale Gartenkarte</p>
          <h2>{garden.name}: {garden.widthMeters} × {garden.lengthMeters} m</h2>
          <span>{garden.goal}</span>
        </div>
        <div className="garden-orientation" aria-label="Ausrichtung">
          <span>↑ {garden.orientation.top}</span>
          <span>← {garden.orientation.left}</span>
          <span>{garden.orientation.right} →</span>
          <span>↓ {garden.orientation.bottom}</span>
        </div>
      </div>

      <div className="zone-filter" aria-label="Gartenzonen">
        <button type="button" className={selectedZone === "all" ? "active" : ""} onClick={() => setSelectedZone("all")}>
          Gesamtgarten
        </button>
        {gardenZones.map((zone) => (
          <button
            type="button"
            key={zone.id}
            className={selectedZone === zone.id ? "active" : ""}
            onClick={() => setSelectedZone(zone.id)}
          >
            {zone.name}
          </button>
        ))}
      </div>

      <div className="garden-layout">
        <div className="garden-map-wrap">
          <div className="garden-scale garden-scale-width">{garden.widthMeters} m</div>
          <div className="garden-scale garden-scale-length">{garden.lengthMeters} m</div>
          <div className="garden-map" role="img" aria-label="Schematische Karte von Jons Garten">
            {gardenZones.map((zone) => (
              <div
                key={zone.id}
                className={`garden-zone ${selectedZone !== "all" && selectedZone !== zone.id ? "dimmed" : ""}`}
                style={{
                  left: `${zone.x}%`,
                  top: `${zone.y}%`,
                  width: `${zone.width}%`,
                  height: `${zone.height}%`,
                  background: zone.color,
                }}
              >
                <strong>{zone.name}</strong>
              </div>
            ))}

            {visibleMarkers.map((marker) => (
              <button
                type="button"
                key={marker.id}
                className={`garden-marker marker-${marker.type} ${selectedMarker?.id === marker.id ? "active" : ""}`}
                style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
                onClick={() => setSelectedMarker(marker)}
                title={`${marker.id}: ${marker.name}`}
                aria-label={`${marker.id}: ${marker.name}`}
              >
                <span>{markerSymbols[marker.type]}</span>
                <small>{marker.id}</small>
              </button>
            ))}
          </div>
        </div>

        <aside className="garden-details">
          <div>
            <small>Bestandsaufnahme</small>
            <strong>{gardenMarkers.filter((marker) => typeof marker.id === "number").length} bestätigte Pflanzen</strong>
          </div>

          {selectedMarker && (
            <article className="selected-marker">
              <span className={`marker-key marker-${selectedMarker.type}`}>{markerSymbols[selectedMarker.type]}</span>
              <div>
                <small>Markierung {selectedMarker.id}</small>
                <h3>{selectedMarker.name}</h3>
                <p>{selectedMarker.note}</p>
                <span>{gardenZones.find((zone) => zone.id === selectedMarker.zone)?.name}</span>
              </div>
            </article>
          )}

          <div className="zone-list">
            {gardenZones.map((zone) => (
              <button type="button" key={zone.id} onClick={() => setSelectedZone(zone.id)}>
                <i style={{ background: zone.color }} />
                <span>
                  <strong>{zone.name}</strong>
                  <small>{zone.purpose}</small>
                </span>
              </button>
            ))}
          </div>

          <p className="garden-model-note">
            Erstes schematisches Modell. Die Marker-Koordinaten liegen zentral in <code>src/gardenData.ts</code>
            und können beim nächsten Abgleich mit der Handskizze präzise verschoben werden.
          </p>
        </aside>
      </div>
    </section>
  );
}

export default GardenOverview;
