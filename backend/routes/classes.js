const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth'); // To protect our routes
const Class = require('../models/Class');

// @route   POST api/classes
// @desc    Create a new class (Admin)
// @access  Private
router.post('/', auth, async (req, res) => {
  const { title, link, date, time } = req.body;
  try {
    const newClass = new Class({ title, link, date, time });
    const savedClass = await newClass.save();
    res.json(savedClass);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/classes
// @desc    Get all upcoming classes (Admin)
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const classes = await Class.find({ date: { $gte: new Date() } }).sort({ date: 1 });
    res.json(classes);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/classes/latest
// @desc    Get the single latest upcoming class (for User Dashboard)
// @access  Private
router.get('/latest', auth, async (req, res) => {
    try {
        const now = new Date();
        const latestClass = await Class.findOne({ 
            date: { $gte: now }, // Find classes today or in the future
            isActive: true 
        }).sort({ date: 'asc' }); // Get the one with the soonest date

        if (!latestClass) {
            return res.status(404).json({ msg: 'No upcoming classes found' });
        }
        res.json(latestClass);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


// @route   DELETE api/classes/:id
// @desc    Delete a class (Admin)
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    let classToDelete = await Class.findById(req.params.id);
    if (!classToDelete) return res.status(404).json({ msg: 'Class not found' });
    
    await Class.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Class removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;