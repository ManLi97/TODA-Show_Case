import axios from 'axios'
import { supabase } from './supabaseClient'

// Webhook configuration
const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL || 'https://hook.eu2.make.com/0wvie4o52e26wj2bh0smoodu2bsy2gg6'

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
 * Fetch booked appointments from Supabase
 * @returns {Promise<Array>} Array of booked dates
 */
export const fetchBookedDates = async () => {
  try {
    const { data, error } = await supabase
      .from('appointments')
      .select('appointment_date')
      .eq('status', 'active')
      .order('appointment_date', { ascending: true })

    if (error) throw error

    // Return array of date strings for calendar
    const bookedDates = data.map(apt => apt.appointment_date)
    
    // Remove duplicates
    return [...new Set(bookedDates)]
  } catch (error) {
    console.error('Error fetching booked dates:', error)
    return []
  }
}

/**
 * Submit booking to Supabase
 * @param {Object} formData - Form data from booking modal
 * @returns {Promise<Object>} Success status and response data
 */
export const submitBookingToSupabase = async (formData) => {
  try {
    // Format date to ISO format for Supabase (YYYY-MM-DD)
    const selectedDate = new Date(formData.selectedDate)
    const year = selectedDate.getFullYear()
    const month = (selectedDate.getMonth() + 1).toString().padStart(2, '0')
    const day = selectedDate.getDate().toString().padStart(2, '0')
    const formattedDate = `${year}-${month}-${day}`

    // Prepare the data for Supabase
    const appointmentData = {
      first_name: formData.vorname,
      last_name: formData.nachname,
      birth_date: formData.birthDate,
      email: formData.email,
      mobile_number: formData.telefon,
      tattoo_style: formData.tattooStil,
      color: formData.color === 'true' || formData.color === true,
      appointment_date: formattedDate,
      appointment_time: formData.selectedTime + ':00', // Add seconds for TIME format
      tattoo_duration: parseFloat(formData.duration),
      artist_notes: '',
      status: 'active'
    }

    const { data, error } = await supabase
      .from('appointments')
      .insert([appointmentData])
      .select()

    if (error) throw error
    
    return { success: true, data: data[0] }
  } catch (error) {
    console.error('Supabase submission error:', error)
    
    // Provide user-friendly error messages
    if (error.message) {
      return { success: false, error: error.message }
    } else {
      return { success: false, error: 'Ein unbekannter Fehler ist aufgetreten. Bitte versuche es später erneut.' }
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
