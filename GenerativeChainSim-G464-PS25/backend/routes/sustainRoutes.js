const express = require("express");
const { getSustainabilityMetrics } = require("../controllers/sustainController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

// Sustainability Officers only
router.get("/", protect, authorizeRoles("sustainability","executive"), getSustainabilityMetrics);

module.exports = router;
