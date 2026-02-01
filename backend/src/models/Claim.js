const mongoose = require('mongoose');

// A Claim connects a user to a deal they requested
const claimSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    deal: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Deal',
      required: true,
    },

    status: {
      type: String,
      enum: ['pending', 'approved'],
      default: 'pending',
    },

    claimedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Claim', claimSchema);
