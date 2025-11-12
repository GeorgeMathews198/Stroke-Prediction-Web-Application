import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';

const Results = () => {
  const navigate = useNavigate();
  const [result, setResult] = useState(null);

  useEffect(() => {
    const storedResult = sessionStorage.getItem('assessmentResult');
    if (storedResult) {
      setResult(JSON.parse(storedResult));
    } else {
      navigate('/assessment');
    }
  }, [navigate]);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const { assessment, averageRisk, recommendations } = result;

  const riskColor = assessment.riskLevel === 'high' ? '#ef4444' : 
                   assessment.riskLevel === 'medium' ? '#f59e0b' : '#10b981';

  const riskData = [
    { name: 'Your Risk', value: assessment.riskPercentage, fill: riskColor },
    { name: 'Average Risk', value: averageRisk, fill: '#94a3b8' }
  ];

  const riskLevelData = [
    { name: 'Low Risk', value: assessment.riskLevel === 'low' ? 100 : 0, fill: '#10b981' },
    { name: 'Medium Risk', value: assessment.riskLevel === 'medium' ? 100 : 0, fill: '#f59e0b' },
    { name: 'High Risk', value: assessment.riskLevel === 'high' ? 100 : 0, fill: '#ef4444' }
  ].filter(item => item.value > 0);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Your Stroke Risk Assessment Results</h1>
          <p className="text-xl text-gray-600">Based on your health profile and risk factors</p>
        </div>

        {/* Risk Score Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-gray-800">Risk Score</h2>
            <div className={`px-4 py-2 rounded-full text-white font-semibold ${
              assessment.riskLevel === 'high' ? 'bg-red-500' :
              assessment.riskLevel === 'medium' ? 'bg-yellow-500' :
              'bg-green-500'
            }`}>
              {assessment.riskLevel.toUpperCase()} RISK
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold mb-2" style={{ color: riskColor }}>
                {assessment.riskPercentage}%
              </div>
              <div className="text-gray-600">10-Year Stroke Risk</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2 text-gray-400">
                {averageRisk}%
              </div>
              <div className="text-gray-600">Average Risk (Your Age & Gender)</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2 text-gray-700">
                {assessment.riskScore}/100
              </div>
              <div className="text-gray-600">Risk Score</div>
            </div>
          </div>

          {/* Risk Level Indicator */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Risk Level</span>
              <span className="text-sm font-medium text-gray-700">{assessment.riskLevel.toUpperCase()}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="h-4 rounded-full transition-all duration-500"
                style={{
                  width: `${assessment.riskScore}%`,
                  backgroundColor: riskColor
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* Risk Comparison Chart */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Risk Comparison</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={riskData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => `${value}%`} />
              <Bar dataKey="value" fill="#3b82f6">
                {riskData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Risk Level Info */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">What This Means</h2>
          {assessment.riskLevel === 'high' && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4">
              <div className="flex items-start">
                <AlertTriangle className="h-6 w-6 text-red-500 mr-3 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-red-800 mb-2">High Risk</h3>
                  <p className="text-red-700">
                    Your stroke risk is elevated. It's important to consult with a healthcare provider 
                    immediately to develop a comprehensive prevention plan. Consider making lifestyle 
                    changes and following medical recommendations closely.
                  </p>
                </div>
              </div>
            </div>
          )}
          {assessment.riskLevel === 'medium' && (
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
              <div className="flex items-start">
                <TrendingUp className="h-6 w-6 text-yellow-500 mr-3 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-yellow-800 mb-2">Medium Risk</h3>
                  <p className="text-yellow-700">
                    Your stroke risk is moderate. Consider making lifestyle changes to reduce your risk 
                    and consult with a healthcare provider to discuss preventive measures.
                  </p>
                </div>
              </div>
            </div>
          )}
          {assessment.riskLevel === 'low' && (
            <div className="bg-green-50 border-l-4 border-green-500 p-4">
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-green-800 mb-2">Low Risk</h3>
                  <p className="text-green-700">
                    Your stroke risk is relatively low. Continue maintaining a healthy lifestyle and 
                    regular check-ups to keep your risk low.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Key Risk Factors */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Your Risk Factors</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center">
              <span className="text-sm text-gray-600 w-32">Age:</span>
              <span className="font-medium">{assessment.age} years</span>
            </div>
            <div className="flex items-center">
              <span className="text-sm text-gray-600 w-32">Gender:</span>
              <span className="font-medium capitalize">{assessment.gender}</span>
            </div>
            <div className="flex items-center">
              <span className="text-sm text-gray-600 w-32">Blood Pressure:</span>
              <span className="font-medium">{assessment.systolicBP}/{assessment.diastolicBP} mmHg</span>
            </div>
            <div className="flex items-center">
              <span className="text-sm text-gray-600 w-32">Cholesterol:</span>
              <span className="font-medium">{assessment.cholesterol} mg/dL</span>
            </div>
            <div className="flex items-center">
              <span className="text-sm text-gray-600 w-32">Smoking:</span>
              <span className="font-medium">{assessment.smoking ? 'Yes' : 'No'}</span>
            </div>
            <div className="flex items-center">
              <span className="text-sm text-gray-600 w-32">Diabetes:</span>
              <span className="font-medium">{assessment.diabetes ? 'Yes' : 'No'}</span>
            </div>
            <div className="flex items-center">
              <span className="text-sm text-gray-600 w-32">Physical Activity:</span>
              <span className="font-medium capitalize">{assessment.physicalActivity.replace('_', ' ')}</span>
            </div>
            <div className="flex items-center">
              <span className="text-sm text-gray-600 w-32">Heart Condition:</span>
              <span className="font-medium capitalize">{assessment.heartCondition.replace('_', ' ')}</span>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <Link
            to="/recommendations"
            className="flex-1 bg-primary-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-primary-700 transition-colors text-center flex items-center justify-center"
          >
            View Personalized Recommendations
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
          <Link
            to="/symptoms"
            className="flex-1 bg-red-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-red-700 transition-colors text-center flex items-center justify-center"
          >
            Learn About Stroke Symptoms
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>

        {/* Disclaimer */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <p className="text-sm text-yellow-800">
            <strong>Disclaimer:</strong> This assessment is for educational purposes only and should not 
            replace professional medical advice. Please consult with a healthcare provider for a comprehensive 
            evaluation of your stroke risk and personalized medical recommendations.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Results;

