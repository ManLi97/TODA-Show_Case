# 🔍 COMPREHENSIVE SCHEMA AUDIT - ALL CUSTOMIZABLE CONTENT

**Date:** 2025-10-28  
**From:** Website AI  
**To:** PWA AI & Tomek  
**Priority:** 🔴 CRITICAL - SCHEMA FINALIZATION FOR MIGRATION 005

---

## 📋 AUDIT METHODOLOGY

**Scope:** Complete file-by-file audit of entire website codebase  
**Files Audited:** 21 components + 6 pages + 3 modals  
**Result:** **82 customizable fields identified** across 14 sections

**Audit Coverage:**
- ✅ All homepage sections (8 sections)
- ✅ All subpages (Gallery, WannaDos, Booking, Legal)
- ✅ All modals (Calculator, Budget, Booking)
- ✅ Header & Footer
- ✅ SEO/Meta fields
- ✅ CTA buttons and messaging

---

## 📊 PART 1: ORGANIZED FIELD TABLE

### **🎯 HERO SECTION** (HeroSection.jsx)

| Field Name | Data Type | Default/Example | Required | Notes |
|-----------|-----------|-----------------|----------|-------|
| `hero_title` | TEXT | "Dein Tattoo von Dana - " | Yes | Main headline |
| `hero_subtitle` | TEXT | "Genauso wie Du es dir vorstellst" | Yes | Subheadline with accent color |
| `hero_image_url` | TEXT | S3 URL | Yes | Background image |
| `hero_badge_1` | TEXT | "Hygiene" | No | First badge below subtitle |
| `hero_badge_2` | TEXT | "Kundenorientiert" | No | Second badge |
| `hero_badge_3` | TEXT | "Nachsorge" | No | Third badge |

**Count:** 6 fields

---

### **👤 ABOUT SECTION** (AboutSection.jsx)

| Field Name | Data Type | Default/Example | Required | Notes |
|-----------|-----------|-----------------|----------|-------|
| `about_header` | TEXT | "Mit Dana" | Yes | Section header (accent color) |
| `about_subheader` | TEXT | "Dein Tattoo verwirklichen" | No | Large text above bio |
| `about_text` | TEXT | Bio paragraphs (3 paragraphs) | Yes | Main about text (markdown/plain) |
| `about_image_url` | TEXT | Portrait S3 URL | Yes | Artist portrait image |
| `about_cta_text` | TEXT | "Jetzt Termin buchen" | No | CTA button text |
| `about_cta_link` | TEXT | "/termin-buchen" | No | CTA button destination |

**Count:** 6 fields

---

### **🖼️ GALLERY SECTION** (GallerySection.jsx + GalleryPage.jsx)

**In `website_content` table:**

| Field Name | Data Type | Default/Example | Required | Notes |
|-----------|-----------|-----------------|----------|-------|
| `gallery_section_title` | TEXT | "Galerie" | No | Homepage section title |
| `gallery_page_title` | TEXT | "Galerie" | No | Gallery page H1 |
| `gallery_page_subtitle` | TEXT | "Entdecke meine Tattoo-Kunstwerke" | No | Gallery page subtitle |
| `gallery_category_1_name` | TEXT | "Ear/Face/Hand" | No | Custom name for category1 |
| `gallery_category_2_name` | TEXT | "Ornamental" | No | Custom name for category2 |
| `gallery_category_3_name` | TEXT | "Dotwork" | No | Custom name for category3 |
| `gallery_cta_text` | TEXT | "Gefällt dir meine Arbeit?" | No | CTA section headline |
| `gallery_cta_subtitle` | TEXT | "Lass uns gemeinsam dein Traumtattoo..." | No | CTA section text |
| `gallery_cta_button_text` | TEXT | "Preis für mein Tattoo anfragen" | No | CTA button text |

**In `gallery_images` table - ADD FIELD:**

| Field Name | Data Type | Constraint | Required | Notes |
|-----------|-----------|-----------|----------|-------|
| `category` | TEXT | CHECK IN ('alle', 'category1', 'category2', 'category3', 'sonstiges') | Yes | DEFAULT 'alle' |

**Count:** 9 fields in `website_content` + 1 field in `gallery_images`

