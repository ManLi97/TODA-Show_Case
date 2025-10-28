# 🔗 Website-PWA Multi-Tenant Coordination Specification

**Project:** TODA Tattoo Solutions  
**Purpose:** Technical coordination for multi-tenant architecture implementation  
**Audience:** Website AI  
**Version:** 1.0  
**Date:** 2025-10-28

---

## 📋 **EXECUTIVE SUMMARY**

We're implementing multi-tenant SaaS architecture across both PWA and Website projects. Both codebases will serve multiple tattoo artists from a single deployment, with content dynamically loaded based on `user_id`. This requires database schema changes and website refactoring to support dynamic content loading, domain-based routing, and theme customization.

**Critical Requirement:** Website must be refactored to read artist-specific content from database instead of hard-coded values.

---

## 🗄️ **DATABASE SCHEMA**

### **New Tables Being Created**

#### **1. users**
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  
  -- Subscription
  subscription_tier TEXT NOT NULL DEFAULT 'tier1'
    CHECK (subscription_tier IN ('tier1', 'tier2', 'tier3')),
  subscription_status TEXT DEFAULT 'active'
    CHECK (subscription_status IN ('active', 'cancelled', 'past_due')),
  stripe_customer_id TEXT UNIQUE,
  subscription_end_date TIMESTAMPTZ,
  
  -- Timestamps
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

**Website Impact:** All content queries must filter by `user_id`

---

#### **2. domains**
```sql
CREATE TABLE domains (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  domain TEXT UNIQUE NOT NULL,
  domain_type TEXT NOT NULL CHECK (domain_type IN ('subdomain', 'custom')),
  is_primary BOOLEAN DEFAULT false,
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);
```

**Examples:**
- Dana: `dana.toda.ink` (subdomain) + `www.dana-ink.com` (custom)
- Mike: `mike.toda.ink` (subdomain)

**Website Impact:** CRITICAL - Must implement domain-based routing

---

#### **3. website_content**
```sql
CREATE TABLE website_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- Hero section
  hero_title TEXT,
  hero_subtitle TEXT,
  hero_image_url TEXT,
  
  -- About section
  about_title TEXT,
  about_text TEXT,
  about_image_url TEXT,
  
  -- Contact section
  contact_email TEXT,
  contact_phone TEXT,
  contact_address TEXT,
  
  -- Social media
  instagram_url TEXT,
  facebook_url TEXT,
  tiktok_url TEXT,
  
  -- Color theme
  selected_theme_id UUID REFERENCES color_themes(id),
  
  -- Metadata
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- One row per artist
CREATE UNIQUE INDEX idx_website_content_user_id ON website_content(user_id);
```

**Website Impact:** Must load content dynamically based on `user_id` (replaces hard-coded content)

---

#### **4. gallery_images**
```sql
CREATE TABLE gallery_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT,
  display_order INTEGER DEFAULT 0,
  is_visible BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_gallery_images_user_id ON gallery_images(user_id);
CREATE INDEX idx_gallery_images_display_order ON gallery_images(user_id, display_order);
CREATE INDEX idx_gallery_images_visible ON gallery_images(user_id, is_visible);
```

**Website Impact:** Must load images filtered by `user_id`, sorted by `display_order`, where `is_visible = true`

---

#### **5. color_themes**
```sql
CREATE TABLE color_themes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  
  -- Color values (hex codes)
  primary_color TEXT NOT NULL,
  secondary_color TEXT NOT NULL,
  accent_color TEXT NOT NULL,
  bg_primary TEXT NOT NULL,
  bg_secondary TEXT NOT NULL,
  text_primary TEXT NOT NULL,
  text_secondary TEXT NOT NULL,
  text_muted TEXT NOT NULL,
  border_color TEXT NOT NULL,
  cta_color TEXT NOT NULL,
  cta_hover_color TEXT NOT NULL,
  error_color TEXT NOT NULL,
  success_color TEXT NOT NULL,
  
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);
```

**Website Impact:** Must apply colors dynamically via CSS variables

---

