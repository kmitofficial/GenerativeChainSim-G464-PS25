const axios = require("axios");

/**
 * getDisruptions(areaOrCoords)
 * returns list: [{ type, severity, description, coords, start, end }, ...]
 */
async function getDisruptions(area) {
  // Replace with real provider: e.g., weather API, traffic API, or public advisories.
  // For now return mocked disruptions.
  return [
    {
      type: "weather",
      severity: "critical",
      description: "Severe storms near Seattle — heavy delays expected",
      coords: [-122.33, 47.60],
      start: new Date().toISOString(),
      end: new Date(Date.now() + 1000 * 60 * 60 * 8).toISOString()
    },
    {
      type: "road",
      severity: "warning",
      description: "Highway closure near I-80 (Chicago)",
      coords: [-87.62, 41.88],
      start: new Date().toISOString(),
      end: new Date(Date.now() + 1000 * 60 * 60 * 24).toISOString()
    }
  ];
}

module.exports = { getDisruptions };
