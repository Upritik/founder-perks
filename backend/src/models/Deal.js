const mongoose = require('mongoose');

// A Deal represents a SaaS benefit offered by a partner
const dealSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true, // e.g. Cloud, Marketing, Productivity
    },

    partnerName: {
      type: String,
      required: true,
    },

    discountDetails: {
      type: String, // "50% off for 12 months"
      required: true,
    },

    // Determines if deal is public or needs verified user
    accessLevel: {
      type: String,
      enum: ['public', 'verified'],
      default: 'public',
    },

    eligibilityText: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Deal', dealSchema);
