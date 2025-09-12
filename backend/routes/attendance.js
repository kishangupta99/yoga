const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Attendance = require('../models/Attendance');

// @route   GET api/attendance/me
// @desc    Get current user's attendance history
// @access  Private
router.get('/me', auth, async (req, res) => {
  try {
    const attendanceRecords = await Attendance.find({ user: req.user.id }).sort({ date: -1 });
    res.json({
        history: attendanceRecords,
        total: attendanceRecords.length
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;