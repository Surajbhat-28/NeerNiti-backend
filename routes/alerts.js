const express = require('express');
const router = express.Router();
const data = require('../data/groundwater.json');

// GET /api/alerts — return only critical and low districts
router.get('/', (req, res) => {
  const alerts = data.filter(
    (d) => d.status === 'critical' || d.status === 'low'
  );
  res.json(alerts);
});

module.exports = router;
