Healthcare Symptom Triage System
A comprehensive clinical decision support system that classifies patient symptoms into triage categories using rule-based logic. Designed for demonstration purposes to showcase symptom classification accuracy and healthcare technology.

Features
Core Features
Rule-Based Triage Engine: Intelligently classifies symptoms into 4 triage categories
Symptom Input Form: Multi-select symptom selection with patient demographics
Detailed Reasoning: Provides clinical justification for each triage classification
Analytics Dashboard: Comprehensive metrics, charts, and case tracking
Database Persistence: PostgreSQL (Neon) backend for case management
Triage Categories
Emergency - Life-threatening conditions requiring immediate 911 response
Urgent - Serious symptoms requiring evaluation within 24 hours
Consult Doctor - Moderate symptoms requiring professional medical evaluation
Self Care - Minor symptoms manageable with rest and home care
Technology Stack
Frontend
Next.js 16 - React framework with App Router
React 19 - UI library
Tailwind CSS v4 - Styling and design system
shadcn/ui - Component library
Recharts - Data visualization and charts
Lucide React - Icons
Backend
Next.js API Routes - Serverless functions
PostgreSQL (Neon) - Database
TypeScript - Type safety
Key Dependencies
{
  "next": "16.1.6",
  "react": "19.2.4",
  "tailwindcss": "^4.2.0",
  "recharts": "2.15.0",
  "lucide-react": "^0.564.0",
  "@vercel/postgres": "^0.10.2"
}
Project Structure
app/
├── page.tsx                 # Home page with system overview
├── triage/
│   └── page.tsx            # Triage assessment form
├── analytics/
│   └── page.tsx            # Analytics dashboard
├── api/
│   ├── triage/route.ts     # Triage classification endpoint
│   ├── analytics/route.ts  # Analytics data endpoint
│   └── seed/route.ts       # Data seeding endpoint
├── layout.tsx              # Root layout
└── globals.css             # Global styles

components/
├── triage-form.tsx         # Symptom input form component
├── triage-result.tsx       # Result display component
└── ui/                     # shadcn/ui components

lib/
├── triage-rules.ts         # Core triage logic and rules engine

scripts/
├── init-db.sql             # Database schema creation
└── seed-initial-data.mjs   # Data generation helper
API Endpoints
POST /api/triage
Classifies patient symptoms into a triage category.

Request:

{
  "age": 35,
  "gender": "Male",
  "symptoms": ["chest pain", "sweating", "shortness of breath"],
  "temperature": 37.5,
  "duration": 2
}
Response:

{
  "patientId": "PAT-1234567-abc123",
  "triageCategory": "Emergency",
  "recommendation": "Call 911 or go to the nearest emergency room immediately.",
  "reasoning": [
    "Critical symptoms detected requiring immediate emergency care"
  ],
  "confidence": 0.99,
  "timestamp": "2025-03-05T10:30:00Z"
}
GET /api/analytics
Retrieves system analytics and performance metrics.

Response:

{
  "summary": {
    "totalCases": 500,
    "accuracy": 87,
    "averageTemperature": 37.2,
    "maxTemperature": 40.5,
    "minTemperature": 36.1
  },
  "distribution": {
    "emergency": 45,
    "urgent": 120,
    "consultDoctor": 210,
    "selfCare": 125
  },
  "topSymptoms": [
    { "symptom": "fever", "count": 180 },
    { "symptom": "cough", "count": 150 }
  ],
  "recentCases": []
}
POST /api/seed
Generates synthetic patient cases for demonstration.

Request:

{
  "count": 500
}
Response:

{
  "success": true,
  "message": "Successfully seeded 500 synthetic patient cases",
  "count": 500
}
Getting Started
Prerequisites
Node.js 18+ (required)
Neon PostgreSQL database connection
Installation
Clone and navigate to the project directory

cd healthcare-triage-system
Install dependencies

pnpm install
Set up environment variables Create a .env.local file with your Neon database connection string:

POSTGRES_PRISMA_URL=postgresql://...
POSTGRES_URL_NO_SSL=postgresql://...
Initialize the database The database schema is automatically initialized when you run migrations. The /api/seed endpoint will create tables on first use.

