const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Assessment = require('../models/Assessment');
const auth = require('../middleware/auth');

// Get user profile
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    const assessmentCount = await Assessment.countDocuments({ userId: req.user.id });
    
    res.json({
      user,
      assessmentCount
    });
  } catch (error) {
    console.error('Error fetching user profile:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's assessment history
router.get('/me/assessments', auth, async (req, res) => {
  try {
    const assessments = await Assessment.find({ userId: req.user.id })
      .sort({ createdAt: -1 });
    
    res.json(assessments);
  } catch (error) {
    console.error('Error fetching user assessments:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

