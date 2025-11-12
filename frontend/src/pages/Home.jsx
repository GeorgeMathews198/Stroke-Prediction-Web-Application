import { Link } from 'react-router-dom';
import { Heart, AlertTriangle, BookOpen, Activity, ArrowRight, Shield } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Assess Your Stroke Risk
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Take control of your health with our comprehensive stroke risk assessment tool
            </p>
            <Link
              to="/assessment"
              className="inline-flex items-center bg-white text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Start Assessment
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Why Assess Your Stroke Risk?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <Heart className="h-12 w-12 text-red-500 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Early Detection</h3>
            <p className="text-gray-600">
              Identify risk factors early and take preventive measures to reduce your stroke risk.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <Activity className="h-12 w-12 text-blue-500 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Personalized Insights</h3>
            <p className="text-gray-600">
              Get personalized recommendations based on your health profile and risk factors.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <BookOpen className="h-12 w-12 text-green-500 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Educational Resources</h3>
            <p className="text-gray-600">
              Learn about stroke prevention, symptoms, and emergency response procedures.
            </p>
          </div>
        </div>
      </div>

      {/* Stroke Facts Section */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-gray-800">
                Understanding Stroke Risk
              </h2>
              <p className="text-lg text-gray-600 mb-4">
                Stroke is a leading cause of death and disability worldwide. However, up to 80% of strokes can be prevented through lifestyle changes and proper medical care.
              </p>
              <p className="text-lg text-gray-600 mb-4">
                Our assessment tool helps you understand your personal risk factors and provides actionable recommendations to reduce your stroke risk.
              </p>
              <Link
                to="/education"
                className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700"
              >
                Learn More
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <AlertTriangle className="h-16 w-16 text-yellow-500 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Know the Signs</h3>
              <p className="text-gray-600 mb-4">
                Remember <strong>FAST</strong>:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li><strong>F</strong>ace - Facial drooping</li>
                <li><strong>A</strong>rm - Arm weakness</li>
                <li><strong>S</strong>peech - Speech difficulty</li>
                <li><strong>T</strong>ime - Time to call emergency services</li>
              </ul>
              <Link
                to="/symptoms"
                className="inline-flex items-center mt-4 text-primary-600 font-semibold hover:text-primary-700"
              >
                Learn About Symptoms
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Shield className="h-16 w-16 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Ready to Assess Your Risk?</h2>
          <p className="text-xl mb-8 text-primary-100">
            Take our comprehensive assessment in just a few minutes
          </p>
          <Link
            to="/assessment"
            className="inline-flex items-center bg-white text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Start Your Assessment
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;

