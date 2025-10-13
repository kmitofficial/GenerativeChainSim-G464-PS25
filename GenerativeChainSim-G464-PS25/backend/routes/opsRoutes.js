const express = require('express');
const router = express.Router();
const opsController = require('../controllers/opsController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

// Anyone with operations or analyst role can view disruptions & replan
router.get('/disruptions', protect, authorizeRoles('operations', 'analyst'), opsController.getDisruptions);
router.post('/replan/:orderId', protect, authorizeRoles('operations', 'analyst'), opsController.replanOrder);

// Alerts
router.get('/alerts', protect, authorizeRoles('operations', 'analyst', 'executive'), opsController.listAlerts);
router.post('/alerts/:alertId/ack', protect, authorizeRoles('operations','analyst','executive'), opsController.ackAlert);
router.post('/simulate', protect, authorizeRoles('operations'), opsController.simulateOrder);

module.exports = router;
