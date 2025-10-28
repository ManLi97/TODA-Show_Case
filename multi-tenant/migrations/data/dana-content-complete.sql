-- ================================================
-- Dana Content Migration - COMPLETE
-- Generated: 2025-10-28T15:34:57.787Z
-- Schema: Option A (55 fields approved)
-- Purpose: Populate all Dana's customizable content
-- ================================================

BEGIN;

-- ================================================
-- 1. WEBSITE CONTENT (55 fields)
-- ================================================

-- Insert Dana's website content (55 fields)
INSERT INTO website_content (
  user_id,
  hero_title,
  hero_subtitle,
  hero_image_url,
  hero_badge_1,
  hero_badge_2,
  hero_badge_3,
  about_header,
  about_subheader,
  about_text,
  about_image_url,
  gallery_section_title,
  gallery_page_title,
  gallery_page_subtitle,
  gallery_category_1_name,
  gallery_category_2_name,
  gallery_category_3_name,
  instagram_section_title,
  instagram_handle,
  instagram_url,
  instagram_video_1_url,
  instagram_video_2_url,
  instagram_video_3_url,
  instagram_video_4_url,
  instagram_cta_button_text,
  wannado_section_enabled,
  wannado_section_title,
  wannado_page_title,
  wannado_page_subtitle,
  wannado_highlight_1_id,
  wannado_highlight_2_id,
  wannado_highlight_3_id,
  partners_section_enabled,
  partners_section_title,
  partners_list,
  testimonials_section_enabled,
  testimonials_section_title,
  contact_email,
  contact_phone,
  contact_address,
  facebook_url,
  tiktok_url,
  show_email,
  show_phone,
  show_address,
  logo_url,
  logo_alt_text,
  site_name,
  meta_title,
  meta_description,
  og_title,
  og_description,
  og_image,
  favicon_url,
  selected_theme_id,
  custom_css
) VALUES (
  'da7a0001-0000-0000-0000-000000000001',
  'Dein Tattoo von Dana - ',
  'Genauso wie Du es dir vorstellst',
  'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/hero+image_dana_website.jpg',
  'Hygiene',
  'Kundenorientiert',
  'Nachsorge',
  'Mit Dana',
  'Dein Tattoo verwirklichen',
  'Mit 2 Jahren Erfahrung in der Tattoo-Kunst bin ich noch "frish dabei", aber bringe deine Visionen auf die Haut. Jedes Tattoo ist ein Kunstwerk, das mit Leidenschaft und Präzision geschaffen wird.

In den Studios, in denen ich arbeite, lege ich größten Wert auf Hygiene, individuelle Beratung und eine entspannte Atmosphäre. Vom ersten Gespräch bis zur vollständigen Heilung begleite ich dich durch den gesamten Prozess.

Spezialisiert auf Ornamental & Dotwork, arbeite ich ausschließlich mit hochwertigen Farben und modernster Ausrüstung.',
  'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/dana_portrait_website.jpg',
  'Galerie',
  'Galerie',
  'Entdecke meine Tattoo-Kunstwerke',
  'Ear/Face/Hand',
  'Ornamental',
  'Dotwork',
  'Dana auf Instagram',
  '@danaink_',
  'https://www.instagram.com/danaink_/',
  'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/insta_feed_videos/f2be8dddbaf84117b9de27cf825f1541.MOV',
  'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/insta_feed_videos/b1a40918971f483da8c45c9e9a9c707e.MOV',
  'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/insta_feed_videos/836290824b8549fab8edfc3e897f8cb1.MOV',
  'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/insta_feed_videos/2b2462c7e0fd4ab29ceb8d1982b5987c.MOV',
  'Jetzt Instagram ansehen',
  true,
  'Wanna Dos',
  'Wanna Dos',
  'Meine Tattoos, die ich gerne stechen möchte',
  NULL,
  NULL,
  NULL,
  true,
  'Partner Studios & Kollaborationen',
  '[{"name":"Manasink","url":"https://www.instagram.com/manasink/"},{"name":"Studio Berlin","url":null},{"name":"Ink Masters","url":null},{"name":"Black Rose","url":null}]'::jsonb,
  true,
  'Was unsere Kunden sagen',
  'info@dana-ink.com',
  NULL,
  'Osnabrücker Straße 127, 48429 Rheine',
  'https://www.facebook.com/people/Dana-Ink/61582658873688/',
  NULL,
  true,
  false,
  true,
  'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/LOGO-purple_dana_ink_tattoo.png',
  'Dana Ink Logo',
  'Dana Ink',
  'Dana Ink - Tattoo Artist Rheine | Ornamental & Dotwork',
  'Professional tattoo artist specializing in Ornamental and Dotwork designs. Based in Rheine, Germany. Book your custom tattoo today.',
  'Dana Ink - Tattoo Artist',
  'Professional tattoo artist specializing in Ornamental and Dotwork designs.',
  'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/hero+image_dana_website.jpg',
  NULL,
  '00000000-0000-0000-0000-000000000001',
  NULL
);

-- ================================================
-- 2. WANNADO DESIGNS (with price tags)
-- ================================================

-- Insert Dana's Wanna Do designs (with price tags for Budget Modal)
INSERT INTO wannado_designs (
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
  'da7a0001-0000-0000-0000-000000000001',
  'Wanna Do 1',
  NULL,
  'https://i.ibb.co/VWf50x1t/Whats-App-Image-2025-10-20-at-16-18-56.jpg',
  100,
  150,
  'large',
  0,
  true
) RETURNING id;

INSERT INTO wannado_designs (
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
  'da7a0001-0000-0000-0000-000000000001',
  'Wanna Do 2',
  NULL,
  'https://i.ibb.co/3YS865nS/Whats-App-Image-2025-10-20-at-16-19-18.jpg',
  150,
  200,
  'medium',
  1,
  true
) RETURNING id;