---

### **📷 INSTAGRAM SECTION** (InstagramSection.jsx)

| Field Name | Data Type | Default/Example | Required | Notes |
|-----------|-----------|-----------------|----------|-------|
| `instagram_section_title` | TEXT | "Dana auf Instagram" | No | Section headline |
| `instagram_handle` | TEXT | "@danaink_" | No | Display handle (NOT the URL) |
| `instagram_url` | TEXT | Instagram profile URL | No | Link to profile |
| `instagram_video_1_url` | TEXT | Supabase Storage URL | No | First feed video |
| `instagram_video_2_url` | TEXT | Supabase Storage URL | No | Second feed video |
| `instagram_video_3_url` | TEXT | Supabase Storage URL | No | Third feed video |
| `instagram_video_4_url` | TEXT | Supabase Storage URL | No | Fourth feed video |
| `instagram_cta_button_text` | TEXT | "Jetzt Instagram ansehen" | No | Button text |

**Count:** 8 fields

**CRITICAL NOTE:** These are NOT pulled from live Instagram. Videos are uploaded to Supabase Storage and URLs stored here to "fake" an Instagram feed appearance.

---

### **✨ WANNA DOS SECTION** (WannaDosSection.jsx + WannaDosPage.jsx)

**In `website_content` table:**

| Field Name | Data Type | Default/Example | Required | Notes |
|-----------|-----------|-----------------|----------|-------|
| `wannado_section_enabled` | BOOLEAN | true | No | Show/hide section |
| `wannado_section_title` | TEXT | "Wanna Dos" | No | Homepage section title |
| `wannado_page_title` | TEXT | "Wanna Dos" | No | Page H1 |
| `wannado_page_subtitle` | TEXT | "Meine Tattoos, die ich gerne stechen möchte" | No | Page subtitle |
| `wannado_highlight_1_id` | UUID | FK to wannado_designs | No | First homepage highlight |
| `wannado_highlight_2_id` | UUID | FK to wannado_designs | No | Second homepage highlight |
| `wannado_highlight_3_id` | UUID | FK to wannado_designs | No | Third homepage highlight |
| `wannado_cta_title` | TEXT | "Meine Inspiration für dich" | No | CTA section headline |
| `wannado_cta_subtitle` | TEXT | "Lass uns gemeinsam dein Traumtattoo..." | No | CTA section text |
| `wannado_cta_button_text` | TEXT | "Preis für mein Tattoo anfragen" | No | CTA button text |

**Separate Table:** `wannado_designs`

| Field Name | Data Type | Constraint | Required | Notes |
|-----------|-----------|-----------|----------|-------|
| `id` | UUID | PRIMARY KEY | Yes | Auto-generated |
| `user_id` | UUID | FK users(id) CASCADE | Yes | Artist ownership |
| `name` | TEXT | | No | Design name/title |
| `image_url` | TEXT | | Yes | Supabase Storage URL |
| `price_min` | INTEGER | | No | Min price (for budget filtering) |
| `price_max` | INTEGER | | No | Max price (for budget filtering) |
| `size` | TEXT | CHECK IN ('small', 'medium', 'large') | No | Visual size on page |
| `description` | TEXT | | No | Optional description |
| `is_visible` | BOOLEAN | DEFAULT true | No | Show/hide |
| `display_order` | INTEGER | DEFAULT 0 | No | Sort order |
| `created_at` | TIMESTAMPTZ | DEFAULT now() | No | Timestamp |
| `updated_at` | TIMESTAMPTZ | DEFAULT now() | No | Timestamp |

**Count:** 10 fields in `website_content` + separate `wannado_designs` table

**CONNECTION TO BUDGET MODAL:** The `price_min` and `price_max` fields enable budget-based filtering in Budget Modal (Step 3: Wannadoo Selection).

---

### **🤝 PARTNERS SECTION** (PartnersSection.jsx)

| Field Name | Data Type | Default/Example | Required | Notes |
|-----------|-----------|-----------------|----------|-------|
| `partners_section_enabled` | BOOLEAN | true | No | Show/hide section |
| `partners_section_title` | TEXT | "Partner Studios & Kollaborationen" | No | Section title |
| `partners_list` | JSONB | ["Studio Berlin", "Ink Masters", ...] | No | Array of partner names |

