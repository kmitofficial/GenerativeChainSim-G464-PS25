const Order = require("../models/Order");

exports.createOrder = async (req, res) => {
  try {
    const { input } = req.body;

    // 🚀 Mock prediction for now
    const predictions = [
      { mode: "Standard Class", delivery_time: 4.0, delay_risk: 0.4, profit: 50, co2: 3.2, score: 1.1 },
      { mode: "First Class", delivery_time: 2.0, delay_risk: 0.6, profit: 45, co2: 6.1, score: 0.8 },
    ];

    const recommended = predictions[0];

    const order = await Order.create({
      userId: req.user._id,
      input,
      predictions,
      recommended_mode: recommended.mode,
      explanation: `Recommended ${recommended.mode} due to better balance.`
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getOrderHistory = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort({ created_at: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
