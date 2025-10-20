import { useState, useEffect } from 'react'
import Card from '../components/common/Card'
import Calendar from '../components/booking/Calendar'
import BookingModal from '../components/booking/BookingModal'
import { CalendarDays, Clock, Info } from 'lucide-react'
import { fetchBookedDates } from '../utils/api'

const BookingPage = () => {
  const [selectedDate, setSelectedDate] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [bookedDates, setBookedDates] = useState([])
  
  // Fetch booked dates from Supabase
  const loadBookedDates = async () => {
    const dates = await fetchBookedDates()
    setBookedDates(dates)
  }
  
  useEffect(() => {
    loadBookedDates()
  }, [])
  
  const handleDateSelect = (date) => {
    setSelectedDate(date)
    setIsModalOpen(true)
  }
  
  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedDate(null)
  }
  
  return (
    <div className="container-custom py-8">
      <div className="mb-8">
        <h1 className="text-accent-purple mb-2">Termin buchen</h1>
        <p className="text-xl text-gray-300">Wähle deinen Wunschtermin für dein neues Tattoo</p>
      </div>
      
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <Card>
            <div className="flex items-center gap-2 mb-6">
              <CalendarDays className="text-accent-purple" size={24} />
              <h2 className="text-xl font-semibold">Verfügbare Termine</h2>
            </div>
            <Calendar onDateSelect={handleDateSelect} bookedDates={bookedDates} />
          </Card>
        </div>
        
        {/* Info Sidebar */}
        <div className="space-y-6">
          {/* Booking Info */}
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <Info className="text-accent-purple" size={20} />
              <h3 className="font-semibold">Buchungsinformationen</h3>
            </div>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>• Termine sind verbindlich</li>
              <li>• Anzahlung von 50€ erforderlich</li>
              <li>• Stornierung bis 48h vorher möglich</li>
              <li>• Beratungsgespräch inklusive</li>
            </ul>
          </Card>
          
          {/* Studio Hours */}
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <Clock className="text-accent-purple" size={20} />
              <h3 className="font-semibold">Studio-Zeiten</h3>
            </div>
            <div className="space-y-2 text-sm text-gray-300">
              <div className="flex justify-between">
                <span>Mo - Fr</span>
                <span>10:00 - 19:00</span>
              </div>
              <div className="flex justify-between">
                <span>Samstag</span>
                <span>11:00 - 18:00</span>
              </div>
              <div className="flex justify-between">
                <span>Sonntag</span>
                <span>Geschlossen</span>
              </div>
            </div>
          </Card>
          
          {/* Contact */}
          <Card>
            <h3 className="font-semibold mb-4">Fragen?</h3>
            <p className="text-sm text-gray-300 mb-4">
              Bei Fragen zu Terminen oder deinem Tattoo-Projekt kannst du uns gerne kontaktieren.
            </p>
            <div className="space-y-2 text-sm">
              <a 
                href="tel:+49123456789" 
                className="block text-link-hover hover:text-accent-purple2 transition-colors"
              >
                📞 +49 123 456789
              </a>
              <a 
                href="mailto:info@dana-ink.com" 
                className="block text-link-hover hover:text-accent-purple2 transition-colors"
              >
                ✉️ info@dana-ink.com
              </a>
            </div>
          </Card>
        </div>
      </div>
      
      {/* Booking Modal */}
      <BookingModal 
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        selectedDate={selectedDate}
        onBookingSuccess={loadBookedDates}
      />
    </div>
  )
}

export default BookingPage