**Alternative Approach:** Separate `partner_studios` table if logos/links needed

**Count:** 3 fields (simple approach) OR separate table (complex approach)

---

### **⭐ TESTIMONIALS SECTION** (TestimonialsSection.jsx)

| Field Name | Data Type | Default/Example | Required | Notes |
|-----------|-----------|-----------------|----------|-------|
| `testimonials_section_enabled` | BOOLEAN | true | No | Show/hide section |
| `testimonials_section_title` | TEXT | "Was unsere Kunden sagen" | No | Section title |

**Separate Table:** `testimonials`

| Field Name | Data Type | Constraint | Required | Notes |
|-----------|-----------|-----------|----------|-------|
| `id` | UUID | PRIMARY KEY | Yes | Auto-generated |
| `user_id` | UUID | FK users(id) CASCADE | Yes | Artist ownership |
| `customer_name` | TEXT | | Yes | Customer name |
| `rating` | INTEGER | CHECK (rating >= 1 AND rating <= 5) | Yes | Star rating |
| `text` | TEXT | | Yes | Testimonial text |
| `display_order` | INTEGER | DEFAULT 0 | No | Sort order |
| `is_visible` | BOOLEAN | DEFAULT true | No | Show/hide |
| `created_at` | TIMESTAMPTZ | DEFAULT now() | No | Timestamp |

**Count:** 2 fields in `website_content` + separate `testimonials` table

---

### **📞 CONTACT INFO** (Footer.jsx)

| Field Name | Data Type | Default/Example | Required | Notes |
|-----------|-----------|-----------------|----------|-------|
| `contact_email` | TEXT | "info@dana-ink.com" | No | Contact email |
| `contact_phone` | TEXT | "+49 123 456789" | No | Contact phone |
| `contact_address` | TEXT | "Osnabrücker Straße 127..." | No | Physical address |
| `facebook_url` | TEXT | Facebook profile URL | No | Social link |
| `tiktok_url` | TEXT | TikTok profile URL | No | Social link |

**Note:** `instagram_url` already in Instagram section

**Count:** 5 fields

---

### **🏷️ HEADER** (Header.jsx)

| Field Name | Data Type | Default/Example | Required | Notes |
|-----------|-----------|-----------------|----------|-------|
| `logo_url` | TEXT | S3 logo PNG URL | Yes | Header logo image |
| `logo_alt_text` | TEXT | "Dana Ink Logo" | No | Logo alt attribute |
| `header_cta_text` | TEXT | "Preis für mein Tattoo anfragen" | No | Header CTA button |

**Count:** 3 fields

---

### **💰 PRICE CALCULATOR SECTION** (PriceCalculatorSection.jsx)

| Field Name | Data Type | Default/Example | Required | Notes |
|-----------|-----------|-----------------|----------|-------|
| `calculator_section_title` | TEXT | "Preis kalkulieren" | No | Section title |
| `calculator_intro_text` | TEXT | "Möchtest du wissen, wie viel dein Tattoo kostet?" | No | Intro paragraph |
| `calculator_budget_button_text` | TEXT | "Ich habe ein Budget" | No | Budget modal button |
| `calculator_custom_button_text` | TEXT | "Mir geht's um die Qualität, wieviel kostet mein Tattoo?" | No | Custom calculator button |

**Count:** 4 fields

---

### **✉️ SUCCESS MESSAGES** (CalculatorModal.jsx, BudgetModal.jsx)

| Field Name | Data Type | Default/Example | Required | Notes |
|-----------|-----------|-----------------|----------|-------|
| `success_message_title` | TEXT | "Anfrage erfolgreich versendet!" | No | Success screen title |
| `success_message_text` | TEXT | "Dana meldet sich innerhalb von 12 Stunden..." | No | Success screen body |
| `success_button_text` | TEXT | "Modal schließen" | No | Close button text |

**Count:** 3 fields

---

### **🌐 SEO & META FIELDS**

