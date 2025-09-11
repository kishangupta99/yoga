const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const auth = require('../middleware/auth'); // <-- Import the middleware
const User = require('../models/User');

// @route   POST api/auth/register
// @desc    Register a user
// @access  Public
// --- YOUR EXISTING REGISTER ROUTE ---
router.post( 
  '/register',
  [
    check('name', 'Name is required').not().isEmpty(),
    check('city', 'City is required').not().isEmpty(),
    check('mobile', 'Please include a valid mobile number').isLength({ min: 10, max: 10 }),
    check('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 }),
    check('goals', 'Please select at least one goal').isArray({ min: 1 }),
    check('referralCode', 'Invalid referral code').optional({ checkFalsy: true }).isString().isLength({ min: 6, max: 6 }),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const firstError = errors.array().map(error => error.msg)[0];
      return res.status(400).json({ msg: firstError });
    }
    const { name, city, mobile, password, goals, referralCode } = req.body;

    try {
      let user = await User.findOne({ mobile });
      if (user) {
        return res.status(400).json({ msg: 'User already exists with this mobile number' });
      }

      user = new User({ name, city, mobile, password, goals });
      await user.save();

      if (referralCode) {
        const referrer = await User.findOne({ referralCode });
        if (referrer) {
          await User.updateOne({ _id: referrer._id }, { $inc: { karmaPoints: 100 } });
        }
      }
      const payload = { user: { id: user.id } };
      jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '5h' }, (err, token) => {
        if (err) throw err;
        res.json({ token });
      });
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
    }
  }
);

// @route   POST api/auth/login
// @desc    Authenticate user & get token (Login)
// @access  Public
// --- YOUR EXISTING LOGIN ROUTE ---
router.post(
  '/login',
  [
    check('mobile', 'Please include a valid mobile number').isLength({ min: 10, max: 10 }),
    check('password', 'Password is required').exists(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const firstError = errors.array().map(error => error.msg)[0];
      return res.status(400).json({ msg: firstError });
    }
    const { mobile, password } = req.body;
    try {
      let user = await User.findOne({ mobile });
      if (!user) {
        return res.status(400).json({ msg: 'Invalid Credentials' });
      }
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ msg: 'Invalid Credentials' });
      }
      const payload = { user: { id: user.id } };
      jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '5h' }, (err, token) => {
        if (err) throw err;
        res.json({ token });
      });
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
    }
  }
);

// =======================================================
// ============== NEW ROUTES FOR PROFILE EDIT ============
// =======================================================

// @route   GET api/auth
// @desc    Get logged in user's data
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        // req.user.id is available from the auth middleware
        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT api/auth/profile
// @desc    Update user profile
// @access  Private
router.put(
    '/profile',
    [
        auth, // Protect the route
        [
            // Validation for the update
            check('name', 'Name is required').not().isEmpty(),
            check('birthYear', 'Birth year is required').isLength({ min: 4, max: 4 }).isNumeric(),
            check('gender', 'Gender is required').not().isEmpty(),
            check('city', 'City is required').not().isEmpty(),
        ],
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { name, birthYear, gender, city } = req.body;
        const profileFields = { name, birthYear, gender, city };

        try {
            // Find user by ID and update their data
            const user = await User.findByIdAndUpdate(
                req.user.id,
                { $set: profileFields },
                { new: true } // Return the updated document
            ).select('-password');

            res.json(user);
        } catch (err) {
            console.error(err.message);
            res.status(500).send('Server error');
        }
    }
);

module.exports = router;