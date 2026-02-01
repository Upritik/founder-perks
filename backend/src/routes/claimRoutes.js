const express = require('express');
const router = express.Router();
const { claimDeal, getMyClaims } = require('../controllers/claimController');
const protect = require('../middleware/authMiddleware');

router.post('/:dealId', protect, claimDeal);
router.get('/my', protect, getMyClaims);

module.exports = router;
