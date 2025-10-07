const express = require("express");
const { getSustainabilityReport } = require("../controllers/sustainController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

// Sustainability Officers only
router.get("/", protect, authorizeRoles("sustainability"), getSustainabilityReport);

module.exports = router;
