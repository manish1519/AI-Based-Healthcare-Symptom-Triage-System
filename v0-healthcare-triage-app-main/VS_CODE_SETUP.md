# Healthcare Symptom Triage System - VS Code Setup Guide

Complete step-by-step instructions to run this project in VS Code locally.

---

## STEP 1: Download the Project

### Option A: Download ZIP from v0
1. Click the **three dots** in top right of v0 interface
2. Select **"Download ZIP"**
3. Extract the ZIP file to a folder on your computer
4. Note the folder path (you'll need it)

### Option B: Clone from GitHub (if connected)
```bash
git clone <your-repo-url>
cd v0-project
```

---

## STEP 2: Open Project in VS Code

1. **Open VS Code**
2. Click **File → Open Folder** (or `Ctrl+K Ctrl+O`)
3. Navigate to your extracted project folder
4. Click **Select Folder**

VS Code should now show the project structure in the left sidebar.

---

## STEP 3: Install Dependencies

### In VS Code Terminal:
1. Press **Ctrl + `** (backtick) to open the integrated terminal
2. Verify you're in the project root folder (should show the folder name)
3. Run the installation command:

```bash
pnpm install
```

**This will take 2-5 minutes. Wait for it to complete.**

If `pnpm` is not installed, install it first:
```bash
npm install -g pnpm
```

---

## STEP 4: Set Up Environment Variables

### Create `.env.local` file:
1. In VS Code, right-click on the project root folder in the sidebar
2. Select **New File**
3. Name it `.env.local`
4. Copy this content into the file:

```env
# Neon PostgreSQL Connection
POSTGRES_URL="your_neon_postgres_url_here"
```

### Get your Neon database URL:
1. Go to https://console.neon.tech
2. Sign in with your Neon account
3. Go to **Projects** → Your Project
4. Click **Connection String** at the top
5. Copy the **PostgreSQL** connection string
6. Paste it in `.env.local` as shown above

**Important:** Keep this file secret! Never commit it to Git.

---

## STEP 5: Initialize the Database

### Run the database setup script:
```bash
psql -U postgres -h localhost -p 5432 -d your_database < scripts/init-db.sql
```

**OR** - If using Neon directly:
1. Copy the SQL from `scripts/init-db.sql`
2. Go to Neon Console
3. Click **SQL Editor**
4. Paste the SQL and execute

This creates all the necessary database tables.

---

## STEP 6: Start the Development Server

In the VS Code terminal, run:

```bash
pnpm dev
```

You should see output like:
```
▲ Next.js 16.0.0
- Local:        http://localhost:3000
- Environments: .env.local
✓ Ready in 2.5s
```

**Leave this terminal running!** Don't close it or press Ctrl+C.

---

## STEP 7: Open in Browser

1. Open your web browser (Chrome, Firefox, Safari, Edge)
2. Go to: **http://localhost:3000**
3. You should see the Healthcare Symptom Triage System home page

---

## STEP 8: Test the Application

### Visit the main pages:
- **Home**: http://localhost:3000
- **Triage Form**: http://localhost:3000/triage
- **Demo**: http://localhost:3000/demo
- **Analytics**: http://localhost:3000/analytics

### Test with sample data:
1. Go to **http://localhost:3000/triage**
2. Fill in:
   - Age: 35
   - Gender: Male
   - Symptoms: Check "Chest Pain" + "Shortness of Breath"
   - Temperature: 37.5
3. Click **Get Triage Assessment**
4. Should show: **EMERGENCY** classification

---

## STEP 9: Edit Code in VS Code

All source files are located in:
- **Frontend Components**: `components/` folder
- **Pages**: `app/` folder
- **API Routes**: `app/api/` folder
- **Rule Engine**: `lib/triage-rules.ts`
- **Styles**: `app/globals.css`

Changes are automatically hot-reloaded in the browser!

---

## Troubleshooting

### Port 3000 Already in Use
```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>

# Or use a different port
pnpm dev -- -p 3001
```

### Database Connection Error
1. Verify `.env.local` has correct POSTGRES_URL
2. Check Neon console to ensure database is running
3. Test connection:
   ```bash
   psql $POSTGRES_URL
   ```

### Module Not Found Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules
pnpm install
```

### Port Already in Use
```bash
# Use different port
pnpm dev -- -p 3001
```

### Hydration Mismatch Warnings
- These are normal in development with controlled form inputs
- They won't affect functionality
- They disappear in production builds

---

## Useful VS Code Extensions

Install these for better development experience:

1. **ES7+ React/Redux/React-Native snippets** (dsznajder.es7-react-js-snippets)
2. **Prettier - Code formatter** (esbenp.prettier-vscode)
3. **ESLint** (dbaeumer.vscode-eslint)
4. **Tailwind CSS IntelliSense** (bradlc.vscode-tailwindcss)
5. **Thunder Client** (rangav.vscode-thunder-client) - For API testing

---

## File Structure Overview

```
project-root/
├── app/
│   ├── page.tsx              (Home page)
│   ├── triage/
│   │   └── page.tsx          (Triage form page)
│   ├── demo/
│   │   └── page.tsx          (Demo page)
│   ├── analytics/
│   │   └── page.tsx          (Analytics dashboard)
│   └── api/
│       ├── triage/
│       │   └── route.ts      (Triage API endpoint)
│       ├── analytics/
│       │   └── route.ts      (Analytics API)
│       └── seed/
│           └── route.ts      (Data seeding)
├── components/
│   ├── triage-form.tsx       (Form component)
│   └── triage-result.tsx     (Result display)
├── lib/
│   └── triage-rules.ts       (Rule engine logic)
├── scripts/
│   └── init-db.sql           (Database schema)
├── public/                   (Static files)
├── .env.local               (Environment variables - CREATE THIS)
├── package.json             (Dependencies)
└── README.md                (Documentation)
```

---

## Making Changes

### Edit a component:
1. Click on file in VS Code sidebar (e.g., `components/triage-form.tsx`)
2. Make changes
3. **Ctrl+S** to save
4. Browser automatically refreshes
5. See changes live at http://localhost:3000

### Add a new API endpoint:
1. Create file: `app/api/my-endpoint/route.ts`
2. Add your code
3. Access at: `http://localhost:3000/api/my-endpoint`

### Modify database rules:
1. Edit: `lib/triage-rules.ts`
2. Save and test at: http://localhost:3000/demo

---

## Running Tests

```bash
# Run tests (if configured)
pnpm test

# Build for production
pnpm build

# Start production server
pnpm start
```

---

## Stopping the Server

Press **Ctrl+C** in the terminal where `pnpm dev` is running.

---

## Next Steps

1. ✓ Follow steps 1-8 above
2. Test the application
3. Read `README.md` for feature documentation
4. Edit `lib/triage-rules.ts` to customize triage rules
5. Add more symptoms in `components/triage-form.tsx`
6. Deploy to Vercel when ready

---

## Support

If you encounter issues:
1. Check this guide's "Troubleshooting" section
2. Read `README.md` for detailed documentation
3. Check console errors: **F12 → Console tab**
4. Check server errors in VS Code terminal
5. Verify `.env.local` has correct values

Good luck! You now have a professional healthcare triage system running locally.
