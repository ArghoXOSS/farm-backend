const express = require('express');
const router = express.Router();
const Crop = require('../models/Crop');

// GET all crops for logged-in user
router.get('/', async (req, res) => {
  try {
    const crops = await Crop.find({ userId: req.user.id });
    res.json(crops);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST new crop
router.post('/', async (req, res) => {
  try {
    const { name, activity } = req.body;
    const crop = new Crop({ name, activity, userId: req.user.id });
    await crop.save();
    res.status(201).json(crop);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
