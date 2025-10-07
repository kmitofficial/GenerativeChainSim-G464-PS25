const Order = require("../models/Order");

// Compute sustainability KPIs (CO₂, efficiency)
exports.getSustainabilityReport = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id });

    if (!orders.length)
      return res.status(200).json({ message: "No sustainability data yet", co2: 0 });

    let totalCO2 = 0;
    orders.forEach(o => {
      const rec = o.predictions.find(p => p.mode === o.recommended_mode);
      if (rec) totalCO2 += rec.co2;
    });

    const avgCO2 = (totalCO2 / orders.length).toFixed(2);

    res.json({
      totalCO2,
      avgCO2,
      summary: `Average CO₂ emissions per order: ${avgCO2} kg`,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