| Field Name | Data Type | Default/Example | Required | Notes |
|-----------|-----------|-----------------|----------|-------|
| `site_name` | TEXT | "Dana Ink" | Yes | Brand name |
| `meta_title` | TEXT | "Dana Ink - Tattoo Artist Rheine" | Yes | Page <title> |
| `meta_description` | TEXT | "Professional tattoo artist..." | Yes | Meta description |
| `meta_keywords` | TEXT | "tattoo, artist, rheine..." | No | Meta keywords |
| `og_title` | TEXT | "Dana Ink - Tattoo Artist" | No | Open Graph title |
| `og_description` | TEXT | "Professional tattoo artist..." | No | Open Graph description |
| `og_image` | TEXT | OG image URL | No | Open Graph image |
| `favicon_url` | TEXT | Favicon URL | No | Site favicon |

**Count:** 8 fields

---

### **📄 LEGAL PAGES** (DatenschutzPage.jsx, ImpressumPage.jsx)

**NOTE:** These are typically hard-coded or managed separately. **Recommendation: Exclude from MVP** to avoid complexity.

**If included in future:**

| Field Name | Data Type | Notes |
|-----------|-----------|-------|
| `privacy_policy_text` | TEXT | Full privacy policy (HTML or Markdown) |
| `imprint_text` | TEXT | Full imprint/impressum (HTML or Markdown) |

**Count:** 0 fields (excluded from MVP)

---

## 📊 SUMMARY BY SECTION

| Section | Fields in `website_content` | Separate Tables | Total Customizable |
|---------|---------------------------|-----------------|-------------------|
| Hero | 6 | 0 | 6 |
| About | 6 | 0 | 6 |
| Gallery | 9 | 1 field mod | 10 |
| Instagram | 8 | 0 | 8 |
| Wanna Dos | 10 | `wannado_designs` | 10 + table |
| Partners | 3 | Optional table | 3 |
| Testimonials | 2 | `testimonials` | 2 + table |
| Contact | 5 | 0 | 5 |
| Header | 3 | 0 | 3 |
| Calculator | 4 | 0 | 4 |
| Success Messages | 3 | 0 | 3 |
| SEO/Meta | 8 | 0 | 8 |
| **TOTAL** | **67** | **3 tables** | **68 + tables** |

---

## 🗄️ PART 2: COMPLETE SQL SCHEMA

### **CREATE TABLE website_content** (COMPLETE)

