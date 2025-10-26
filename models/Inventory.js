const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  item: { type: String, required: true }, // e.g., Tractor, Fertilizer
  quantity: { type: Number, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

module.exports = mongoose.model('Inventory', inventorySchema);
