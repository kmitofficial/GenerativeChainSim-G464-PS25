const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  input: Object,         // raw order input
  predictions: Array,    // per-mode predictions
  recommended_mode: String,
  explanation: String,
  scenario: { type: String, default: "none" },
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Order", orderSchema);