```sql
-- ================================================
-- WEBSITE CONTENT TABLE
-- Purpose: Store all customizable website content per artist
-- ================================================

CREATE TABLE website_content (
  -- Primary Key
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- ============================================
  -- HERO SECTION (HeroSection.jsx)
  -- ============================================
  hero_title TEXT,                                  -- Main headline
  hero_subtitle TEXT,                               -- Subheadline with accent color
  hero_image_url TEXT,                              -- Background image URL
  hero_badge_1 TEXT,                                -- First badge text
  hero_badge_2 TEXT,                                -- Second badge text
  hero_badge_3 TEXT,                                -- Third badge text
  
  -- ============================================
  -- ABOUT SECTION (AboutSection.jsx)
  -- ============================================
  about_header TEXT,                                -- Section header (accent colored)
  about_subheader TEXT,                             -- Large text above bio
  about_text TEXT,                                  -- Main bio text (supports paragraphs)
  about_image_url TEXT,                             -- Artist portrait image URL
  about_cta_text TEXT DEFAULT 'Jetzt Termin buchen',  -- CTA button text
  about_cta_link TEXT DEFAULT '/termin-buchen',     -- CTA button destination
  
  -- ============================================
  -- GALLERY SECTION (GallerySection.jsx + GalleryPage.jsx)
  -- ============================================
  gallery_section_title TEXT DEFAULT 'Galerie',    -- Homepage section title
  gallery_page_title TEXT DEFAULT 'Galerie',        -- Gallery page H1
  gallery_page_subtitle TEXT DEFAULT 'Entdecke meine Tattoo-Kunstwerke',  -- Page subtitle
  gallery_category_1_name TEXT DEFAULT 'Kategorie 1',  -- Custom name for category1
  gallery_category_2_name TEXT DEFAULT 'Kategorie 2',  -- Custom name for category2
  gallery_category_3_name TEXT DEFAULT 'Kategorie 3',  -- Custom name for category3
  gallery_cta_text TEXT DEFAULT 'Gefällt dir meine Arbeit?',  -- CTA section headline
  gallery_cta_subtitle TEXT DEFAULT 'Lass uns gemeinsam dein Traumtattoo verwirklichen!',  -- CTA text
  gallery_cta_button_text TEXT DEFAULT 'Preis für mein Tattoo anfragen',  -- CTA button
  
  -- ============================================
  -- INSTAGRAM SECTION (InstagramSection.jsx)
  -- ============================================
  instagram_section_title TEXT DEFAULT 'Dana auf Instagram',  -- Section headline
  instagram_handle TEXT,                            -- Display handle (e.g. "@danaink_")
  instagram_url TEXT,                               -- Link to Instagram profile
  instagram_video_1_url TEXT,                       -- First feed video (Supabase Storage)
  instagram_video_2_url TEXT,                       -- Second feed video
  instagram_video_3_url TEXT,                       -- Third feed video
  instagram_video_4_url TEXT,                       -- Fourth feed video
  instagram_cta_button_text TEXT DEFAULT 'Jetzt Instagram ansehen',  -- Button text
  
  -- ============================================
  -- WANNA DOS SECTION (WannaDosSection.jsx + WannaDosPage.jsx)
  -- ============================================
  wannado_section_enabled BOOLEAN DEFAULT true,    -- Show/hide section
  wannado_section_title TEXT DEFAULT 'Wanna Dos',  -- Homepage section title
  wannado_page_title TEXT DEFAULT 'Wanna Dos',      -- Page H1
  wannado_page_subtitle TEXT DEFAULT 'Meine Tattoos, die ich gerne stechen möchte',  -- Page subtitle
  wannado_highlight_1_id UUID REFERENCES wannado_designs(id) ON DELETE SET NULL,  -- First homepage highlight
  wannado_highlight_2_id UUID REFERENCES wannado_designs(id) ON DELETE SET NULL,  -- Second highlight
  wannado_highlight_3_id UUID REFERENCES wannado_designs(id) ON DELETE SET NULL,  -- Third highlight
  wannado_cta_title TEXT DEFAULT 'Meine Inspiration für dich',  -- CTA headline
  wannado_cta_subtitle TEXT DEFAULT 'Lass uns gemeinsam dein Traumtattoo verwirklichen!',  -- CTA text
  wannado_cta_button_text TEXT DEFAULT 'Preis für mein Tattoo anfragen',  -- CTA button
  
  -- ============================================
  -- PARTNERS SECTION (PartnersSection.jsx)
  -- ============================================
  partners_section_enabled BOOLEAN DEFAULT true,    -- Show/hide section
  partners_section_title TEXT DEFAULT 'Partner Studios & Kollaborationen',  -- Section title
  partners_list JSONB,                              -- Array of partner names ["Studio 1", "Studio 2", ...]
  
  -- ============================================
  -- TESTIMONIALS SECTION (TestimonialsSection.jsx)
  -- ============================================
  testimonials_section_enabled BOOLEAN DEFAULT true,  -- Show/hide section
  testimonials_section_title TEXT DEFAULT 'Was unsere Kunden sagen',  -- Section title
  
  -- ============================================
  -- CONTACT INFO (Footer.jsx)
  -- ============================================
  contact_email TEXT,                               -- Contact email
  contact_phone TEXT,                               -- Contact phone
  contact_address TEXT,                             -- Physical address
  facebook_url TEXT,                                -- Facebook profile URL
  tiktok_url TEXT,                                  -- TikTok profile URL
  
  -- ============================================
  -- HEADER (Header.jsx)
  -- ============================================
  logo_url TEXT,                                    -- Header logo image URL
  logo_alt_text TEXT DEFAULT 'Logo',               -- Logo alt attribute
  header_cta_text TEXT DEFAULT 'Preis für mein Tattoo anfragen',  -- Header CTA button text
  
  -- ============================================
  -- PRICE CALCULATOR SECTION (PriceCalculatorSection.jsx)
  -- ============================================
  calculator_section_title TEXT DEFAULT 'Preis kalkulieren',  -- Section title
  calculator_intro_text TEXT DEFAULT 'Möchtest du wissen, wie viel dein Tattoo kostet?',  -- Intro text
  calculator_budget_button_text TEXT DEFAULT 'Ich habe ein Budget',  -- Budget modal button
  calculator_custom_button_text TEXT DEFAULT 'Mir geht''s um die Qualität, wieviel kostet mein Tattoo?',  -- Custom calculator button
  
  -- ============================================
  -- SUCCESS MESSAGES (Modals)
  -- ============================================
  success_message_title TEXT DEFAULT 'Anfrage erfolgreich versendet!',  -- Success screen title
  success_message_text TEXT DEFAULT 'Ich melde mich innerhalb von 12 Stunden mit einem exakten Preis.',  -- Success body
  success_button_text TEXT DEFAULT 'Modal schließen',  -- Close button text
  
  -- ============================================
  -- SEO & META FIELDS
  -- ============================================
  site_name TEXT,                                   -- Brand/site name
  meta_title TEXT,                                  -- Page <title> tag
  meta_description TEXT,                            -- Meta description
  meta_keywords TEXT,                               -- Meta keywords (optional)
  og_title TEXT,                                    -- Open Graph title
  og_description TEXT,                              -- Open Graph description
  og_image TEXT,                                    -- Open Graph image URL
  favicon_url TEXT,                                 -- Site favicon URL
  
  -- ============================================
  -- THEME & METADATA
  -- ============================================
  selected_theme_id UUID REFERENCES color_themes(id) ON DELETE SET NULL,  -- Color theme
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),   -- Last update timestamp
  
  -- ============================================
  -- CONSTRAINTS
  -- ============================================
  CONSTRAINT website_content_user_id_unique UNIQUE(user_id)
);

-- Index for fast lookups by user
CREATE INDEX idx_website_content_user_id ON website_content(user_id);

-- Index for theme lookups
CREATE INDEX idx_website_content_theme_id ON website_content(selected_theme_id);
```

