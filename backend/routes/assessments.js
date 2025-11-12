const express = require('express');
const router = express.Router();
const Assessment = require('../models/Assessment');
const strokeRiskCalculator = require('../utils/strokeRiskCalculator');
const auth = require('../middleware/auth');
const { body, validationResult } = require('express-validator');

// Optional auth middleware
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const optionalAuth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_secret_key');
      const user = await User.findById(decoded.userId).select('-password');
      if (user) {
        req.user = user;
      }
    }
    next();
  } catch (error) {
    next(); // Continue without auth if token is invalid
  }
};

// Create new assessment
router.post('/', optionalAuth, [
  body('age').isInt({ min: 18, max: 120 }).withMessage('Age must be between 18 and 120'),
  body('gender').isIn(['male', 'female', 'other']).withMessage('Invalid gender'),
  body('systolicBP').isInt({ min: 70, max: 250 }).withMessage('Invalid systolic BP'),
  body('diastolicBP').isInt({ min: 40, max: 150 }).withMessage('Invalid diastolic BP'),
  body('cholesterol').isInt({ min: 100, max: 400 }).withMessage('Invalid cholesterol level')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    
    // Calculate risk
    const riskResult = strokeRiskCalculator.calculateRisk(req.body);
    
    // Get average risk for comparison
    const averageRisk = strokeRiskCalculator.getAverageRisk(req.body.age, req.body.gender);
    
    // Generate recommendations
    const recommendations = strokeRiskCalculator.generateRecommendations(req.body, riskResult.riskLevel);
    
    // Create assessment
    const assessment = new Assessment({
      ...req.body,
      userId: req.user?.id || null, // Optional: can be null for guest assessments
      ...riskResult
    });
    
    await assessment.save();
    
    // If user is authenticated, add assessment to user's assessments
    if (req.user) {
      req.user.assessments.push(assessment._id);
      await req.user.save();
    }
    
    res.status(201).json({
      assessment: assessment.toObject(),
      averageRisk,
      recommendations
    });
  } catch (error) {
    console.error('Assessment creation error:', error);
    res.status(500).json({ message: 'Server error during assessment creation' });
  }
});

// Get user's assessments (requires authentication)
router.get('/my-assessments', auth, async (req, res) => {
  try {
    const assessments = await Assessment.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(50);
    
    res.json(assessments);
  } catch (error) {
    console.error('Error fetching assessments:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single assessment by ID
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const assessment = await Assessment.findById(req.params.id);
    
    if (!assessment) {
      return res.status(404).json({ message: 'Assessment not found' });
    }
    
    // Check if user owns this assessment (if authenticated)
    if (req.user && assessment.userId && assessment.userId.toString() !== req.user.id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    const averageRisk = strokeRiskCalculator.getAverageRisk(assessment.age, assessment.gender);
    const recommendations = strokeRiskCalculator.generateRecommendations(assessment.toObject(), assessment.riskLevel);
    
    res.json({
      assessment,
      averageRisk,
      recommendations
    });
  } catch (error) {
    console.error('Error fetching assessment:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

