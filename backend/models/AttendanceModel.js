const mongoose = require('mongoose');

const attendanceSchema = mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  status: { type: String, enum: ['PRESENT', 'NOT_MARKED', 'NOT_ACTIVE'], required: true },
  challenge: { type: String, default: '14-Day Challenge' },
});

const Attendance = mongoose.model('Attendance', attendanceSchema);
module.exports = Attendance;