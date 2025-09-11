const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const crypto = require("crypto"); // Node.js built-in for generating random data

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  mobile: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  birthYear: {
    type: String,
  },
  gender: {
    type: String,
  },
  city: {
    type: String,
  },
  goals: {
    type: [String],
    required: true,
  },
  referralCode: {
    type: String,
    unique: true,
  },
  referredBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  referrals: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  ],
  karmaPoints: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Middleware to hash password and generate referral code before saving
UserSchema.pre("save", async function (next) {
  // Hash password if it's modified 
  if (this.isModified("password")) {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  }

  // Generate a unique referral code ONLY for new users
  if (this.isNew) {
    let uniqueCodeFound = false;
    while (!uniqueCodeFound) {
      // Generate a 6-character hex string
      const generatedCode = crypto.randomBytes(3).toString("hex");

      // Check if the code already exists in the database
      const existingUser = await mongoose
        .model("user")
        .findOne({ referralCode: generatedCode });

      if (!existingUser) {
        this.referralCode = generatedCode;
        uniqueCodeFound = true;
      }
    }
  }

  next();
});

module.exports = mongoose.model("user", UserSchema);
