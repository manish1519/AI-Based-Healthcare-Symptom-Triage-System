# Troubleshooting Guide

## Problem: Blank White Page

If you're seeing a blank white page, follow these steps:

### Step 1: Hard Refresh Browser
**Windows/Linux**: `Ctrl + Shift + R`  
**Mac**: `Cmd + Shift + R`

This clears the browser cache and forces a full reload.

### Step 2: Check the Test Page
Visit `http://localhost:3000/test` instead

This is a **minimal test page** with basic HTML/CSS styling. If this works, the system is functioning.

### Step 3: Check System Diagnostics
Visit `http://localhost:3000/debug`

This page checks:
- ✓ API connectivity
- ✓ Database connectivity
- ✓ System status

### Step 4: Check Browser Console for Errors
1. Open DevTools: `F12` or `Ctrl+Shift+I`
2. Go to **Console** tab
3. Look for red error messages
4. Screenshot and share if you need help

### Step 5: Clear Everything and Restart

```bash
# Stop the dev server (Ctrl+C)

# Clear node modules and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install

# Clear Next.js cache
rm -rf .next

# Restart
pnpm dev
```

---

## Common Issues & Solutions

### Issue: "Cannot find module" Error

**Solution**: Reinstall dependencies
```bash
pnpm install
```

### Issue: API Returns 500 Error

**Solution**: Database might not be initialized. Check that Neon is connected:
1. Go to project Settings → Vars
2. Verify `POSTGRES_URLDB` is set
3. If not, reconnect Neon integration

### Issue: Form Doesn't Submit

**Solution**: 
1. Check browser console for errors (F12)
2. Make sure all fields are filled:
   - Age (1-150)
   - Gender (select one)
   - Symptoms (select at least 1)
   - Temperature (35-42)

### Issue: Page Loads but Appears Empty

**Solution**: This is usually a hydration mismatch. Try:
1. Hard refresh (Ctrl+Shift+R)
2. Visit the test page first (http://localhost:3000/test)
3. Check console errors (F12)

### Issue: Styles Look Broken

**Solution**: Tailwind CSS issue
```bash
# Rebuild CSS
rm -rf .next
pnpm dev
```

---

## Navigation Guide

| Page | URL | Purpose |
|------|-----|---------|
| **Home** | http://localhost:3000 | Main landing page |
| **Triage** | http://localhost:3000/triage | Main form - use this |
| **Test** | http://localhost:3000/test | Minimal test page |
| **Debug** | http://localhost:3000/debug | System diagnostics |
| **Analytics** | http://localhost:3000/analytics | Dashboard (after seeding data) |

**If home page is blank → Try the Test page instead**

---

## Testing the System

### Minimal Test (5 minutes)
1. Go to http://localhost:3000/test
2. Fill in form:
   - Age: 35
   - Gender: Male
   - Temperature: 37.5
   - Select: "Chest Pain"
3. Click "Get Triage"
4. Should see: **Emergency** classification

### Full Feature Test (15 minutes)
1. Go to http://localhost:3000/triage (main form)
2. Try different combinations:
   - Low fever + Cough = "Consult Doctor"
   - High fever (>39) = "Urgent"
   - Chest Pain + Shortness of Breath = "Emergency"
   - Runny Nose = "Self Care"

### Seed Test Data (10 minutes)
1. Visit: http://localhost:3000/api/seed
2. Wait for response
3. Go to: http://localhost:3000/analytics
4. Should see charts with data

---

## Performance Issues

### Page Loads Slow

**Solution**:
```bash
# Optimize build
pnpm build
pnpm start
```

### Memory Issues

**Solution**:
```bash
# Increase Node memory
NODE_OPTIONS=--max-old-space-size=4096 pnpm dev
```

---

## Database Issues

### Database Not Connecting

Check:
1. Neon is active in Settings → Integrations
2. Environment variable exists: Settings → Vars
3. Network connectivity

### Tables Not Found Error

Solution:
1. Go to http://localhost:3000/api/seed
2. Wait for initialization
3. Try triage form again

---

## Getting More Help

If none of these solutions work:

1. **Check the logs**: Open DevTools Console (F12)
2. **Read ERROR messages carefully** - they usually tell you what's wrong
3. **Check START_HERE.md** for setup instructions
4. **Check README.md** for full documentation
5. **Check QUICK_REFERENCE.md** for API details

---

## Quick Debug Checklist

- [ ] Hard refresh browser (Ctrl+Shift+R)
- [ ] Try test page (http://localhost:3000/test)
- [ ] Check console errors (F12)
- [ ] Check debug page (http://localhost:3000/debug)
- [ ] Verify Neon connection in Settings
- [ ] Verify environment variables in Settings → Vars
- [ ] Reinstall node_modules: `pnpm install`
- [ ] Clear Next.js cache: `rm -rf .next`
- [ ] Restart dev server: `pnpm dev`

---

## Still Not Working?

1. Copy the **entire error message** from the browser console
2. Check what **exact page/URL** you're visiting
3. Note what **action** you were trying (fill form, click button, etc)
4. Include this info if you need to report an issue

The most helpful information is:
- **The exact error message**
- **The URL where it happened**
- **The steps to reproduce**
- **Browser console screenshot (F12)**
