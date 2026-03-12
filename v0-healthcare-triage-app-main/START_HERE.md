# Healthcare Symptom Triage System - START HERE

## If You See a Blank Page

Don't worry! This is normal. Follow these steps:

### Step 1: Wait for Dependencies
- The app is installing dependencies automatically
- This may take 30-60 seconds on first load
- You'll see "Installing dependencies..." in the bottom right

### Step 2: Hard Refresh Your Browser
- **Windows**: Press `Ctrl + Shift + R`
- **Mac**: Press `Cmd + Shift + R`
- This clears the cache and reloads

### Step 3: Check the Console
- Press `F12` to open Developer Tools
- Click the "Console" tab
- Look for any error messages
- Share any errors if the page still doesn't load

### Step 4: Verify Database Connection
- Open `http://localhost:3000/api/analytics` in a new tab
- If you see JSON data, the database is connected ✓
- If you see an error, check the INITIALIZE.md file

---

## What Should Happen

### When the app loads correctly:

**Home Page** (`http://localhost:3000`)
- Should show a blue/green themed header with "Healthcare Triage"
- Should display system description and features
- Should have two main buttons: "Start Triage Assessment" and "View Analytics"
- Should show 4 triage category cards below

**If you see this** → ✅ System is working!

---

## Quick Test

### 1. Go to Triage Page
- Click "Start Triage Assessment" button
- Or visit: `http://localhost:3000/triage`

### 2. Fill Out the Form
- Age: `35`
- Gender: `Male`
- Symptoms: Check `Chest Pain`, `Shortness of Breath`
- Temperature: `37.5`
- Duration: `1`

### 3. Submit
- Click "Get Triage Assessment"
- Should show result on the right side
- Category: `Emergency`
- Confidence: ~90%+

### If this works → ✅ Full system is functional!

---

## Seed Data (Optional)

To populate with 500+ test cases:

1. Open a new browser tab
2. Visit: `http://localhost:3000/api/seed`
3. Wait for the response (should show JSON with case counts)
4. Go to `http://localhost:3000/analytics` to see charts

---

## Common Issues & Solutions

### Issue: "Cannot POST /api/triage"
**Solution:**
- Make sure dependencies are installed: `pnpm install`
- Restart dev server: `Ctrl+C` then `pnpm dev`

### Issue: "Cannot connect to database"
**Solution:**
- Check Neon integration in settings
- Verify `POSTGRES_URL` environment variable is set
- Check INITIALIZE.md for database troubleshooting

### Issue: "Blank page persists after refresh"
**Solution:**
- Open DevTools (F12) and check Console for errors
- Look for red error messages
- Restart dev server completely
- Try a different browser

### Issue: "Charts not showing in Analytics"
**Solution:**
- Seed data first by visiting `/api/seed`
- Wait a few seconds
- Refresh the analytics page

---

## File Structure

```
Quick Navigation:
- Home: http://localhost:3000
- Triage: http://localhost:3000/triage
- Analytics: http://localhost:3000/analytics
- Database Seed: http://localhost:3000/api/seed
```

---

## Documentation

For complete documentation:
- **Quick Start**: `QUICKSTART.md` (5 minutes)
- **Full Guide**: `README.md` (40 minutes)
- **Architecture**: `ARCHITECTURE.md` (technical deep dive)
- **Troubleshooting**: `INITIALIZE.md` (setup issues)
- **Testing**: `TESTING.md` (50+ test scenarios)

---

## System Status Checklist

Run through this to verify everything is working:

- [ ] Page loads without blank screen
- [ ] Home page displays content
- [ ] Can navigate to `/triage`
- [ ] Can navigate to `/analytics`
- [ ] Triage form renders (age, gender, symptoms, temperature fields)
- [ ] Can select symptoms from checkboxes
- [ ] Can submit form and see loading spinner
- [ ] Result appears on the right side
- [ ] Result shows triage category and recommendation
- [ ] Analytics page shows charts and statistics

**If all checked**: System is fully operational! 🎉

---

## Need Help?

1. **Check the Console** (F12 → Console)
   - Read any error messages
   - Search the internet for the error code

2. **Check Documentation**
   - README.md for full guide
   - INITIALIZE.md for setup issues
   - TESTING.md for known scenarios

3. **Restart Everything**
   ```bash
   # Stop dev server (Ctrl+C)
   # Clear cache
   pnpm install
   # Restart
   pnpm dev
   ```

4. **Contact Support**
   - If still stuck, check Vercel docs at vercel.com/help

---

## Next Steps

1. ✅ Get the app running (you are here)
2. 📝 Fill out the triage form
3. 📊 Check the analytics dashboard
4. 📚 Read `README.md` for full documentation
5. 🚀 Deploy to Vercel when ready

**Happy Triaing!** 🏥

---

**Version**: 1.0  
**Last Updated**: March 5, 2026  
**Status**: Production Ready
