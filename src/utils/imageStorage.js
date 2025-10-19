import { supabase } from '../lib/supabaseClient'

/**
 * Convert base64 data URL to Blob
 * @param {string} base64DataUrl - Base64 encoded data URL (e.g., "data:image/png;base64,...")
 * @returns {Blob} - Blob object with correct MIME type
 */
function base64ToBlob(base64DataUrl) {
  // Extract content type and base64 data
  const parts = base64DataUrl.split(';base64,')
  const contentType = parts[0].split(':')[1]
  const base64Data = parts[1]
  
  // Convert base64 to binary
  const byteCharacters = atob(base64Data)
  const byteArrays = []
  
  for (let i = 0; i < byteCharacters.length; i++) {
    byteArrays.push(byteCharacters.charCodeAt(i))
  }
  
  const byteArray = new Uint8Array(byteArrays)
  return new Blob([byteArray], { type: contentType })
}

/**
 * Upload a single image to Supabase Storage
 * @param {string} base64Image - Base64 encoded image data URL
 * @param {string} filenamePrefix - Prefix for the filename (e.g., 'body_1', 'inspiration_1')
 * @returns {Promise<string|null>} - Public URL of uploaded image or null if image is empty
 */
export async function uploadImageToStorage(base64Image, filenamePrefix) {
  // Handle null/empty images (optional images)
  if (!base64Image || base64Image === '') {
    return null
  }
  
  try {
    // Convert base64 to blob
    const blob = base64ToBlob(base64Image)
    
    // Extract file extension from MIME type
    const mimeType = blob.type
    const extension = mimeType.split('/')[1] || 'png'
    
    // Generate unique filename: timestamp_random_prefix.ext
    const timestamp = Date.now()
    const randomString = Math.random().toString(36).substring(2, 9)
    const filename = `${timestamp}_${randomString}_${filenamePrefix}.${extension}`
    
    console.log(`Uploading image: ${filename}`)
    
    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from('tattoo-request-images')
      .upload(filename, blob, {
        contentType: mimeType,
        cacheControl: '3600',
        upsert: false
      })
    
    if (error) {
      console.error(`Error uploading ${filenamePrefix}:`, error)
      throw new Error(`Failed to upload ${filenamePrefix}: ${error.message}`)
    }
    
    // Get public URL
    const { data: urlData } = supabase.storage
      .from('tattoo-request-images')
      .getPublicUrl(data.path)
    
    console.log(`Successfully uploaded ${filenamePrefix}: ${urlData.publicUrl}`)
    return urlData.publicUrl
    
  } catch (error) {
    console.error(`Error in uploadImageToStorage for ${filenamePrefix}:`, error)
    throw error
  }
}

/**
 * Upload all request images in parallel
 * @param {Object} imagesObject - Object containing all images
 * @param {string} imagesObject.bodyImage1 - Base64 body image 1 (required)
 * @param {string} imagesObject.bodyImage2 - Base64 body image 2 (required)
 * @param {string} imagesObject.inspirationImage1 - Base64 inspiration image 1 (optional)
 * @param {string} imagesObject.inspirationImage2 - Base64 inspiration image 2 (optional)
 * @param {string} imagesObject.inspirationImage3 - Base64 inspiration image 3 (optional)
 * @returns {Promise<Object>} - Object with URLs for all images
 */
export async function uploadRequestImages(imagesObject) {
  try {
    console.log('Starting parallel image upload...')
    
    // Upload all images in parallel
    const [
      body_image_1,
      body_image_2,
      inspiration_image_1,
      inspiration_image_2,
      inspiration_image_3
    ] = await Promise.all([
      uploadImageToStorage(imagesObject.bodyImage1, 'body_1'),
      uploadImageToStorage(imagesObject.bodyImage2, 'body_2'),
      uploadImageToStorage(imagesObject.inspirationImage1, 'inspiration_1'),
      uploadImageToStorage(imagesObject.inspirationImage2, 'inspiration_2'),
      uploadImageToStorage(imagesObject.inspirationImage3, 'inspiration_3')
    ])
    
    console.log('All images uploaded successfully')
    
    return {
      body_image_1,
      body_image_2,
      inspiration_image_1,
      inspiration_image_2,
      inspiration_image_3
    }
    
  } catch (error) {
    console.error('Error uploading images:', error)
    throw new Error(`Image upload failed: ${error.message}`)
  }
}

