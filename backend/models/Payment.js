const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'user', required: true },
  amount: { type: Number, required: true },
  type: {
    type: String,
    enum: ['donation', 'subscription'],
    required: true,
  },
  transactionId: { type: String, required: true }, // From payment gateway
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('payment', PaymentSchema);