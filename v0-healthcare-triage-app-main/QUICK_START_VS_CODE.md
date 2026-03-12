# Quick Start - VS Code (5 Minutes)

## Copy-Paste Commands

### 1. Navigate to Project
```bash
cd /path/to/your/project
```

### 2. Install Dependencies
```bash
pnpm install
```

### 3. Create .env.local
Create a file named `.env.local` in the project root with:
```
POSTGRES_URL="postgresql://user:password@host/database"
```

Get your URL from Neon console.

### 4. Start Development Server
```bash
pnpm dev
```

### 5. Open Browser
Go to: **http://localhost:3000**

---

## Command Reference

| Task | Command |
|------|---------|
| Start dev server | `pnpm dev` |
| Build for production | `pnpm build` |
| Start production build | `pnpm start` |
| Stop server | `Ctrl+C` in terminal |
| Run tests | `pnpm test` |
| Format code | `pnpm format` |
| Clear cache | `rm -rf .next node_modules && pnpm install` |

---

## Pages to Visit

- Home: http://localhost:3000
- Triage Form: http://localhost:3000/triage
- Demo: http://localhost:3000/demo
- Analytics: http://localhost:3000/analytics

---

## Test Data

Fill the form with:
- **Age**: 35
- **Gender**: Male
- **Symptoms**: Chest Pain + Shortness of Breath
- **Temperature**: 37.5
- **Expected Result**: EMERGENCY

---

## Keyboard Shortcuts in VS Code

- Open terminal: `Ctrl + ` (backtick)
- Save file: `Ctrl+S`
- Search files: `Ctrl+P`
- Open settings: `Ctrl+,`
- Format code: `Ctrl+Shift+F`

---

## File Locations

- **Rule Engine**: `lib/triage-rules.ts`
- **Form Component**: `components/triage-form.tsx`
- **API Endpoints**: `app/api/*/route.ts`
- **Database Schema**: `scripts/init-db.sql`
- **Environment Variables**: `.env.local` (create this!)

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Port 3000 in use | `pnpm dev -- -p 3001` |
| Database error | Check `.env.local` POSTGRES_URL |
| Module errors | `rm -rf node_modules && pnpm install` |
| Changes not showing | Hard refresh: `Ctrl+Shift+R` |
| Server won't start | Check terminal for error messages |

---

That's it! Your project is now running locally in VS Code.
