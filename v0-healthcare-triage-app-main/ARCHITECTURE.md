# Healthcare Symptom Triage System - Architecture Guide

## System Overview

The Healthcare Symptom Triage System is a full-stack web application that uses rule-based clinical logic to classify patient symptoms into appropriate triage categories. The system is built with modern web technologies and demonstrates real-world healthcare decision support patterns.

```
┌─────────────────────────────────────────────────────────────────┐
│                     Frontend (React/Next.js)                     │
├─────────────────────────────────────────────────────────────────┤
│  Home Page  │  Triage Form  │  Results Display  │  Analytics     │
├─────────────────────────────────────────────────────────────────┤
│                    Next.js API Routes                            │
├─────────────────────────────────────────────────────────────────┤
│  /api/triage    │  /api/analytics    │  /api/seed               │
├─────────────────────────────────────────────────────────────────┤
│                   Triage Rule Engine                             │
├─────────────────────────────────────────────────────────────────┤
│  Symptom Analysis  │  Combination Logic  │  Temperature Check    │
├─────────────────────────────────────────────────────────────────┤
│           PostgreSQL (Neon) Database                             │
├─────────────────────────────────────────────────────────────────┤
│  triage_cases table (patient data, symptoms, classifications)   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Technology Stack

### Frontend
- **Framework**: Next.js 16 with App Router
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui
- **Charts**: Recharts
- **Icons**: Lucide React

### Backend
- **Runtime**: Node.js (via Next.js)
- **API**: Next.js API Routes (serverless)
- **Database**: PostgreSQL (Neon)
- **Language**: TypeScript

### Key Libraries
```json
{
  "next": "16.1.6",
  "react": "19.2.4",
  "tailwindcss": "^4.2.0",
  "recharts": "2.15.0",
  "@vercel/postgres": "^0.10.2",
  "lucide-react": "^0.564.0"
}
```

---

## Project Structure

### `/app` - Application Pages & Routes

```
app/
├── layout.tsx                    # Root layout with metadata
├── globals.css                   # Global Tailwind styles
├── page.tsx                      # Home page (/)
│   ├── Feature cards
│   ├── Triage categories explanation
│   └── Navigation buttons
│
├── triage/
│   └── page.tsx                 # Triage assessment page (/triage)
│       ├── Form component integration
│       ├── API call handling
│       └── Result display logic
│
├── analytics/
│   └── page.tsx                 # Analytics dashboard (/analytics)
│       ├── Data fetching
│       ├── Chart rendering (Recharts)
│       ├── Data seeding
│       └── Metrics calculation
│
└── api/
    ├── triage/
    │   └── route.ts            # POST /api/triage
    │       ├── Input validation
    │       ├── Rule engine invocation
    │       ├── Database storage
    │       └── JSON response
    │
    ├── analytics/
    │   └── route.ts            # GET /api/analytics
    │       ├── Case count query
    │       ├── Distribution calculation
    │       ├── Chart data aggregation
    │       └── Performance metrics
    │
    └── seed/
        └── route.ts            # POST /api/seed
            ├── Synthetic data generation
            ├── Batch insertion
            └── Progress tracking
```

### `/components` - React Components

```
components/
├── triage-form.tsx              # Main form component
│   ├── Form state management
│   ├── Symptom checkboxes (grouped)
│   ├── Patient info inputs
│   ├── Validation logic
│   └── Form submission
│
├── triage-result.tsx            # Result display component
│   ├── Triage category display
│   ├── Confidence percentage
│   ├── Reasoning list
│   └── Action buttons
│
├── theme-provider.tsx           # Theme context
│
└── ui/                          # shadcn/ui Components
    ├── button.tsx
    ├── input.tsx
    ├── select.tsx
    ├── checkbox.tsx
    ├── card.tsx
    ├── label.tsx
    └── ... (40+ component files)
