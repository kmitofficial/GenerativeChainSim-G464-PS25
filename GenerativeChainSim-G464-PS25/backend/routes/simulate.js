const express = require("express");
const axios = require("axios");
const Order = require("../models/Order");
const router = express.Router();

// POST /api/simulate
router.post("/", async (req, res) => {
  try {
    const { order, scenario } = req.body;

    // Call Python FastAPI service
    const response = await axios.post("http://localhost:8000/predict", {
      order,
      scenario: scenario || "none"
    });

    const data = response.data;

    // Save to DB
    const newOrder = new Order({
      input: order,
      predictions: data.predictions,
      recommended_mode: data.recommended_mode,
      explanation: data.explanation,
      scenario
    });

    await newOrder.save();

    res.json(newOrder);
  } catch (err) {
    console.error("Error in simulate:", err.message);
    res.status(500).json({ error: "Simulation failed" });
  }
});

module.exports = router;
