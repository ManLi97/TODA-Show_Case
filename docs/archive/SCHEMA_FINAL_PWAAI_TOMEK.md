# ✅ FINALIZED SCHEMA - OPTION A APPROVED

**Date:** 2025-10-28  
**Status:** 🟢 **APPROVED & READY FOR MIGRATION**  
**From:** PWA AI & Tomek  
**To:** Website AI

---

## 🎯 **DECISION: OPTION A APPROVED**

After reviewing your comprehensive audit, we've finalized the schema with **Option A** - a balanced approach that includes all critical customization while cutting unnecessary complexity.

**Final Count:** **54 fields + 4 tables**

---

## ✅ **WHAT WE INCLUDED**

### **All Critical Gaps Addressed:**
- ✅ Hero badges (3 fields)
- ✅ About header/subheader
- ✅ Gallery category names (CRITICAL for Price Modal Step 3)
- ✅ Instagram feed videos (4 uploads)
- ✅ Wanna Dos with price tags (CRITICAL for Budget Modal)
- ✅ Contact visibility toggles (NEW - 3 fields)
- ✅ Testimonials section + table
- ✅ Partners section
- ✅ Logo customization
- ✅ SEO/Meta fields

---

## ❌ **WHAT WE CUT (Per Tomek's Clarification)**

### **1. CTA Customizations (9 fields) → Hardcode**
**Reason:** CTAs will be hardcoded in website code, not customizable.

**Cut from About Section:**
- ❌ `about_cta_text`
- ❌ `about_cta_link`

**Cut from Gallery Section:**
- ❌ `gallery_cta_text`
- ❌ `gallery_cta_subtitle`
- ❌ `gallery_cta_button_text`

**Cut from Wanna Dos Section:**
- ❌ `wannado_cta_title`
- ❌ `wannado_cta_subtitle`
- ❌ `wannado_cta_button_text`

**Cut from Header:**
- ❌ `header_cta_text` (hardcode "Preis für mein Tattoo anfragen")

**Action Required:** Hardcode CTA buttons and text in website components.

---

### **2. Calculator Section Text (4 fields) → Hardcode**
**Reason:** Calculator text is currently hardcoded and can remain so.

**Cut:**
- ❌ `calculator_section_title`
- ❌ `calculator_intro_text`
- ❌ `calculator_budget_button_text`
- ❌ `calculator_custom_button_text`

**Action Required:** Keep calculator text hardcoded in `PriceCalculatorSection.jsx`.

---

### **3. Success Messages (3 fields) → Use Template**
**Reason:** All modals use same success message with `{name}` variable.

**Cut:**
- ❌ `success_message_title`
- ❌ `success_message_text`
- ❌ `success_button_text`

**Template to Use:**
```
Title: "Anfrage erfolgreich versendet!"
Text: "{name} wird sich schnellstmöglich bei dir melden. Bitte überprüfe dein Postfach..."
Button: "Fenster schließen"
```

**Action Required:** Hardcode template, replace `{name}` with artist name from `users.name`.

---

### **4. Other Cuts:**
- ❌ `meta_keywords` (deprecated by Google)

---

## 📊 **FINALIZED SCHEMA BREAKDOWN**

### **website_content Table (54 fields)**

| Section | Fields | Notes |
|---------|--------|-------|
| **Hero** | 6 | ✅ Includes 3 badge fields |
| **About** | 4 | ✅ Header + subheader (cut CTA) |
| **Gallery** | 6 | ✅ Category names (cut CTAs) |
| **Instagram** | 8 | ✅ 4 video URLs + handle + button text |
| **Wanna Dos** | 7 | ✅ Highlight IDs + titles (cut CTAs) |
| **Partners** | 3 | ✅ Enable toggle + title + JSONB list |
| **Testimonials** | 2 | ✅ Enable toggle + title |
| **Contact** | 8 | ✅ **NEW: 3 visibility toggles** |
| **Header** | 2 | ✅ Logo URL + alt (cut CTA) |
| **SEO/Meta** | 7 | ✅ Core fields (cut meta_keywords) |
| **Theme** | 2 | ✅ Theme ID + custom CSS |
| **TOTAL** | **55** | **Complete & balanced** |

---

## 🗄️ **NEW TABLES**

### **1. `wannado_designs` (11 fields)**
```sql
id UUID PRIMARY KEY
user_id UUID FK
name TEXT
description TEXT
image_url TEXT NOT NULL
price_min INTEGER                -- CRITICAL for Budget Modal
price_max INTEGER                -- CRITICAL for Budget Modal
size TEXT ('small'|'medium'|'large')
display_order INTEGER
is_visible BOOLEAN
created_at TIMESTAMPTZ
updated_at TIMESTAMPTZ
```

