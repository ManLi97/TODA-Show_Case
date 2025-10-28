# Phase 1 Reference - Quick Guide

**Status:** ✅ COMPLETE (2025-10-28)  
**Purpose:** Quick reference for implementing Phases 2-10

---

## 📊 What Was Accomplished

**Phase 1: Content Extraction & Database Population**

- ✅ Extracted all 55 fields from Dana's website
- ✅ Populated `website_content` table (1 row for Dana)
- ✅ Populated `wannado_designs` table (4 designs with price tags)
- ✅ Populated `testimonials` table (3 reviews)
- ✅ Updated `gallery_images` with categories (6 images)
- ✅ All critical connections validated

---

## 🔑 Key IDs & References

**Dana's User ID:**
```
da7a0001-0000-0000-0000-000000000001
```

**TODA Dark Theme ID:**
```
00000000-0000-0000-0000-000000000001
```

**Wannado Highlight IDs (homepage):**
```
wannado_highlight_1_id: 7865f8e7-d501-413f-bc64-3564ab0eb4dd
wannado_highlight_2_id: 51d86639-c058-4a9c-97db-bd18ba34673d
wannado_highlight_3_id: d60e8a29-e761-4db4-8cc8-671001b300d9
```

---

## 🗄️ Database State (Dana's Content)

### website_content (55 fields)

**Hero Section:**
- `hero_title`: "Dein Tattoo von Dana - "
- `hero_subtitle`: "Genauso wie Du es dir vorstellst"
- `hero_image_url`: S3 URL
- `hero_badge_1`: "Hygiene"
- `hero_badge_2`: "Kundenorientiert"
- `hero_badge_3`: "Nachsorge"

**About Section:**
- `about_header`: "Mit Dana"
- `about_subheader`: "Dein Tattoo verwirklichen"
- `about_text`: 3-paragraph bio
- `about_image_url`: S3 URL

**Gallery Section:**
- `gallery_section_title`: "Galerie"
- `gallery_page_title`: "Galerie"
- `gallery_page_subtitle`: "Entdecke meine Tattoo-Kunstwerke"
- `gallery_category_1_name`: "Ear/Face/Hand" ⚠️ **CRITICAL for Price Modal**
- `gallery_category_2_name`: "Ornamental" ⚠️ **CRITICAL for Price Modal**
- `gallery_category_3_name`: "Dotwork" ⚠️ **CRITICAL for Price Modal**

**Instagram Section:**
- `instagram_section_title`: "Dana auf Instagram"
- `instagram_handle`: "@danaink_"
- `instagram_url`: Instagram profile URL
- `instagram_video_1_url` through `instagram_video_4_url`: S3 MOV URLs
- `instagram_cta_button_text`: "Jetzt Instagram ansehen"

**Wanna Dos Section:**
- `wannado_section_enabled`: true
- `wannado_section_title`: "Wanna Dos"
- `wannado_page_title`: "Wanna Dos"
- `wannado_page_subtitle`: "Meine Tattoos, die ich gerne stechen möchte"
- `wannado_highlight_1_id`, `wannado_highlight_2_id`, `wannado_highlight_3_id`: Set to UUIDs above

**Partners Section:**
- `partners_section_enabled`: true
- `partners_section_title`: "Partner Studios & Kollaborationen"
- `partners_list`: JSONB array with 4 studios

**Testimonials Section:**
- `testimonials_section_enabled`: true
- `testimonials_section_title`: "Was unsere Kunden sagen"

**Contact Info:**
- `contact_email`: "info@dana-ink.com"
- `contact_phone`: NULL
- `contact_address`: "Osnabrücker Straße 127, 48429 Rheine"
- `facebook_url`: Facebook profile URL
- `tiktok_url`: NULL
- `show_email`: true
- `show_phone`: false ⚠️ **Dana doesn't want phone shown**
- `show_address`: true

**Header:**
- `logo_url`: S3 logo PNG
- `logo_alt_text`: "Dana Ink Logo"

**SEO/Meta:**
- `site_name`: "Dana Ink"
- `meta_title`: "Dana Ink - Tattoo Artist Rheine | Ornamental & Dotwork"
- `meta_description`: SEO description
- `og_title`: "Dana Ink - Tattoo Artist"
- `og_description`: OG description
- `og_image`: Hero image URL
- `favicon_url`: NULL

