const express = require("express");
const Order = require("../models/Order");
const router = express.Router();

// GET /api/history
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ created_at: -1 }).limit(20);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: "Error fetching history" });
  }
});

module.exports = router;
