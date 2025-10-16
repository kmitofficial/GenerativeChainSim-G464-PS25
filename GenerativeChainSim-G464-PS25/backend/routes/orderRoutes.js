const express = require("express");
const { createOrder, getOrderHistory } = require("../controllers/orderController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

// Ops + Analysts can simulate orders
router.post("/", protect, authorizeRoles("operations", "analyst"), createOrder);

// Everyone can view their own history
router.get("/history", protect, getOrderHistory);

module.exports = router;