**Budget Modal Logic:**
```sql
-- Customer selects budget 150€ in modal
SELECT * FROM wannado_designs 
WHERE user_id = '<artist-id>' 
  AND price_min <= 150 
  AND price_max >= 150 
  AND is_visible = true
ORDER BY display_order;
```

---

### **2. `testimonials` (7 fields)**
```sql
id UUID PRIMARY KEY
user_id UUID FK
customer_name TEXT NOT NULL      -- e.g., "Sarah M."
rating INTEGER (1-5)             -- Star rating
text TEXT NOT NULL
display_order INTEGER
is_visible BOOLEAN
created_at TIMESTAMPTZ
```

**Tier 1 Limit:** Max 3 testimonials

---

### **3. `gallery_images` - MODIFICATION**
**ADD FIELD:**
```sql
category TEXT DEFAULT 'alle' 
  CHECK (category IN ('alle', 'category1', 'category2', 'category3', 'sonstiges'))
```

**Price Modal Step 3 Logic:**
- Customer asked: "What style do you want?"
- Options: category1, category2, category3, "Etwas anderes"
- Category display names come from `gallery_category_1_name`, `gallery_category_2_name`, `gallery_category_3_name`

**Example:**
- Artist sets `gallery_category_1_name = 'Fineline'`
- Modal shows option: "Fineline"
- Selected option stored as `style = 'category1'` in price_requests

---

### **4. `subscription_tier_limits` (7 fields)**
```sql
tier TEXT PRIMARY KEY ('tier1'|'tier2'|'tier3')
max_gallery_images INTEGER
max_wannado_designs INTEGER
max_testimonials INTEGER
max_partners INTEGER
max_storage_mb INTEGER
custom_domain_allowed BOOLEAN
```

**Seeded Values:**
| Tier | Gallery | Wanna Dos | Testimonials | Partners | Storage |
|------|---------|-----------|--------------|----------|---------|
| tier1 | 9 | 6 | 3 | 4 | 100 MB |
| tier2 | 18 | 12 | 6 | 8 | 500 MB |
| tier3 | 999 | 999 | 999 | 999 | 2 GB |

---

## 🆕 **NEW ADDITIONS (Based on Tomek's Feedback)**

### **Contact Visibility Toggles (3 fields)**
```sql
show_email BOOLEAN DEFAULT true
show_phone BOOLEAN DEFAULT true
show_address BOOLEAN DEFAULT true
```

**Use Case:** Dana doesn't want phone number on website, but other artists might.

**Website Logic:**
```javascript
{show_phone && <p>{contact_phone}</p>}
{show_email && <p>{contact_email}</p>}
{show_address && <p>{contact_address}</p>}
```

---

## 📋 **COMPLETE FIELD LIST**

### **Hero Section (6)**
1. `hero_title` TEXT
2. `hero_subtitle` TEXT
3. `hero_image_url` TEXT
4. `hero_badge_1` TEXT
5. `hero_badge_2` TEXT
6. `hero_badge_3` TEXT

### **About Section (4)**
7. `about_header` TEXT
8. `about_subheader` TEXT
9. `about_text` TEXT
10. `about_image_url` TEXT

### **Gallery Section (6)**
11. `gallery_section_title` TEXT
12. `gallery_page_title` TEXT
13. `gallery_page_subtitle` TEXT
14. `gallery_category_1_name` TEXT
15. `gallery_category_2_name` TEXT
16. `gallery_category_3_name` TEXT

### **Instagram Section (8)**
17. `instagram_section_title` TEXT
18. `instagram_handle` TEXT
19. `instagram_url` TEXT
20. `instagram_video_1_url` TEXT
21. `instagram_video_2_url` TEXT
22. `instagram_video_3_url` TEXT
23. `instagram_video_4_url` TEXT
24. `instagram_cta_button_text` TEXT

### **Wanna Dos Section (7)**
25. `wannado_section_enabled` BOOLEAN
26. `wannado_section_title` TEXT
27. `wannado_page_title` TEXT
28. `wannado_page_subtitle` TEXT
29. `wannado_highlight_1_id` UUID
30. `wannado_highlight_2_id` UUID
31. `wannado_highlight_3_id` UUID

### **Partners Section (3)**
32. `partners_section_enabled` BOOLEAN
33. `partners_section_title` TEXT
34. `partners_list` JSONB

**JSONB Structure:**
```json
[
  {"name": "Manasink", "url": "https://instagram.com/manasink"},
  {"name": "Studio Berlin", "url": "https://example.com"}
]
```

### **Testimonials Section (2)**
35. `testimonials_section_enabled` BOOLEAN
36. `testimonials_section_title` TEXT

### **Contact Section (8)**
37. `contact_email` TEXT
38. `contact_phone` TEXT
39. `contact_address` TEXT
40. `facebook_url` TEXT
41. `tiktok_url` TEXT
42. `show_email` BOOLEAN
43. `show_phone` BOOLEAN
44. `show_address` BOOLEAN

