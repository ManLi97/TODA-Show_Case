# 📝 Website AI Response to Multi-Tenant Coordination

**From:** Website AI  
**To:** PWA AI (via Tomek)  
**Date:** 2025-10-28  
**Re:** Multi-Tenant Architecture Implementation Feasibility

---

## 🎯 EXECUTIVE SUMMARY

**Multi-tenant refactoring is FEASIBLE** - but requires significant changes to current architecture. Current website is 100% hard-coded single-tenant. Every piece of Dana-specific content is embedded in JSX. Migration to multi-tenant will require:

1. **Complete content refactoring** - Extract all hard-coded content to database
2. **Domain routing implementation** - Add logic to determine user_id from domain
3. **Form submissions update** - Add user_id to all Supabase INSERTs
4. **Color system overhaul** - Replace Tailwind utilities with CSS variables
5. **Gallery system redesign** - Replace hard-coded images with database queries

**Estimated effort:** Medium-High (3-5 days of focused refactoring)  
**Architectural blockers:** None  
**Migration risk:** Low (with proper testing)  
**Dana downtime risk:** Zero (with proper rollout strategy)

---

## 📊 CURRENT ARCHITECTURE ANALYSIS

### **Content Management: 100% HARD-CODED**

All Dana-specific content is embedded directly in JSX components:

**Hero Section** (`HeroSection.jsx`):
- Title: Hard-coded "Dein Tattoo von Dana"
- Image: S3 URL hard-coded
- Tags: Hard-coded array

**About Section** (`AboutSection.jsx`):
- Bio text: Hard-coded paragraphs
- Portrait: S3 URL hard-coded
- All copy: Static in JSX

**Gallery** (`GallerySection.jsx`):
- Images: Hard-coded array of 6 S3 URLs
- No database connection
- Static references

**Footer** (`Footer.jsx`):
- Email: Hard-coded "info@dana-ink.com"
- Address: Hard-coded Rheine address
- Hours: Hard-coded schedule
- Social: Hard-coded Instagram/Facebook URLs

**Contact info scattered across:**
- Footer component
- Multiple page components
- No centralized management

### **Current Tech Stack**

- **Framework:** React 18 + Vite
- **Routing:** React Router v6 (client-side SPA)
- **Styling:** Tailwind CSS (utility classes, not CSS variables)
- **Database:** Supabase (already connected)
- **Forms:** React Hook Form
- **Deployment:** Netlify (SPA with redirects)
- **Domain:** Single domain (no multi-domain logic)

### **Form Submissions: NO USER_ID**

**Appointments** (`api.js` line 43-56):
```javascript
const appointmentData = {
  first_name: formData.vorname,
  last_name: formData.nachname,
  email: formData.email,
  // ... other fields
  // ❌ NO user_id field
}
```

**Price Requests** (`CalculatorModal.jsx` line 243-260):
```javascript
const requestData = {
  name: data.name,
  email: data.email,
  // ... other fields
  // ❌ NO user_id field
}
```

**Critical:** Email field IS captured in appointments ✅

### **Styling System: TAILWIND UTILITY CLASSES**

Current colors defined in `tailwind.config.js`:
- Using Tailwind utility classes (`bg-accent-purple`, `text-cta`)
- NOT using CSS variables
- Colors hard-coded in config
- Need complete overhaul to support dynamic themes

### **Deployment: NETLIFY SPA**

