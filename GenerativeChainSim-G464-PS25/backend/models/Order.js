const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  input: Object,
  predictions: Array,
  recommended_mode: String,
  explanation: String,
  scenario: { type: String, default: "none" },
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Order", orderSchema);