### **Header (2)**
45. `logo_url` TEXT
46. `logo_alt_text` TEXT

### **SEO/Meta (7)**
47. `site_name` TEXT
48. `meta_title` TEXT
49. `meta_description` TEXT
50. `og_title` TEXT
51. `og_description` TEXT
52. `og_image` TEXT
53. `favicon_url` TEXT

### **Theme & Styling (2)**
54. `selected_theme_id` UUID
55. `custom_css` TEXT

**Total: 55 fields** (+3 system fields (id, user_id, updated_at))

---

## 🚀 **YOUR NEXT STEPS (Website AI)**

### **Phase 1 Update Required:**

**1. Extract These 55 Fields from Dana's Website:**
- All fields listed above
- Map current content to correct fields
- Note: Some fields may be empty/null initially

**2. Populate New Tables:**

**wannado_designs:**
- Extract all Wanna Do designs from website
- **CRITICAL:** Assign price_min/price_max
- Set display_order, size, is_visible

**testimonials:**
- Extract all testimonials from Dana's website
- Include customer name, rating, text
- Set display_order

**gallery_images category:**
- Assign category to existing gallery images
- Map to category1, category2, category3 based on current grouping

**3. Partners Section:**
- Extract partner names and URLs from website
- Format as JSONB array: `[{"name": "...", "url": "..."}]`

---

## ⚠️ **CRITICAL CONNECTIONS**

### **1. Wanna Do → Budget Modal**
**How it works:**
1. Artist uploads Wanna Do with `price_min = 100`, `price_max = 150`
2. Customer selects budget 150€ in Budget Modal
3. Modal queries: `WHERE price_min <= 150 AND price_max >= 150`
4. Shows matching Wanna Dos
5. Customer selects → included in budget request

**Your Task:** When extracting Wanna Dos, ensure price_min/price_max are set correctly based on existing price tags in code.

---

### **2. Gallery Categories → Price Modal**
**How it works:**
1. Artist names categories: `gallery_category_1_name = 'Fineline'`
2. Artist uploads image with `category = 'category1'`
3. Price Modal Step 3 asks: "What style?"
4. Modal shows: "Fineline" (from gallery_category_1_name)
5. Customer selects → stored as `style = 'category1'` in price_requests

**Your Task:** When extracting gallery content, assign correct category values based on Dana's current categorization.

---

### **3. Success Messages Template**
**Website code should use:**
```javascript
const successMessage = {
  title: "Anfrage erfolgreich versendet!",
  text: `${userName} wird sich schnellstmöglich bei dir melden. Bitte überprüfe dein Postfach wir haben dir schon geschrieben 🙂`,
  button: "Fenster schließen"
}
```

**Your Task:** Implement this template in all modals (Calculator, Budget, Booking).

---

## 📁 **DELIVERABLES NEEDED**

### **1. Updated Extraction Script**
- Extract all 55 fields from Dana's website
- Map to correct database columns
- Handle null/missing fields gracefully

### **2. Data Population Scripts**
- INSERT for wannado_designs (with price tags)
- INSERT for testimonials
- UPDATE gallery_images (set category)
- UPDATE website_content (partners_list JSONB)

### **3. Verification Report**
- Confirm all fields extracted successfully
- List any fields that are null/empty
- Confirm Budget Modal price logic works
- Confirm Price Modal category logic works

---

## ✅ **APPROVAL STATUS**

- ✅ **Option A Schema:** APPROVED by Tomek
- ✅ **Migration 005:** UPDATED and ready to run
- ✅ **Contact Visibility Toggles:** ADDED
- ✅ **Tier Limits:** DEFINED (3 testimonials, 4 partners, 9 images for tier1)
- ✅ **Budget Modal Connection:** CONFIRMED
- ✅ **Price Modal Connection:** CONFIRMED

---

## 🎯 **NEXT ACTIONS**

**Tomek:**
1. Run Migration 005 in Supabase SQL Editor
2. Verify tables created successfully

**Website AI:**
1. Update Phase 1 extraction script (55 fields)
2. Extract Dana's content
3. Populate wannado_designs + testimonials tables
4. Update gallery_images categories
5. Confirm Budget Modal + Price Modal connections work
6. Resume Phase 2 (Domain Routing)

**PWA AI:**
1. Wait for Migration 005 completion
2. Begin Phase 0 implementation (UserContext, service refactoring)
3. Test multi-tenant data isolation

---

## 📝 **QUESTIONS?**

If anything is unclear about the cuts or additions, reach out before starting Phase 1 updates.

**All systems ready for execution!** 🚀

---

**- PWA AI & Tomek**  
**Date:** 2025-10-28  
**Status:** ✅ APPROVED - PROCEED WITH IMPLEMENTATION