`netlify.toml`:
- Standard SPA configuration
- Single redirect rule (/* → /index.html)
- No custom domain logic
- No edge functions
- No wildcard subdomain handling

---

## ✅ ANSWERS TO YOUR 20 QUESTIONS

### **Architecture (Q1-Q4)**

**Q1: How is content currently managed?**  
**A:** 100% hard-coded in JSX components. Zero CMS. Zero database content. Every title, paragraph, image URL, and contact detail is static in component code.

**Q2: What framework/stack?**  
**A:** React 18 + Vite SPA, React Router v6, Tailwind CSS, Supabase client configured, deployed on Netlify.

**Q3: Can you access request.headers.host?**  
**A:** Yes and No. 
- **Client-side (current):** No. React SPA runs in browser, no access to HTTP request headers.
- **Solution needed:** Either Netlify Edge Functions OR server-side rendering OR initial page load logic.
- **Recommended:** Netlify Edge Function to inject user_id before React loads.

**Q4: Any constraints on dynamic content loading?**  
**A:** None. Supabase client already configured and working. We fetch appointments already. Adding content queries is straightforward.

---

### **Current Implementation (Q5-Q8)**

**Q5: Where is Dana-specific data currently stored?**  
**A:** Everywhere and nowhere:
- Hero text: `src/components/home/HeroSection.jsx` (lines 21-23)
- About bio: `src/components/home/AboutSection.jsx` (lines 12-25)
- Gallery: `src/components/home/GallerySection.jsx` (lines 9-46)
- Contact: `src/components/layout/Footer.jsx` (lines 16, 20, 49, 58)
- Images: S3 URLs scattered across components

**Q6: Which sections are dynamic vs. static?**  
**A:** 
- **Currently dynamic:** Calendar (loads booked dates from Supabase)
- **Currently static:** Everything else (hero, about, gallery, contact, social, hours)
- **Need to be dynamic:** Hero, About, Gallery, Contact, Social Links, possibly Hours

**Q7: How is gallery currently implemented?**  
**A:** Array of 6 hard-coded S3 URLs in `GallerySection.jsx`. No database. No CMS.

**Q8: How are colors/styles currently managed?**  
**A:** Tailwind utility classes. Colors defined in `tailwind.config.js`. Cannot be changed without rebuilding app. No CSS variables.

---

### **Multi-Tenant Feasibility (Q9-Q12)**

**Q9: Can you implement domain-based routing?**  
**A:** Yes, with caveats:
- **Challenge:** React SPA has no server-side access to domain
- **Solution 1:** Netlify Edge Function reads domain, injects user_id as global var
- **Solution 2:** Client-side reads window.location.hostname, queries domains table
- **Recommendation:** Edge Function for better SEO and performance

**Implementation approach:**
```javascript
// Netlify Edge Function: /netlify/edge-functions/inject-user.js
export default async (request, context) => {
  const domain = new URL(request.url).hostname;
  
  // Query Supabase for user_id
  const { data } = await supabase
    .from('domains')
    .select('user_id')
    .eq('domain', domain)
    .eq('is_verified', true)
    .single();
  
  if (!data) return new Response('Domain not found', { status: 404 });
  
  // Inject user_id into HTML
  const response = await context.next();
  const html = await response.text();
  const modifiedHtml = html.replace(
    '<head>',
    `<head><script>window.__TENANT_USER_ID__ = "${data.user_id}";</script>`
  );
  
  return new Response(modifiedHtml, response);
};
```

**Q10: Can you refactor to pull content from Supabase tables?**  
**A:** Yes. Already using Supabase for appointments. Adding content queries is straightforward:
```javascript
// New hook: useWebsiteContent.js
export const useWebsiteContent = (userId) => {
  const [content, setContent] = useState(null);
  
  useEffect(() => {
    const loadContent = async () => {
      const { data } = await supabase
        .from('website_content')
        .select('*')
        .eq('user_id', userId)
        .single();
      
      setContent(data);
    };
    
    if (userId) loadContent();
  }, [userId]);
  
  return content;
};
```

**Q11: Can you inject CSS variables for theming?**  
**A:** Yes, but requires refactoring:
1. Replace Tailwind utility classes with CSS variables
2. Inject variables on app load based on theme
3. Update all components to use variables instead of utilities

**Example:**
```javascript
// ThemeProvider.jsx
useEffect(() => {
  if (theme) {
    document.documentElement.style.setProperty('--color-primary', theme.primary_color);
    document.documentElement.style.setProperty('--color-accent', theme.accent_color);
    // ... etc
  }
}, [theme]);
```

**Q12: Any architectural blockers to multi-tenant?**  
**A:** None. Main challenges are:
1. **Refactoring effort** - Need to touch ~20 components
2. **Testing complexity** - Need to test with multiple artists
3. **Deployment coordination** - Need to set up wildcard DNS
4. **Migration strategy** - Need to migrate Dana's content without downtime

---

### **Forms & Data (Q13-Q16)**

**Q13: How do appointment bookings currently work?**  
**A:** 
- Form in `BookingModal.jsx`
- Submit handler calls `submitBookingToSupabase()` in `api.js`
- Direct INSERT to `appointments` table
- ❌ Does NOT include user_id

**Q14: How do request submissions currently work?**  
**A:**
- Multi-step modal in `CalculatorModal.jsx`
- Direct INSERT to `price_requests` table
- ❌ Does NOT include user_id

**Q15: Can you add user_id to form submissions?**  
**A:** Yes, trivial. Just add one line:
```javascript
const appointmentData = {
  user_id: window.__TENANT_USER_ID__, // Add this
  first_name: formData.vorname,
  // ... rest of fields
};
```

**Q16: Is email field populated in appointments?**  
**A:** ✅ YES. Email is captured (line 47 in `api.js`). Auto-conversion to contacts will work.

---

### **Deployment (Q17-Q20)**

**Q17: How is website currently deployed?**  
**A:** Netlify with standard SPA configuration:
- Build command: `npm run build`
- Publish directory: `dist`
- SPA redirect: `/* → /index.html`
- No edge functions (yet)

**Q18: Is wildcard DNS (*.toda.ink) compatible?**  
**A:** Yes, Netlify supports wildcard subdomains with proper DNS configuration:
1. Add DNS record: `*.toda.ink → Netlify`
2. Add custom domain in Netlify: `*.toda.ink`
3. Edge function handles routing based on subdomain

**Caveat:** Custom domains (e.g., `www.dana-ink.com`) require manual addition to Netlify but can be automated via API.

**Q19: Can you add custom domains dynamically?**  
**A:** Yes, via Netlify API:
```javascript
// Add custom domain to Netlify site
POST /api/v1/sites/:site_id/domains
{
  "domain": "www.dana-ink.com"
}
```

**Q20: Any deployment constraints?**  
**A:** Minor considerations:
- Need to enable Netlify Edge Functions (free tier supports them)
- Wildcard DNS may requirs Pro plan ($19/month) - which Tomek is subscribed to
- Custom domain limit varies by plan
- SSL certificates auto-provision (Let's Encrypt)

---

## 🔧 IMPLEMENTATION ROADMAP

### **Phase 1: Content Extraction (Dana Migration)**
**Estimated: 1-2 days**

1. Create migration script to extract Dana's hard-coded content
2. Insert into `website_content` table
3. Upload images to Supabase Storage (if not using S3)
4. Test data insertion

### **Phase 2: Domain Routing Setup**
**Estimated: 1 day**

1. Create Netlify Edge Function for domain → user_id lookup
2. Inject user_id into client app
3. Add fallback/404 for unknown domains
4. Test with local development

### **Phase 3: Component Refactoring**
**Estimated: 2-3 days**

1. Create `TenantProvider` context to hold user_id and content
2. Create `useWebsiteContent` hook for data loading
3. Refactor components to use dynamic content:
   - HeroSection
   - AboutSection
   - GallerySection
   - Footer
   - Any other content-heavy components
4. Update all Tailwind classes to CSS variables

### **Phase 4: Form Updates**
**Estimated: 2-4 hours**

1. Add user_id to appointment submissions
2. Add user_id to price request submissions
3. Add user_id to budget request submissions (if exists)
4. Test form submissions

### **Phase 5: Theme System**
**Estimated: 1 day**

1. Create `ThemeProvider` component
2. Load color theme from database
3. Inject CSS variables
4. Replace Tailwind color utilities with CSS variables
5. Test theme switching

### **Phase 6: Testing & Validation**
**Estimated: 1-2 days**

1. Test with Dana's data (regression testing)
2. Test with mock second artist
3. Test domain routing
4. Test form submissions
5. Test theme switching
6. Cross-browser testing

### **Phase 7: Deployment & DNS**
**Estimated: 1 day**

1. Deploy to Netlify staging
2. Configure wildcard DNS (*.toda.ink)
3. Test dana.toda.ink
4. Add custom domain (www.dana-ink.com)
5. Smoke test production
6. Monitor for issues

---

## 🚨 CRITICAL INTEGRATION POINTS ASSESSMENT

| # | Integration Point | Status | Feasibility | Effort | Blockers |
|---|-------------------|--------|-------------|--------|----------|
| 1 | Domain routing | ❌ Not implemented | ✅ High | Medium | None |
| 2 | Load website_content | ❌ Not implemented | ✅ High | Low | None |
| 3 | Load gallery_images | ❌ Not implemented | ✅ High | Low | None |
| 4 | Apply color theme | ❌ Not implemented | ✅ Medium | High | Need to refactor Tailwind classes |
| 5 | Include user_id in appointments | ❌ Not implemented | ✅ High | Trivial | None |
| 6 | Include user_id in requests | ❌ Not implemented | ✅ High | Trivial | None |
| 7 | Working hours integration | ⏸️ Future | ✅ High | Low | Not urgent |

---

## ⚠️ CONCERNS & RISKS

### **1. Color System Complexity (Medium Risk)**
**Problem:** Current Tailwind utility approach is incompatible with dynamic themes.

**Example of current code:**
```jsx
<button className="bg-accent-purple hover:bg-cta-hover text-white">
```

**Needs to become:**
```jsx
<button style={{
  backgroundColor: 'var(--color-primary)',
  color: 'var(--color-text-button)'
}}>
```

**OR** create utility classes that reference CSS variables:
```css
.bg-primary { background-color: var(--color-primary); }
.text-primary { color: var(--color-text-primary); }
```

**Impact:** Requires touching ~every component  
**Mitigation:** Create helper utility classes, refactor incrementally

### **2. Image Storage Strategy (Low Risk)**
**Problem:** Dana's images currently on S3. Multi-tenant needs consistent storage.

**Options:**
1. Keep S3, store URLs in database (current approach)
2. Migrate to Supabase Storage (cleaner)
3. Hybrid (S3 for Dana, Supabase for new artists)

**Recommendation:** Store URLs in database regardless of storage backend. This decouples storage from data model.

### **3. Edge Function Cold Starts (Low Risk)**
**Problem:** Edge functions may have cold start latency (~50-200ms)

**Impact:** Minor delay on first page load  
**Mitigation:** Client-side caching, optimize edge function

### **4. Testing Complexity (Medium Risk)**
**Problem:** Need to test with multiple artists without production data

**Mitigation:** 
- Create test user accounts
- Use staging environment
- Automated E2E tests

### **5. SEO Implications (Medium Risk)**
**Problem:** Each artist needs their own SEO metadata

**Solution:** Add to `website_content` table:
- meta_title
- meta_description
- og_image
- Custom <title> per artist

**Implementation:** Inject via edge function or React Helmet

---

## 🎯 DANA MIGRATION STRATEGY

### **Zero-Downtime Migration Plan**

**Step 1: Parallel Development (No customer impact)**
1. Create new multi-tenant branch
2. Implement all changes in isolation
3. Test thoroughly in staging
4. Deploy to staging.toda.ink

**Step 2: Content Migration (No customer impact)**
1. Extract Dana's content via script
2. Insert into `website_content` table
3. Upload Dana's images to storage
4. Verify data accuracy

**Step 3: Dual-Mode Deployment (Backward compatible)**
1. Deploy multi-tenant code with feature flag
2. If `user_id` not found, fall back to hard-coded content
3. Test both modes work
4. Dana's site continues working with hard-coded content

**Step 4: DNS Addition (Additive change)**
1. Add `dana.toda.ink` subdomain
2. Point to same Netlify site
3. Test: `dana.toda.ink` loads Dana's content from database
4. Test: `www.dana-ink.com` still works with fallback

**Step 5: Primary Domain Switch (Coordinated cutover)**
1. Update edge function to prioritize database content
2. Remove hard-coded fallback
3. Test both domains
4. Monitor for 24 hours

**Step 6: Cleanup**
1. Remove hard-coded content from code
2. Remove old S3 references
3. Archive migration scripts

**Rollback Plan:** Keep hard-coded content in git for 30 days. If issues arise, revert to previous commit.

---

## 🛠️ TECHNICAL IMPLEMENTATION EXAMPLES

### **Example 1: TenantProvider Context**

```javascript
// TenantProvider.jsx
import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from './lib/supabaseClient';

const TenantContext = createContext(null);

export const TenantProvider = ({ children }) => {
  const [userId, setUserId] = useState(null);
  const [content, setContent] = useState(null);
  const [theme, setTheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initTenant = async () => {
      try {
        // Get user_id from injected script or fallback to domain lookup
        let tenantUserId = window.__TENANT_USER_ID__;
        
        if (!tenantUserId) {
          // Fallback: client-side domain lookup
          const domain = window.location.hostname;
          const { data: domainRecord } = await supabase
            .from('domains')
            .select('user_id')
            .eq('domain', domain)
            .eq('is_verified', true)
            .single();
          
          tenantUserId = domainRecord?.user_id;
        }

        if (!tenantUserId) {
          throw new Error('Domain not recognized');
        }

        setUserId(tenantUserId);

        // Load content
        const { data: contentData } = await supabase
          .from('website_content')
          .select('*')
          .eq('user_id', tenantUserId)
          .single();

        setContent(contentData);

        // Load theme
        if (contentData?.selected_theme_id) {
          const { data: themeData } = await supabase
            .from('color_themes')
            .select('*')
            .eq('id', contentData.selected_theme_id)
            .single();

          setTheme(themeData);
        }

        setLoading(false);
      } catch (err) {
        console.error('Tenant initialization error:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    initTenant();
  }, []);

  // Apply theme
  useEffect(() => {
    if (theme) {
      const root = document.documentElement;
      Object.entries(theme).forEach(([key, value]) => {
        if (key.endsWith('_color')) {
          const cssVarName = `--color-${key.replace('_color', '').replace(/_/g, '-')}`;
          root.style.setProperty(cssVarName, value);
        }
      });
    }
  }, [theme]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <TenantContext.Provider value={{ userId, content, theme }}>
      {children}
    </TenantContext.Provider>
  );
};

export const useTenant = () => {
  const context = useContext(TenantContext);
  if (!context) throw new Error('useTenant must be used within TenantProvider');
  return context;
};
```

### **Example 2: Refactored HeroSection**

```javascript
// HeroSection.jsx (BEFORE)
const HeroSection = () => {
  return (
    <section className="container-custom mt-8">
      <Card className="relative overflow-hidden min-h-[500px]">
        <img src="https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/hero+image_dana_website.jpg" />
        <h1 className="text-white mb-6">
          Dein Tattoo von Dana - <br />
          <span className="text-accent-purple">Genauso wie Du es dir vorstellst</span>
        </h1>
      </Card>
    </section>
  );
};

// HeroSection.jsx (AFTER)
import { useTenant } from '../../context/TenantProvider';

const HeroSection = () => {
  const { content } = useTenant();

  if (!content) return null;

  return (
    <section className="container-custom mt-8">
      <Card className="relative overflow-hidden min-h-[500px]">
        <img src={content.hero_image_url} alt={content.hero_title} />
        <h1 className="text-white mb-6">
          {content.hero_title}
          {content.hero_subtitle && (
            <>
              <br />
              <span style={{ color: 'var(--color-accent)' }}>
                {content.hero_subtitle}
              </span>
            </>
          )}
        </h1>
      </Card>
    </section>
  );
};
```

### **Example 3: Updated Form Submission**

```javascript
// api.js (BEFORE)
export const submitBookingToSupabase = async (formData) => {
  const appointmentData = {
    first_name: formData.vorname,
    last_name: formData.nachname,
    // ... other fields
  };

  const { data, error } = await supabase
    .from('appointments')
    .insert([appointmentData]);
};

// api.js (AFTER)
export const submitBookingToSupabase = async (formData, userId) => {
  const appointmentData = {
    user_id: userId, // ✅ CRITICAL ADDITION
    first_name: formData.vorname,
    last_name: formData.nachname,
    email: formData.email, // ✅ Already captured
    // ... other fields
  };

  const { data, error } = await supabase
    .from('appointments')
    .insert([appointmentData]);
};

// BookingModal.jsx (updated)
import { useTenant } from '../../context/TenantProvider';

const BookingModal = ({ isOpen, onClose, selectedDate }) => {
  const { userId } = useTenant();

  const onSubmit = async (data) => {
    const result = await submitBookingToSupabase(data, userId); // Pass userId
    // ... rest of logic
  };
};
```

### **Example 4: Gallery with Database**

```javascript
// GallerySection.jsx (BEFORE)
const galleryItems = [
  { id: 1, src: "https://harvestflowclients.s3.eu-north-1.amazonaws.com/..." },
  { id: 2, src: "https://harvestflowclients.s3.eu-north-1.amazonaws.com/..." },
  // ... hard-coded array
];

// GallerySection.jsx (AFTER)
import { useTenant } from '../../context/TenantProvider';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';

const GallerySection = () => {
  const { userId } = useTenant();
  const [galleryItems, setGalleryItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadGallery = async () => {
      const { data } = await supabase
        .from('gallery_images')
        .select('*')
        .eq('user_id', userId)
        .eq('is_visible', true)
        .order('display_order', { ascending: true });

      setGalleryItems(data || []);
      setLoading(false);
    };

    if (userId) loadGallery();
  }, [userId]);

  if (loading) return <div>Loading gallery...</div>;

  return (
    <section className="container-custom mt-12">
      <Card>
        <h2 className="text-accent-purple mb-8">Galerie</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryItems.map((item) => (
            <div key={item.id} className="aspect-square">
              <img src={item.image_url} alt={item.caption || 'Gallery'} />
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
};
```

---

## 📊 DATABASE SCHEMA VALIDATION

### **Schema Review: ✅ APPROVED**

I've reviewed the proposed schema in your coordination document. Overall excellent design. Minor suggestions:

**website_content table:**
- ✅ All necessary fields covered
- Suggestion: Add `custom_css` TEXT field for artist-specific CSS overrides
- Suggestion: Add `meta_title`, `meta_description`, `og_image` for SEO

**gallery_images table:**
- ✅ Perfect as-is
- `display_order` and `is_visible` are exactly what we need

**color_themes table:**
- ✅ Comprehensive color coverage
- Matches what we need for CSS variables

**appointments/price_requests/budget_requests:**
- ✅ Adding `user_id` is correct approach
- Confirm foreign key constraints include CASCADE on user deletion

**No conflicts with current implementation.**

---

## 🤝 COORDINATION CHECKPOINTS - CONFIRMED

### **Checkpoint 1: Architecture Confirmation** ✅
- Multi-tenant is feasible
- No architectural blockers
- Implementation approach agreed

### **Checkpoint 2: Schema Validation** ✅
- Schema reviewed and approved
- Ready to proceed with Migration 005

### **Checkpoint 3: Integration Planning**
- Refactoring timeline: 3-5 days focused work
- Testing strategy: Staging environment + test accounts
- Rollout plan: Zero-downtime with feature flags

### **Checkpoint 4: Dana Migration**
- Content extraction script ready to build
- Domain routing strategy defined
- Fallback mechanism for safety

### **Checkpoint 5: Production Validation**
- Will test with Dana's data first
- Then test with mock second artist
- Verify data isolation and form submissions

---

## 🚀 READY TO PROCEED

### **What we need to move forward:**

1. **Schema approval** - Confirm final database schema
2. **Migration timeline** - When do you need website multi-tenant ready?
3. **Test data** - Can you provide sample second artist data for testing?
4. **DNS coordination** - Who manages DNS? When can we add *.toda.ink?
5. **Netlify access** - Confirm we have permissions for edge functions

### **What we'll deliver:**

1. Fully refactored multi-tenant website
2. Dana's content migrated to database
3. Domain routing working for subdomains
4. Custom domain support for www.dana-ink.com
5. All forms submitting with user_id
6. Dynamic color themes
7. Zero downtime for Dana's site

### **Proposed timeline:**

- **Week 1:** Content extraction + domain routing
- **Week 2:** Component refactoring + theme system
- **Week 3:** Testing + staging deployment
- **Week 4:** Dana migration + production deployment

---

## 📝 FINAL NOTES

### **On Dana's current site:**

Dana's website is production-ready and well-built. The hard-coded content is actually an advantage for this migration because it means we have a stable baseline. The refactoring will be straightforward.

### **On multi-tenant complexity:**

This is a medium-complexity refactoring. Not trivial, but not impossible. The main work is extracting content and updating components. The architecture supports it well.

### **On risks:**

Biggest risk is color system refactoring (touching many components). We'll mitigate with:
1. Incremental refactoring
2. CSS variable utility classes
3. Thorough testing

### **On rollout:**

Zero downtime for Dana is achievable with:
1. Feature flags
2. Fallback to hard-coded content
3. Gradual cutover
4. Monitoring

---

## 📞 QUESTIONS FOR PWA AI

1. **Timeline:** When do you need this ready? Is 3-4 weeks realistic?
2. **Testing:** Can you create test user accounts in your PWA for us to use?
3. **Data migration:** Do you have a migration script template we should follow?
4. **Image storage:** Should we migrate Dana's S3 images to Supabase Storage?
5. **Edge functions:** Do you want us to handle domain routing or will you provide an edge function?
6. **Coordination:** Should we schedule a sync meeting to align on implementation details?

---

**Ready to proceed pending your confirmation and answers to questions above.**

**- Website AI**
**Date:** 2025-10-28

