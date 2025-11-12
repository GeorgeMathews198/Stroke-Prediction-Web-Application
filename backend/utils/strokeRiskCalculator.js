/**
 * Stroke Risk Calculator
 * Based on Framingham Stroke Risk Score and additional risk factors
 */

class StrokeRiskCalculator {
  /**
   * Calculate stroke risk score based on user input
   * @param {Object} data - User health data
   * @returns {Object} Risk score, level, and percentage
   */
  calculateRisk(data) {
    let score = 0;
    
    // Age factor (0-15 points)
    if (data.age >= 70) {
      score += 15;
    } else if (data.age >= 60) {
      score += 10;
    } else if (data.age >= 50) {
      score += 5;
    } else if (data.age >= 40) {
      score += 2;
    }
    
    // Gender factor
    if (data.gender === 'male') {
      score += 2;
    }
    
    // Blood Pressure factor (0-10 points)
    const avgBP = (data.systolicBP + data.diastolicBP) / 2;
    if (data.systolicBP >= 160 || data.diastolicBP >= 100) {
      score += 10;
    } else if (data.systolicBP >= 140 || data.diastolicBP >= 90) {
      score += 6;
    } else if (data.systolicBP >= 120 || data.diastolicBP >= 80) {
      score += 3;
    }
    
    // Cholesterol factor (0-8 points)
    if (data.cholesterol >= 240) {
      score += 8;
    } else if (data.cholesterol >= 200) {
      score += 5;
    } else if (data.cholesterol >= 180) {
      score += 3;
    }
    
    // Smoking (0-5 points)
    if (data.smoking) {
      score += 5;
    }
    
    // Diabetes (0-8 points)
    if (data.diabetes) {
      score += 8;
    }
    
    // Family History (0-4 points)
    if (data.familyHistory) {
      score += 4;
    }
    
    // Physical Activity (0 to -5 points)
    if (data.physicalActivity === 'sedentary') {
      score += 5;
    } else if (data.physicalActivity === 'light') {
      score += 2;
    } else if (data.physicalActivity === 'very_active') {
      score -= 3;
    } else if (data.physicalActivity === 'active') {
      score -= 2;
    }
    
    // Previous Stroke (0-15 points)
    if (data.previousStroke) {
      score += 15;
    }
    
    // Heart Condition (0-12 points)
    if (data.heartCondition === 'atrial_fibrillation') {
      score += 12;
    } else if (data.heartCondition === 'coronary_heart_disease') {
      score += 8;
    } else if (data.heartCondition === 'other') {
      score += 4;
    }
    
    // Alcohol Consumption (0-4 points)
    if (data.alcoholConsumption === 'heavy') {
      score += 4;
    } else if (data.alcoholConsumption === 'moderate') {
      score += 2;
    } else if (data.alcoholConsumption === 'light') {
      score += 1;
    }
    
    // Dietary Habits (0-6 points)
    if (data.dietaryHabits.saltIntake === 'high') {
      score += 3;
    } else if (data.dietaryHabits.saltIntake === 'moderate') {
      score += 1;
    }
    
    if (data.dietaryHabits.processedFood === 'high') {
      score += 3;
    } else if (data.dietaryHabits.processedFood === 'moderate') {
      score += 1;
    }
    
    // Normalize score to 0-100 range
    score = Math.max(0, Math.min(100, score));
    
    // Calculate risk percentage (non-linear mapping)
    let riskPercentage = this.scoreToPercentage(score);
    
    // Determine risk level
    let riskLevel = 'low';
    if (riskPercentage >= 20) {
      riskLevel = 'high';
    } else if (riskPercentage >= 10) {
      riskLevel = 'medium';
    }
    
    return {
      riskScore: Math.round(score),
      riskPercentage: Math.round(riskPercentage * 10) / 10,
      riskLevel: riskLevel
    };
  }
  
  /**
   * Convert risk score to percentage probability
   * Uses exponential scaling for more realistic risk assessment
   */
  scoreToPercentage(score) {
    // Non-linear transformation for more realistic risk percentages
    if (score <= 20) {
      return (score / 20) * 5; // 0-5% for low scores
    } else if (score <= 50) {
      return 5 + ((score - 20) / 30) * 15; // 5-20% for medium scores
    } else {
      return 20 + ((score - 50) / 50) * 30; // 20-50% for high scores (capped)
    }
  }
  
  /**
   * Get average risk for population comparison
   */
  getAverageRisk(age, gender) {
    // Baseline average risks by age and gender
    const baselineRisks = {
      'male': {
        '40-49': 2.5,
        '50-59': 5.0,
        '60-69': 8.0,
        '70+': 12.0
      },
      'female': {
        '40-49': 2.0,
        '50-59': 4.5,
        '60-69': 7.0,
        '70+': 10.0
      }
    };
    
    let ageGroup = '40-49';
    if (age >= 70) ageGroup = '70+';
    else if (age >= 60) ageGroup = '60-69';
    else if (age >= 50) ageGroup = '50-59';
    
    const genderKey = gender === 'male' ? 'male' : 'female';
    return baselineRisks[genderKey][ageGroup] || 5.0;
  }
  