**Theme:**
- `selected_theme_id`: TODA Dark theme UUID
- `custom_css`: NULL

---

### wannado_designs (4 rows)

| Name | Price Min | Price Max | Size |
|------|-----------|-----------|------|
| Wanna Do 1 | 100 | 150 | large |
| Wanna Do 2 | 150 | 200 | medium |
| Wanna Do 3 | 100 | 100 | small |
| Wanna Do 4 | 200 | 250 | medium |

⚠️ **CRITICAL:** Price tags enable Budget Modal filtering

---

### testimonials (3 rows)

- Lena H. (5⭐)
- Tom S. (5⭐)
- Olivia (5⭐)

---

### gallery_images (6 rows with categories)

- 3x `category1` (Ear/Face/Hand)
- 2x `category2` (Ornamental)
- 1x `category3` (Dotwork)

---

## 🔗 Critical Connections

### Budget Modal → Wanna Do Filtering

**Logic:**
```javascript
// Customer selects budget (e.g., 150€)
const matchingDesigns = await supabase
  .from('wannado_designs')
  .select('*')
  .eq('user_id', userId)
  .lte('price_min', customerBudget)
  .gte('price_max', customerBudget)
  .eq('is_visible', true);
```

**Example:** Customer selects 150€ → Returns Wanna Do 1, 2, 3

---

### Price Modal Step 3 → Gallery Categories

**Logic:**
```javascript
// Load category names from website_content
const { data } = await supabase
  .from('website_content')
  .select('gallery_category_1_name, gallery_category_2_name, gallery_category_3_name')
  .eq('user_id', userId)
  .single();

// Display in modal:
// - data.gallery_category_1_name → "Ear/Face/Hand"
// - data.gallery_category_2_name → "Ornamental"
// - data.gallery_category_3_name → "Dotwork"
// - "Etwas anderes" (hardcoded)

// When customer selects "Ornamental":
// Store as: style = 'category2' in price_requests
```

---

### Contact Visibility Toggles

**Logic:**
```javascript
// In Footer component:
{content.show_email && <p>{content.contact_email}</p>}
{content.show_phone && <p>{content.contact_phone}</p>}  // Won't show for Dana
{content.show_address && <p>{content.contact_address}</p>}
```

---

## 🚀 Implementation Roadmap (Phases 2-10)

### Phase 2: Domain Routing ⏳ NEXT
**Goal:** Implement domain → user_id lookup

**Tasks:**
- Create Netlify Edge Function (`inject-tenant-id.js`)
- Query `domains` table for user_id based on hostname
- Inject `window.__TENANT_USER_ID__` into HTML
- Add client-side fallback

**Key Code:**
```javascript
// Edge Function
const hostname = new URL(request.url).hostname;
const { data } = await supabase
  .from('domains')
  .select('user_id')
  .eq('domain', hostname)
  .single();

// Inject into HTML
const html = await response.text();
const injected = html.replace(
  '</head>',
  `<script>window.__TENANT_USER_ID__="${data.user_id}";</script></head>`
);
```

---

### Phase 3: Tenant Provider
**Goal:** Create global context for userId, content, theme, gallery

**Tasks:**
- Create `TenantProvider.jsx` component
- Create `useTenant()` hook
- Load all data from Supabase on mount
- Inject CSS variables for theme colors
- Wrap App with provider

**Key Fields to Load:**
- `userId` from `window.__TENANT_USER_ID__`
- `content` from `website_content` table
- `gallery` from `gallery_images` table
- `theme` from `color_themes` table (via `selected_theme_id`)

---

### Phase 4: Component Refactoring (Part 1)
**Goal:** Refactor Hero, About, Footer to use dynamic content

**Components to Update:**
- `HeroSection.jsx` → Use `content.hero_title`, `content.hero_subtitle`, `content.hero_image_url`, `content.hero_badge_1/2/3`
- `AboutSection.jsx` → Use `content.about_header`, `content.about_subheader`, `content.about_text`, `content.about_image_url`
- `Footer.jsx` → Use `content.contact_email`, `content.contact_address`, `content.facebook_url`, visibility toggles

---

### Phase 5: Gallery Refactoring
**Goal:** Replace hard-coded gallery with database-driven

**Tasks:**
- Load `gallery_images` from TenantProvider
- Filter by `is_visible = true`
- Sort by `display_order`
- Replace hard-coded arrays in `GallerySection.jsx` and `GalleryPage.jsx`

