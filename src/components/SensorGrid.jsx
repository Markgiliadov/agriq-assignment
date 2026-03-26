import { useState } from "react";
import StatusBadge from "./StatusBadge";
import "./SensorGrid.css";

const LAYER_LABELS = {
  top: "Top Layer (S21–S30) · ~8m height",
  middle: "Middle Layer (S11–S20) · ~5m height",
  bottom: "Bottom Layer (S01–S10) · ~2m height",
};

const LAYER_ORDER = ["top", "middle", "bottom"];

function getColor(sensor) {
  if (sensor.faulty) return "var(--maintenance)";
  if (sensor.status === "critical") return "var(--critical)";
  if (sensor.status === "warning") return "var(--warning)";
  return "var(--ok)";
}

function getBgColor(sensor) {
  if (sensor.faulty) return "var(--maintenance-bg)";
  if (sensor.status === "critical") return "var(--critical-bg)";
  if (sensor.status === "warning") return "var(--warning-bg)";
  return "var(--ok-bg)";
}

export default function SensorGrid({ sensors, pileName }) {
  const [selectedSensor, setSelectedSensor] = useState(null);
  const [activeLayer, setActiveLayer] = useState(null);

  const byLayer = {};
  for (const s of sensors) {
    if (!byLayer[s.layer]) byLayer[s.layer] = [];
    byLayer[s.layer].push(s);
  }

  // Summary per layer
  const layerSummary = (layer) => {
    const items = byLayer[layer] || [];
    const warned = items.filter((s) => s.status === "warning").length;
    const crit = items.filter((s) => s.status === "critical").length;
    const faultyCount = items.filter((s) => s.faulty).length;
    if (crit > 0) return "critical";
    if (warned > 0 || faultyCount > 0) return "warning";
    return "ok";
  };

  return (
    <div className="sensor-grid">
      <div className="sg-header">
        <h3>Sensor Readings — {pileName}</h3>
        <div className="sg-dimensions">
          <span className="mono">50m × 25m × 10m</span>
          <span className="sg-sep">·</span>
          <span>30 sensors across 3 layers</span>
        </div>
      </div>

      {/* Cross-section visualization */}
      <div className="sg-cross-section">
        <div className="sg-cross-label">Cross-Section View</div>
        <div className="sg-layers">
          {LAYER_ORDER.map((layer) => {
            const items = byLayer[layer] || [];
            const lStatus = layerSummary(layer);
            const isActive = activeLayer === layer;

            return (
              <div
                key={layer}
                className={`sg-layer ${isActive ? "active" : ""} layer-${lStatus}`}
                onClick={() => setActiveLayer(isActive ? null : layer)}
              >
                <div className="sg-layer-label">
                  <span className="sg-layer-name">{LAYER_LABELS[layer]}</span>
                  <StatusBadge status={lStatus} size="sm" />
                </div>
                <div className="sg-sensor-row">
                  {items.map((sensor) => (
                    <button
                      key={sensor.id}
                      className={`sg-sensor-ball ${sensor.status} ${sensor.faulty ? "faulty" : ""} ${selectedSensor?.id === sensor.id ? "selected" : ""}`}
                      style={{
                        "--ball-color": getColor(sensor),
                        "--ball-bg": getBgColor(sensor),
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedSensor(selectedSensor?.id === sensor.id ? null : sensor);
                      }}
                      title={`${sensor.code}: ${sensor.temperature}°C / ${sensor.moisture}%`}
                    >
                      <span className="ball-code">{sensor.code}</span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Depth indicator */}
        <div className="sg-depth-axis">
          <span className="sg-depth-label">Surface</span>
          <div className="sg-depth-line" />
          <span className="sg-depth-label">10m deep</span>
        </div>
      </div>

      {/* Selected sensor detail */}
      {selectedSensor && (
        <div className="sg-detail" style={{ "--detail-color": getColor(selectedSensor) }}>
          <div className="sg-detail-header">
            <div>
              <span className="sg-detail-code mono">{selectedSensor.code}</span>
              <StatusBadge status={selectedSensor.faulty ? "faulty" : selectedSensor.status} size="sm" />
            </div>
            <button className="sg-detail-close" onClick={() => setSelectedSensor(null)}>×</button>
          </div>
          <div className="sg-detail-body">
            <div className="sg-detail-reading">
              <div className="sg-reading-item">
                <span className="sg-reading-label">Temperature</span>
                <span className={`sg-reading-value mono ${selectedSensor.temperature >= 45 ? "crit" : selectedSensor.temperature >= 30 ? "warn" : ""}`}>
                  {selectedSensor.faulty ? "—" : `${selectedSensor.temperature}°C`}
                </span>
              </div>
              <div className="sg-reading-item">
                <span className="sg-reading-label">Moisture</span>
                <span className={`sg-reading-value mono ${selectedSensor.moisture > 17 ? "crit" : selectedSensor.moisture >= 14 ? "warn" : ""}`}>
                  {selectedSensor.faulty ? "—" : `${selectedSensor.moisture}%`}
                </span>
              </div>
              <div className="sg-reading-item">
                <span className="sg-reading-label">Battery</span>
                <span className={`sg-reading-value mono ${selectedSensor.battery < 20 ? "warn" : ""}`}>
                  {selectedSensor.battery}%
                </span>
              </div>
              <div className="sg-reading-item">
                <span className="sg-reading-label">Layer</span>
                <span className="sg-reading-value">{selectedSensor.layer}</span>
              </div>
            </div>
            {selectedSensor.faulty && (
              <div className="sg-detail-warning">
                ⚠ This sensor is producing erratic readings and has been flagged for maintenance.
                It is excluded from pile risk calculations.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="sg-legend">
        <span className="sg-legend-item"><span className="sg-legend-dot" style={{ background: "var(--ok)" }} /> OK (&lt; 30°C, &lt; 14%)</span>
        <span className="sg-legend-item"><span className="sg-legend-dot" style={{ background: "var(--warning)" }} /> Warning (30–45°C or 14–17%)</span>
        <span className="sg-legend-item"><span className="sg-legend-dot" style={{ background: "var(--critical)" }} /> Critical (&gt; 45°C or &gt; 17%)</span>
        <span className="sg-legend-item"><span className="sg-legend-dot" style={{ background: "var(--maintenance)" }} /> Faulty sensor</span>
      </div>
    </div>
  );
}