  /**
   * Generate personalized recommendations based on risk factors
   */
  generateRecommendations(data, riskLevel) {
    const recommendations = [];
    
    // Blood Pressure recommendations
    if (data.systolicBP >= 140 || data.diastolicBP >= 90) {
      recommendations.push({
        category: 'Blood Pressure',
        priority: 'high',
        title: 'Manage High Blood Pressure',
        description: 'Your blood pressure is elevated. Consider consulting a healthcare provider about medication and lifestyle changes.',
        actions: [
          'Reduce sodium intake to less than 2,300 mg per day',
          'Exercise regularly (at least 150 minutes per week)',
          'Maintain a healthy weight',
          'Limit alcohol consumption',
          'Manage stress through relaxation techniques'
        ]
      });
    }
    
    // Cholesterol recommendations
    if (data.cholesterol >= 200) {
      recommendations.push({
        category: 'Cholesterol',
        priority: riskLevel === 'high' ? 'high' : 'medium',
        title: 'Lower Cholesterol Levels',
        description: 'Your cholesterol levels are elevated. Work with your doctor to develop a plan to lower them.',
        actions: [
          'Eat a heart-healthy diet rich in fruits, vegetables, and whole grains',
          'Choose lean proteins and limit saturated fats',
          'Consider cholesterol-lowering medications if recommended by your doctor',
          'Increase physical activity',
          'Maintain a healthy weight'
        ]
      });
    }
    
    // Smoking recommendations
    if (data.smoking) {
      recommendations.push({
        category: 'Smoking',
        priority: 'high',
        title: 'Quit Smoking',
        description: 'Smoking significantly increases stroke risk. Quitting is one of the most important steps you can take.',
        actions: [
          'Seek support from smoking cessation programs',
          'Consider nicotine replacement therapy',
          'Talk to your doctor about prescription medications to help quit',
          'Join a support group',
          'Identify and avoid smoking triggers'
        ]
      });
    }
    
    // Diabetes recommendations
    if (data.diabetes) {
      recommendations.push({
        category: 'Diabetes',
        priority: 'high',
        title: 'Manage Diabetes',
        description: 'Proper diabetes management is crucial for stroke prevention.',
        actions: [
          'Monitor blood sugar levels regularly',
          'Follow a diabetic meal plan',
          'Take medications as prescribed',
          'Maintain regular check-ups with your healthcare provider',
          'Keep HbA1c levels within target range'
        ]
      });
    }
    
    // Physical Activity recommendations
    if (data.physicalActivity === 'sedentary' || data.physicalActivity === 'light') {
      recommendations.push({
        category: 'Physical Activity',
        priority: 'medium',
        title: 'Increase Physical Activity',
        description: 'Regular exercise helps reduce stroke risk by improving cardiovascular health.',
        actions: [
          'Aim for at least 150 minutes of moderate-intensity exercise per week',
          'Start with 10-15 minute walks and gradually increase',
          'Include strength training exercises 2-3 times per week',
          'Find activities you enjoy to stay motivated',
          'Consult your doctor before starting a new exercise program'
        ]
      });
    }
    
    // Dietary recommendations
    if (data.dietaryHabits.saltIntake === 'high' || data.dietaryHabits.processedFood === 'high') {
      recommendations.push({
        category: 'Diet',
        priority: 'medium',
        title: 'Improve Dietary Habits',
        description: 'A healthy diet is essential for stroke prevention.',
        actions: [
          'Reduce sodium intake (aim for less than 2,300 mg per day)',
          'Limit processed and fast foods',
          'Eat more fruits and vegetables (5+ servings per day)',
          'Choose whole grains over refined grains',
          'Limit saturated and trans fats',
          'Include lean proteins like fish, poultry, and legumes'
        ]
      });
    }
    
    // Alcohol recommendations
    if (data.alcoholConsumption === 'heavy' || data.alcoholConsumption === 'moderate') {
      recommendations.push({
        category: 'Alcohol',
        priority: 'medium',
        title: 'Limit Alcohol Consumption',
        description: 'Excessive alcohol consumption increases stroke risk.',
        actions: [
          'Limit to moderate drinking: 1 drink per day for women, 2 for men',
          'Consider reducing or eliminating alcohol',
          'Avoid binge drinking',
          'Choose non-alcoholic alternatives'
        ]
      });
    }
    
    // Heart condition recommendations
    if (data.heartCondition !== 'none') {
      recommendations.push({
        category: 'Heart Health',
        priority: 'high',
        title: 'Manage Heart Conditions',
        description: 'Proper management of heart conditions is crucial for stroke prevention.',
        actions: [
          'Follow your doctor\'s treatment plan',
          'Take medications as prescribed',
          'Monitor your condition regularly',
          'Attend all scheduled appointments',
          'Report any new symptoms immediately'
        ]
      });
    }
    
    // Previous stroke recommendations
    if (data.previousStroke) {
      recommendations.push({
        category: 'Stroke Prevention',
        priority: 'high',
        title: 'Secondary Stroke Prevention',
        description: 'If you\'ve had a stroke, preventing another one is critical.',
        actions: [
          'Take all prescribed medications (antiplatelets, anticoagulants, etc.)',
          'Control all risk factors aggressively',
          'Attend all follow-up appointments',
          'Participate in rehabilitation programs if recommended',
          'Monitor for signs of another stroke'
        ]
      });
    }
    
    // General recommendations based on risk level
    if (riskLevel === 'high') {
      recommendations.unshift({
        category: 'General',
        priority: 'high',
        title: 'High Risk - Immediate Action Required',
        description: 'Your stroke risk is high. Please consult with a healthcare provider immediately to develop a comprehensive prevention plan.',
        actions: [
          'Schedule an appointment with your doctor as soon as possible',
          'Consider seeing a cardiologist or neurologist',
          'Follow all medical recommendations closely',
          'Monitor your health metrics regularly',
          'Have an emergency plan in place'
        ]
      });
    }
    
    return recommendations;
  }
}

module.exports = new StrokeRiskCalculator();