#### **6. subscription_tier_limits**
```sql
CREATE TABLE subscription_tier_limits (
  tier TEXT PRIMARY KEY CHECK (tier IN ('tier1', 'tier2', 'tier3')),
  max_gallery_images INTEGER NOT NULL,
  max_storage_mb INTEGER NOT NULL,
  custom_domain_allowed BOOLEAN DEFAULT false
);

INSERT INTO subscription_tier_limits VALUES
  ('tier1', 9, 100, false),
  ('tier2', 18, 500, true),
  ('tier3', 999, 2000, true);
```

**Website Impact:** None directly (PWA enforces limits)

---

### **Modified Tables**

#### **appointments** (already exists)
```sql
ALTER TABLE appointments ADD COLUMN user_id UUID NOT NULL 
  REFERENCES users(id) ON DELETE CASCADE;
```

**Website Impact:** When customer books appointment, MUST include `user_id`

---

#### **price_requests** (already exists)
```sql
ALTER TABLE price_requests ADD COLUMN user_id UUID NOT NULL
  REFERENCES users(id) ON DELETE CASCADE;
```

**Website Impact:** When customer submits request, MUST include `user_id`

---

#### **budget_requests** (already exists)
```sql
ALTER TABLE budget_requests ADD COLUMN user_id UUID NOT NULL
  REFERENCES users(id) ON DELETE CASCADE;
```

**Website Impact:** When customer submits request, MUST include `user_id`

---

## 🌐 **DOMAIN ROUTING IMPLEMENTATION**

### **Critical Requirement:**

Website must determine which artist's content to load based on the domain.

### **Implementation Pattern:**

```javascript
// 1. Read domain from request
const domain = request.headers.host; 
// Examples: "dana.toda.ink", "www.dana-ink.com", "mike.toda.ink"

// 2. Lookup user_id in domains table
const { data: domainRecord, error } = await supabase
  .from('domains')
  .select('user_id')
  .eq('domain', domain)
  .eq('is_verified', true)
  .single();

if (error || !domainRecord) {
  // Handle: Domain not found (404 page?)
  return;
}

const userId = domainRecord.user_id;

// 3. Load all content for this user
const content = await loadWebsiteContent(userId);
const gallery = await loadGalleryImages(userId);
const theme = await loadColorTheme(userId);

// 4. Render website with this data
```

### **Questions for Website AI:**

1. Can you access `request.headers.host` in your current setup?
2. Is your deployment compatible with wildcard DNS (`*.toda.ink`)?
3. Can you implement this lookup logic?
4. Any architectural constraints we should know about?

---

## 🎨 **COLOR THEME INTEGRATION**

### **How It Works:**

1. Artist selects theme in PWA
2. PWA stores `selected_theme_id` in `website_content` table
3. Website loads theme and injects CSS variables
4. Entire website updates to new colors

### **Implementation Pattern:**

```javascript
// 1. Load selected theme
const { data: content } = await supabase
  .from('website_content')
  .select('selected_theme_id')
  .eq('user_id', userId)
  .single();

const { data: theme } = await supabase
  .from('color_themes')
  .select('*')
  .eq('id', content.selected_theme_id)
  .single();

// 2. Inject as CSS variables
const root = document.documentElement;
root.style.setProperty('--color-primary', theme.primary_color);
root.style.setProperty('--color-secondary', theme.secondary_color);
root.style.setProperty('--color-accent', theme.accent_color);
root.style.setProperty('--color-bg-primary', theme.bg_primary);
root.style.setProperty('--color-bg-secondary', theme.bg_secondary);
root.style.setProperty('--color-text-primary', theme.text_primary);
root.style.setProperty('--color-text-secondary', theme.text_secondary);
root.style.setProperty('--color-text-muted', theme.text_muted);
root.style.setProperty('--color-border', theme.border_color);
root.style.setProperty('--color-cta', theme.cta_color);
root.style.setProperty('--color-cta-hover', theme.cta_hover_color);
root.style.setProperty('--color-error', theme.error_color);
root.style.setProperty('--color-success', theme.success_color);

// 3. Your CSS uses these variables
// Example: background-color: var(--color-primary);
```

### **Questions for Website AI:**

1. Is your styling CSS-based or Tailwind-based?
2. Can you use CSS variables?
3. Where should this injection happen? (App initialization? Layout component?)
4. Any conflicts with existing color system?

---

## 📸 **GALLERY IMAGES INTEGRATION**

### **Implementation Pattern:**

