const mongoose = require('mongoose');

const assessmentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false // Optional for guest assessments
  },
  // Personal Information
  age: {
    type: Number,
    required: true,
    min: 18,
    max: 120
  },
  gender: {
    type: String,
    required: true,
    enum: ['male', 'female', 'other']
  },
  
  // Health Metrics
  systolicBP: {
    type: Number,
    required: true,
    min: 70,
    max: 250
  },
  diastolicBP: {
    type: Number,
    required: true,
    min: 40,
    max: 150
  },
  cholesterol: {
    type: Number,
    required: true,
    min: 100,
    max: 400
  },
  
  // Risk Factors
  smoking: {
    type: Boolean,
    required: true,
    default: false
  },
  alcoholConsumption: {
    type: String,
    required: true,
    enum: ['none', 'light', 'moderate', 'heavy']
  },
  diabetes: {
    type: Boolean,
    required: true,
    default: false
  },
  familyHistory: {
    type: Boolean,
    required: true,
    default: false
  },
  physicalActivity: {
    type: String,
    required: true,
    enum: ['sedentary', 'light', 'moderate', 'active', 'very_active']
  },
  previousStroke: {
    type: Boolean,
    required: true,
    default: false
  },
  heartCondition: {
    type: String,
    required: true,
    enum: ['none', 'atrial_fibrillation', 'coronary_heart_disease', 'other']
  },
  dietaryHabits: {
    saltIntake: {
      type: String,
      required: true,
      enum: ['low', 'moderate', 'high']
    },
    processedFood: {
      type: String,
      required: true,
      enum: ['low', 'moderate', 'high']
    }
  },
  
  // Results
  riskScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  riskLevel: {
    type: String,
    required: true,
    enum: ['low', 'medium', 'high']
  },
  riskPercentage: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Assessment', assessmentSchema);

