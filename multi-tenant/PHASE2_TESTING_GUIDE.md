# Phase 2 Testing Guide

**Quick reference for testing domain routing implementation**

---

## 🚀 Quick Start

### **1. Setup Environment Variables**

Create a `.env` file in the project root:

```bash
# Frontend (React/Vite)
VITE_SUPABASE_PROJECT_URL=https://rcphvsfugahdxofdnrcb.supabase.co
VITE_SUPABASE_ANON_KEY=your_actual_anon_key_here

# Edge Functions (Netlify)
SUPABASE_URL=https://rcphvsfugahdxofdnrcb.supabase.co
SUPABASE_ANON_KEY=your_actual_anon_key_here
```

⚠️ **Important:** Get the actual `SUPABASE_ANON_KEY` from Supabase Dashboard → Settings → API

---

### **2. Install Netlify CLI** (if not installed)

```bash
npm install -g netlify-cli
```

---

### **3. Run Local Dev Server**

```bash
# Start Netlify dev server (includes edge functions)
netlify dev

# Site will be available at:
# http://localhost:8888
```

**NOT `npm run dev`** - that won't run edge functions!

---

## ✅ Test Checklist

### **Test 1: Verify Edge Function Loads**

1. Start server: `netlify dev`
2. Open browser: `http://localhost:8888`
3. Open browser console (F12)
4. Type: `window.__TENANT_USER_ID__`
5. **Expected Result:** `"da7a0001-0000-0000-0000-000000000001"`

✅ **Pass:** User ID is injected  
❌ **Fail:** `undefined` → Check edge function logs

---

### **Test 2: Verify Client Fallback Works**

1. In browser console, delete the global:
```javascript
delete window.__TENANT_USER_ID__;
```

2. Import and test fallback:
```javascript
// In a React component or console
import { getTenantUserId } from './utils/tenantLookup';

const userId = await getTenantUserId();
console.log('Fallback userId:', userId);
```

3. **Expected Result:** Should still return Dana's user_id

✅ **Pass:** Fallback returns user_id  
❌ **Fail:** Returns `null` → Check Supabase connection

---

### **Test 3: Check Edge Function Logs**

In the terminal where `netlify dev` is running, you should see:

```
[Edge Function] Localhost detected → Using Dana's user_id
```

or when deployed:

```
[Edge Function] Looking up domain: dana.toda.ink
[Edge Function] Domain found: dana.toda.ink → da7a0001...
```

---

### **Test 4: Test Unknown Domain**

1. Temporarily modify edge function to use a fake domain
2. Or test on deploy preview with unknown domain
3. **Expected Result:** `window.__TENANT_USER_ID__ = null`
4. Client fallback should handle gracefully

---

## 🌐 Deploy Preview Testing

### **1. Create Feature Branch**

```bash
git checkout -b feature/phase2-domain-routing
```

### **2. Commit Phase 2 Files**

```bash
git add netlify/edge-functions/inject-tenant-id.ts
git add src/utils/tenantLookup.js
git add netlify.toml
git add multi-tenant/PHASE2_IMPLEMENTATION.md
git add multi-tenant/PHASE2_TESTING_GUIDE.md

git commit -m "Phase 2: Domain routing implementation

- Add Netlify edge function for tenant ID injection
- Add client-side fallback utility
- Configure edge function in netlify.toml
- Add comprehensive documentation"
```

### **3. Push to GitHub**

```bash
git push origin feature/phase2-domain-routing
```

### **4. Configure Netlify Environment Variables**

⚠️ **CRITICAL:** Before testing deploy preview:

1. Go to Netlify Dashboard
2. Navigate to: Site Settings → Environment Variables
3. Add these variables:

| Variable | Value | Deploy Contexts |
|----------|-------|----------------|
| `SUPABASE_URL` | `https://rcphvsfugahdxofdnrcb.supabase.co` | All |
| `SUPABASE_ANON_KEY` | (your actual key) | All |

### **5. Test Deploy Preview**

1. Find deploy preview URL in Netlify dashboard
2. Visit the URL
3. Open browser console
4. Check: `window.__TENANT_USER_ID__`
5. **Expected:** Dana's user_id or `null` (since preview URL won't be in database)

---

## 🐛 Common Issues

### **Issue: `Netlify is not defined`**

**Cause:** Running with `npm run dev` instead of `netlify dev`

**Solution:**
```bash
# Stop the dev server
# Run instead:
netlify dev
```

---

### **Issue: Edge function not running**

**Symptoms:** `window.__TENANT_USER_ID__` is `undefined`

**Debug Steps:**
1. Check terminal for edge function logs
2. Verify `netlify.toml` has edge function config
3. Verify edge function file exists at `netlify/edge-functions/inject-tenant-id.ts`
4. Try: `netlify dev --debug` for verbose logs

---

### **Issue: Supabase connection error**

**Symptoms:** Edge function logs show "Missing Supabase environment variables"

**Solution:**
1. Verify `.env` file exists in project root
2. Verify both `SUPABASE_URL` and `SUPABASE_ANON_KEY` are set
3. Restart `netlify dev` after adding env vars

---

### **Issue: Domain not found in database**

**Symptoms:** Edge function logs: "Domain not found"

**Expected Behavior:** This is normal for:
- Deploy preview URLs (not in database)
- Localhost (should use hardcoded fallback)
- Unknown domains

**Action Required:** None - fallback handles it

---

## 📊 Success Criteria

Phase 2 is complete when:

- ✅ `netlify dev` runs without errors
- ✅ `window.__TENANT_USER_ID__` is injected on localhost
- ✅ Edge function logs show correct domain lookup
- ✅ Client fallback works when edge function disabled
- ✅ Deploy preview deploys successfully
- ✅ No linter errors in Phase 2 code
- ✅ Documentation is complete

---

## 🔄 Next Steps (Phase 3)

Once Phase 2 testing is complete and approved:

1. **Create TenantProvider** - Uses `getTenantUserId()` from Phase 2
2. **Load website_content** - Based on user_id
3. **Load gallery_images** - Based on user_id
4. **Load color_theme** - Based on selected_theme_id
5. **Inject CSS variables** - Apply theme colors

Phase 3 will build on top of Phase 2's domain routing foundation.

---

**Phase 2 Testing Complete? → Request Checkpoint Approval**