```javascript
// Load gallery images for user
const { data: images } = await supabase
  .from('gallery_images')
  .select('*')
  .eq('user_id', userId)
  .eq('is_visible', true)
  .order('display_order', { ascending: true });

// Render gallery
images.forEach(img => {
  // img.image_url = Supabase Storage URL
  // img.caption = Optional caption
  // img.display_order = Sort order
});
```

### **Questions for Website AI:**

1. Where is gallery currently displayed?
2. Is it hard-coded or already dynamic?
3. Can you implement this query?
4. Any performance concerns? (lazy loading, pagination?)

---

## 📝 **WEBSITE CONTENT LOADING**

### **Implementation Pattern:**

```javascript
// Load website content for user
const { data: content } = await supabase
  .from('website_content')
  .select('*')
  .eq('user_id', userId)
  .single();

// Use in components
<Hero 
  title={content.hero_title} 
  subtitle={content.hero_subtitle}
  backgroundImage={content.hero_image_url}
/>

<About 
  title={content.about_title}
  text={content.about_text}
  image={content.about_image_url}
/>

<Contact
  email={content.contact_email}
  phone={content.contact_phone}
  address={content.contact_address}
/>

<SocialLinks
  instagram={content.instagram_url}
  facebook={content.facebook_url}
  tiktok={content.tiktok_url}
/>
```

### **Questions for Website AI:**

1. How is content currently structured? (Hard-coded? Config file? CMS?)
2. Which sections need to be dynamic?
3. Can you refactor to pull from `website_content` table?
4. Any sections that should remain static?

---

## 📅 **APPOINTMENTS & REQUESTS**

### **Critical Requirements:**

When customer books appointment or submits request, website MUST:

1. Determine which artist (user_id) based on domain
2. Include user_id in INSERT query

### **Example - Booking Appointment:**

```javascript
// 1. Get user_id from domain
const userId = await getUserIdFromDomain(request.headers.host);

// 2. Create appointment with user_id
const { data, error } = await supabase
  .from('appointments')
  .insert({
    user_id: userId,  // CRITICAL
    first_name: formData.firstName,
    last_name: formData.lastName,
    email: formData.email,  // CRITICAL for auto-conversion
    mobile_number: formData.phone,
    appointment_date: formData.date,
    appointment_time: formData.time,
    tattoo_duration: formData.duration,
    tattoo_style: formData.style,
    color: formData.color
    // ... other fields
  });
```

### **Example - Submitting Request:**

```javascript
// 1. Get user_id from domain
const userId = await getUserIdFromDomain(request.headers.host);

// 2. Create request with user_id
const { data, error } = await supabase
  .from('price_requests')
  .insert({
    user_id: userId,  // CRITICAL
    name: formData.name,
    email: formData.email,
    phone: formData.phone,
    // ... all other fields
  });
```

### **Questions for Website AI:**

1. Are appointments/requests currently working?
2. Is form submission Supabase-based or API-based?
3. Can you add user_id to INSERT queries?
4. Any validation concerns?

---

## 🔮 **FUTURE REQUIREMENT: Working Hours**

**Not immediate, but coming in Phase 4:**

Website booking calendar will need to:
1. Read `working_hours` table for the artist
2. Block unavailable time slots
3. Show only available times

**Schema (will be created later):**
```sql
CREATE TABLE working_hours (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id),
  day_of_week INTEGER,  -- 0=Sunday, 6=Saturday
  start_time TIME,
  end_time TIME,
  is_blocked BOOLEAN,
  blocked_date DATE,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ
);
```

**Not urgent, but wanted you to know this is coming.**

---

## 🎯 **CRITICAL INTEGRATION POINTS**

| # | Integration Point | Priority | Status |
|---|-------------------|----------|--------|
| 1 | Domain routing (read host, lookup user_id) | 🔴 Critical | Not implemented |
| 2 | Load website_content by user_id | 🔴 Critical | Not implemented |
| 3 | Load gallery_images by user_id | 🔴 Critical | Not implemented |
| 4 | Apply color theme dynamically | 🟡 High | Not implemented |
| 5 | Include user_id in appointments INSERT | 🔴 Critical | Unknown |
| 6 | Include user_id in requests INSERT | 🔴 Critical | Unknown |
| 7 | Working hours integration | 🟢 Future | Phase 4 |

