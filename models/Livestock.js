const mongoose = require('mongoose');

const livestockSchema = new mongoose.Schema({
  type: { type: String, required: true }, // e.g., Cattle, Goat
  name: { type: String },
  age: { type: Number },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

module.exports = mongoose.model('Livestock', livestockSchema);
