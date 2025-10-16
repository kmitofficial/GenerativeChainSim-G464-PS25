const Order = require("../models/Order");

// Compute sustainability KPIs (CO₂, efficiency)
// controllers/sustainabilityController.js

exports.getSustainabilityMetrics = async (req, res) => {
  try {
    // Mock data for now — to be replaced with DB or ML model output later
    const modes = ["Standard Class", "Second Class", "First Class", "Same Day"];
    const cities = ["New York", "Chicago", "Houston", "Los Angeles", "Seattle"];
    const suppliers = ["FedEx", "UPS", "DHL", "Amazon Logistics"];

    const summary = {
      totalCO2: Math.round(Math.random() * 5000 + 2000),
      avgCO2PerOrder: (Math.random() * 15 + 5).toFixed(1),
      reductionRate: (Math.random() * 10 + 5).toFixed(1), // 5–15%
      bestMode: modes[Math.floor(Math.random() * modes.length)],
    };

    const modeLeaderboard = modes.map((m) => ({
      mode: m,
      avgCO2: (Math.random() * 5 + 1).toFixed(2),
      efficiencyScore: (Math.random() * 100).toFixed(1),
      totalOrders: Math.floor(Math.random() * 200 + 50),
    }));

    const cityCO2 = cities.map((c) => ({
      city: c,
      avgCO2: (Math.random() * 5 + 1).toFixed(2),
      avgProfit: Math.round(Math.random() * 100 + 20),
    }));

    const supplierImpact = suppliers.map((s) => ({
      supplier: s,
      avgCO2: (Math.random() * 4 + 0.5).toFixed(2),
      reliability: (Math.random() * 10 + 85).toFixed(1), // %
      efficiencyScore: (Math.random() * 100).toFixed(1),
    }));

    return res.status(200).json({
      summary,
      modeLeaderboard,
      cityCO2,
      supplierImpact,
    });
  } catch (error) {
    console.error("Error fetching sustainability data:", error);
    res.status(500).json({ message: "Error fetching sustainability data" });
  }
};