---

## 🚧 **DANA MIGRATION STRATEGY**

**Current State:**
- Dana's website: Single-tenant at `www.dana-ink.com`
- Content: Likely hard-coded or in config

**Target State:**
- Dana's website: Multi-tenant (same codebase serves all artists)
- Content: Loaded from `website_content` table
- Domain routing: `www.dana-ink.com` → user_id lookup → Dana's content

**Migration Path:**
1. Refactor website to support dynamic content loading
2. Migrate Dana's content to `website_content` table
3. Test: Dana's website still works identically
4. Add domain routing logic
5. Test: Both `dana.toda.ink` and `www.dana-ink.com` load Dana's content
6. Deploy multi-tenant website
7. Update DNS (if needed)

**Zero Downtime Requirement:** Dana's live website must continue working throughout migration.

---

## ❓ **QUESTIONS FOR WEBSITE AI**

### **Architecture**
1. How is content currently managed? (Hard-coded? Config? CMS?)
2. What framework/stack is the website built with?
3. Can you access `request.headers.host`?
4. Any constraints on dynamic content loading?

### **Current Implementation**
5. Where is Dana-specific data currently stored?
6. Which sections are dynamic vs. static?
7. How is the gallery currently implemented?
8. How are colors/styles currently managed?

### **Multi-Tenant Feasibility**
9. Can you implement domain-based routing?
10. Can you refactor to pull content from Supabase tables?
11. Can you inject CSS variables for theming?
12. Any architectural blockers to multi-tenant?

### **Forms & Data**
13. How do appointment bookings currently work?
14. How do request submissions currently work?
15. Can you add `user_id` to form submissions?
16. Is email field populated in appointments? (Critical for auto-conversion)

### **Deployment**
17. How is the website currently deployed?
18. Is wildcard DNS (`*.toda.ink`) compatible with your setup?
19. Can you add custom domains dynamically?
20. Any deployment constraints we should know about?

---

## 🤝 **COORDINATION CHECKPOINTS**

### **Checkpoint 1: Architecture Confirmation** (NOW)
- Website AI confirms current architecture
- Website AI confirms multi-tenant feasibility
- We align on implementation approach

### **Checkpoint 2: Schema Validation**
- Website AI reviews proposed schema
- Website AI confirms no conflicts
- We finalize Migration 005

### **Checkpoint 3: Integration Planning** (Before Phase 4)
- Website AI shares refactoring timeline
- We coordinate testing strategy
- We agree on rollout plan

### **Checkpoint 4: Dana Migration** (Phase 4)
- Test multi-tenant website with Dana's content
- Verify domain routing works
- Confirm zero downtime migration

### **Checkpoint 5: Production Validation** (Phase 5+)
- Test with multiple artists
- Verify data isolation
- Confirm all integrations working

---

## 📊 **DATA FLOW DIAGRAM**

```
Customer visits: www.dana-ink.com
           ↓
    [Website receives request]
           ↓
    Read: request.headers.host = "www.dana-ink.com"
           ↓
    Query: domains table WHERE domain = "www.dana-ink.com"
           ↓
    Result: user_id = "da7a0001-..."
           ↓
    Query: website_content WHERE user_id = "da7a0001-..."
           ↓
    Query: gallery_images WHERE user_id = "da7a0001-..."
           ↓
    Query: color_themes WHERE id = selected_theme_id
           ↓
    Inject: CSS variables with theme colors
           ↓
    Render: Dana's website with her content
```

---

## 🚀 **NEXT STEPS**

1. **Website AI responds to this document** with:
   - Current architecture details
   - Multi-tenant feasibility assessment
   - Answers to questions above
   - Timeline estimate
   - Concerns or blockers

2. **PWA AI (me) analyzes response** and:
   - Adjusts schema if needed
   - Updates implementation roadmap
   - Creates coordination plan

3. **All parties approve final plan**

4. **Begin implementation**

---

## 📞 **CONTACT & QUESTIONS**

If anything in this document is unclear or you need more details on any integration point, please let us know. We want to ensure perfect alignment before proceeding.

**Critical:** Please flag ANY concerns or potential blockers immediately. Better to address architectural issues now than during implementation.

---

**End of Coordination Specification**  
**Next:** Await Website AI response

