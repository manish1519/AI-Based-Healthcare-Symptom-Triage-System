# Healthcare Symptom Triage System - Setup Checklist

Use this checklist to ensure everything is properly configured before running the project.

---

## Pre-Setup Requirements

- [ ] VS Code installed (https://code.visualstudio.com)
- [ ] Node.js installed (https://nodejs.org) - version 18 or higher
- [ ] pnpm installed (`npm install -g pnpm`)
- [ ] Neon account created (https://console.neon.tech)
- [ ] Neon database created and connection string saved

---

## Step 1: Project Setup

- [ ] Downloaded/cloned the project
- [ ] Opened project folder in VS Code
- [ ] Folder appears in VS Code sidebar
- [ ] All project files are visible in explorer

---

## Step 2: Dependencies

- [ ] Opened terminal in VS Code (Ctrl + `)
- [ ] Terminal shows correct project path
- [ ] Ran `pnpm install` successfully
- [ ] No error messages in terminal
- [ ] `node_modules` folder created
- [ ] Installation completed (5 minute wait is normal)

---

## Step 3: Environment Variables

- [ ] Created `.env.local` file in project root
- [ ] Added POSTGRES_URL to `.env.local`
- [ ] POSTGRES_URL is from Neon console (not hardcoded)
- [ ] File is saved
- [ ] File appears in VS Code file tree

**File should look like:**
```
POSTGRES_URL="postgresql://user:password@host/database"
```

---

## Step 4: Database Setup

### Option A: Neon Console
- [ ] Logged into Neon console
- [ ] Opened SQL Editor
- [ ] Copied SQL from `scripts/init-db.sql`
- [ ] Pasted into Neon SQL Editor
- [ ] Executed the SQL
- [ ] No error messages from SQL

### Option B: Command Line
- [ ] Verified psql is installed
- [ ] Ran: `psql $POSTGRES_URL < scripts/init-db.sql`
- [ ] SQL executed without errors

---

## Step 5: Start Development Server

- [ ] Terminal is open in VS Code
- [ ] In terminal, ran: `pnpm dev`
- [ ] Saw "Ready in" message
- [ ] Saw "Local: http://localhost:3000"
- [ ] No error messages in terminal
- [ ] Terminal is still running (don't close it!)

---

## Step 6: Access the Application

- [ ] Opened browser (Chrome, Firefox, Safari, Edge)
- [ ] Navigated to http://localhost:3000
- [ ] Home page loaded successfully
- [ ] No blank page or error messages
- [ ] Can see Healthcare Triage System header

---

## Step 7: Test Core Functionality

### Home Page (http://localhost:3000)
- [ ] Page loads without errors
- [ ] Can see "Healthcare Triage System" title
- [ ] Navigation buttons visible
- [ ] Can click buttons

### Triage Page (http://localhost:3000/triage)
- [ ] Page loads successfully
- [ ] Form inputs visible (Age, Gender, Symptoms, Temperature)
- [ ] Can type into inputs
- [ ] Symptom checkboxes appear
- [ ] Can select multiple symptoms
- [ ] Submit button visible

### Form Submission Test
- [ ] Filled Age: 35
- [ ] Selected Gender: Male
- [ ] Checked Symptoms: Chest Pain + Shortness of Breath
- [ ] Entered Temperature: 37.5
- [ ] Clicked "Get Triage Assessment"
- [ ] Result appeared (should show EMERGENCY)
- [ ] Clinical reasoning is displayed

### Demo Page (http://localhost:3000/demo)
- [ ] Page loads successfully
- [ ] Same form as triage page
- [ ] Works without database dependency
- [ ] Returns correct triage classification

---

## Step 8: Development Environment

- [ ] VS Code shows correct project folder
- [ ] File explorer shows all project files
- [ ] Can open and edit files
- [ ] Changes are auto-saved
- [ ] Browser auto-refreshes when files change
- [ ] Terminal shows development server running

---

## Step 9: Troubleshooting Completed

If any item above was NOT checked, follow these troubleshooting steps:

### If pnpm install failed:
```bash
npm install -g pnpm
rm -rf node_modules
pnpm install
```

### If server won't start:
1. Check terminal for error messages
2. Verify .env.local exists and is correct
3. Kill any process using port 3000: `lsof -i :3000` then `kill -9 <PID>`
4. Try again: `pnpm dev`

### If page shows blank/error:
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Clear browser cache
- Check browser console: F12 → Console tab
- Check VS Code terminal for server errors

### If form doesn't submit:
- Check browser console for JavaScript errors
- Check terminal for API errors
- Verify .env.local has correct database URL
- Check that database tables were created

---

## Step 10: You're Ready!

All checkboxes completed? Excellent! Your development environment is ready.

### Next Steps:
1. Read `README.md` for full feature documentation
2. Edit `lib/triage-rules.ts` to customize triage rules
3. Add more symptoms in `components/triage-form.tsx`
4. Create custom API endpoints in `app/api/` folder
5. Deploy to Vercel when ready

### Useful Commands Going Forward:
```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm format       # Format code
```

---

## Quick Problem Solving

### Issue: "ENOENT: no such file or directory, open '.env.local'"
**Solution**: Create `.env.local` file in project root with your POSTGRES_URL

### Issue: "Failed to connect to database"
**Solution**: 
- Verify POSTGRES_URL in .env.local
- Check that Neon database is running
- Ensure database tables exist (run init-db.sql)

### Issue: "Port 3000 already in use"
**Solution**: `pnpm dev -- -p 3001` (uses port 3001 instead)

### Issue: "Page shows blank/white screen"
**Solution**: Hard refresh (Ctrl+Shift+R), clear cache, check console for errors

### Issue: "Changes not appearing in browser"
**Solution**: 
- Hard refresh: Ctrl+Shift+R
- Wait for "Ready in X.Xs" message in terminal
- Check file was actually saved

---

## Success!

Once all checkboxes are complete, you have:
- ✓ Project running in VS Code
- ✓ Development server active
- ✓ Database connected
- ✓ All pages accessible
- ✓ Application fully functional

You can now develop, test, and deploy this healthcare triage system!

For questions, check `README.md` and `VS_CODE_SETUP.md` files.
