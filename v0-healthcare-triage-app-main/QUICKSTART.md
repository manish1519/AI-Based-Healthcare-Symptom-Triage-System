# Healthcare Symptom Triage System - Quick Start Guide

## 🚀 Getting Started (2 minutes)

### Step 1: Start the Development Server
```bash
pnpm dev
```
The app will start on `http://localhost:3000`

### Step 2: View the Home Page
Open http://localhost:3000 in your browser to see:
- System overview and description
- Triage categories explanation
- Quick navigation to assessment and analytics

### Step 3: Try the Triage Assessment
1. Click "Start Triage Assessment" or navigate to http://localhost:3000/triage
2. Fill in patient information:
   - Age: 35 (example)
   - Gender: Male/Female
   - Temperature: 37.5°C
3. Select some symptoms from the list
4. Click "Get Triage Result"

**Example Combinations to Try:**

**Emergency Case:**
- Symptoms: Chest Pain, Difficulty Breathing, Sweating
- Temperature: 37.2°C
- Result: **Emergency** ⚠️

**Urgent Case:**
- Symptoms: High Fever, Persistent Vomiting
- Temperature: 39.5°C
- Result: **Urgent** ⚠️

**Consult Doctor Case:**
- Symptoms: Fever, Cough
- Temperature: 38.2°C
- Result: **Consult Doctor** 📋

**Self Care Case:**
- Symptoms: Mild Cold, Runny Nose
- Temperature: 37.1°C
- Result: **Self Care** ✓

### Step 4: View Results
The system displays:
- Triage classification with color coding
- Confidence percentage (75%-99%)
- Detailed clinical reasoning
- Personalized recommendations
- Action buttons for next steps

### Step 5: Check Analytics Dashboard
1. Click "View Analytics" or navigate to http://localhost:3000/analytics
2. Click "Seed Data (500)" to generate synthetic patient cases
3. Wait for data to populate
4. View the analytics including:
   - Total cases processed
   - Accuracy metrics
   - Triage category distribution pie chart
   - Most common symptoms bar chart
   - Recent cases table

---

## 📱 System Pages

| Page | URL | Purpose |
|------|-----|---------|
| Home | `/` | System overview and navigation |
| Triage Assessment | `/triage` | Patient symptom classification |
| Analytics Dashboard | `/analytics` | Performance metrics and insights |

---

## 🔧 API Endpoints (for Testing)

### Test Triage Classification
```bash
curl -X POST http://localhost:3000/api/triage \
  -H "Content-Type: application/json" \
  -d '{
    "age": 45,
    "gender": "Male",
    "symptoms": ["chest pain", "sweating"],
    "temperature": 37.5,
    "duration": 2
  }'
```

**Expected Response:**
```json
{
  "patientId": "PAT-1234567890-abc123",
  "triageCategory": "Emergency",
  "recommendation": "Call 911 or go to the nearest emergency room immediately.",
  "reasoning": ["Critical symptoms detected requiring immediate emergency care"],
  "confidence": 0.99,
  "timestamp": "2025-03-05T10:30:00Z"
}
```

### Get Analytics Data
```bash
curl http://localhost:3000/api/analytics
```

### Seed Test Data
```bash
curl -X POST http://localhost:3000/api/seed \
  -H "Content-Type: application/json" \
  -d '{"count": 100}'
```

---

## 📊 Available Symptoms

### Emergency Symptoms 🚨
- Chest Pain
- Unconsciousness
- Severe Bleeding
- Difficulty Breathing
- Shortness of Breath

### Urgent Symptoms ⚠️
- High Fever
- Persistent Vomiting
- Moderate Breathing Difficulty
- Severe Headache
- Severe Dizziness
- Fainting

### Consult Doctor 📋
- Fever
- Cough
- Headache
- Stomach Pain
- Nausea
- Sore Throat
- Skin Rash
- Ear Pain

### Self Care ✓
- Mild Cold
- Runny Nose
- Mild Headache
- Fatigue
- Sneezing
- Congestion
- Minor Cough

---

## 🎯 Key Features

### ✓ Rule-Based Triage Engine
Intelligent symptom classification using:
- Individual symptom analysis
- Symptom combination detection
- Temperature-based triggers
- Clinical guidelines

### ✓ Detailed Results
Each classification includes:
- Color-coded triage category
- Confidence percentage
- Clinical reasoning (numbered list)
- Personalized recommendations
- Action buttons

### ✓ Analytics Dashboard
Track system performance:
- Total cases analyzed
- Accuracy score
- Category distribution charts
- Symptom frequency analysis
- Recent case history

### ✓ Data Persistence
All assessments stored in PostgreSQL:
- Patient demographics
- Symptoms selected
- Temperature readings
- Triage classification
- Confidence scores

---

## 🔐 Security Features

✓ Input validation on all forms
✓ Age range checking (0-150 years)
✓ Temperature range validation (35-42°C)
✓ Parameterized database queries
✓ Patient ID generation for tracking
✓ No sensitive data storage

---

## 🛠️ Troubleshooting

### Port Already in Use
If port 3000 is in use, the dev server will try 3001, 3002, etc.

### Database Connection Error
Ensure your Neon PostgreSQL environment variables are set:
- `POSTGRES_PRISMA_URL`
- `POSTGRES_URL_NO_SSL`

### Seed Data Not Appearing
1. Check browser console for errors
2. Verify database connection
3. Try seeding smaller batch (100 instead of 500)
4. Click Refresh button to reload analytics

### Symptoms Not Saving
The symptoms are held in component state and sent to the API. No local storage is used.

---

## 📈 Next Steps

1. **Explore the Triage Logic**: Edit `/lib/triage-rules.ts` to modify classification rules
2. **Customize Symptoms**: Add new symptoms to the form in `/components/triage-form.tsx`
3. **Modify UI Styling**: Update colors and design in `app/globals.css`
4. **Add More Features**: Extend API endpoints with new analytics or features
5. **Deploy**: Ready to deploy to Vercel with automatic database connection

---

## 📚 Learn More

- **Next.js Documentation**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **shadcn/ui**: https://ui.shadcn.com
- **Recharts**: https://recharts.org
- **Neon Docs**: https://neon.tech/docs

---

## ⚠️ Important Disclaimer

This system is for **demonstration and educational purposes only**. It is NOT a substitute for professional medical advice. Always consult qualified healthcare providers for actual medical decisions.

---

**Healthcare Symptom Triage System** - Built with Next.js 16 & React 19
