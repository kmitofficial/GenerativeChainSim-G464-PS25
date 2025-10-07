// backend/routes/orders.js
const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");

// ✅ Mock Data Generator (temporary)
const generateMockOrders = (count = 10) => {
  const modes = ["Standard", "First", "Second", "Same Day"];
  const cities = ["New York", "Los Angeles", "Chicago", "Houston", "Seattle"];
  return Array.from({ length: count }).map((_, i) => ({
    _id: i + 1,
    orderId: "ORD-" + (1000 + i),
    city: cities[Math.floor(Math.random() * cities.length)],
    mode: modes[Math.floor(Math.random() * modes.length)],
    delivery_time: (Math.random() * 4 + 1).toFixed(1),
    delay_risk: Math.random().toFixed(2),
    profit: (Math.random() * 100 + 20).toFixed(2),
    co2: (Math.random() * 5 + 1).toFixed(2),
    createdAt: new Date(Date.now() - Math.random() * 1e9),
  }));
};

// ✅ Route: GET /api/orders/history
router.get("/history", protect, async (req, res) => {
  try {
    const mockOrders = generateMockOrders(12);
    res.json(mockOrders);
  } catch (err) {
    res.status(500).json({ error: "Error fetching mock orders" });
  }
});

module.exports = router;
