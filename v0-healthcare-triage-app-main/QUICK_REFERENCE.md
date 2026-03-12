# Quick Reference Guide

## URLs

| Page | URL |
|------|-----|
| Home | `http://localhost:3000` |
| Triage Form | `http://localhost:3000/triage` |
| Analytics | `http://localhost:3000/analytics` |
| Seed Data | `http://localhost:3000/api/seed` (POST) |

## Test Data

### Emergency Case
```
Age: 45
Gender: Male
Symptoms: Chest Pain, Shortness of Breath, Sweating
Temperature: 37.8°C
Result: Emergency ⚠️🔴
```

### Urgent Case
```
Age: 32
Gender: Female
Symptoms: High Fever, Persistent Vomiting
Temperature: 39.8°C
Result: Urgent ⚠️🟠
```

### Consult Doctor Case
```
Age: 28
Gender: Male
Symptoms: Fever, Cough
Temperature: 38.5°C
Result: Consult Doctor 📋🔵
```

### Self Care Case
```
Age: 25
Gender: Female
Symptoms: Runny Nose, Mild Cough
Temperature: 36.9°C
Result: Self Care ✓🟢
```

## API Quick Test

### Test Triage Endpoint
```bash
curl -X POST http://localhost:3000/api/triage \
  -H "Content-Type: application/json" \
  -d '{
    "age": 35,
    "gender": "male",
    "symptoms": ["Chest Pain", "Shortness of Breath"],
    "temperature": 37.5,
    "duration": 1
  }'
```

### Get Analytics
```bash
curl http://localhost:3000/api/analytics
```

### Seed Database
```bash
curl -X POST http://localhost:3000/api/seed
```

## Triage Categories

| Category | Color | Action | Examples |
|----------|-------|--------|----------|
| Emergency | 🔴 Red | 911/ER | Chest pain, severe bleeding, unconscious |
| Urgent | 🟠 Orange | ER Today | High fever >39°C, persistent vomiting |
| Consult Doctor | 🔵 Blue | Doctor Appt | Fever + cough, persistent headache |
| Self Care | 🟢 Green | Home | Mild cold, runny nose, minor headache |

## Common Tasks

### I see a blank page
1. Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
2. Check console: Press `F12`
3. Restart server: `Ctrl+C` then `pnpm dev`

### I want to test the form
1. Go to `http://localhost:3000/triage`
2. Fill in the form using test data above
3. Click "Get Triage Assessment"
4. See result on the right side

### I want to see charts
1. Visit `http://localhost:3000/api/seed` (creates 500 cases)
2. Go to `http://localhost:3000/analytics`
3. Charts should display with data

### I want to check the database
1. Visit `http://localhost:3000/api/analytics`
2. Look for JSON response
3. If you see data, database is working ✓

## File Structure

```
📁 app/
  📄 page.tsx                    Home page
  📁 api/
    📁 triage/route.ts          Triage API
    📁 analytics/route.ts       Analytics API
    📁 seed/route.ts            Seed API
  📁 triage/page.tsx            Triage form page
  📁 analytics/page.tsx         Analytics dashboard

📁 components/
  📄 triage-form.tsx            Form component
  📄 triage-result.tsx          Result display
  📁 ui/                        shadcn components

📁 lib/
  📄 triage-rules.ts            Rule engine
  📄 utils.ts                   Utilities

📁 scripts/
  📄 init-db.sql                DB initialization
  📄 seed-data.ts               Data generation
```

## Key Files

| File | Purpose | Lines |
|------|---------|-------|
| `lib/triage-rules.ts` | Rule engine logic | 285 |
| `components/triage-form.tsx` | Patient form | 235 |
| `app/api/triage/route.ts` | Classification API | 85 |
| `app/analytics/page.tsx` | Dashboard | 286 |
| `app/page.tsx` | Home page | 225 |

## Dependencies

- **Framework**: Next.js 16 + React 19
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **Database**: PostgreSQL (Neon)
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **UI**: shadcn/ui

## Symptoms List

### Emergency (5)
- Chest Pain
- Unconsciousness
- Severe Bleeding
- Difficulty Breathing
- Shortness of Breath

### Urgent (6)
- High Fever
- Persistent Vomiting
- Moderate Breathing Difficulty
- Severe Headache
- Severe Dizziness
- Fainting

### Consult Doctor (8)
- Fever
- Cough
- Headache
- Stomach Pain
- Nausea
- Sore Throat
- Skin Rash
- Ear Pain

### Self Care (8)
- Mild Cold
- Runny Nose
- Mild Headache
- Fatigue
- Sneezing
- Congestion
- Minor Cough

**Total**: 27 symptoms

## Rules Summary

- **Chest pain + Shortness of breath + Sweating** → Emergency
- **Fever > 39°C** → Urgent
- **Fever + Cough** → Consult Doctor
- **Minor symptoms** → Self Care

See `lib/triage-rules.ts` for complete rules.

## Performance

| Task | Time |
|------|------|
| Page Load | < 1s |
| Form Submit | < 2s |
| API Call | < 500ms |
| Analytics Load | < 2s |
| Chart Render | < 1s |

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Blank page | Hard refresh + restart server |
| Form not submitting | Check age/temp validation |
| No results | Check browser console F12 |
| Charts blank | Seed data first with `/api/seed` |
| API error | Check database connection |

## Documentation Map

```
├─ START_HERE.md         👈 READ FIRST
├─ QUICK_REFERENCE.md   (you are here)
├─ README.md             📖 Full guide
├─ INITIALIZE.md         ⚙️ Setup
├─ ARCHITECTURE.md       🏗️ Technical
├─ TESTING.md            ✅ Tests
├─ FIXES_APPLIED.md      🔧 Changes made
└─ STATUS.md             📊 Status report
```

## Quick Commands

```bash
# Start dev server
pnpm dev

# Install dependencies
pnpm install

# Build for production
pnpm build

# Start production
pnpm start

# Lint code
pnpm lint
```

## Next Steps

1. **Now**: Verify pages load
2. **Next**: Test triage form
3. **Then**: View analytics
4. **Finally**: Read full docs

---

**Everything you need in one place!** 🚀

For more details, see the full documentation files.