INSERT INTO wannado_designs (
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
  'da7a0001-0000-0000-0000-000000000001',
  'Wanna Do 3',
  NULL,
  'https://i.ibb.co/9myph8vg/Whats-App-Image-2025-10-20-at-16-19-23.jpg',
  100,
  100,
  'small',
  2,
  true
) RETURNING id;

INSERT INTO wannado_designs (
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
  'da7a0001-0000-0000-0000-000000000001',
  'Wanna Do 4',
  NULL,
  'https://i.ibb.co/MF2jRSN/Whats-App-Image-2025-10-20-at-16-19-28.jpg',
  200,
  250,
  'medium',
  3,
  true
) RETURNING id;

-- ================================================
-- 3. TESTIMONIALS (with ratings)
-- ================================================

-- Insert Dana's testimonials
INSERT INTO testimonials (
  user_id,
  customer_name,
  rating,
  text,
  display_order,
  is_visible
) VALUES (
  'da7a0001-0000-0000-0000-000000000001',
  'Lena H.',
  5,
  'Super liebe Tätowiererin, tolle Beratung und sehr saubere Arbeit. Ich habe mich rundum wohlgefühlt – das Ergebnis ist hat meine Erwartungen zu 100% übertroffen ☺️ Absolute Empfehlung!',
  0,
  true
);

INSERT INTO testimonials (
  user_id,
  customer_name,
  rating,
  text,
  display_order,
  is_visible
) VALUES (
  'da7a0001-0000-0000-0000-000000000001',
  'Tom S.',
  5,
  'Ich war heute spontan zum tätowieren bei Dana und mein tattoo wurde sowas von genau und detailliert gemacht. Ich bin total begeistert, Dana ist super lieb und ich bin mehr als zufrieden mit dem tattoo!',
  1,
  true
);

INSERT INTO testimonials (
  user_id,
  customer_name,
  rating,
  text,
  display_order,
  is_visible
) VALUES (
  'da7a0001-0000-0000-0000-000000000001',
  'Olivia',
  5,
  'Bin super zufrieden, tolle Beratung! Ich habe mein tattoo bei Dana stechen lassen sie hat mir ein tolles Motiv zusammengestellt und mit viel Geduld geschaut wie es am besten aussieht Dankeschön 😊❤️',
  2,
  true
);

-- ================================================
-- 4. GALLERY CATEGORIES (for Price Modal)
-- ================================================

-- Update gallery image categories (CRITICAL for Price Modal)
-- Update category for: IMG_9397.JPG
UPDATE gallery_images 
SET 
  category = 'category1',
  display_order = 0
WHERE user_id = 'da7a0001-0000-0000-0000-000000000001' 
  AND image_url = 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/IMG_9397.JPG';

-- Update category for: IMG_9850.JPG
UPDATE gallery_images 
SET 
  category = 'category2',
  display_order = 1
WHERE user_id = 'da7a0001-0000-0000-0000-000000000001' 
  AND image_url = 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/IMG_9850.JPG';

-- Update category for: IMG_1201.JPG
UPDATE gallery_images 
SET 
  category = 'category1',
  display_order = 2
WHERE user_id = 'da7a0001-0000-0000-0000-000000000001' 
  AND image_url = 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/IMG_1201.JPG';

-- Update category for: nina_ohr_tattoo.jpg
UPDATE gallery_images 
SET 
  category = 'category1',
  display_order = 3
WHERE user_id = 'da7a0001-0000-0000-0000-000000000001' 
  AND image_url = 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/nina_ohr_tattoo.jpg';

-- Update category for: IMG_2788.JPG
UPDATE gallery_images 
SET 
  category = 'category2',
  display_order = 4
WHERE user_id = 'da7a0001-0000-0000-0000-000000000001' 
  AND image_url = 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/IMG_2788.JPG';

-- Update category for: B4FBBBD2-6499-4872-A790-2EC34218AC0D.JPG
UPDATE gallery_images 
SET 
  category = 'category3',
  display_order = 5
WHERE user_id = 'da7a0001-0000-0000-0000-000000000001' 
  AND image_url = 'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/B4FBBBD2-6499-4872-A790-2EC34218AC0D.JPG';

COMMIT;

-- ================================================
-- VALIDATION QUERIES
-- ================================================

-- Verify website_content
SELECT user_id, hero_title, gallery_category_1_name, selected_theme_id
FROM website_content
WHERE user_id = 'da7a0001-0000-0000-0000-000000000001';

-- Verify wannado_designs (should return 4 rows)
SELECT name, price_min, price_max, is_visible
FROM wannado_designs
WHERE user_id = 'da7a0001-0000-0000-0000-000000000001'
ORDER BY display_order;

-- Verify testimonials (should return 3 rows)
SELECT customer_name, rating, is_visible
FROM testimonials
WHERE user_id = 'da7a0001-0000-0000-0000-000000000001'
ORDER BY display_order;

-- Verify gallery categories (should return 6 rows)
SELECT image_url, category, display_order
FROM gallery_images
WHERE user_id = 'da7a0001-0000-0000-0000-000000000001'
ORDER BY display_order;

-- ================================================
-- BUDGET MODAL TEST QUERY
-- Test: Customer selects 150€ budget
-- ================================================
SELECT name, price_min, price_max 
FROM wannado_designs
WHERE user_id = 'da7a0001-0000-0000-0000-000000000001'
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
WHERE user_id = 'da7a0001-0000-0000-0000-000000000001';
-- Expected: Ear/Face/Hand, Ornamental, Dotwork
