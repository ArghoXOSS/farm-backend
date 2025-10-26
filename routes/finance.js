const express = require('express');
const router = express.Router();
const Finance = require('../models/Finance');

// GET all finance records for logged-in user
router.get('/', async (req, res) => {
  try {
    const finances = await Finance.find({ userId: req.user.id });
    res.json(finances);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST new finance record
router.post('/', async (req, res) => {
  try {
    const { type, amount, description } = req.body; // type: Income / Expense
    const record = new Finance({ type, amount, description, userId: req.user.id });
    await record.save();
    res.status(201).json(record);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
