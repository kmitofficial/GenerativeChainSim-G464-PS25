const express = require("express");
const { getKPIs } = require("../controllers/kpiController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

// Finance and Executives only
router.get("/", protect, authorizeRoles("finance", "executive"), getKPIs);

module.exports = router;
