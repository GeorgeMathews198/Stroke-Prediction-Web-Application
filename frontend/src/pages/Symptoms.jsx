import { AlertTriangle, Phone, Clock, Brain, Eye, AlertOctagon, Accessibility } from 'lucide-react';
import { Link } from 'react-router-dom';

const Symptoms = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Stroke Symptoms & Emergency Response</h1>
          <p className="text-xl text-gray-600">
            Recognizing stroke symptoms quickly can save lives. Learn the signs and know what to do.
          </p>
        </div>

        {/* FAST Acronym */}
        <div className="bg-red-50 border-4 border-red-500 rounded-lg p-8 mb-8">
          <div className="text-center mb-6">
            <AlertTriangle className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-red-800 mb-2">Remember FAST</h2>
            <p className="text-lg text-red-700">The most common stroke symptoms</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-white rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl font-bold text-red-600">F</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">FACE</h3>
              <p className="text-gray-700">Facial drooping, especially on one side. Ask the person to smile.</p>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl font-bold text-red-600">A</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">ARM</h3>
              <p className="text-gray-700">Arm weakness or numbness. Ask the person to raise both arms.</p>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl font-bold text-red-600">S</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">SPEECH</h3>
              <p className="text-gray-700">Speech difficulty or slurred speech. Ask the person to repeat a simple sentence.</p>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl font-bold text-red-600">T</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">TIME</h3>
              <p className="text-gray-700">Time to call emergency services immediately. Every minute counts.</p>
            </div>
          </div>
        </div>

        {/* Emergency Action */}
        <div className="bg-red-600 text-white rounded-lg p-8 mb-8">
          <div className="flex items-start">
            <Phone className="h-8 w-8 mr-4 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-4">What to Do in an Emergency</h2>
              <ol className="list-decimal list-inside space-y-3 text-lg">
                <li><strong>Call 911 immediately</strong> - Don't wait to see if symptoms go away</li>
                <li><strong>Note the time</strong> - When did the symptoms first appear? This is critical for treatment</li>
                <li><strong>Stay with the person</strong> - Don't leave them alone</li>
                <li><strong>Keep them calm and comfortable</strong> - Have them lie down if possible</li>
                <li><strong>Do NOT give them food or drink</strong> - They may have trouble swallowing</li>
                <li><strong>Do NOT drive them to the hospital</strong> - Wait for emergency medical services</li>
              </ol>
            </div>
          </div>
        </div>

        {/* Other Symptoms */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Other Stroke Symptoms</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start">
              <Brain className="h-6 w-6 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Sudden Confusion</h3>
                <p className="text-gray-600">Trouble understanding speech or sudden confusion</p>
              </div>
            </div>
            <div className="flex items-start">
              <Eye className="h-6 w-6 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Vision Problems</h3>
                <p className="text-gray-600">Trouble seeing in one or both eyes, or sudden vision loss</p>
              </div>
            </div>
            <div className="flex items-start">
              <Accessibility className="h-6 w-6 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Balance Problems</h3>
                <p className="text-gray-600">Sudden trouble walking, dizziness, or loss of balance</p>
              </div>
            </div>
            <div className="flex items-start">
              <AlertOctagon className="h-6 w-6 text-blue-500 mr-3 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Severe Headache</h3>
                <p className="text-gray-600">Sudden severe headache with no known cause</p>
              </div>
            </div>
          </div>
        </div>

        {/* Time is Critical */}
        <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-lg p-6 mb-8">
          <div className="flex items-start">
            <Clock className="h-6 w-6 text-yellow-600 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-xl font-semibold text-yellow-800 mb-2">Time is Critical</h3>
              <p className="text-yellow-700">
                Stroke is a medical emergency. The faster a stroke is treated, the better the chances 
                of recovery. Treatment is most effective when started within 3 hours of symptom onset. 
                Some treatments can be given up to 4.5 hours after symptoms begin, but earlier is better.
              </p>
            </div>
          </div>
        </div>

        {/* Types of Stroke */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Types of Stroke</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Ischemic Stroke (87% of strokes)</h3>
              <p className="text-gray-600">
                Occurs when a blood clot blocks a blood vessel in the brain. This is the most common 
                type of stroke. Treatment may include clot-busting medications or procedures to remove the clot.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Hemorrhagic Stroke (13% of strokes)</h3>
              <p className="text-gray-600">
                Occurs when a blood vessel in the brain ruptures and bleeds. This type of stroke can 
                be caused by high blood pressure, aneurysms, or other conditions.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Transient Ischemic Attack (TIA)</h3>
              <p className="text-gray-600">
                Also known as a "mini-stroke," a TIA causes temporary stroke-like symptoms that usually 
                resolve within 24 hours. However, TIAs are warning signs and should be taken seriously 
                as they increase the risk of a full stroke.
              </p>
            </div>
          </div>
        </div>

        {/* Prevention */}
        <div className="bg-primary-50 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Prevention is Key</h2>
          <p className="text-gray-700 mb-4">
            Up to 80% of strokes can be prevented. Take our risk assessment to learn about your personal 
            risk factors and get personalized recommendations.
          </p>
          <Link
            to="/assessment"
            className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
          >
            Take Risk Assessment
          </Link>
        </div>

        {/* Additional Resources */}
        <div className="bg-gray-100 rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Additional Resources</h2>
          <ul className="space-y-2 text-gray-700">
            <li>
              <a
                href="https://www.stroke.org/en/about-stroke/stroke-symptoms"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 hover:text-primary-700"
              >
                → American Stroke Association - Stroke Symptoms
              </a>
            </li>
            <li>
              <a
                href="https://www.cdc.gov/stroke/index.htm"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 hover:text-primary-700"
              >
                → CDC - Stroke Information
              </a>
            </li>
            <li>
              <Link to="/education" className="text-primary-600 hover:text-primary-700">
                → Educational Resources on Stroke Prevention
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Symptoms;

