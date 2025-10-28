-- ================================================
-- Step 1a: Insert Gallery Images (if not exists)
-- ================================================
--
-- PURPOSE: Insert Dana's 6 homepage gallery images
-- TIMING: Run BEFORE dana-content-complete.sql
--         (Only if gallery_images table is empty for Dana)
--
-- NOTE: The main migration (dana-content-complete.sql) 
--       contains UPDATEs for these images. This script 
--       INSERTs them first if they don't exist yet.
--
-- ================================================

BEGIN;

-- Check if gallery images already exist for Dana
DO $$
DECLARE
  image_count INTEGER;
BEGIN
  SELECT COUNT(*) INTO image_count
  FROM gallery_images
  WHERE user_id = 'da7a0001-0000-0000-0000-000000000001';
  
  IF image_count = 0 THEN
    -- Insert 6 homepage gallery images
    INSERT INTO gallery_images (
      user_id,
      image_url,
      caption,
      display_order,
      is_visible,
      category
    ) VALUES
    (
      'da7a0001-0000-0000-0000-000000000001',
      'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/IMG_9397.JPG',
      'Tattoo Preview',
      0,
      true,
      'category1'
    ),
    (
      'da7a0001-0000-0000-0000-000000000001',
      'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/IMG_9850.JPG',
      'Tattoo Preview',
      1,
      true,
      'category2'
    ),
    (
      'da7a0001-0000-0000-0000-000000000001',
      'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/IMG_1201.JPG',
      'Tattoo Preview',
      2,
      true,
      'category1'
    ),
    (
      'da7a0001-0000-0000-0000-000000000001',
      'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/nina_ohr_tattoo.jpg',
      'Tattoo Preview',
      3,
      true,
      'category1'
    ),
    (
      'da7a0001-0000-0000-0000-000000000001',
      'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/IMG_2788.JPG',
      'Tattoo Preview',
      4,
      true,
      'category2'
    ),
    (
      'da7a0001-0000-0000-0000-000000000001',
      'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/B4FBBBD2-6499-4872-A790-2EC34218AC0D.JPG',
      'Tattoo Preview',
      5,
      true,
      'category3'
    );
    
    RAISE NOTICE 'Inserted 6 gallery images for Dana';
  ELSE
    RAISE NOTICE 'Gallery images already exist for Dana (count: %)', image_count;
  END IF;
END $$;

COMMIT;

-- Verification
SELECT 
  user_id,
  image_url,
  category,
  display_order,
  is_visible
FROM gallery_images
WHERE user_id = 'da7a0001-0000-0000-0000-000000000001'
ORDER BY display_order;

-- Should return 6 rows with categories assigned

