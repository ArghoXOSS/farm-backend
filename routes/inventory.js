const express = require('express');
const router = express.Router();
const Inventory = require('../models/Inventory');

// GET all inventory for logged-in user
router.get('/', async (req, res) => {
  try {
    const items = await Inventory.find({ userId: req.user.id });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST new inventory item
router.post('/', async (req, res) => {
  try {
    const { item, quantity } = req.body;
    const inventoryItem = new Inventory({ item, quantity, userId: req.user.id });
    await inventoryItem.save();
    res.status(201).json(inventoryItem);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
