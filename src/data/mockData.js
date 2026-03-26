/**
 * Mock data based on the agriQ assignment specification.
 * 4 wheat piles at Emek Hefer Industrial Park, 30 sensors each.
 */

// Helper: generate sensor array for a pile
function generateSensors(pileId, normalTemp, normalMoisture, problems) {
  const sensors = [];
  const layers = [
    { name: "bottom", ids: Array.from({ length: 10 }, (_, i) => `S${String(i + 1).padStart(2, "0")}`) },
    { name: "middle", ids: Array.from({ length: 10 }, (_, i) => `S${String(i + 11).padStart(2, "0")}`) },
    { name: "top", ids: Array.from({ length: 10 }, (_, i) => `S${String(i + 21).padStart(2, "0")}`) },
  ];

  for (const layer of layers) {
    for (const sensorCode of layer.ids) {
      const problem = problems.find((p) => p.sensors.includes(sensorCode));
      let temp, moisture, status, faulty;

      if (problem && problem.faulty) {
        // Erratic / faulty sensor
        temp = Math.random() > 0.5 ? 58 + Math.random() * 15 : 12 - Math.random() * 8;
        moisture = Math.random() > 0.5 ? 22 + Math.random() * 10 : 5 - Math.random() * 3;
        status = "faulty";
        faulty = true;
      } else if (problem) {
        temp = problem.temp + (Math.random() - 0.5) * 2;
        moisture = problem.moisture + (Math.random() - 0.5) * 0.4;
        status = getStatus(temp, moisture);
        faulty = false;
      } else {
        temp = normalTemp + (Math.random() - 0.5) * 4;
        moisture = normalMoisture + (Math.random() - 0.5) * 1.2;
        status = getStatus(temp, moisture);
        faulty = false;
      }

      // Approximate 3D position within the cell (50m x 25m x 10m)
      const sensorNum = parseInt(sensorCode.slice(1));
      let layerIndex, posInLayer;
      if (sensorNum <= 10) {
        layerIndex = 0;
        posInLayer = sensorNum - 1;
      } else if (sensorNum <= 20) {
        layerIndex = 1;
        posInLayer = sensorNum - 11;
      } else {
        layerIndex = 2;
        posInLayer = sensorNum - 21;
      }

      const row = Math.floor(posInLayer / 5);
      const col = posInLayer % 5;

      sensors.push({
        id: `${pileId}-${sensorCode}`,
        code: sensorCode,
        pileId,
        layer: layer.name,
        temperature: Math.round(temp * 10) / 10,
        moisture: Math.round(moisture * 10) / 10,
        status,
        faulty,
        position: {
          x: 5 + col * 10,    // 0-50m spread
          y: 5 + row * 12.5,  // 0-25m spread
          z: layerIndex === 0 ? 2 : layerIndex === 1 ? 5 : 8,
        },
        lastReading: "2026-03-24T06:00:00Z",
        battery: faulty ? 12 : 65 + Math.floor(Math.random() * 30),
      });
    }
  }
  return sensors;
}

function getStatus(temp, moisture) {
  const tempStatus = temp < 30 ? "ok" : temp <= 45 ? "warning" : "critical";
  const moistStatus = moisture < 14 ? "ok" : moisture <= 17 ? "warning" : "critical";

  // Combined risk: warning + warning = critical
  if (tempStatus === "critical" || moistStatus === "critical") return "critical";
  if (tempStatus === "warning" && moistStatus === "warning") return "critical";
  if (tempStatus === "warning" || moistStatus === "warning") return "warning";
  return "ok";
}

export const facility = {
  id: "emek-hefer",
  name: "Emek Hefer Industrial Park",
  address: "Harish 7, Emek Hefer Industrial Park, Israel",
  cellDimensions: { length: 50, width: 25, height: 10 },
};

