# Stroke Prediction Web Application

A comprehensive web application that enables users to assess their risk of having a stroke based on personal health data and risk factors. The application provides personalized recommendations, educational resources, and emergency stroke information.

## Features

- **Risk Assessment**: Comprehensive form to input health data and risk factors
- **Risk Prediction**: Calculates stroke risk score using validated algorithms
- **Personalized Recommendations**: Provides customized lifestyle and medical recommendations
- **Data Visualization**: Charts and graphs to visualize risk scores
- **Educational Resources**: Articles and information about stroke prevention
- **Stroke Symptoms Guide**: FAST acronym and emergency response information
- **User Authentication**: Optional user registration and login to save assessments
- **Mobile Responsive**: Modern, user-friendly design that works on all devices

## Tech Stack

### Frontend
- React 18
- React Router DOM
- Tailwind CSS
- Recharts (for data visualization)
- Lucide React (icons)
- Vite (build tool)

### Backend
- Node.js
- Express.js
- MongoDB (with Mongoose)
- JWT (for authentication)
- bcryptjs (for password hashing)
- express-validator (for input validation)

## Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/stroke_prediction
JWT_SECRET=your_secret_jwt_key_here_change_in_production
NODE_ENV=development
```

4. Start MongoDB (if running locally):
```bash
mongod
```

5. Start the backend server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Project Structure

```
project_2/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Assessment.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── assessments.js
│   │   └── users.js
│   ├── middleware/
│   │   └── auth.js
│   ├── utils/
│   │   └── strokeRiskCalculator.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Assessment.jsx
│   │   │   ├── Results.jsx
│   │   │   ├── Recommendations.jsx
│   │   │   ├── Symptoms.jsx
│   │   │   └── Education.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Assessments
- `POST /api/assessments` - Create a new assessment (auth optional)
- `GET /api/assessments/my-assessments` - Get user's assessments (auth required)
- `GET /api/assessments/:id` - Get a specific assessment

### Users
- `GET /api/users/me` - Get current user profile (auth required)
- `GET /api/users/me/assessments` - Get user's assessment history (auth required)

## Stroke Risk Calculation

The application uses a comprehensive risk calculation algorithm based on:
- Age
- Gender
- Blood Pressure
- Cholesterol levels
- Smoking status
- Diabetes
- Family history
- Physical activity
- Previous stroke/TIA
- Heart conditions
- Alcohol consumption
- Dietary habits

The risk is calculated on a 0-100 scale and categorized as:
- **Low Risk**: < 10% (10-year stroke risk)
- **Medium Risk**: 10-20% (10-year stroke risk)
- **High Risk**: > 20% (10-year stroke risk)

## Security & Privacy

- Passwords are hashed using bcryptjs
- JWT tokens for authentication
- Input validation using express-validator
- Secure data storage in MongoDB
- HTTPS recommended for production

## Data Privacy

- User data is stored securely in MongoDB
- Passwords are never stored in plain text
- Assessments can be done anonymously (guest mode)
- Registered users can save and track their assessments over time

## Deployment

### Backend Deployment
1. Set up MongoDB Atlas (cloud database) or use your own MongoDB instance
2. Update `MONGODB_URI` in `.env` file
3. Set `JWT_SECRET` to a strong, random string
4. Deploy to platforms like:
   - Heroku
   - AWS Elastic Beanstalk
   - DigitalOcean
   - Azure App Service

### Frontend Deployment
1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Deploy the `dist` folder to:
   - Netlify
   - Vercel
   - AWS S3 + CloudFront
   - GitHub Pages

3. Update API endpoint URLs in production environment

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/stroke_prediction
JWT_SECRET=your_secret_jwt_key_here
NODE_ENV=development
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Disclaimer

This application is for educational purposes only and should not replace professional medical advice. Please consult with a healthcare provider for a comprehensive evaluation of your stroke risk and personalized medical recommendations.

## Support

For issues, questions, or contributions, please open an issue on the GitHub repository.

## Acknowledgments

- Stroke risk calculation based on Framingham Stroke Risk Score and other validated algorithms
- Educational content sourced from American Stroke Association and CDC
- Icons provided by Lucide React

