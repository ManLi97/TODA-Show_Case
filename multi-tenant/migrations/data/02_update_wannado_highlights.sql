-- ================================================
-- Step 2: Update Wanna Do Highlight IDs
-- ================================================
-- 
-- INSTRUCTIONS:
-- 1. Run dana-content-complete.sql FIRST
-- 2. Capture the 4 UUIDs returned from wannado_designs INSERTs
-- 3. Replace placeholders below with actual UUIDs
-- 4. Run this script
--
-- ================================================

-- REPLACE THESE WITH ACTUAL UUIDs FROM RETURNING CLAUSE:
-- wannado_1_id = <UUID returned from Wanna Do 1 INSERT>
-- wannado_2_id = <UUID returned from Wanna Do 2 INSERT>
-- wannado_3_id = <UUID returned from Wanna Do 3 INSERT>

UPDATE website_content 
SET 
  wannado_highlight_1_id = '<REPLACE-WITH-WANNADO-1-UUID>',
  wannado_highlight_2_id = '<REPLACE-WITH-WANNADO-2-UUID>',
  wannado_highlight_3_id = '<REPLACE-WITH-WANNADO-3-UUID>'
WHERE user_id = 'da7a0001-0000-0000-0000-000000000001';

-- Verification
SELECT 
  wannado_highlight_1_id,
  wannado_highlight_2_id,
  wannado_highlight_3_id
FROM website_content
WHERE user_id = 'da7a0001-0000-0000-0000-000000000001';

-- Should return 3 valid UUIDs

