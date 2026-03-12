# How to Run Healthcare Symptom Triage System in VS Code

**Total Time Required: 15-20 minutes**

This is the complete guide to get your Healthcare Symptom Triage System running locally in VS Code.

---

## The 5-Minute Quick Start

If you're experienced with Node.js projects, use this:

```bash
# 1. Navigate to project
cd /path/to/your/project

# 2. Install dependencies
pnpm install

# 3. Create .env.local with your Neon database URL
echo 'POSTGRES_URL="your_neon_url"' > .env.local

# 4. Start development server
pnpm dev

# 5. Open browser
# Go to: http://localhost:3000
```

Done! Skip to **Testing** section below.

---

## The Complete Step-by-Step Guide

### Prerequisites (5 minutes)

Before you start, make sure you have:

1. **VS Code** - Download from https://code.visualstudio.com
2. **Node.js** - Download from https://nodejs.org (version 18+)
3. **pnpm** - Install with: `npm install -g pnpm`
4. **Neon Database** - Create account at https://console.neon.tech
5. **Project Files** - Downloaded/cloned from v0

#### Verify Installation:
```bash
node --version    # Should show v18 or higher
pnpm --version    # Should show version number
```

---

### Step-by-Step Instructions

#### STEP 1: Open Project in VS Code (2 minutes)

1. Launch VS Code
2. Click **File** → **Open Folder** (Ctrl+K Ctrl+O on Windows/Linux)
3. Select your project folder
4. Click **Open**
5. You should see the project files in the left sidebar

**Verify**: You can see `app/`, `components/`, `lib/`, `package.json` in the file explorer.

---

#### STEP 2: Open Terminal in VS Code (1 minute)

1. Press **Ctrl + `** (backtick key) - or go to **View** → **Terminal**
2. A terminal panel should open at the bottom of VS Code
3. Verify the path shows your project folder

**Terminal should show something like**:
```
~/projects/healthcare-triage >
```

---

#### STEP 3: Install Dependencies (5 minutes)

In the terminal, type:
```bash
pnpm install
```

**This will**:
- Download all required packages
- Take 2-5 minutes
- Create a `node_modules` folder
- Create a `pnpm-lock.yaml` file

**Wait for completion** - don't interrupt the process.

**You'll see**:
```
✓ Resolved 150 packages
✓ Fetched from cache
✓ Installed 145 packages
```

---

#### STEP 4: Create Environment File (2 minutes)

You need to create a `.env.local` file with your database connection.

**In VS Code**:
1. Right-click on the project root folder in the file explorer (left sidebar)
2. Select **New File**
3. Name it: `.env.local`
4. Open it and add this line:

```
POSTGRES_URL="your_neon_connection_string_here"
```

**How to get your Neon connection string**:
1. Go to https://console.neon.tech
2. Sign in
3. Click on your project
4. Click **Connection String** (top right)
5. Select **PostgreSQL**
6. Copy the full string
7. Paste it in `.env.local`

**Should look like**:
```
POSTGRES_URL="postgresql://username:password@endpoint-region.neon.tech/databasename?sslmode=require"
```

**Save the file**: Ctrl+S

---

#### STEP 5: Initialize Database (2 minutes)

You need to create the database tables.

**Option A: Using Neon Console (Recommended)**

1. Go back to Neon console
2. Click **SQL Editor** tab
3. Open the file `scripts/init-db.sql` in VS Code
4. Copy ALL the SQL content
5. Paste into Neon SQL Editor
6. Click **Execute**
7. Should see tables created without errors

**Option B: Using Command Line**

In VS Code terminal:
```bash
psql $POSTGRES_URL < scripts/init-db.sql
```

Either method works. Just verify it completes without errors.

---

#### STEP 6: Start Development Server (1 minute)

In the VS Code terminal, type:
```bash
pnpm dev
```

**You should see**:
```
▲ Next.js 16.0.0

  ▼ Local:        http://localhost:3000
    Environments: .env.local

 ✓ Ready in 2.5s
```

**Important**: Leave this terminal running. Don't close it or press Ctrl+C.

---

#### STEP 7: Open in Browser (1 minute)

1. Open your web browser (Chrome, Firefox, Safari, Edge, etc.)
2. Type in the address bar: `http://localhost:3000`
3. Press Enter

**You should see**: The Healthcare Symptom Triage System home page.

If it's blank, try:
- Refreshing the page (Ctrl+R)
- Hard refresh (Ctrl+Shift+R)
- Checking VS Code terminal for errors

---

## Testing the Application

Once the app is running, test each page:

### Test 1: Home Page
- **URL**: http://localhost:3000
- **Expected**: Professional healthcare interface with navigation
- **Test**: Click "Start Triage" button

