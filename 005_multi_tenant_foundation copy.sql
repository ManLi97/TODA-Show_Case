-- Migration 005: Multi-Tenant Foundation
-- Created: 2025-10-28
-- Description: Establishes multi-tenant architecture foundation
--              - Creates users, domains, website_content, gallery_images tables
--              - Adds user_id to all existing tables (appointments, requests)
--              - Adds tracking columns for Phase 2 features (viewed, hidden_from_app)
--              - Updates RLS policies for multi-tenant (still permissive for testing)

-- ==============================================================================
-- STEP 1: Create users table (core multi-tenant table)
-- ==============================================================================

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  subdomain TEXT UNIQUE,  -- e.g., "dana" for dana.toda.app
  custom_domain TEXT UNIQUE,  -- e.g., "danatattoo.com" (optional)
  phone TEXT,
  
  -- Subscription fields (for future Phase 5+)
  subscription_tier TEXT DEFAULT 'tier1' CHECK (subscription_tier IN ('tier1', 'tier2', 'tier3')),
  subscription_status TEXT DEFAULT 'active' CHECK (subscription_status IN ('active', 'trial', 'cancelled', 'expired')),
  subscription_end_date DATE,
  stripe_customer_id TEXT,
  
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Index for lookups
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_subdomain ON users(subdomain);
CREATE INDEX idx_users_custom_domain ON users(custom_domain);

-- Trigger for updated_at
CREATE TRIGGER update_users_updated_at 
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- RLS (permissive for testing, lock down in Phase 5)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow all operations for testing" 
  ON users FOR ALL 
  USING (true) 
  WITH CHECK (true);

-- Realtime
ALTER PUBLICATION supabase_realtime ADD TABLE users;

COMMENT ON TABLE users IS 
  'Core user/artist table for multi-tenant SaaS. Each artist has unique subdomain and customizable website.';

-- ==============================================================================
-- STEP 2: Create domains table (for subdomain/custom domain routing)
-- ==============================================================================

