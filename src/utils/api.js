import axios from 'axios'

// Webhook configuration
const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL || 'https://hook.eu2.make.com/0wvie4o52e26wj2bh0smoodu2bsy2gg6'

// AirTable configuration
// Note: All environment variables must have VITE_ prefix in Vite applications
const AIRTABLE_API_KEY = import.meta.env.VITE_AIRTABLE_API_KEY
const AIRTABLE_BASE_ID = import.meta.env.VITE_AIRTABLE_BASE_ID
const AIRTABLE_TABLE_ID = import.meta.env.VITE_AIRTABLE_TABLE_TERMINKALENDER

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
 * Submit booking to AirTable
 * @param {Object} formData - Form data from booking modal
 * @param {Date} selectedDate - Selected appointment date
 * @param {File} uploadedFile - Optional uploaded reference image
 * @returns {Promise<Object>} Success status and response data
 */
export const submitBookingToAirTable = async (formData, selectedDate, uploadedFile) => {
  try {
    // Check if AirTable is configured
    if (!AIRTABLE_API_KEY || !AIRTABLE_BASE_ID || !AIRTABLE_TABLE_ID) {
      throw new Error('AirTable configuration is missing. Please configure environment variables.')
    }

    // Format date to ISO format for AirTable (YYYY-MM-DD)
    const year = selectedDate.getFullYear()
    const month = (selectedDate.getMonth() + 1).toString().padStart(2, '0')
    const day = selectedDate.getDate().toString().padStart(2, '0')
    const formattedDate = `${year}-${month}-${day}`

    // Prepare the fields for AirTable
    const fields = {
      'First Name': formData.vorname,
      'Last Name': formData.nachname,
      'Name': `${formData.vorname} ${formData.nachname}`, // Combined name for primary field
      'Phone Number': formData.telefon,
      'Appointment Date': formattedDate,
      'Beschreibung': formData.beschreibung,
      'Body Part': formData.koerperstelle,
      'Ungefähre Größe': formData.groesse,
      'Status': 'Lead' // Auto-set to "Lead"
    }

    // Add optional Tattoo Style if provided
    if (formData.tattooStil) {
      fields['Tattoo Style'] = formData.tattooStil
    }

    // Handle file upload if provided
    if (uploadedFile) {
      // For file uploads, AirTable requires a URL or we need to upload to a service first
      // For now, we'll note that the file was provided but not upload it
      // In production, you'd upload to a cloud service first and provide the URL
      console.log('File upload provided but not implemented for AirTable yet')
      // fields['Fotos'] = [{ url: 'URL_TO_UPLOADED_FILE' }]
    }

    // Make the API request to AirTable
    const response = await axios.post(
      `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${AIRTABLE_TABLE_ID}`,
      {
        fields: fields
      },
      {
        headers: {
          'Authorization': `Bearer ${AIRTABLE_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    )

    return { success: true, data: response.data }
  } catch (error) {
    console.error('AirTable submission error:', error)
    
    // Provide more specific error messages
    if (error.response) {
      // AirTable API returned an error
      const errorMessage = error.response.data?.error?.message || 'AirTable API error'
      return { success: false, error: errorMessage }
    } else if (error.request) {
      // Request was made but no response received
      return { success: false, error: 'Keine Antwort vom Server. Bitte überprüfen Sie Ihre Internetverbindung.' }
    } else {
      // Something else went wrong
      return { success: false, error: error.message || 'Ein unbekannter Fehler ist aufgetreten.' }
    }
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