### Test 2: Triage Form
- **URL**: http://localhost:3000/triage
- **Expected**: Form with input fields
- **Fill with**:
  - Age: 35
  - Gender: Male
  - Symptoms: Check "Chest Pain" + "Shortness of Breath"
  - Temperature: 37.5
- **Click**: "Get Triage Assessment"
- **Expected Result**: Shows "EMERGENCY" classification

### Test 3: Demo Page (No Database)
- **URL**: http://localhost:3000/demo
- **Expected**: Same as triage but works without database
- **Test**: Fill form and submit

### Test 4: Analytics
- **URL**: http://localhost:3000/analytics
- **Expected**: Charts and dashboard (may be empty initially)

**If all tests pass**: Your development environment is perfect!

---

## Making Changes

Now you can develop! Here's how:

### Edit a Component
1. Click a file in the sidebar (e.g., `components/triage-form.tsx`)
2. Make your changes
3. **Ctrl+S** to save
4. Browser automatically refreshes
5. See changes live

### Edit the Rule Engine
1. Open: `lib/triage-rules.ts`
2. Modify the rules
3. Save (Ctrl+S)
4. Test at http://localhost:3000/demo

### Add a New API Endpoint
1. Create file: `app/api/my-endpoint/route.ts`
2. Add your code
3. Access it at: http://localhost:3000/api/my-endpoint

### Add More Symptoms
1. Open: `components/triage-form.tsx`
2. Add to the SYMPTOMS array
3. Save and test

---

## Useful VS Code Shortcuts

| Action | Shortcut |
|--------|----------|
| Open Terminal | Ctrl + ` |
| Save File | Ctrl+S |
| Find File | Ctrl+P |
| Search in Files | Ctrl+Shift+F |
| Format Code | Ctrl+Shift+F |
| Go to Line | Ctrl+G |
| Open Settings | Ctrl+, |

---

## Common Issues & Solutions

### Issue: "pnpm: command not found"
```bash
npm install -g pnpm
```

### Issue: "Port 3000 already in use"
```bash
pnpm dev -- -p 3001
```
Then go to http://localhost:3001

### Issue: "Cannot find module" error
```bash
rm -rf node_modules
pnpm install
```

### Issue: Database connection fails
1. Check `.env.local` exists
2. Verify POSTGRES_URL is correct
3. Test connection in Neon console
4. Run init-db.sql again

### Issue: Page shows blank/white screen
- Hard refresh: Ctrl+Shift+R
- Check browser console: F12 → Console
- Check VS Code terminal for errors

### Issue: Changes don't show in browser
- Wait for "Ready in X.Xs" in terminal
- Hard refresh: Ctrl+Shift+R
- Check file was actually saved (look for dot on filename)

---

## File Structure Quick Reference

```
project/
├── app/                    (Pages & API)
│   ├── page.tsx           (Home)
│   ├── triage/page.tsx    (Triage form)
│   ├── demo/page.tsx      (Demo page)
│   ├── analytics/page.tsx (Analytics)
│   └── api/               (API endpoints)
├── components/            (React components)
│   ├── triage-form.tsx
│   └── triage-result.tsx
├── lib/                   (Utilities & logic)
│   └── triage-rules.ts    (Rule engine)
├── scripts/               (Database setup)
│   └── init-db.sql
├── .env.local             (Create this!)
└── package.json           (Dependencies)
```

---

## Stopping the Server

When you're done:
1. Go to VS Code terminal
2. Press **Ctrl+C**
3. Terminal shows you can type again

To start again: `pnpm dev`

---

## Next Steps

1. ✓ Follow all steps above
2. ✓ Test the application
3. Read `README.md` for full documentation
4. Customize `lib/triage-rules.ts` for your needs
5. Add your own API endpoints
6. Deploy to Vercel when ready

---

## Deployment to Vercel

When you're ready to deploy:

```bash
# Push to GitHub
git add .
git commit -m "Healthcare Triage System"
git push

# Go to https://vercel.com
# Import GitHub repository
# Vercel auto-detects Next.js
# Add POSTGRES_URL environment variable
# Deploy!
```

---

## You're All Set!

You now have:
- ✓ Healthcare Symptom Triage System running locally
- ✓ Development environment configured
- ✓ Database connected
- ✓ Ability to make changes and see them live
- ✓ Professional medical triage system

**Start at**: http://localhost:3000

Happy coding! 🚀

---

## Support Files

If you get stuck, read these files:
- `README.md` - Complete documentation
- `VS_CODE_SETUP.md` - Detailed setup
- `SETUP_CHECKLIST.md` - Verification checklist
- `QUICK_START_VS_CODE.md` - Command reference