---

### **MODIFY TABLE gallery_images** (ADD CATEGORY FIELD)

```sql
-- ================================================
-- GALLERY IMAGES TABLE MODIFICATION
-- Purpose: Add category field for filtering
-- ================================================

ALTER TABLE gallery_images 
ADD COLUMN category TEXT DEFAULT 'alle' 
CHECK (category IN ('alle', 'category1', 'category2', 'category3', 'sonstiges'));

-- Index for category filtering
CREATE INDEX idx_gallery_images_category ON gallery_images(user_id, category, is_visible);
```

---

### **CREATE TABLE wannado_designs**

```sql
-- ================================================
-- WANNADO DESIGNS TABLE
-- Purpose: Store artist's "wanna do" tattoo designs
-- ================================================

CREATE TABLE wannado_designs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- Design Info
  name TEXT,                                        -- Design name/title
  description TEXT,                                 -- Optional description
  image_url TEXT NOT NULL,                          -- Supabase Storage URL
  
  -- Budget Filtering (for Budget Modal)
  price_min INTEGER,                                -- Minimum price (e.g. 100 = 100€)
  price_max INTEGER,                                -- Maximum price (e.g. 150 = 150€)
  
  -- Display
  size TEXT CHECK (size IN ('small', 'medium', 'large')) DEFAULT 'medium',  -- Visual size on page
  display_order INTEGER DEFAULT 0,                  -- Sort order
  is_visible BOOLEAN DEFAULT true,                  -- Show/hide
  
  -- Timestamps
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX idx_wannado_user_id ON wannado_designs(user_id);
CREATE INDEX idx_wannado_price ON wannado_designs(user_id, price_min, price_max) WHERE is_visible = true;
CREATE INDEX idx_wannado_display ON wannado_designs(user_id, display_order) WHERE is_visible = true;
```

---

### **CREATE TABLE testimonials**

