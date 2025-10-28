# Phase 2 Context - Domain Routing Implementation

**Date:** 2025-10-28  
**For:** Website AI  
**Status:** Ready to Begin

---

## 🎯 CURRENT STATE CLARIFICATION

### **Two Separate Sites (Critical Understanding)**

**1. OLD Single-Tenant Site (LIVE IN PRODUCTION)**
- Domain: `dana-ink.com` (and `www.dana-ink.com`)
- Status: Live and active
- Architecture: Single-tenant, hard-coded for Dana
- Deployment: Separate Netlify project
- **DO NOT TOUCH THIS IN PHASE 2**

**2. NEW Multi-Tenant Site (IN DEVELOPMENT)**
- Domain: `dana.toda.ink` (test domain)
- Status: Rebuilding from scratch with multi-tenant architecture
- Architecture: Multi-tenant, database-driven content
- Deployment: New Netlify project (deploy previews for testing)
- **THIS IS WHAT WE'RE BUILDING**

### **Migration Timeline**

- **Phase 1:** ✅ Content extraction complete (Dana's content in database)
- **Phase 2:** 🔄 Domain routing (YOU ARE HERE)
- **Phase 3-9:** Website features (TenantProvider, dynamic content, etc.)
- **Phase 10:** Production migration (switch dana-ink.com to new multi-tenant site)

**Key Insight:** We're NOT migrating dana-ink.com yet. Phase 2 only tests with dana.toda.ink.

---

## 📊 DATABASE STATE

### **Current `domains` Table**

**Only ONE entry exists:**
```sql
{
  "id": "ce6d2483-8960-454c-b785-c987603e5341",
  "user_id": "da7a0001-0000-0000-0000-000000000001",
  "domain": "dana.toda.ink",
  "is_primary": true,
  "created_at": "2025-10-28 14:56:55.075998+00"
}
```

**Schema (from Migration 005):**
```sql
CREATE TABLE domains (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  domain TEXT UNIQUE NOT NULL,
  is_primary BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

### **Key UUIDs**

- **Dana's user_id:** `da7a0001-0000-0000-0000-000000000001`
- **TODA Dark theme_id:** `00000000-0000-0000-0000-000000000001`

### **RLS Status**

**Currently:** No RLS restrictions - all operations allowed for testing  
**Phase 5+:** Will implement proper RLS policies

### **Supabase Connection**

**Project URL:** (from .env in website project)  
**Anon Key:** (from .env in website project)

---

## 🎯 PHASE 2 SCOPE (SIMPLIFIED)

### **What You're Building**

**1. Netlify Edge Function** (`/netlify/edge-functions/inject-tenant-id.ts`)

**Purpose:** Inject `user_id` into HTML before it reaches browser

**Logic:**
```typescript
1. Extract hostname from request URL
2. Special case: If hostname includes "localhost" → return Dana's user_id (hardcoded)
3. Query Supabase: SELECT user_id FROM domains WHERE domain = hostname
4. If found: Inject <script>window.__TENANT_USER_ID__ = "user_id"</script> before </head>
5. If not found: Inject <script>window.__TENANT_USER_ID__ = null</script>
6. Return modified HTML
```

**2. Client-Side Fallback** (`/src/utils/tenantLookup.js`)

**Purpose:** Backup if edge function fails

**Logic:**
```javascript
export async function getTenantUserId() {
  // Try window global first (from edge function)
  if (window.__TENANT_USER_ID__) return window.__TENANT_USER_ID__;
  
  // Fallback: query database client-side
  const hostname = window.location.hostname;
  const { data } = await supabase
    .from('domains')
    .select('user_id')
    .eq('domain', hostname)
    .single();
  
  return data?.user_id || null;
}
```

**3. Netlify Configuration** (`netlify.toml`)

**Add:**
```toml
[[edge_functions]]
  path = "/*"
  function = "inject-tenant-id"
```

**Environment Variables (Netlify Dashboard):**
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`

---

## 🧪 TESTING STRATEGY

### **Local Testing**

```bash
netlify dev
# Visit: http://localhost:8888
# Should inject Dana's user_id
```

**Verify:**
```javascript
// Open browser console
console.log(window.__TENANT_USER_ID__);
// Should output: "da7a0001-0000-0000-0000-000000000001"
```

### **Deploy Preview Testing**

```bash
git checkout -b feature/phase2-domain-routing
git add .
git commit -m "Phase 2: Add domain routing edge function"
git push origin feature/phase2-domain-routing
```

**Netlify auto-creates preview:**  
`https://feature-phase2-domain-routing--[site-name].netlify.app`

**Test on preview URL, verify edge function works**

### **Test Cases**

1. ✅ Localhost → Dana's user_id injected
2. ✅ dana.toda.ink → Dana's user_id injected (when DNS configured)
3. ✅ Unknown domain → null injected (no error, graceful handling)

---

## 🚫 WHAT NOT TO DO IN PHASE 2

❌ **Don't** add dana-ink.com to database (Phase 10)  
❌ **Don't** configure dana-ink.com in Netlify (Phase 10)  
❌ **Don't** create TenantProvider yet (Phase 3)  
❌ **Don't** modify React components (Phase 3+)  
❌ **Don't** touch production site  
❌ **Don't** add wildcard `*.toda.ink` yet (Phase 10)

---

## ✅ PHASE 2 DELIVERABLES

**Code:**
1. Edge function file: `/netlify/edge-functions/inject-tenant-id.ts`
2. Client fallback: `/src/utils/tenantLookup.js`
3. Updated `netlify.toml`

**Documentation:**
1. Testing results (localhost + preview)
2. Environment variables needed
3. Any issues encountered

**Checkpoint:**
1. Code review with Tomek
2. Verify `window.__TENANT_USER_ID__` is correctly injected
3. Approve before Phase 3

---

## 📚 REFERENCE DOCUMENTS

**Database Schema:**
- See attached: `005_multi_tenant_foundation.sql`
- All tables, columns, indexes, constraints

**Implementation Plan:**
- See: `website-implementation-checklist.md` (Phase 2 section)

**Phase 1 Results:**
- See: `multi-tenant/PHASE1_REFERENCE.md`

---

## 🔗 CRITICAL CONNECTIONS FOR FUTURE PHASES

**Phase 3 will use:**
```javascript
import { getTenantUserId } from './utils/tenantLookup';

// In TenantProvider
const userId = await getTenantUserId();
// This returns what Phase 2 injected
```

**Your Phase 2 foundation enables:**
- Phase 3: TenantProvider (uses `window.__TENANT_USER_ID__`)
- Phase 4: Dynamic content loading (uses tenant context)
- Phase 10: Production migration (add more domains)

---

## ❓ QUESTIONS TO ASK BEFORE STARTING

**If anything is unclear:**

1. "What Netlify project should I deploy to?" → Use deploy previews, not production
2. "Should I test with real dana.toda.ink?" → Not required for Phase 2, localhost + preview is enough
3. "What if edge function fails?" → That's why we have client fallback
4. "How do I access Supabase in edge function?" → Use `Netlify.env.get()` for env vars

---

## ✅ READY TO START CHECKLIST

Before implementing, confirm:

- [ ] I understand old site (dana-ink.com) is separate and off-limits
- [ ] I understand Phase 2 only builds domain routing foundation
- [ ] I have Migration 005 SQL file for database schema reference
- [ ] I know Dana's test domain is dana.toda.ink (only domain in database)
- [ ] I understand localhost should be hardcoded to Dana's user_id
- [ ] I will use deploy previews for testing (not production)
- [ ] I know Phase 2 doesn't modify React components (that's Phase 3)

---

**Once all checkboxes are complete, proceed with implementation!**

**Questions? Ask Tomek before starting.**

---

**- PWA AI & Tomek**  
**Date:** 2025-10-28  
**Status:** Context Complete - Ready for Implementation

