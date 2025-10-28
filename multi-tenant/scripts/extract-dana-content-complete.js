#!/usr/bin/env node

/**
 * Dana Complete Content Extraction Script - UPDATED FOR OPTION A SCHEMA
 * 
 * Purpose: Extract ALL 55 customizable fields + populate new tables
 * Schema: Option A (approved 2025-10-28)
 * 
 * Extracts:
 * - 55 fields for website_content table
 * - Wanna Do designs with price tags → wannado_designs table
 * - Testimonials with ratings → testimonials table
 * - Gallery categories → gallery_images updates
 * - Partners list → JSONB format
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Constants from Migration 005
const DANA_USER_ID = 'da7a0001-0000-0000-0000-000000000001';
const TODA_DARK_THEME_ID = '00000000-0000-0000-0000-000000000001';

// ============================================
// WEBSITE_CONTENT - 55 FIELDS
// ============================================

const websiteContent = {
  user_id: DANA_USER_ID,
  
  // ============================================
  // HERO SECTION (6 fields)
  // ============================================
  hero_title: 'Dein Tattoo von Dana - ',
  hero_subtitle: 'Genauso wie Du es dir vorstellst',
  hero_image_url: 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/hero+image_dana_website.jpg',
  hero_badge_1: 'Hygiene',
  hero_badge_2: 'Kundenorientiert',
  hero_badge_3: 'Nachsorge',
  
  // ============================================
  // ABOUT SECTION (4 fields) - CTA cut per Option A
  // ============================================
  about_header: 'Mit Dana',
  about_subheader: 'Dein Tattoo verwirklichen',
  about_text: `Mit 2 Jahren Erfahrung in der Tattoo-Kunst bin ich noch "frish dabei", aber bringe deine Visionen auf die Haut. Jedes Tattoo ist ein Kunstwerk, das mit Leidenschaft und Präzision geschaffen wird.

In den Studios, in denen ich arbeite, lege ich größten Wert auf Hygiene, individuelle Beratung und eine entspannte Atmosphäre. Vom ersten Gespräch bis zur vollständigen Heilung begleite ich dich durch den gesamten Prozess.

Spezialisiert auf Ornamental & Dotwork, arbeite ich ausschließlich mit hochwertigen Farben und modernster Ausrüstung.`,
  about_image_url: 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/dana_portrait_website.jpg',
  
  // ============================================
  // GALLERY SECTION (6 fields) - CTAs cut per Option A
  // ============================================
  gallery_section_title: 'Galerie',
  gallery_page_title: 'Galerie',
  gallery_page_subtitle: 'Entdecke meine Tattoo-Kunstwerke',
  gallery_category_1_name: 'Ear/Face/Hand',    // CRITICAL for Price Modal
  gallery_category_2_name: 'Ornamental',        // CRITICAL for Price Modal
  gallery_category_3_name: 'Dotwork',           // CRITICAL for Price Modal
  
  // ============================================
  // INSTAGRAM SECTION (8 fields)
  // ============================================
  instagram_section_title: 'Dana auf Instagram',
  instagram_handle: '@danaink_',
  instagram_url: 'https://www.instagram.com/danaink_/',
  instagram_video_1_url: 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/insta_feed_videos/f2be8dddbaf84117b9de27cf825f1541.MOV',
  instagram_video_2_url: 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/insta_feed_videos/b1a40918971f483da8c45c9e9a9c707e.MOV',
  instagram_video_3_url: 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/insta_feed_videos/836290824b8549fab8edfc3e897f8cb1.MOV',
  instagram_video_4_url: 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/insta_feed_videos/2b2462c7e0fd4ab29ceb8d1982b5987c.MOV',
  instagram_cta_button_text: 'Jetzt Instagram ansehen',
  
  // ============================================
  // WANNA DOS SECTION (7 fields) - CTAs cut per Option A
  // ============================================
  wannado_section_enabled: true,
  wannado_section_title: 'Wanna Dos',
  wannado_page_title: 'Wanna Dos',
  wannado_page_subtitle: 'Meine Tattoos, die ich gerne stechen möchte',
  wannado_highlight_1_id: null,  // Will be set after wannado_designs are created
  wannado_highlight_2_id: null,  // Will be set after wannado_designs are created
  wannado_highlight_3_id: null,  // Will be set after wannado_designs are created
  
  // ============================================
  // PARTNERS SECTION (3 fields)
  // ============================================
  partners_section_enabled: true,
  partners_section_title: 'Partner Studios & Kollaborationen',
  partners_list: [
    { name: 'Manasink', url: 'https://www.instagram.com/manasink/' },
    { name: 'Studio Berlin', url: null },
    { name: 'Ink Masters', url: null },
    { name: 'Black Rose', url: null }
  ],
  
  // ============================================
  // TESTIMONIALS SECTION (2 fields)
  // ============================================
  testimonials_section_enabled: true,
  testimonials_section_title: 'Was unsere Kunden sagen',
  
  // ============================================
  // CONTACT SECTION (8 fields) - NEW: 3 visibility toggles
  // ============================================
  contact_email: 'info@dana-ink.com',
  contact_phone: null,  // Dana doesn't display phone
  contact_address: 'Osnabrücker Straße 127, 48429 Rheine',
  facebook_url: 'https://www.facebook.com/people/Dana-Ink/61582658873688/',
  tiktok_url: null,
  show_email: true,
  show_phone: false,     // NEW: Dana doesn't want phone shown
  show_address: true,
  
  // ============================================
  // HEADER (2 fields) - CTA cut per Option A
  // ============================================
  logo_url: 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/LOGO-purple_dana_ink_tattoo.png',
  logo_alt_text: 'Dana Ink Logo',
  
  // ============================================
  // SEO/META (7 fields) - meta_keywords cut per Option A
  // ============================================
  site_name: 'Dana Ink',
  meta_title: 'Dana Ink - Tattoo Artist Rheine | Ornamental & Dotwork',
  meta_description: 'Professional tattoo artist specializing in Ornamental and Dotwork designs. Based in Rheine, Germany. Book your custom tattoo today.',
  og_title: 'Dana Ink - Tattoo Artist',
  og_description: 'Professional tattoo artist specializing in Ornamental and Dotwork designs.',
  og_image: 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/hero+image_dana_website.jpg',
  favicon_url: null,  // Not currently set
  
  // ============================================
  // THEME & STYLING (2 fields)
  // ============================================
  selected_theme_id: TODA_DARK_THEME_ID,
  custom_css: null  // Not currently used
};

// ============================================
// WANNADO_DESIGNS - With Price Tags
// ============================================

const wannadoDesigns = [
  {
    user_id: DANA_USER_ID,
    name: 'Wanna Do 1',
    description: null,
    image_url: 'https://i.ibb.co/VWf50x1t/Whats-App-Image-2025-10-20-at-16-18-56.jpg',
    price_min: 100,    // CRITICAL for Budget Modal
    price_max: 150,    // CRITICAL for Budget Modal
    size: 'large',
    display_order: 0,
    is_visible: true
  },
  {
    user_id: DANA_USER_ID,
    name: 'Wanna Do 2',
    description: null,
    image_url: 'https://i.ibb.co/3YS865nS/Whats-App-Image-2025-10-20-at-16-19-18.jpg',
    price_min: 150,
    price_max: 200,
    size: 'medium',
    display_order: 1,
    is_visible: true
  },
  {
    user_id: DANA_USER_ID,
    name: 'Wanna Do 3',
    description: null,
    image_url: 'https://i.ibb.co/9myph8vg/Whats-App-Image-2025-10-20-at-16-19-23.jpg',
    price_min: 100,
    price_max: 100,
    size: 'small',
    display_order: 2,
    is_visible: true
  },
  {
    user_id: DANA_USER_ID,
    name: 'Wanna Do 4',
    description: null,
    image_url: 'https://i.ibb.co/MF2jRSN/Whats-App-Image-2025-10-20-at-16-19-28.jpg',
    price_min: 200,
    price_max: 250,
    size: 'medium',
    display_order: 3,
    is_visible: true
  }
];

// ============================================
// TESTIMONIALS - With Ratings
// ============================================

const testimonials = [
  {
    user_id: DANA_USER_ID,
    customer_name: 'Lena H.',
    rating: 5,
    text: 'Super liebe Tätowiererin, tolle Beratung und sehr saubere Arbeit. Ich habe mich rundum wohlgefühlt – das Ergebnis ist hat meine Erwartungen zu 100% übertroffen ☺️ Absolute Empfehlung!',
    display_order: 0,
    is_visible: true
  },
  {
    user_id: DANA_USER_ID,
    customer_name: 'Tom S.',
    rating: 5,
    text: 'Ich war heute spontan zum tätowieren bei Dana und mein tattoo wurde sowas von genau und detailliert gemacht. Ich bin total begeistert, Dana ist super lieb und ich bin mehr als zufrieden mit dem tattoo!',
    display_order: 1,
    is_visible: true
  },
  {
    user_id: DANA_USER_ID,
    customer_name: 'Olivia',
    rating: 5,
    text: 'Bin super zufrieden, tolle Beratung! Ich habe mein tattoo bei Dana stechen lassen sie hat mir ein tolles Motiv zusammengestellt und mit viel Geduld geschaut wie es am besten aussieht Dankeschön 😊❤️',
    display_order: 2,
    is_visible: true
  }
];

// ============================================
// GALLERY CATEGORIES - Mapping
// ============================================

const galleryCategoryMapping = [
  // Homepage preview images (6 images) - category 'alle' (all)
  { 
    image_url: 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/IMG_9397.JPG',
    category: 'category1',  // Ear/Face/Hand
    display_order: 0
  },
  { 
    image_url: 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/IMG_9850.JPG',
    category: 'category2',  // Ornamental
    display_order: 1
  },
  { 
    image_url: 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/IMG_1201.JPG',
    category: 'category1',  // Ear/Face/Hand
    display_order: 2
  },
  { 
    image_url: 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/nina_ohr_tattoo.jpg',
    category: 'category1',  // Ear/Face/Hand
    display_order: 3
  },
  { 
    image_url: 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/IMG_2788.JPG',
    category: 'category2',  // Ornamental
    display_order: 4
  },
  { 
    image_url: 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/B4FBBBD2-6499-4872-A790-2EC34218AC0D.JPG',
    category: 'category3',  // Dotwork
    display_order: 5
  }
];

// ============================================
// SQL GENERATION FUNCTIONS
// ============================================

function generateWebsiteContentSQL() {
  const fields = Object.keys(websiteContent);
  const values = Object.values(websiteContent).map(v => {
    if (v === null) return 'NULL';
    if (typeof v === 'boolean') return v ? 'true' : 'false';
    if (typeof v === 'object') return `'${JSON.stringify(v).replace(/'/g, "''")}'::jsonb`;
    return `'${String(v).replace(/'/g, "''")}'`;
  });
  
  return `-- Insert Dana's website content (55 fields)
INSERT INTO website_content (
  ${fields.join(',\n  ')}
) VALUES (
  ${values.join(',\n  ')}
);`;
}

function generateWannadoDesignsSQL() {
  const inserts = wannadoDesigns.map(design => {
    return `INSERT INTO wannado_designs (
  user_id,
  name,
  description,
  image_url,
  price_min,
  price_max,
  size,
  display_order,
  is_visible
) VALUES (
  '${design.user_id}',
  '${design.name}',
  ${design.description ? `'${design.description}'` : 'NULL'},
  '${design.image_url}',
  ${design.price_min},
  ${design.price_max},
  '${design.size}',
  ${design.display_order},
  ${design.is_visible}
) RETURNING id;`;
  });
  
  return `-- Insert Dana's Wanna Do designs (with price tags for Budget Modal)\n${inserts.join('\n\n')}`;
}

function generateTestimonialsSQL() {
  const inserts = testimonials.map(testimonial => {
    return `INSERT INTO testimonials (
  user_id,
  customer_name,
  rating,
  text,
  display_order,
  is_visible
) VALUES (
  '${testimonial.user_id}',
  '${testimonial.customer_name.replace(/'/g, "''")}',
  ${testimonial.rating},
  '${testimonial.text.replace(/'/g, "''")}',
  ${testimonial.display_order},
  ${testimonial.is_visible}
);`;
  });
  
  return `-- Insert Dana's testimonials\n${inserts.join('\n\n')}`;
}

function generateGalleryCategoriesSQL() {
  const updates = galleryCategoryMapping.map(item => {
    return `-- Update category for: ${item.image_url.split('/').pop()}
UPDATE gallery_images 
SET 
  category = '${item.category}',
  display_order = ${item.display_order}
WHERE user_id = '${DANA_USER_ID}' 
  AND image_url = '${item.image_url}';`;
  });
  
  return `-- Update gallery image categories (CRITICAL for Price Modal)\n${updates.join('\n\n')}`;
}

function generateCompleteMigrationSQL() {
  return `-- ================================================
-- Dana Content Migration - COMPLETE
-- Generated: ${new Date().toISOString()}
-- Schema: Option A (55 fields approved)
-- Purpose: Populate all Dana's customizable content
-- ================================================

BEGIN;

-- ================================================
-- 1. WEBSITE CONTENT (55 fields)
-- ================================================

${generateWebsiteContentSQL()}

-- ================================================
-- 2. WANNADO DESIGNS (with price tags)
-- ================================================

${generateWannadoDesignsSQL()}

-- ================================================
-- 3. TESTIMONIALS (with ratings)
-- ================================================

${generateTestimonialsSQL()}

-- ================================================
-- 4. GALLERY CATEGORIES (for Price Modal)
-- ================================================

${generateGalleryCategoriesSQL()}

COMMIT;

-- ================================================
-- VALIDATION QUERIES
-- ================================================

-- Verify website_content
SELECT user_id, hero_title, gallery_category_1_name, selected_theme_id
FROM website_content
WHERE user_id = '${DANA_USER_ID}';

-- Verify wannado_designs (should return 4 rows)
SELECT name, price_min, price_max, is_visible
FROM wannado_designs
WHERE user_id = '${DANA_USER_ID}'
ORDER BY display_order;

-- Verify testimonials (should return 3 rows)
SELECT customer_name, rating, is_visible
FROM testimonials
WHERE user_id = '${DANA_USER_ID}'
ORDER BY display_order;

-- Verify gallery categories (should return 6 rows)
SELECT image_url, category, display_order
FROM gallery_images
WHERE user_id = '${DANA_USER_ID}'
ORDER BY display_order;

-- ================================================
-- BUDGET MODAL TEST QUERY
-- Test: Customer selects 150€ budget
-- ================================================
SELECT name, price_min, price_max 
FROM wannado_designs
WHERE user_id = '${DANA_USER_ID}'
  AND price_min <= 150
  AND price_max >= 150
  AND is_visible = true
ORDER BY display_order;
-- Expected: Should return Wanna Do 1, 2, 3

-- ================================================
-- PRICE MODAL TEST QUERY
-- Test: Gallery categories for style selection
-- ================================================
SELECT 
  gallery_category_1_name as "Category 1 Display Name",
  gallery_category_2_name as "Category 2 Display Name",
  gallery_category_3_name as "Category 3 Display Name"
FROM website_content
WHERE user_id = '${DANA_USER_ID}';
-- Expected: Ear/Face/Hand, Ornamental, Dotwork
`;
}

// ============================================
// OUTPUT GENERATION
// ============================================

console.log('='.repeat(60));
console.log('COMPLETE CONTENT EXTRACTION - OPTION A SCHEMA');
console.log('='.repeat(60));
console.log('');

console.log('📊 Extraction Summary:');
console.log('-------------------');
console.log(`User ID: ${DANA_USER_ID}`);
console.log(`Theme ID: ${TODA_DARK_THEME_ID}`);
console.log('');
console.log('✅ Website Content Fields: 55');
console.log(`   - Hero: 6 fields`);
console.log(`   - About: 4 fields (CTA cut)`);
console.log(`   - Gallery: 6 fields (CTAs cut, categories ✓)`);
console.log(`   - Instagram: 8 fields (4 videos ✓)`);
console.log(`   - Wanna Dos: 7 fields (CTAs cut)`);
console.log(`   - Partners: 3 fields (JSONB ✓)`);
console.log(`   - Testimonials: 2 fields`);
console.log(`   - Contact: 8 fields (3 visibility toggles ✓)`);
console.log(`   - Header: 2 fields (CTA cut)`);
console.log(`   - SEO/Meta: 7 fields (keywords cut)`);
console.log(`   - Theme: 2 fields`);
console.log('');
console.log(`✅ Wanna Do Designs: ${wannadoDesigns.length} designs with price tags`);
console.log(`✅ Testimonials: ${testimonials.length} reviews`);
console.log(`✅ Gallery Categories: ${galleryCategoryMapping.length} images mapped`);
console.log('');
console.log('🔗 Critical Connections:');
console.log(`   ✓ Budget Modal: price_min/price_max set for filtering`);
console.log(`   ✓ Price Modal: gallery categories mapped to category1/2/3`);
console.log(`   ✓ Contact Visibility: show_phone = false (Dana's preference)`);
console.log('');

// Write outputs
const outputDir = path.join(__dirname, '../migrations/data');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const jsonOutput = path.join(outputDir, 'dana-content-complete.json');
const sqlOutput = path.join(outputDir, 'dana-content-complete.sql');

const completeData = {
  website_content: websiteContent,
  wannado_designs: wannadoDesigns,
  testimonials: testimonials,
  gallery_categories: galleryCategoryMapping,
  meta: {
    schema_version: 'Option A',
    extracted_date: new Date().toISOString(),
    total_fields: 55,
    user_id: DANA_USER_ID,
    theme_id: TODA_DARK_THEME_ID
  }
};

fs.writeFileSync(jsonOutput, JSON.stringify(completeData, null, 2));
fs.writeFileSync(sqlOutput, generateCompleteMigrationSQL());

console.log('📄 Generated files:');
console.log(`   ✓ ${jsonOutput}`);
console.log(`   ✓ ${sqlOutput}`);
console.log('');
console.log('='.repeat(60));
console.log('✅ EXTRACTION COMPLETE - Ready for database insertion');
console.log('='.repeat(60));

