const Claim = require('../models/Claim');
const Deal = require('../models/Deal');


// POST /api/claims/:dealId
const claimDeal = async (req, res) => {
  try {
    const user = req.user; // comes from auth middleware
    const dealId = req.params.dealId;

    // 1️⃣ Check if deal exists
    const deal = await Deal.findById(dealId);
    if (!deal) {
      return res.status(404).json({ message: 'Deal not found' });
    }

    // 2️⃣ Authorization rule for locked deals
    if (deal.accessLevel === 'verified' && !user.isVerified) {
      return res.status(403).json({
        message: 'This deal requires verified account',
      });
    }

    // 3️⃣ Prevent duplicate claim
    const existingClaim = await Claim.findOne({ user: user._id, deal: dealId });
    if (existingClaim) {
      return res.status(400).json({ message: 'Deal already claimed' });
    }

    // 4️⃣ Create claim
    const claim = await Claim.create({
      user: user._id,
      deal: dealId,
    });

    res.status(201).json(claim);

  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};


// GET /api/claims/my
const getMyClaims = async (req, res) => {
  try {
    const claims = await Claim.find({ user: req.user._id })
      .populate('deal', 'title category partnerName');

    res.json(claims);

  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { claimDeal, getMyClaims };
