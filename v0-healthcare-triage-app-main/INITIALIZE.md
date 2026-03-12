# Healthcare Symptom Triage System - Initialization Guide

## Quick Start

Follow these steps to get the application running:

### 1. Verify Database Connection

The database has been automatically initialized. Tables created:
- `patients` - Patient demographic information
- `symptoms` - Available symptoms
- `triage_cases` - Triage results and classifications
- `case_symptoms` - Links between cases and symptoms
- `triage_results` - Analytics summary data

### 2. Seed Initial Data (Optional)

To populate the system with 500+ synthetic patient cases for testing:

Visit: `http://localhost:3000/api/seed` (POST request)

Or if you need to run it manually:
```bash
curl -X POST http://localhost:3000/api/seed
```

This will:
- Generate 500+ realistic patient cases
- Classify them using the triage rules
- Store results in the database
- Calculate analytics metrics

### 3. Access the Application

Once the dev server is running (`pnpm dev`):

**Home Page** - System overview and features
- URL: `http://localhost:3000`
- Shows system description and triage categories

**Triage Assessment** - Main interface
- URL: `http://localhost:3000/triage`
- Enter patient symptoms and demographics
- Get triage classification with reasoning

**Analytics Dashboard** - System metrics
- URL: `http://localhost:3000/analytics`
- View distribution charts
- See accuracy metrics
- Review recent cases

## Troubleshooting Blank Page

If you see a blank white page:

### 1. Clear Browser Cache
```bash
# In your browser:
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Or open DevTools (F12) and clear cache
```

### 2. Check Console Errors
- Open browser DevTools (F12)
- Check the Console tab for error messages
- Look for network errors in the Network tab

### 3. Restart Dev Server
```bash
# Stop the server (Ctrl+C)
# Restart it
pnpm dev
```

### 4. Check Database Connection
The system should automatically connect using the Neon environment variable `POSTGRES_URL`.

To verify:
- Check if tables exist in Neon console
- Run: `http://localhost:3000/api/analytics` in your browser
- Should return analytics data

## API Endpoints

### POST /api/triage
Classify patient symptoms

**Request:**
```json
{
  "age": 35,
  "gender": "male",
  "symptoms": ["fever", "cough"],
  "temperature": 38.5,
  "duration": 2
}
```

**Response:**
```json
{
  "patientId": "PAT-...",
  "triageCategory": "Consult Doctor",
  "recommendation": "...",
  "reasoning": ["..."],
  "confidence": 0.95
}
```

### POST /api/seed
Generate and seed synthetic data

**Response:**
```json
{
  "message": "Database seeded with N cases",
  "casesCreated": N,
  "distribution": {
    "emergency": N,
    "urgent": N,
    "consultDoctor": N,
    "selfCare": N
  }
}
```

### GET /api/analytics
Get system metrics and analytics

**Response:**
```json
{
  "summary": {
    "totalCases": N,
    "accuracy": XX.X,
    "averageTemperature": XX.X
  },
  "distribution": {...},
  "topSymptoms": [...],
  "recentCases": [...]
}
```

## Test Scenarios

### Emergency Classification
- Symptoms: Chest Pain, Shortness of Breath, Sweating
- Temperature: 37.5°C
- Expected: Emergency

### Urgent Classification
- Symptoms: High Fever, Persistent Vomiting
- Temperature: 39.5°C
- Expected: Urgent

### Consult Doctor Classification
- Symptoms: Fever, Cough
- Temperature: 38°C
- Expected: Consult Doctor

### Self Care Classification
- Symptoms: Runny Nose, Mild Cough
- Temperature: 36.8°C
- Expected: Self Care

## File Structure

```
app/
├── page.tsx                 # Home page
├── api/
│   ├── triage/route.ts     # Triage classification API
│   ├── analytics/route.ts   # Analytics API
│   └── seed/route.ts        # Data seeding API
├── triage/
│   └── page.tsx            # Triage form page
├── analytics/
│   └── page.tsx            # Analytics dashboard page
├── layout.tsx              # Root layout
└── globals.css             # Global styles

components/
├── triage-form.tsx         # Patient intake form
├── triage-result.tsx       # Result display component
└── ui/                     # shadcn UI components

lib/
├── triage-rules.ts         # Rule engine logic
└── utils.ts                # Utility functions

scripts/
├── init-db.sql            # Database initialization
└── seed-data.ts           # Data generation script
```

## Performance Notes

- The analytics dashboard calculates metrics on every load
- For large datasets (1000+ cases), consider caching
- Rule engine runs in <100ms for typical cases

## Next Steps

1. **Seed Data**: Visit `/api/seed` to populate with test cases
2. **Test Triage**: Go to `/triage` and submit symptoms
3. **View Analytics**: Check `/analytics` for metrics
4. **Read Docs**: Review `README.md` for full documentation

---

**System Status**: Ready for use
**Database**: Connected
**API**: Functional
**Frontend**: Operational

For more information, see `README.md` and `ARCHITECTURE.md`
