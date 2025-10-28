# Phase 2 Implementation: Domain Routing

**Status:** ✅ Complete  
**Date:** 2025-10-28  
**Next Phase:** Phase 3 - Tenant Provider & Context

---

## 📦 What Was Delivered

### **1. Netlify Edge Function**
**File:** `/netlify/edge-functions/inject-tenant-id.ts`

**Purpose:** Injects tenant `user_id` into HTML based on domain lookup

**Logic Flow:**
```
1. Extract hostname from incoming request
2. If localhost → return Dana's user_id (hardcoded for dev)
3. Query Supabase: SELECT user_id FROM domains WHERE domain = hostname
4. Inject <script>window.__TENANT_USER_ID__ = "user_id"</script> before </head>
5. If not found → inject null (client fallback handles it)
```

**Key Features:**
- ✅ Localhost hardcoding for development
- ✅ Supabase query for domain lookup
- ✅ Graceful error handling (injects null on failure)
- ✅ Console logging for debugging
- ✅ Only processes HTML responses

**Environment Variables Required:**
- `SUPABASE_URL` - Supabase project URL
- `SUPABASE_ANON_KEY` - Supabase anonymous key

---

### **2. Client-Side Fallback**
**File:** `/src/utils/tenantLookup.js`

**Purpose:** Backup domain lookup if edge function fails

**Function: `getTenantUserId()`**
```javascript
// Usage (Phase 3):
import { getTenantUserId } from './utils/tenantLookup';

const userId = await getTenantUserId();
// Returns: user_id string or null
```

**Strategy:**
1. Check `window.__TENANT_USER_ID__` first (from edge function)
2. If undefined, query Supabase directly client-side
3. Special case: localhost → return Dana's user_id

**Additional Helper:**
```javascript
import { isDomainConfigured } from './utils/tenantLookup';

const isConfigured = await isDomainConfigured();
// Returns: true if domain exists, false otherwise
```

---

### **3. Netlify Configuration**
**File:** `/netlify.toml`

**Added:**
```toml
[[edge_functions]]
  path = "/*"
  function = "inject-tenant-id"
```

**Effect:** Edge function runs on ALL routes before serving HTML

---

## 🔧 Setup Instructions

### **Local Development**

**1. Install Netlify CLI** (if not already installed)
```bash
npm install -g netlify-cli
```

**2. Create `.env` file at project root**
```bash
# Copy from .env.example
SUPABASE_URL=https://rcphvsfugahdxofdnrcb.supabase.co
SUPABASE_ANON_KEY=your_anon_key_here
```

**3. Start local dev server**
```bash
netlify dev
```

**4. Test in browser**
```bash
# Visit: http://localhost:8888
# Open console and check:
console.log(window.__TENANT_USER_ID__);
# Should output: "da7a0001-0000-0000-0000-000000000001"
```

---

### **Deploy Preview Testing**

**1. Create feature branch**
```bash
git checkout -b feature/phase2-domain-routing
```

**2. Commit Phase 2 code**
```bash
git add netlify/edge-functions/inject-tenant-id.ts
git add src/utils/tenantLookup.js
git add netlify.toml
git commit -m "Phase 2: Add domain routing edge function"
```

**3. Push to GitHub**
```bash
git push origin feature/phase2-domain-routing
```

**4. Netlify auto-creates deploy preview**
- Check Netlify dashboard for preview URL
- Visit preview URL
- Open browser console
- Verify `window.__TENANT_USER_ID__` is injected

---

### **Netlify Environment Variables Setup**

**Required for deploy previews and production:**

1. Go to Netlify Dashboard
2. Navigate to: Site Settings → Environment Variables
3. Add the following:

| Variable | Value | Context |
|----------|-------|---------|
| `SUPABASE_URL` | `https://rcphvsfugahdxofdnrcb.supabase.co` | All |
| `SUPABASE_ANON_KEY` | (your anon key) | All |

**Important:** Edge functions use `Netlify.env.get()`, NOT `import.meta.env`

---

## ✅ Test Cases

