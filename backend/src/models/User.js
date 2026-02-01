const mongoose = require('mongoose');

// User represents a platform member (startup founder / team)
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true, // removes extra spaces
    },

    email: {
      type: String,
      required: true,
      unique: true, // prevents duplicate accounts
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6, // basic security rule
    },

    // Used later to control access to locked deals
    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