CREATE TABLE domains (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  domain TEXT UNIQUE NOT NULL,  -- "dana.toda.app" or "danatattoo.com"
  is_primary BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Index for fast domain lookups
CREATE INDEX idx_domains_domain ON domains(domain);
CREATE INDEX idx_domains_user_id ON domains(user_id);

-- RLS
ALTER TABLE domains ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow all operations for testing" 
  ON domains FOR ALL 
  USING (true) 
  WITH CHECK (true);

COMMENT ON TABLE domains IS 
  'Maps domains/subdomains to users for website routing. Website looks up user_id by domain to load correct content.';

-- ==============================================================================
-- STEP 3: Create website_content table (for "Meine Website" feature)
-- ==============================================================================
-- This schema includes 54 customizable fields (Option A - Core Complete)
-- Cuts: CTA customizations, Calculator text, Success messages (hardcoded)

CREATE TABLE website_content (
  -- Primary Key
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- ============================================
  -- HERO SECTION (6 fields)
  -- ============================================
  hero_title TEXT,
  hero_subtitle TEXT,
  hero_image_url TEXT,                          -- Supabase Storage URL
  hero_badge_1 TEXT,                            -- e.g., "Hygiene"
  hero_badge_2 TEXT,                            -- e.g., "Kundenorientiert"
  hero_badge_3 TEXT,                            -- e.g., "Nachsorge"
  
  -- ============================================
  -- ABOUT SECTION (4 fields)
  -- ============================================
  about_header TEXT,                            -- e.g., "Mit Dana"
  about_subheader TEXT,                         -- e.g., "Dein Tattoo verwirklichen"
  about_text TEXT,                              -- Main bio (supports paragraphs)
  about_image_url TEXT,                         -- Portrait image
  
  -- ============================================
  -- GALLERY SECTION (6 fields)
  -- ============================================
  gallery_section_title TEXT DEFAULT 'Galerie',
  gallery_page_title TEXT DEFAULT 'Galerie',
  gallery_page_subtitle TEXT,
  gallery_category_1_name TEXT DEFAULT 'Kategorie 1',  -- Custom category name
  gallery_category_2_name TEXT DEFAULT 'Kategorie 2',
  gallery_category_3_name TEXT DEFAULT 'Kategorie 3',
  
  -- ============================================
  -- INSTAGRAM SECTION (8 fields)
  -- ============================================
  instagram_section_title TEXT DEFAULT 'Dana auf Instagram',
  instagram_handle TEXT,                        -- e.g., "@danaink_"
  instagram_url TEXT,                           -- Profile link
  instagram_video_1_url TEXT,                   -- Supabase Storage URL
  instagram_video_2_url TEXT,
  instagram_video_3_url TEXT,
  instagram_video_4_url TEXT,
  instagram_cta_button_text TEXT DEFAULT 'Jetzt Instagram ansehen',
  
  -- ============================================
  -- WANNA DOS SECTION (7 fields)
  -- ============================================
  wannado_section_enabled BOOLEAN DEFAULT true,
  wannado_section_title TEXT DEFAULT 'Wanna Dos',
  wannado_page_title TEXT DEFAULT 'Wanna Dos',
  wannado_page_subtitle TEXT,
  wannado_highlight_1_id UUID REFERENCES wannado_designs(id) ON DELETE SET NULL,
  wannado_highlight_2_id UUID REFERENCES wannado_designs(id) ON DELETE SET NULL,
  wannado_highlight_3_id UUID REFERENCES wannado_designs(id) ON DELETE SET NULL,
  
  -- ============================================
  -- PARTNERS SECTION (3 fields)
  -- ============================================
  partners_section_enabled BOOLEAN DEFAULT true,
  partners_section_title TEXT DEFAULT 'Partner & Kollaborationen',
  partners_list JSONB,                          -- [{"name": "Studio", "url": "https://..."}]
  
  -- ============================================
  -- TESTIMONIALS SECTION (2 fields)
  -- ============================================
  testimonials_section_enabled BOOLEAN DEFAULT true,
  testimonials_section_title TEXT DEFAULT 'Was unsere Kunden sagen',
  
  -- ============================================
  -- CONTACT SECTION (8 fields - includes visibility toggles)
  -- ============================================
  contact_email TEXT,
  contact_phone TEXT,
  contact_address TEXT,
  facebook_url TEXT,
  tiktok_url TEXT,
  show_email BOOLEAN DEFAULT true,              -- Visibility toggle
  show_phone BOOLEAN DEFAULT true,              -- Visibility toggle
  show_address BOOLEAN DEFAULT true,            -- Visibility toggle
  
  -- ============================================
  -- HEADER (2 fields)
  -- ============================================
  logo_url TEXT,                                -- Custom logo image
  logo_alt_text TEXT DEFAULT 'Logo',
  
  -- ============================================
  -- SEO & META (7 fields)
  -- ============================================
  site_name TEXT,                               -- e.g., "Dana Ink"
  meta_title TEXT,
  meta_description TEXT,
  og_title TEXT,
  og_description TEXT,
  og_image TEXT,
  favicon_url TEXT,
  
  -- ============================================
  -- THEME & STYLING (2 fields)
  -- ============================================
  selected_theme_id UUID REFERENCES color_themes(id) ON DELETE SET NULL,
  custom_css TEXT,                              -- Advanced: Custom CSS overrides
  
  -- ============================================
  -- METADATA (1 field)
  -- ============================================
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  
  -- ============================================
  -- CONSTRAINTS
  -- ============================================
  CONSTRAINT website_content_user_id_unique UNIQUE(user_id)
);

-- Indexes
CREATE INDEX idx_website_content_user_id ON website_content(user_id);
CREATE INDEX idx_website_content_theme_id ON website_content(selected_theme_id);

-- Trigger
CREATE TRIGGER update_website_content_updated_at 
  BEFORE UPDATE ON website_content
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- RLS
ALTER TABLE website_content ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow all operations for testing" 
  ON website_content FOR ALL 
  USING (true) 
  WITH CHECK (true);

-- Realtime
ALTER PUBLICATION supabase_realtime ADD TABLE website_content;

COMMENT ON TABLE website_content IS 
  'Dynamic website content for each artist (54 fields). Website loads content based on user_id from domain lookup.';

-- ==============================================================================
-- STEP 4: Create gallery_images table (artist portfolio)
-- ==============================================================================

CREATE TABLE gallery_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,  -- Supabase Storage URL
  caption TEXT,
  category TEXT DEFAULT 'alle' CHECK (category IN ('alle', 'category1', 'category2', 'category3', 'sonstiges')),
  display_order INTEGER DEFAULT 0,
  is_visible BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX idx_gallery_images_user_id ON gallery_images(user_id);
CREATE INDEX idx_gallery_images_category ON gallery_images(user_id, category, is_visible);
CREATE INDEX idx_gallery_images_display_order ON gallery_images(user_id, display_order);
CREATE INDEX idx_gallery_images_visible ON gallery_images(user_id, is_visible);

-- Trigger
CREATE TRIGGER update_gallery_images_updated_at 
  BEFORE UPDATE ON gallery_images
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- RLS
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow all operations for testing" 
  ON gallery_images FOR ALL 
  USING (true) 
  WITH CHECK (true);

-- Realtime
ALTER PUBLICATION supabase_realtime ADD TABLE gallery_images;

COMMENT ON TABLE gallery_images IS 
  'Artist portfolio images with categories. Category names customized in website_content table.';
COMMENT ON COLUMN gallery_images.category IS
  'Image category for filtering. Maps to gallery_category_1/2/3_name in website_content for display.';

-- ==============================================================================
-- STEP 4.5: Create color_themes table (system-managed color palettes)
-- ==============================================================================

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

-- Indexes
CREATE INDEX idx_color_themes_slug ON color_themes(slug);
CREATE INDEX idx_color_themes_active ON color_themes(is_active);

-- RLS
ALTER TABLE color_themes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow all operations for testing" 
  ON color_themes FOR ALL 
  USING (true) 
  WITH CHECK (true);

COMMENT ON TABLE color_themes IS 
  'System-managed color palettes. Artists select theme in PWA, website applies colors via CSS variables.';

-- Seed with default theme (TODA Dark - current PWA colors)
INSERT INTO color_themes (
  id, 
  name, slug, description, 
  primary_color, secondary_color, accent_color,
  bg_primary, bg_secondary, text_primary, text_secondary, text_muted,
  border_color, cta_color, cta_hover_color, error_color, success_color
)
VALUES (
  '00000000-0000-0000-0000-000000000001',  -- Valid UUID format
  'TODA Dark',
  'toda-dark',
  'Default dark theme with gold accents',
  '#E8B86D',
  '#2D2D2D',
  '#E8B86D',
  '#121212',
  '#1E1E1E',
  '#FFFFFF',
  '#B0B0B0',
  '#6B6B6B',
  '#2D2D2D',
  '#E8B86D',
  '#F5C97A',
  '#FF6B6B',
  '#4CAF50'
);

-- ==============================================================================
-- STEP 4.6: Create wannado_designs table (Wanna Do tattoo designs)
-- ==============================================================================

CREATE TABLE wannado_designs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- Design Info
  name TEXT,
  description TEXT,
  image_url TEXT NOT NULL,                      -- Supabase Storage URL
  
  -- Budget Modal Filtering (CRITICAL)
  price_min INTEGER,                            -- Min price in EUR (e.g., 100 = 100€)
  price_max INTEGER,                            -- Max price in EUR (e.g., 150 = 150€)
  
  -- Display Settings
  size TEXT CHECK (size IN ('small', 'medium', 'large')) DEFAULT 'medium',
  display_order INTEGER DEFAULT 0,
  is_visible BOOLEAN DEFAULT true,
  
  -- Timestamps
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX idx_wannado_user_id ON wannado_designs(user_id);
CREATE INDEX idx_wannado_price ON wannado_designs(user_id, price_min, price_max) WHERE is_visible = true;
CREATE INDEX idx_wannado_display ON wannado_designs(user_id, display_order) WHERE is_visible = true;

-- Trigger
CREATE TRIGGER update_wannado_designs_updated_at 
  BEFORE UPDATE ON wannado_designs
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- RLS
ALTER TABLE wannado_designs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow all operations for testing" 
  ON wannado_designs FOR ALL 
  USING (true) 
  WITH CHECK (true);

-- Realtime
ALTER PUBLICATION supabase_realtime ADD TABLE wannado_designs;

COMMENT ON TABLE wannado_designs IS 
  'Wanna Do designs with price ranges. Budget Modal filters by price_min/price_max to show matching designs.';
COMMENT ON COLUMN wannado_designs.price_min IS 
  'Minimum price for Budget Modal filtering. E.g., 100 = 100€';
COMMENT ON COLUMN wannado_designs.price_max IS 
  'Maximum price for Budget Modal filtering. E.g., 150 = 150€';

-- ==============================================================================
-- STEP 4.7: Create testimonials table (customer reviews)
-- ==============================================================================

CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  
  -- Review Content
  customer_name TEXT NOT NULL,                  -- e.g., "Sarah M."
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  text TEXT NOT NULL,
  
  -- Display Settings
  display_order INTEGER DEFAULT 0,
  is_visible BOOLEAN DEFAULT true,
  
  -- Timestamp
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX idx_testimonials_user_id ON testimonials(user_id);
CREATE INDEX idx_testimonials_display ON testimonials(user_id, display_order) WHERE is_visible = true;

-- RLS
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow all operations for testing" 
  ON testimonials FOR ALL 
  USING (true) 
  WITH CHECK (true);

-- Realtime
ALTER PUBLICATION supabase_realtime ADD TABLE testimonials;

COMMENT ON TABLE testimonials IS 
  'Customer testimonials/reviews. Tier 1 limit: 3 testimonials max.';

-- ==============================================================================
-- STEP 4.8: Create subscription_tier_limits table
-- ==============================================================================

CREATE TABLE subscription_tier_limits (
  tier TEXT PRIMARY KEY CHECK (tier IN ('tier1', 'tier2', 'tier3')),
  max_gallery_images INTEGER NOT NULL,
  max_wannado_designs INTEGER NOT NULL,
  max_testimonials INTEGER NOT NULL,
  max_partners INTEGER NOT NULL,
  max_storage_mb INTEGER NOT NULL,
  custom_domain_allowed BOOLEAN DEFAULT false
);

-- Seed tier limits
INSERT INTO subscription_tier_limits VALUES
  ('tier1', 9, 6, 3, 4, 100, false),
  ('tier2', 18, 12, 6, 8, 500, true),
  ('tier3', 999, 999, 999, 999, 2000, true);

COMMENT ON TABLE subscription_tier_limits IS 
  'Defines limits for each subscription tier. PWA enforces these limits.';
COMMENT ON COLUMN subscription_tier_limits.max_testimonials IS 
  'Max testimonials: Tier 1 = 3, Tier 2 = 6, Tier 3 = unlimited';
COMMENT ON COLUMN subscription_tier_limits.max_partners IS 
  'Max partners: Tier 1 = 4, Tier 2 = 8, Tier 3 = unlimited';

-- ==============================================================================
-- STEP 5: Add user_id to appointments table
-- ==============================================================================

-- Add column (using temporary default for existing rows)
ALTER TABLE appointments ADD COLUMN user_id UUID;

-- Create index before making NOT NULL
CREATE INDEX idx_appointments_user_id ON appointments(user_id);

-- Add foreign key
ALTER TABLE appointments 
  ADD CONSTRAINT fk_appointments_user_id 
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;

COMMENT ON COLUMN appointments.user_id IS 
  'Links appointment to artist. Critical for multi-tenant data isolation.';

-- ==============================================================================
-- STEP 6: Add user_id to price_requests table
-- ==============================================================================

ALTER TABLE price_requests ADD COLUMN user_id UUID;
CREATE INDEX idx_price_requests_user_id ON price_requests(user_id);
ALTER TABLE price_requests 
  ADD CONSTRAINT fk_price_requests_user_id 
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;

-- Add Phase 2 columns while we're here
ALTER TABLE price_requests ADD COLUMN viewed BOOLEAN DEFAULT false;
ALTER TABLE price_requests ADD COLUMN hidden_from_app BOOLEAN DEFAULT false;

CREATE INDEX idx_price_requests_viewed ON price_requests(user_id, viewed);
CREATE INDEX idx_price_requests_hidden ON price_requests(user_id, hidden_from_app);

COMMENT ON COLUMN price_requests.user_id IS 
  'Links request to artist. Critical for multi-tenant data isolation.';
COMMENT ON COLUMN price_requests.viewed IS 
  'Tracks if artist has viewed request (for notification badge).';
COMMENT ON COLUMN price_requests.hidden_from_app IS 
  'Soft-delete flag. Hidden requests not shown in PWA but remain in database.';

-- ==============================================================================
-- STEP 7: Add user_id to budget_requests table
-- ==============================================================================

ALTER TABLE budget_requests ADD COLUMN user_id UUID;
CREATE INDEX idx_budget_requests_user_id ON budget_requests(user_id);
ALTER TABLE budget_requests 
  ADD CONSTRAINT fk_budget_requests_user_id 
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;

-- Add Phase 2 columns
ALTER TABLE budget_requests ADD COLUMN viewed BOOLEAN DEFAULT false;
ALTER TABLE budget_requests ADD COLUMN hidden_from_app BOOLEAN DEFAULT false;

CREATE INDEX idx_budget_requests_viewed ON budget_requests(user_id, viewed);
CREATE INDEX idx_budget_requests_hidden ON budget_requests(user_id, hidden_from_app);

COMMENT ON COLUMN budget_requests.user_id IS 
  'Links request to artist. Critical for multi-tenant data isolation.';
COMMENT ON COLUMN budget_requests.viewed IS 
  'Tracks if artist has viewed request (for notification badge).';
COMMENT ON COLUMN budget_requests.hidden_from_app IS 
  'Soft-delete flag. Hidden requests not shown in PWA but remain in database.';

-- ==============================================================================
-- STEP 8: Create default test user (Dana)
-- ==============================================================================

-- Insert Dana as default user
INSERT INTO users (id, email, name, subdomain)
VALUES (
  'da7a0001-0000-0000-0000-000000000001',  -- Fixed UUID for hardcoded development
  'plietkerdana@gmail.com',
  'Dana',
  'dana'
);

-- Create domain mapping
INSERT INTO domains (user_id, domain, is_primary)
VALUES (
  'da7a0001-0000-0000-0000-000000000001',
  'dana.toda.ink',
  true
);

-- Create default website content
INSERT INTO website_content (user_id, hero_title, hero_subtitle, selected_theme_id)
VALUES (
  'da7a0001-0000-0000-0000-000000000001',
  'Dana Tattoo Studio',
  'Fineline & Ornamental Tattoos',
  '00000000-0000-0000-0000-000000000001'  -- TODA Dark theme
);

-- ==============================================================================
-- STEP 9: Update existing data to link to Dana
-- ==============================================================================

-- Assign all existing appointments to Dana
UPDATE appointments 
SET user_id = 'da7a0001-0000-0000-0000-000000000001'
WHERE user_id IS NULL;

-- Assign all existing price requests to Dana
UPDATE price_requests 
SET user_id = 'da7a0001-0000-0000-0000-000000000001'
WHERE user_id IS NULL;

-- Assign all existing budget requests to Dana
UPDATE budget_requests 
SET user_id = 'da7a0001-0000-0000-0000-000000000001'
WHERE user_id IS NULL;

-- ==============================================================================
-- STEP 10: Make user_id NOT NULL (after populating existing data)
-- ==============================================================================

ALTER TABLE appointments ALTER COLUMN user_id SET NOT NULL;
ALTER TABLE price_requests ALTER COLUMN user_id SET NOT NULL;
ALTER TABLE budget_requests ALTER COLUMN user_id SET NOT NULL;

-- ==============================================================================
-- MIGRATION COMPLETE - OPTION A SCHEMA (54 FIELDS)
-- ==============================================================================

