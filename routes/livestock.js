const express = require('express');
const router = express.Router();
const Livestock = require('../models/Livestock');

// GET all livestock for logged-in user
router.get('/', async (req, res) => {
  try {
    const livestock = await Livestock.find({ userId: req.user.id });
    res.json(livestock);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST new livestock
router.post('/', async (req, res) => {
  try {
    const { type, name, age } = req.body;
    const animal = new Livestock({ type, name, age, userId: req.user.id });
    await animal.save();
    res.status(201).json(animal);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
