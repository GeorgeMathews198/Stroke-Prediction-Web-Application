import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Heart, AlertCircle, CheckCircle, Info, ArrowLeft } from 'lucide-react';

const Recommendations = () => {
  const navigate = useNavigate();
  const [recommendations, setRecommendations] = useState([]);
  const [assessment, setAssessment] = useState(null);

  useEffect(() => {
    const storedResult = sessionStorage.getItem('assessmentResult');
    if (storedResult) {
      try {
        const result = JSON.parse(storedResult);
        setRecommendations(result.recommendations || []);
        setAssessment(result.assessment);
      } catch (error) {
        console.error('Error parsing assessment result:', error);
        navigate('/assessment');
      }
    } else {
      navigate('/assessment');
    }
  }, [navigate]);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'medium':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      default:
        return 'bg-blue-50 border-blue-200 text-blue-800';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high':
        return <AlertCircle className="h-6 w-6 text-red-500" />;
      case 'medium':
        return <Info className="h-6 w-6 text-yellow-500" />;
      default:
        return <CheckCircle className="h-6 w-6 text-blue-500" />;
    }
  };

  if (!recommendations || recommendations.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">No recommendations available.</p>
          <Link to="/assessment" className="text-primary-600 hover:text-primary-700">
            Take Assessment
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link
            to="/results"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-4"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Results
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Personalized Recommendations</h1>
          <p className="text-xl text-gray-600">
            Based on your risk assessment, here are personalized recommendations to help reduce your stroke risk.
          </p>
        </div>

        <div className="space-y-6">
          {recommendations.map((rec, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg shadow-md border-l-4 ${
                rec.priority === 'high' ? 'border-red-500' :
                rec.priority === 'medium' ? 'border-yellow-500' :
                'border-blue-500'
              }`}
            >
              <div className="p-6">
                <div className="flex items-start mb-4">
                  <div className="mr-4 mt-1">
                    {getPriorityIcon(rec.priority)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h2 className="text-2xl font-semibold text-gray-800">{rec.title}</h2>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${
                          rec.priority === 'high' ? 'bg-red-100 text-red-800' :
                          rec.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {rec.priority} priority
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4">{rec.description}</p>
                    
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                        <Heart className="h-5 w-5 mr-2 text-red-500" />
                        Recommended Actions:
                      </h3>
                      <ul className="space-y-2">
                        {rec.actions.map((action, actionIndex) => (
                          <li key={actionIndex} className="flex items-start">
                            <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{action}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* General Tips */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">General Stroke Prevention Tips</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Maintain a healthy weight</span>
            </div>
            <div className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Eat a balanced diet rich in fruits and vegetables</span>
            </div>
            <div className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Exercise regularly (at least 150 minutes per week)</span>
            </div>
            <div className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Limit alcohol consumption</span>
            </div>
            <div className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Manage stress through relaxation techniques</span>
            </div>
            <div className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Get regular health check-ups</span>
            </div>
            <div className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Take medications as prescribed</span>
            </div>
            <div className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
              <span className="text-gray-700">Monitor your blood pressure regularly</span>
            </div>
          </div>
        </div>

        {/* Resources */}
        <div className="mt-8 bg-primary-50 rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Additional Resources</h2>
          <div className="space-y-2">
            <Link to="/symptoms" className="block text-primary-600 hover:text-primary-700">
              → Learn about stroke symptoms and emergency response
            </Link>
            <Link to="/education" className="block text-primary-600 hover:text-primary-700">
              → Read educational articles about stroke prevention
            </Link>
            <a
              href="https://www.stroke.org"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-primary-600 hover:text-primary-700"
            >
              → Visit the American Stroke Association
            </a>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <p className="text-sm text-yellow-800">
            <strong>Important:</strong> These recommendations are general guidelines and should not replace 
            professional medical advice. Please consult with your healthcare provider before making any 
            significant changes to your lifestyle or medication regimen.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Recommendations;