### **Test 1: Localhost Development**
```bash
netlify dev
# Visit: http://localhost:8888
# Expected: window.__TENANT_USER_ID__ = "da7a0001-0000-0000-0000-000000000001"
```

### **Test 2: Known Domain (dana.toda.ink)**
```bash
# After DNS configured and deployed
# Visit: https://dana.toda.ink
# Expected: window.__TENANT_USER_ID__ = "da7a0001-0000-0000-0000-000000000001"
```

### **Test 3: Unknown Domain**
```bash
# Visit deploy preview with unconfigured domain
# Expected: window.__TENANT_USER_ID__ = null
# Client fallback will handle gracefully
```

### **Test 4: Edge Function Failure**
```bash
# If edge function fails (e.g., Supabase down)
# Expected: window.__TENANT_USER_ID__ = null
# Client fallback kicks in and queries database
```

---

## 🔗 Integration with Phase 3

**Phase 3 (TenantProvider) will use Phase 2 foundation:**

```javascript
// Phase 3 code example
import { getTenantUserId } from './utils/tenantLookup';

function TenantProvider({ children }) {
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTenant() {
      const id = await getTenantUserId(); // Uses Phase 2 work
      setUserId(id);
      
      if (!id) {
        // Show "domain not configured" error
        setLoading(false);
        return;
      }
      
      // Load website_content, gallery, theme from database
      // ...
    }
    
    loadTenant();
  }, []);

  // Provide tenant data to all components
  return (
    <TenantContext.Provider value={{ userId, content, gallery, theme }}>
      {children}
    </TenantContext.Provider>
  );
}
```

---

## 🚀 Current Database State

**Only ONE domain configured:**
```json
{
  "domain": "dana.toda.ink",
  "user_id": "da7a0001-0000-0000-0000-000000000001",
  "is_primary": true
}
```

**To add more domains (future):**
```sql
INSERT INTO domains (id, user_id, domain, is_primary)
VALUES (
  gen_random_uuid(),
  'user-id-here',
  'artist.toda.ink',
  true
);
```

---

## 🐛 Troubleshooting

### **Issue: `window.__TENANT_USER_ID__` is undefined**

**Cause:** Edge function not running or failed

**Solution:**
1. Check Netlify function logs
2. Verify environment variables are set
3. Client fallback should handle this automatically

---

### **Issue: "Domain not found" in logs**

**Cause:** Domain not in database

**Solution:**
```sql
-- Add domain to database
INSERT INTO domains (user_id, domain, is_primary)
VALUES ('da7a0001-0000-0000-0000-000000000001', 'your-domain.com', false);
```

---

### **Issue: Edge function not deploying**

**Cause:** TypeScript import issues or missing dependencies

**Solution:**
- Edge functions use Deno runtime
- Imports must use full URLs (e.g., `https://esm.sh/...`)
- Check Netlify deploy logs for errors

---

## 📊 Phase 2 Completion Criteria

- ✅ Edge function created and configured
- ✅ Client fallback utility created
- ✅ Localhost hardcoding working
- ✅ Netlify.toml updated
- ✅ Documentation complete
- ✅ Ready for Phase 3 (TenantProvider)

---

## 📝 Notes for Future Phases

### **Phase 10 (Production Migration)**

When migrating `dana-ink.com` to multi-tenant:

```sql
-- Add dana-ink.com to database
INSERT INTO domains (user_id, domain, is_primary)
VALUES 
  ('da7a0001-0000-0000-0000-000000000001', 'dana-ink.com', true),
  ('da7a0001-0000-0000-0000-000000000001', 'www.dana-ink.com', false);
```

Then configure in Netlify:
1. Add custom domains: `dana-ink.com` and `www.dana-ink.com`
2. SSL auto-provisions
3. Edge function handles both domains automatically

### **Wildcard Subdomains (Phase 10+)**

For automated subdomain creation:

1. Configure in Netlify: `*.toda.ink`
2. Each new artist signup adds row to `domains` table
3. Edge function handles ALL subdomains automatically

---

**End of Phase 2 Implementation**  
**Ready for Phase 3: Tenant Provider & Context**

