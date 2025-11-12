import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { ClipboardList, AlertCircle } from 'lucide-react';

const Assessment = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    age: '',
    gender: 'male',
    systolicBP: '',
    diastolicBP: '',
    cholesterol: '',
    smoking: false,
    alcoholConsumption: 'none',
    diabetes: false,
    familyHistory: false,
    physicalActivity: 'sedentary',
    previousStroke: false,
    heartCondition: 'none',
    dietaryHabits: {
      saltIntake: 'moderate',
      processedFood: 'moderate'
    }
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.startsWith('dietaryHabits.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        dietaryHabits: {
          ...prev.dietaryHabits,
          [field]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Convert string numbers to integers
      const assessmentData = {
        ...formData,
        age: parseInt(formData.age),
        systolicBP: parseInt(formData.systolicBP),
        diastolicBP: parseInt(formData.diastolicBP),
        cholesterol: parseInt(formData.cholesterol)
      };

      const response = await api.post('/api/assessments', assessmentData);
      
      // Store results in sessionStorage
      sessionStorage.setItem('assessmentResult', JSON.stringify(response.data));
      
      navigate('/results');
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow-md rounded-lg p-8">
          <div className="flex items-center mb-6">
            <ClipboardList className="h-8 w-8 text-primary-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900">Stroke Risk Assessment</h1>
          </div>
          <p className="text-gray-600 mb-8">
            Please fill out the following information to assess your stroke risk. All information is kept confidential.
          </p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6 flex items-center">
              <AlertCircle className="h-5 w-5 mr-2" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Personal Information</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Age *
                  </label>
                  <input
                    type="number"
                    name="age"
                    required
                    min="18"
                    max="120"
                    value={formData.age}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gender *
                  </label>
                  <select
                    name="gender"
                    required
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Health Metrics */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Health Metrics</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Systolic BP (mmHg) *
                  </label>
                  <input
                    type="number"
                    name="systolicBP"
                    required
                    min="70"
                    max="250"
                    value={formData.systolicBP}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Diastolic BP (mmHg) *
                  </label>
                  <input
                    type="number"
                    name="diastolicBP"
                    required
                    min="40"
                    max="150"
                    value={formData.diastolicBP}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cholesterol (mg/dL) *
                  </label>
                  <input
                    type="number"
                    name="cholesterol"
                    required
                    min="100"
                    max="400"
                    value={formData.cholesterol}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              </div>
            </section>

            {/* Risk Factors */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Risk Factors</h2>
              <div className="space-y-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="smoking"
                    id="smoking"
                    checked={formData.smoking}
                    onChange={handleChange}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="smoking" className="ml-2 block text-sm text-gray-700">
                    Do you currently smoke?
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="diabetes"
                    id="diabetes"
                    checked={formData.diabetes}
                    onChange={handleChange}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="diabetes" className="ml-2 block text-sm text-gray-700">
                    Do you have diabetes?
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="familyHistory"
                    id="familyHistory"
                    checked={formData.familyHistory}
                    onChange={handleChange}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="familyHistory" className="ml-2 block text-sm text-gray-700">
                    Family history of stroke?
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="previousStroke"
                    id="previousStroke"
                    checked={formData.previousStroke}
                    onChange={handleChange}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="previousStroke" className="ml-2 block text-sm text-gray-700">
                    Previous stroke or TIA (Transient Ischemic Attack)?
                  </label>
                </div>
              </div>
            </section>

            {/* Lifestyle Factors */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Lifestyle Factors</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Alcohol Consumption *
                  </label>
                  <select
                    name="alcoholConsumption"
                    required
                    value={formData.alcoholConsumption}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="none">None</option>
                    <option value="light">Light (1-2 drinks/week)</option>
                    <option value="moderate">Moderate (3-7 drinks/week)</option>
                    <option value="heavy">Heavy (8+ drinks/week)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Physical Activity Level *
                  </label>
                  <select
                    name="physicalActivity"
                    required
                    value={formData.physicalActivity}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="sedentary">Sedentary (little to no exercise)</option>
                    <option value="light">Light (1-3 days/week)</option>
                    <option value="moderate">Moderate (3-5 days/week)</option>
                    <option value="active">Active (6-7 days/week)</option>
                    <option value="very_active">Very Active (intense daily exercise)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Heart Condition *
                  </label>
                  <select
                    name="heartCondition"
                    required
                    value={formData.heartCondition}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="none">None</option>
                    <option value="atrial_fibrillation">Atrial Fibrillation</option>
                    <option value="coronary_heart_disease">Coronary Heart Disease</option>
                    <option value="other">Other Heart Condition</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Dietary Habits */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Dietary Habits</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Salt Intake *
                  </label>
                  <select
                    name="dietaryHabits.saltIntake"
                    required
                    value={formData.dietaryHabits.saltIntake}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="low">Low</option>
                    <option value="moderate">Moderate</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Processed Food Intake *
                  </label>
                  <select
                    name="dietaryHabits.processedFood"
                    required
                    value={formData.dietaryHabits.processedFood}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="low">Low</option>
                    <option value="moderate">Moderate</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
            </section>

            <div className="pt-6 border-t">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary-600 text-white py-3 px-6 rounded-md font-semibold hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Calculating Risk...' : 'Calculate Stroke Risk'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Assessment;