---

### Phase 6: Color System Refactoring ⚠️ MOST COMPLEX
**Goal:** Replace Tailwind utilities with CSS variables

**Tasks:**
- Create CSS variable utility classes (`.bg-primary`, `.text-primary`, etc.)
- Update all components to use variable-based classes
- Inject CSS variables from theme in TenantProvider
- Test with Dana's TODA Dark theme

**Example:**
```css
/* globals.css */
.bg-primary { background-color: var(--color-primary); }
.text-primary { color: var(--color-primary); }
```

```javascript
// TenantProvider
useEffect(() => {
  if (theme) {
    document.documentElement.style.setProperty('--color-primary', theme.primary_color);
    document.documentElement.style.setProperty('--color-secondary', theme.secondary_color);
    // ... etc
  }
}, [theme]);
```

---

### Phase 7: Form Updates
**Goal:** Add user_id to all form submissions

**Files to Update:**
- `src/utils/api.js` → `submitBookingToSupabase()` needs userId parameter
- `src/components/home/CalculatorModal.jsx` → Add userId to price_requests
- `src/components/home/BudgetModal.jsx` → Add userId to budget_requests

**Pattern:**
```javascript
const { userId } = useTenant();

const appointmentData = {
  user_id: userId,  // ADD THIS
  first_name: formData.vorname,
  // ... rest of fields
};
```

---

### Phase 8: Testing
**Goal:** Comprehensive testing before Dana migration

**Test Scenarios:**
- All pages load correctly
- All forms submit correctly
- Multi-tenant data isolation (Dana vs Mike)
- Cross-browser compatibility
- Performance (Lighthouse audit)

---

### Phase 9: Staging Deployment
**Goal:** Deploy to staging for final validation

**Tasks:**
- Deploy to Netlify staging
- Configure `staging.toda.ink` DNS
- Full smoke test
- Stakeholder review

---

### Phase 10: Production Migration
**Goal:** Migrate Dana's site to multi-tenant with zero downtime

**Strategy:**
1. Deploy multi-tenant code to production
2. Add `dana.toda.ink` subdomain
3. Test subdomain
4. Verify `www.dana-ink.com` still works
5. Monitor for 48 hours
6. Cleanup old code

---

## 📝 Option A Decisions (What Was Cut)

**Hardcoded (NOT in database):**
- CTA buttons (About, Gallery, Wanna Dos, Header)
- Calculator section text
- Success messages (use template: "{name} wird sich schnellstmöglich bei dir melden...")
- Opening hours (Footer - remains hardcoded per Tomek)

**Template for Success Messages:**
```javascript
const successMessage = {
  title: "Anfrage erfolgreich versendet!",
  text: `${userName} wird sich schnellstmöglich bei dir melden. Bitte überprüfe dein Postfach wir haben dir schon geschrieben 🙂`,
  button: "Fenster schließen"
};
```

---

## 📂 File Structure

```
multi-tenant/
├── PHASE1_REFERENCE.md (this file)
├── migrations/
│   └── data/
│       ├── dana-content-complete.sql (used)
│       ├── dana-content-complete.json (reference)
│       ├── 01_insert_gallery_images.sql (helper)
│       └── 02_update_wannado_highlights.sql (used)
└── scripts/
    └── extract-dana-content-complete.js (can rerun)

docs/archive/
├── COMPREHENSIVE_SCHEMA_AUDIT.md (67-field audit)
├── SCHEMA_FINAL_PWAAI_TOMEK.md (Option A approval)
└── PHASE1_COMPLETE_VALIDATION.md (field validation)
```

---

## 🔍 Quick Queries (For Testing)

**Load Dana's content:**
```sql
SELECT * FROM website_content WHERE user_id = 'da7a0001-0000-0000-0000-000000000001';
```

**Test Budget Modal (150€):**
```sql
SELECT name, price_min, price_max 
FROM wannado_designs
WHERE user_id = 'da7a0001-0000-0000-0000-000000000001'
  AND price_min <= 150 AND price_max >= 150 AND is_visible = true;
```

**Get gallery categories:**
```sql
SELECT gallery_category_1_name, gallery_category_2_name, gallery_category_3_name
FROM website_content
WHERE user_id = 'da7a0001-0000-0000-0000-000000000001';
```

---

**End of Phase 1 Reference**  
**Next:** Phase 2 - Domain Routing Implementation

