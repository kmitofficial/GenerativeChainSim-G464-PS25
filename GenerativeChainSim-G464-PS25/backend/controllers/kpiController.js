const Order = require("../models/Order");

exports.getKPIs = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id });

    let totalProfit = 0, totalCO2 = 0, onTime = 0;
    orders.forEach(o => {
      const rec = o.predictions.find(p => p.mode === o.recommended_mode);
      if (rec) {
        totalProfit += rec.profit;
        totalCO2 += rec.co2;
        onTime += (1 - rec.delay_risk);
      }
    });

    const kpis = {
      profit: totalProfit.toFixed(2),
      co2: totalCO2.toFixed(2),
      onTime: ((onTime / orders.length) * 100).toFixed(1),
    };

    res.json(kpis);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
