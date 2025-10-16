const Order = require('../models/Order');
const Alert = require('../models/Alert');
const { getDisruptions } = require('../utils/externalAPI');
const { notifyUser } = require('../utils/notify');
const axios = require('axios');

exports.getDisruptions = async (req, res) => {
  try {
    // Input: optional area / coords: req.query.area or req.body.coords
    const area = req.query.area || null;
    const disruptions = await getDisruptions(area);
    res.json({ disruptions });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch disruptions' });
  }
};

// Replan: generate alternative mode recommendations for an order
exports.replanOrder = async (req, res) => {
  try {
    const orderId = req.params.orderId;
    const order = await Order.findOne({ _id: orderId });
    if (!order) return res.status(404).json({ message: 'Order not found' });

    // Compose simulate request body from stored input + optional weight overrides
    const simulateBody = {
      ...order.input, // ensure input has fields matching ML simulate request
      alpha: req.body.alpha ?? 1.0,
      beta: req.body.beta ?? 0.01,
      gamma: req.body.gamma ?? 0.001
    };

    // Call local simulate service (Node -> Python ML service)
    const mlUrl = process.env.ML_SIMULATE_URL || 'http://localhost:8000/simulate';
    const simRes = await axios.post(mlUrl, simulateBody, { timeout: 10000 });

    // store replan suggestions into order (optional)
    order.replans = order.replans || [];
    order.replans.push({
      createdAt: new Date(),
      request: simulateBody,
      response: simRes.data
    });
    await order.save();

    // If top recommendation has delay_risk high, create an alert
    const best = simRes.data.best;
    if (best.delay_risk && best.delay_risk > 0.7) {
      const alert = await Alert.create({
        userId: order.userId,
        orderId: order._id,
        severity: best.delay_risk > 0.9 ? 'critical' : 'warning',
        message: `High delay risk predicted (${(best.delay_risk*100).toFixed(0)}%) for order ${order.orderId} with recommended ${best.mode}`,
        metadata: { best }
      });
      // notify user
      const user = req.user;
      await notifyUser(user, 'High delay risk for Order ' + order.orderId, alert.message, ['email']);
    }

    res.json(simRes.data);
  } catch (err) {
    console.error('replanOrder error', err.message || err);
    res.status(500).json({ message: 'Replan failed' });
  }
};

exports.listAlerts = async (req, res) => {
  try {
    const alerts = await Alert.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(alerts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to load alerts' });
  }
};

exports.ackAlert = async (req, res) => {
  try {
    const alertId = req.params.alertId;
    const alert = await Alert.findOne({ _id: alertId, userId: req.user._id });
    if (!alert) return res.status(404).json({ message: 'Alert not found' });
    alert.read = true;
    await alert.save();
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to acknowledge alert' });
  }
};
exports.simulateOrder = async (req, res) => {
  try {
    const simulateBody = {
      city_enc: req.body.city_enc,
      state_enc: req.body.state_enc,
      region_enc: req.body.region_enc,
      product_category_id: req.body.product_category_id,
      order_item_quantity: req.body.order_item_quantity,
      order_item_discount: req.body.order_item_discount,
      order_item_total: req.body.order_item_total,
      weight: req.body.weight,
      alpha: 1.0,
      beta: 0.01,
      gamma: 0.001
    };

    const mlUrl = process.env.ML_SIMULATE_URL || 'http://localhost:8000/simulate';
    const simRes = await axios.post(mlUrl, simulateBody, { timeout: 10000 });

    // Optionally store result
    res.json(simRes.data);
  } catch (err) {
    console.error('Ops simulate error:', err.message || err);
    res.status(500).json({ message: 'Simulation failed' });
  }
};
