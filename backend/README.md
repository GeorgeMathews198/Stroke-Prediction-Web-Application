# Backend API - Stroke Prediction

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/stroke_prediction
JWT_SECRET=your_secret_jwt_key_here_change_in_production
NODE_ENV=development
```

3. Start MongoDB (if running locally):
```bash
mongod
```

4. Start the server:
```bash
npm run dev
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

## Models

### User
- name: String
- email: String (unique)
- password: String (hashed)
- assessments: Array of Assessment IDs

### Assessment
- userId: ObjectId (optional)
- age: Number
- gender: String
- systolicBP: Number
- diastolicBP: Number
- cholesterol: Number
- smoking: Boolean
- alcoholConsumption: String
- diabetes: Boolean
- familyHistory: Boolean
- physicalActivity: String
- previousStroke: Boolean
- heartCondition: String
- dietaryHabits: Object
- riskScore: Number
- riskLevel: String
- riskPercentage: Number