```

### `/lib` - Core Logic

```
lib/
├── triage-rules.ts              # Rule engine implementation
│   ├── TriageCategory type
│   ├── TriageResult interface
│   ├── SYMPTOMS_DB object
│   ├── triagePatient() function
│   │   ├── Emergency detection
│   │   ├── Urgent classification
│   │   ├── Combination analysis
│   │   ├── Temperature checks
│   │   └── Fallback to Self Care
│   ├── calculateAccuracy() function
│   └── Clinical rule definitions
│
└── utils.ts                     # Utility functions (cn, etc.)
```

### `/scripts` - Database & Data

```
scripts/
├── init-db.sql                  # Database schema
│   ├── triage_cases table
│   ├── Column definitions
│   └── Index creation
│
├── seed-data.ts                 # Data generation helper (unused in final)
│
└── seed-initial-data.mjs        # Node.js seeding reference
```

---

## Data Models

### PatientData (Input)
```typescript
interface PatientData {
  age: number;                    // 0-150
  gender: string;               // Male, Female, Other, Prefer not to say
  symptoms: string[];           // ["fever", "cough"]
  temperature: number;          // 35-42°C
  duration?: number;            // 1-365 days
}
```

### TriageResult (Output)
```typescript
interface TriageResult {
  category: TriageCategory;     // Emergency, Urgent, Consult Doctor, Self Care
  recommendation: string;       // Human-readable action
  reasoning: string[];          // Clinical justification
  confidence: number;           // 0.0-1.0
}
```

### Database Schema (PostgreSQL)
```sql
CREATE TABLE triage_cases (
  id BIGSERIAL PRIMARY KEY,
  patient_id VARCHAR(255) UNIQUE,
  age INTEGER,
  gender VARCHAR(50),
  symptoms JSONB,
  temperature FLOAT,
  duration INTEGER,
  triage_category VARCHAR(50),
  confidence FLOAT,
  reasoning JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## Triage Classification Logic

### Rule Engine Flow

```
┌─────────────────────────────────────────┐
│  Input: Patient Data                    │
│  - Age, Gender                          │
│  - Symptoms, Temperature, Duration      │
└─────────────┬──────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│  Step 1: Check Emergency Symptoms       │
│  - Chest pain                           │
│  - Unconsciousness                      │
│  - Severe bleeding                      │
│  - Difficulty breathing                 │
│  - Stroke symptoms                      │
└─────────────┬──────────────────────────┘
              │ If Emergency
              ├─────────────────▶ EMERGENCY ✓
              │
              ▼
┌─────────────────────────────────────────┐
│  Step 2: Check Emergency Combinations   │
│  - Chest pain + sweating                │
│  - Fever + confusion + headache         │
│  - Severe abdominal pain + vomiting     │
└─────────────┬──────────────────────────┘
              │ If Combo Found
              ├─────────────────▶ URGENT ✓
              │
              ▼
┌─────────────────────────────────────────┐
│  Step 3: Check High Temperature         │
│  - Temperature > 39°C                   │
└─────────────┬──────────────────────────┘
              │ If High Fever
              ├─────────────────▶ URGENT ✓
              │
              ▼
┌─────────────────────────────────────────┐
│  Step 4: Check Single Urgent Symptoms   │
│  - Persistent vomiting                  │
│  - Severe headache                      │
│  - Severe dizziness                     │
└─────────────┬──────────────────────────┘
              │ If Found
              ├─────────────────▶ URGENT ✓
              │
              ▼
┌─────────────────────────────────────────┐
│  Step 5: Check Multiple Moderate        │
│  - Combination of: fever, cough,        │
│    headache, stomach pain               │
│  - Temperature > 37.5°C with 2+ symptoms│
└─────────────┬──────────────────────────┘
              │ If 2+ Found
              ├─────────────────▶ CONSULT DOCTOR ✓
              │
              ▼
┌─────────────────────────────────────────┐
│  Step 6: Check Single Moderate          │
│  - Fever, cough, headache, etc.         │
└─────────────┬──────────────────────────┘
              │ If Found
              ├─────────────────▶ CONSULT DOCTOR ✓
              │
              ▼
┌─────────────────────────────────────────┐
│  Default: SELF CARE                     │
│  - Minor cold, runny nose               │
│  - Mild fatigue                         │
│  - No concerning symptoms               │
└─────────────────────────────────────────┘
```

### Severity Levels

```typescript
Emergency (Critical):
  - Immediate threat to life
  - Requires 911 or ER visit
  - Confidence: 0.95-0.99

Urgent (High):
  - Serious symptoms
  - Requires same-day evaluation
  - Confidence: 0.85-0.95

Consult Doctor (Medium):
  - Moderate symptoms
  - Requires professional evaluation
  - Confidence: 0.75-0.85

Self Care (Low):
  - Minor symptoms
  - Manageable at home
  - Confidence: 0.60-0.75
```

---

## API Architecture

### Request/Response Flow

```
┌─────────────────────────────────────────┐
│  Frontend (React)                       │
│  - Form submission                      │
│  - fetch('/api/triage', {...})          │
└─────────────┬──────────────────────────┘
              │ HTTP POST
              ▼
┌─────────────────────────────────────────┐
│  /api/triage Route Handler              │
│  - Parse request body                   │
│  - Validate inputs                      │
│  - Call triagePatient()                 │
└─────────────┬──────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│  Triage Rule Engine                     │
│  - Apply clinical rules                 │
│  - Generate reasoning                   │
│  - Return TriageResult                  │
└─────────────┬──────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│  Database (PostgreSQL)                  │
│  - Store case record                    │
│  - Index for analytics                  │
└─────────────┬──────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│  Response (JSON)                        │
│  - patientId                            │
│  - triageCategory                       │
│  - recommendation                       │
│  - reasoning[]                          │
│  - confidence                           │
└─────────────┬──────────────────────────┘
              │ HTTP 200 + JSON
              ▼
┌─────────────────────────────────────────┐
│  Frontend (React)                       │
│  - Display TriageResult component       │
│  - Show color-coded category            │
│  - Display reasoning                    │
└─────────────────────────────────────────┘
```

### API Endpoints

#### 1. POST /api/triage
**Purpose**: Classify patient symptoms into triage category

**Input**:
```json
{
  "age": 35,
  "gender": "Male",
  "symptoms": ["chest pain", "sweating"],
  "temperature": 37.5,
  "duration": 2
}
```

**Processing**:
1. Validate all required fields
2. Validate data types and ranges
3. Call `triagePatient(data)`
4. Generate patient ID
5. Store in database
6. Return result

**Output**:
```json
{
  "patientId": "PAT-...",
  "triageCategory": "Emergency",
  "recommendation": "...",
  "reasoning": ["..."],
  "confidence": 0.99
}
```

#### 2. GET /api/analytics
**Purpose**: Retrieve system analytics and metrics

**Processing**:
1. COUNT(*) from triage_cases
2. GROUP BY triage_category
3. Calculate average/max/min temperature
4. Extract symptom frequencies
5. Compile recent cases (limit 10)

**Output**:
```json
{
  "summary": {
    "totalCases": 500,
    "accuracy": 87,
    "averageTemperature": 37.2
  },
  "distribution": {
    "emergency": 45,
    "urgent": 120,
    "consultDoctor": 210,
    "selfCare": 125
  },
  "topSymptoms": [
    {"symptom": "fever", "count": 180}
  ],
  "recentCases": [...]
}
```

#### 3. POST /api/seed
**Purpose**: Generate synthetic patient cases

**Input**:
```json
{
  "count": 500
}
```

**Processing**:
1. Validate count (1-5000)
2. Generate synthetic patients:
   - Random age (5-90)
   - Random gender
   - Random symptoms (1-4)
   - Realistic temperature (50% normal, 35% elevated, 15% high)
   - Random duration (1-30 days)
3. Apply rule engine to each
4. Batch insert to database
5. Return count

**Output**:
```json
{
  "success": true,
  "message": "Successfully seeded 500 cases",
  "count": 500
}
```

---

## State Management

### Frontend State
- **Form State**: React useState in `TriageForm`
  - age, gender, selectedSymptoms, temperature, duration
  - formError, loading

- **Page State**: React useState in page components
  - result (TriageResult | null)
  - data (AnalyticsData | null)
  - loading, error
  - lastUpdated

### Database State
- **Persistent Storage**: PostgreSQL triage_cases table
- **No Session State**: Stateless API design
- **No Client-side Caching**: Fresh data on each request

---

## Component Hierarchy

```
RootLayout
├── page.tsx (Home)
│   ├── Header
│   ├── Hero Section
│   └── Triage Categories Cards
│
├── triage/page.tsx
│   ├── Header
│   ├── TriageForm
│   │   ├── Patient Info Inputs
│   │   └── Symptom Checkboxes
│   └── TriageResult
│       ├── Category Display
│       ├── Reasoning List
│       └── Action Buttons
│
└── analytics/page.tsx
    ├── Header
    ├── Summary Cards
    ├── Pie Chart (Distribution)
    ├── Bar Chart (Symptoms)
    ├── Category Breakdown
    ├── Recent Cases Table
    └── Seed Data Button
```

---

## Data Flow Diagrams

### Triage Assessment Flow
```
User Input → Form Validation → API Call → Rule Engine → Database → Result Display
```

### Analytics Flow
```
Database Query → Data Aggregation → Chart Preparation → Frontend Rendering
```

### Data Seeding Flow
```
Generate Patient → Apply Rules → Batch Insert → Database → Analytics Update
```

---

## Security & Performance

### Input Validation
- Age: 0-150 years
- Temperature: 35-42°C
- Symptoms: Non-empty array
- Gender: Predefined values
- Duration: 1-365 days

### Database Security
- Parameterized queries (via Vercel postgres)
- No SQL injection vectors
- Input sanitization

### Performance
- Stateless API design
- Database indexing on patient_id
- Batch inserts for seeding
- Client-side pagination for recent cases
- Chart caching in analytics

---

## Deployment Considerations

### Vercel Deployment
1. Connect GitHub repository
2. Add Neon PostgreSQL environment variables
3. Deploy with `vercel deploy`
4. Automatic HTTPS and CDN

### Environment Variables
```
POSTGRES_PRISMA_URL=postgresql://...
POSTGRES_URL_NO_SSL=postgresql://...
```

### Scaling
- Serverless API routes auto-scale
- Database read replicas optional
- Static page pre-rendering possible
- Cache Headers for analytics data

---

## Future Enhancements

1. **Authentication**
   - User login / registration
   - Role-based access (doctor, admin)

2. **Advanced Analytics**
   - Trend analysis over time
   - Prediction algorithms
   - Performance benchmarking

3. **Integration**
   - EHR system integration
   - HL7 / FHIR support
   - Audit logging

4. **ML Enhancement**
   - Train ML model on historical data
   - Confidence scoring refinement
   - Anomaly detection

5. **Mobile**
   - React Native app
   - Offline functionality
   - Push notifications

---

## References

- **Next.js 16**: https://nextjs.org/docs
- **React 19**: https://react.dev
- **Tailwind CSS v4**: https://tailwindcss.com
- **PostgreSQL**: https://postgresql.org
- **Neon Docs**: https://neon.tech/docs

---

**Healthcare Symptom Triage System** - Enterprise-grade clinical decision support
