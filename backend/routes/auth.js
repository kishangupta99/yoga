const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// @route   POST api/auth/register
// @desc    Register a user
// @access  Public
router.post(
  '/register',
  [
    // Validation checks
    check('name', 'Name is required').not().isEmpty(),
    check('city', 'City is required').not().isEmpty(),
    check('mobile', 'Please include a valid mobile number').isLength({ min: 10, max: 10 }),
    check('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 }),
    check('goals', 'Please select at least one goal').isArray({ min: 1 }),
    // Referral code is optional, but if provided, must be 6 characters
    // Correct Code
check('referralCode', 'Invalid referral code').optional({ checkFalsy: true }).isString().isLength({ min: 6, max: 6 }),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const firstError = errors.array().map(error => error.msg)[0];
      return res.status(400).json({ msg: firstError });
    }

    const { name,city, mobile, password, goals, referralCode } = req.body;

    try {
      let user = await User.findOne({ mobile });

      if (user) {
        return res.status(400).json({ msg: 'User already exists with this mobile number' });
      }

      user = new User({
        name,
        city,
        mobile,
        password,
        goals,
      });
      
      await user.save();

      // Handle Karma Points Logic
      if (referralCode) {
        const referrer = await User.findOne({ referralCode });
        if (referrer) {
          await User.updateOne({ _id: referrer._id }, { $inc: { karmaPoints: 1 } });
        }
      }

      const payload = {
        user: { id: user.id },
      };

      jwt.sign(
        payload,
        process.env.JWT_SECRET,
        { expiresIn: '5h' },
        (err, token) => {
          if (err) throw err;
          res.json({ token });
        }
      );
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
    }
  }
);


// @route   POST api/auth/login
// @desc    Authenticate user & get token (Login)
// @access  Public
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

      const payload = {
        user: { id: user.id },
      };

      jwt.sign(
        payload,
        process.env.JWT_SECRET,
        { expiresIn: '5h' },
        (err, token) => {
          if (err) throw err;
          res.json({ token });
        }
      );
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
    }
  }
);

module.exports = router;