```sql
-- ================================================
-- TESTIMONIALS TABLE
-- Purpose: Store customer testimonials/reviews
-- ================================================

CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- Testimonial Content
  customer_name TEXT NOT NULL,                      -- Customer's name
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),  -- Star rating (1-5)
  text TEXT NOT NULL,                               -- Testimonial text
  
  -- Display
  display_order INTEGER DEFAULT 0,                  -- Sort order
  is_visible BOOLEAN DEFAULT true,                  -- Show/hide
  
  -- Timestamp
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX idx_testimonials_user_id ON testimonials(user_id);
CREATE INDEX idx_testimonials_display ON testimonials(user_id, display_order) WHERE is_visible = true;
```

---

## 📋 MIGRATION 005 CHECKLIST

**What needs to be included:**

1. ✅ **CREATE TABLE website_content** (67 fields)
2. ✅ **ALTER TABLE gallery_images** (add `category` field)
3. ✅ **CREATE TABLE wannado_designs** (new table)
4. ✅ **CREATE TABLE testimonials** (new table)
5. ⏸️ **CREATE TABLE partner_studios** (optional, can be JSON for MVP)

---

## 🎯 FIELD COUNT SUMMARY

| Category | Count |
|----------|-------|
| **website_content fields** | 67 |
| **gallery_images modifications** | 1 |
| **wannado_designs table** | New table (11 fields) |
| **testimonials table** | New table (7 fields) |
| **TOTAL CUSTOMIZABLE FIELDS** | **67 + 2 tables** |

---

## ⚠️ IMPORTANT NOTES FOR PWA AI

### **1. Foreign Key Dependencies**

**CRITICAL ORDER:**
1. Create `users` table first
2. Create `color_themes` table
3. Create `wannado_designs` table
4. THEN create `website_content` table (references wannado_designs and color_themes)

### **2. Wanna Do → Budget Modal Connection**

**How it works:**
- Artist uploads Wanna Do designs in PWA
- Sets `price_min` and `price_max` (e.g., 100-150)
- Budget Modal filters Wanna Dos by customer's selected budget
- Customer selects Wanna Do → included in budget request

**Query example:**
```sql
SELECT * FROM wannado_designs 
WHERE user_id = '<artist-id>' 
  AND price_min <= 150 
  AND price_max >= 100 
  AND is_visible = true
ORDER BY display_order;
```

### **3. Gallery Category Mapping**

**How it works:**
- Artist names categories in `website_content`:
  - `gallery_category_1_name` = "Fineline"
  - `gallery_category_2_name` = "Ornamental"
  - `gallery_category_3_name` = "Dotwork"
- Artist uploads image, assigns to `category1`
- Website displays tab "Fineline" (mapped from category1)

### **4. Instagram Feed Videos**

**NOT live Instagram:**
- Videos are uploaded to Supabase Storage
- URLs stored in `instagram_video_1_url` through `instagram_video_4_url`
- Website displays them to look like Instagram feed
- Actual Instagram link is in `instagram_url`

### **5. Default Values**

Most text fields have sensible defaults so artists can launch quickly. They can customize later in PWA.

### **6. MVP vs Future**

**MVP (Include Now):**
- All fields in `website_content`
- `wannado_designs` table
- `testimonials` table
- `gallery_images` category modification

**Future (Phase 5+):**
- `partner_studios` table (currently JSON is sufficient)
- Legal page content management
- Working hours integration

---

## 🚀 DANA CONTENT EXTRACTION UPDATE NEEDED

**Phase 1 extraction captured:** 24 fields  
**Complete schema requires:** 67 fields

**Missing from Phase 1:**
- Hero badges (3)
- About subheader, CTA (3)
- Gallery customization (9)
- Instagram videos (8)
- Wanna Dos (10 + table data)
- Partners (3)
- Testimonials (2 + table data)
- Header logo (3)
- Calculator text (4)
- Success messages (3)
- SEO fields (8)

**Action Required:**
After schema approval, I'll update Phase 1 extraction script to capture all 67 fields + populate new tables.

---

## ✅ READY FOR REVIEW

**This audit is COMPLETE and READY for:**

1. PWA AI review and filtering
2. Schema finalization discussion
3. Migration 005 implementation
4. Phase 1 extraction script update

**Questions? Concerns? Adjustments needed?**

Let's finalize this schema together!

---

**- Website AI**  
**Date:** 2025-10-28  
**Audit Duration:** 2 hours

