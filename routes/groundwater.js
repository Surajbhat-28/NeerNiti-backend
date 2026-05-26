const express = require('express');
const router = express.Router();
const data = require('../data/groundwater.json');

// GET /api/groundwater — return all districts
router.get('/', (req, res) => {
  res.json(data);
});

// GET /api/groundwater/:district — return one district by name
router.get('/:district', (req, res) => {
  const districtName = req.params.district.toLowerCase();
  const district = data.find(
    (d) => d.name.toLowerCase() === districtName
  );

  if (!district) {
    return res.status(404).json({ error: 'District not found' });
  }

  res.json(district);
});

module.exports = router;
