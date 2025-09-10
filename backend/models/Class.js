const mongoose = require('mongoose');

const ClassSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  link: { type: String, required: true }, // URL for the live/recorded class
  category: { type: String, required: true }, // e.g., 'Yoga', 'Meditation'
  visibility: {
    type: String,
    enum: ['free', 'premium', 'referral'],
    default: 'free',
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('class', ClassSchema);