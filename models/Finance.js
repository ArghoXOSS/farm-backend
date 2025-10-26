const mongoose = require('mongoose');

const financeSchema = new mongoose.Schema({
  type: { type: String, required: true }, // Income or Expense
  amount: { type: Number, required: true },
  description: { type: String },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

module.exports = mongoose.model('Finance', financeSchema);