Start the development server

pnpm dev
Access the application

Home: http://localhost:3000
Triage Assessment: http://localhost:3000/triage
Analytics Dashboard: http://localhost:3000/analytics
Triage Rule Engine
The rule-based triage engine applies clinical logic to classify symptoms:

Emergency Classification
Triggered by critical symptoms or dangerous combinations:

Chest pain with sweating
Unconsciousness
Severe bleeding
Severe breathing difficulty
Loss of consciousness
Severe allergic reactions
Urgent Classification
Triggered by high-severity symptoms:

Temperature > 39°C
Persistent vomiting
Severe headache
Severe dizziness
Fainting episodes
Consult Doctor Classification
Triggered by moderate symptoms:

Fever + cough combination
Persistent headache
Stomach pain
Single moderate symptoms with elevated temperature
Self Care Classification
Minor cold symptoms
Runny nose
Mild fatigue
Congestion
No concerning symptoms
Data Persistence
Database Schema
The system uses PostgreSQL with the following tables:

triage_cases - Stores all triage assessments
Automatic tracking of patient ID, symptoms, temperature, classification, and confidence
Data Generation
The /api/seed endpoint generates synthetic patient cases with:

Random ages (5-90 years)
Mixed genders
Varied symptom combinations
Realistic temperature distributions
Proper triage classifications
Features in Detail
Symptom Assessment Form
Age and gender demographics
Temperature measurement (°C)
Duration of symptoms (days)
Multi-select symptom checkboxes organized by severity
Form validation with helpful error messages
Real-time symptom count display
Triage Results
Large, clear triage category display
Confidence percentage
Personalized medical recommendations
Numbered clinical reasoning list
Quick action buttons
Patient ID for tracking
Analytics Dashboard
Summary Metrics: Total cases, accuracy, temperature analysis
Distribution Charts: Pie chart of triage category distribution
Symptom Analysis: Bar chart of most common symptoms
Category Breakdown: Detailed percentages by triage level
Recent Cases: Table of latest assessments
Data Seeding: Generate 500 synthetic cases for demonstration
Accuracy & Performance
The system achieves high classification accuracy through:

Evidence-based clinical rules
Symptom combination analysis
Temperature-based classification
Confidence scoring (0.0-1.0)
Real-world accuracy metrics
Expected Accuracy: 85-90% on synthetic test data

Security Considerations
Input validation on all form submissions
Parameterized SQL queries to prevent injection
Age range validation (0-150 years)
Temperature range validation (35-42°C)
Patient ID generation for case tracking
No personally identifiable information stored
Customization
Adding New Symptoms
Edit lib/triage-rules.ts and add symptoms to the SYMPTOMS_DB object:

'new-symptom': { severity: 'high', category: 'Urgent' },
Modifying Triage Rules
Update the triagePatient() function in lib/triage-rules.ts with new rule combinations.

Changing UI Colors
Modify the design tokens in app/globals.css and component color classes.

Limitations & Disclaimer
⚠️ Important: This system is for demonstration purposes only.

NOT a substitute for professional medical advice
Results should not be used for actual clinical decisions
Always consult qualified healthcare providers
Synthetic data for demonstration only
Educational technology showcase
Development
Building for Production
pnpm build
pnpm start
Running Tests
pnpm test
Code Quality
pnpm lint
Deployment
The application is ready for deployment to Vercel:

Connect your GitHub repository
Connect Neon PostgreSQL database
Deploy to Vercel with automatic environment variable setup
Future Enhancements
 User authentication and role-based access
 Export case data to CSV/PDF
 Advanced analytics with trend analysis
 Integration with EHR systems
 Mobile responsive improvements
 Multi-language support
 Custom rule builder UI
 Real-time notifications
 Audit logging and compliance tracking
 Confidence interval calculations
Support & Documentation
For issues or questions:

Check the application interface for inline help
Review the API documentation above
Examine the component props and types in the source code
License
This project is created for demonstration purposes using modern web technologies.

Healthcare Symptom Triage System - Built with Next.js, React, and Tailwind CSS