export const piles = [
  {
    id: "emek-north",
    name: "Emek North",
    facilityId: "emek-hefer",
    grainType: "Wheat",
    weight: 3000,
    status: "ok",
    avgTemp: 21,
    avgMoisture: 12.5,
    problemSummary: null,
  },
  {
    id: "emek-south",
    name: "Emek South",
    facilityId: "emek-hefer",
    grainType: "Wheat",
    weight: 3000,
    status: "warning",
    avgTemp: 28,
    avgMoisture: 13.2,
    problemSummary: "S01–S04 (bottom): 44°C / 16.1% moisture",
  },
  {
    id: "emek-east",
    name: "Emek East",
    facilityId: "emek-hefer",
    grainType: "Wheat",
    weight: 3000,
    status: "critical",
    avgTemp: 26,
    avgMoisture: 13.0,
    problemSummary: "S11–S15 (middle): 51°C / 18.4% moisture — S28 (top): faulty sensor",
  },
  {
    id: "emek-west",
    name: "Emek West",
    facilityId: "emek-hefer",
    grainType: "Wheat",
    weight: 3000,
    status: "warning",
    avgTemp: 35,
    avgMoisture: 14.8,
    problemSummary: "S06–S08 (bottom): 39°C / 16.2% moisture",
  },
];

// Generate sensors for each pile
export const sensorsByPile = {
  "emek-north": generateSensors("emek-north", 21, 12.5, []),
  "emek-south": generateSensors("emek-south", 28, 13.2, [
    { sensors: ["S01", "S02", "S03", "S04"], temp: 44, moisture: 16.1 },
  ]),
  "emek-east": generateSensors("emek-east", 26, 13.0, [
    { sensors: ["S11", "S12", "S13", "S14", "S15"], temp: 51, moisture: 18.4 },
    { sensors: ["S28"], faulty: true },
  ]),
  "emek-west": generateSensors("emek-west", 35, 14.8, [
    { sensors: ["S06", "S07", "S08"], temp: 39, moisture: 16.2 },
  ]),
};

// Generate alerts from the data
export const alerts = [
  {
    id: "alert-1",
    pileId: "emek-east",
    pileName: "Emek East",
    severity: "critical",
    type: "temperature_moisture",
    sensors: ["S11", "S12", "S13", "S14", "S15"],
    layer: "middle",
    reading: "51°C / 18.4% moisture",
    description:
      "Five sensors in the middle layer are reading critically high temperature and moisture. This combination indicates active spoilage risk and potential for spontaneous combustion.",
    action:
      "Immediate physical inspection required. Activate aeration systems. Prepare equipment to move grain from the affected area. Do not enter without safety protocol if temperature exceeds 55°C.",
    createdAt: "2026-03-24T06:15:00Z",
    acknowledged: false,
  },
  {
    id: "alert-2",
    pileId: "emek-east",
    pileName: "Emek East",
    severity: "maintenance",
    type: "faulty_sensor",
    sensors: ["S28"],
    layer: "top",
    reading: "Erratic (oscillating between extremes)",
    description:
      "Sensor S28 in the top layer is producing erratic readings inconsistent with neighboring sensors. Likely hardware malfunction.",
    action:
      "Schedule sensor replacement or repositioning at next maintenance window. This sensor has been excluded from risk calculations.",
    createdAt: "2026-03-24T06:15:00Z",
    acknowledged: false,
  },
  {
    id: "alert-3",
    pileId: "emek-south",
    pileName: "Emek South",
    severity: "warning",
    type: "temperature_moisture",
    sensors: ["S01", "S02", "S03", "S04"],
    layer: "bottom",
    reading: "44°C / 16.1% moisture",
    description:
      "Four sensors at the bottom of the pile are approaching critical temperature with elevated moisture. The combination of warning-level temperature and warning-level moisture is escalating toward critical risk.",
    action:
      "Increase monitoring frequency to every 6 hours. Inspect bottom of pile within 24 hours. Consider activating aeration to the bottom layer. If readings increase at next cycle, begin grain removal.",
    createdAt: "2026-03-24T06:20:00Z",
    acknowledged: false,
  },
  {
    id: "alert-4",
    pileId: "emek-west",
    pileName: "Emek West",
    severity: "warning",
    type: "temperature_moisture",
    sensors: ["S06", "S07", "S08"],
    layer: "bottom",
    reading: "39°C / 16.2% moisture",
    description:
      "Three sensors at the bottom of the pile show warming temperatures with moderately elevated moisture. While individual readings are in the warning range, the combination warrants attention.",
    action:
      "Monitor closely at the next reading cycle. If temperature rises above 42°C or moisture above 16.5%, escalate to critical protocol. Verify aeration system is operational.",
    createdAt: "2026-03-24T06:25:00Z",
    acknowledged: false,
  },
];
