import { BookOpen, Heart, Activity, Apple, Users, TrendingUp, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const Education = () => {
  const articles = [
    {
      id: 1,
      title: 'Understanding Stroke Risk Factors',
      icon: <Heart className="h-8 w-8 text-red-500" />,
      content: 'Learn about the various risk factors that can increase your chances of having a stroke, including high blood pressure, diabetes, smoking, and more.',
      category: 'Risk Factors'
    },
    {
      id: 2,
      title: 'Healthy Diet for Stroke Prevention',
      icon: <Apple className="h-8 w-8 text-green-500" />,
      content: 'Discover how a balanced diet rich in fruits, vegetables, whole grains, and lean proteins can help reduce your stroke risk.',
      category: 'Nutrition'
    },
    {
      id: 3,
      title: 'Exercise and Physical Activity',
      icon: <Activity className="h-8 w-8 text-blue-500" />,
      content: 'Find out how regular physical activity can improve your cardiovascular health and lower your stroke risk.',
      category: 'Exercise'
    },
    {
      id: 4,
      title: 'Managing High Blood Pressure',
      icon: <TrendingUp className="h-8 w-8 text-orange-500" />,
      content: 'High blood pressure is the leading risk factor for stroke. Learn how to manage and control your blood pressure effectively.',
      category: 'Health Management'
    },
    {
      id: 5,
      title: 'Stroke Prevention for Families',
      icon: <Users className="h-8 w-8 text-purple-500" />,
      content: 'Understand how family history and genetics play a role in stroke risk and what you can do to protect your family.',
      category: 'Family Health'
    },
    {
      id: 6,
      title: 'Medications and Stroke Prevention',
      icon: <Shield className="h-8 w-8 text-indigo-500" />,
      content: 'Learn about medications that can help prevent stroke, including blood thinners, cholesterol-lowering drugs, and blood pressure medications.',
      category: 'Medications'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <BookOpen className="h-16 w-16 text-primary-600 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Educational Resources</h1>
          <p className="text-xl text-gray-600">
            Learn about stroke prevention, risk factors, and healthy living
          </p>
        </div>

        {/* Key Statistics */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Stroke Facts & Statistics</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-red-500 mb-2">795,000</div>
              <div className="text-gray-600">People in the U.S. have a stroke each year</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-500 mb-2">80%</div>
              <div className="text-gray-600">Of strokes are preventable</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-500 mb-2">#5</div>
              <div className="text-gray-600">Leading cause of death in the U.S.</div>
            </div>
          </div>
        </div>

        {/* Articles Grid */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">Articles & Guides</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <div
                key={article.id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className="mb-4">{article.icon}</div>
                <div className="text-sm text-primary-600 font-semibold mb-2">{article.category}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{article.title}</h3>
                <p className="text-gray-600 mb-4">{article.content}</p>
                <button className="text-primary-600 hover:text-primary-700 font-semibold">
                  Read More →
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Risk Factors Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Major Stroke Risk Factors</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Modifiable Risk Factors</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  <span>High blood pressure (hypertension)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  <span>Smoking and tobacco use</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  <span>Diabetes</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  <span>High cholesterol</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  <span>Physical inactivity</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  <span>Obesity</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  <span>Excessive alcohol consumption</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  <span>Poor diet</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Non-Modifiable Risk Factors</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  <span>Age (risk increases with age)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  <span>Gender (men have higher risk, but women have worse outcomes)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  <span>Family history of stroke</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  <span>Race/ethnicity (African Americans, Hispanics have higher risk)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  <span>Previous stroke or TIA</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  <span>Heart conditions (atrial fibrillation, etc.)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Prevention Strategies */}
        <div className="bg-primary-50 rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Stroke Prevention Strategies</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Lifestyle Changes</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Maintain a healthy weight</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Eat a balanced diet (DASH or Mediterranean diet)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Exercise regularly (150 minutes per week)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Quit smoking</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Limit alcohol consumption</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Manage stress</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Medical Management</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Control blood pressure</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Manage diabetes</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Lower cholesterol levels</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Take medications as prescribed</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Regular health check-ups</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>Treat heart conditions</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Ready to Assess Your Risk?</h2>
          <p className="text-gray-600 mb-6">
            Take our comprehensive stroke risk assessment to get personalized recommendations
          </p>
          <Link
            to="/assessment"
            className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
          >
            Start Assessment
          </Link>
        </div>

        {/* External Resources */}
        <div className="mt-12 bg-gray-100 rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Additional Resources</h2>
          <div className="grid md:grid-cols-2 gap-4 text-gray-700">
            <div>
              <h3 className="font-semibold mb-2">Organizations</h3>
              <ul className="space-y-1">
                <li>
                  <a
                    href="https://www.stroke.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700"
                  >
                    American Stroke Association
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.heart.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700"
                  >
                    American Heart Association
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.cdc.gov/stroke"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700"
                  >
                    CDC - Stroke Information
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">On This Site</h3>
              <ul className="space-y-1">
                <li>
                  <Link to="/symptoms" className="text-primary-600 hover:text-primary-700">
                    Stroke Symptoms & Emergency Response
                  </Link>
                </li>
                <li>
                  <Link to="/assessment" className="text-primary-600 hover:text-primary-700">
                    Take Risk Assessment
                  </Link>
                </li>
                <li>
                  <Link to="/recommendations" className="text-primary-600 hover:text-primary-700">
                    View Recommendations
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;

