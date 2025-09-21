import axios from 'axios'

// Webhook configuration
const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL || 'https://hook.eu2.make.com/0wvie4o52e26wj2bh0smoodu2bsy2gg6'

// AirTable configuration (to be implemented)
const AIRTABLE_API_KEY = import.meta.env.VITE_AIRTABLE_API_KEY
const AIRTABLE_BASE_ID = import.meta.env.VITE_AIRTABLE_BASE_ID
const AIRTABLE_TABLE_NAME = import.meta.env.VITE_AIRTABLE_TABLE_NAME

/**
 * Submit booking to webhook
 */
export const submitBooking = async (bookingData) => {
  try {
    const response = await axios.post(WEBHOOK_URL, bookingData)
    return { success: true, data: response.data }
  } catch (error) {
    console.error('Booking submission error:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Fetch booked appointments from AirTable
 * @returns {Promise<Array>} Array of booked dates
 */
export const fetchBookedDates = async () => {
  // TODO: Implement AirTable integration
  // This is a placeholder that returns empty array
  // When AirTable is configured, this will fetch actual booked dates
  
  if (!AIRTABLE_API_KEY || !AIRTABLE_BASE_ID) {
    console.log('AirTable not configured yet')
    return []
  }
  
  try {
    // Example AirTable API call (to be implemented)
    // const response = await axios.get(
    //   `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${AIRTABLE_TABLE_NAME}`,
    //   {
    //     headers: {
    //       'Authorization': `Bearer ${AIRTABLE_API_KEY}`
    //     }
    //   }
    // )
    // return response.data.records.map(record => record.fields.date)
    
    return []
  } catch (error) {
    console.error('Error fetching booked dates:', error)
    return []
  }
}

/**
 * Upload image to temporary storage
 * Currently converts to base64, but could be extended to use cloud storage
 */
export const uploadImage = async (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onloadend = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}
