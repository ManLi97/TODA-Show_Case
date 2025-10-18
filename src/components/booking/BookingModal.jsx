import { useState } from 'react'
import { X, Check, AlertCircle } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { format } from 'date-fns'
import { de } from 'date-fns/locale'
import { submitBookingToSupabase } from '../../utils/api'

const BookingModal = ({ isOpen, onClose, selectedDate, onBookingSuccess }) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'success' | 'error' | null
  const [errorMessage, setErrorMessage] = useState('')
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm()
  
  if (!isOpen) return null
  
  const onSubmit = async (data) => {
    setIsSubmitting(true)
    setSubmitStatus(null)
    setErrorMessage('')
    
    try {
      // Submit to Supabase
      const result = await submitBookingToSupabase({
        ...data,
        selectedDate: selectedDate
      })
      
      if (result.success) {
        setSubmitStatus('success')
        
        // Refresh parent calendar
        if (onBookingSuccess) {
          onBookingSuccess()
        }
        
        setTimeout(() => {
          reset()
          onClose()
          setSubmitStatus(null)
          setErrorMessage('')
        }, 3000)
      } else {
        console.error('Booking error:', result.error)
        setSubmitStatus('error')
        setErrorMessage(result.error || 'Ein Fehler ist aufgetreten. Bitte versuche es erneut.')
      }
    } catch (error) {
      console.error('Booking error:', error)
      setSubmitStatus('error')
      setErrorMessage('Ein unerwarteter Fehler ist aufgetreten. Bitte versuche es später erneut.')
    } finally {
      setIsSubmitting(false)
    }
  }
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
      <div className="bg-bg-secondary rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-bg-secondary border-b border-divider-light p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-accent-purple">Termin buchen</h2>
            <p className="text-text-body-2 mt-1">
              {selectedDate && format(selectedDate, 'EEEE, dd. MMMM yyyy', { locale: de })}
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-bg-primary transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        
        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          {/* First Name and Last Name */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-body mb-2">
                Vorname *
              </label>
              <input
                type="text"
                {...register('vorname', { required: 'Vorname ist erforderlich' })}
                className="w-full px-4 py-2 bg-bg-primary rounded-lg border border-divider-light focus:border-accent-purple focus:outline-none"
              />
              {errors.vorname && (
                <p className="text-red-400 text-sm mt-1">{errors.vorname.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-text-body mb-2">
                Nachname *
              </label>
              <input
                type="text"
                {...register('nachname', { required: 'Nachname ist erforderlich' })}
                className="w-full px-4 py-2 bg-bg-primary rounded-lg border border-divider-light focus:border-accent-purple focus:outline-none"
              />
              {errors.nachname && (
                <p className="text-red-400 text-sm mt-1">{errors.nachname.message}</p>
              )}
            </div>
          </div>
          
          {/* Birth Date */}
          <div>
            <label className="block text-sm font-medium text-text-body mb-2">
              Geburtsdatum *
            </label>
            <input
              type="date"
              {...register('birthDate', { 
                required: 'Geburtsdatum ist erforderlich',
                validate: (value) => {
                  const today = new Date()
                  const birthDate = new Date(value)
                  const age = today.getFullYear() - birthDate.getFullYear()
                  const monthDiff = today.getMonth() - birthDate.getMonth()
                  const dayDiff = today.getDate() - birthDate.getDate()
                  const actualAge = monthDiff < 0 || (monthDiff === 0 && dayDiff < 0) ? age - 1 : age
                  return actualAge >= 18 || 'Du musst mindestens 18 Jahre alt sein'
                }
              })}
              className="w-full px-4 py-2 bg-bg-primary rounded-lg border border-divider-light focus:border-accent-purple focus:outline-none"
            />
            {errors.birthDate && (
              <p className="text-red-400 text-sm mt-1">{errors.birthDate.message}</p>
            )}
          </div>
          
          {/* Phone and Email */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-body mb-2">
                Telefon *
              </label>
              <input
                type="tel"
                {...register('telefon', { required: 'Telefonnummer ist erforderlich' })}
                className="w-full px-4 py-2 bg-bg-primary rounded-lg border border-divider-light focus:border-accent-purple focus:outline-none"
              />
              {errors.telefon && (
                <p className="text-red-400 text-sm mt-1">{errors.telefon.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-text-body mb-2">
                E-Mail *
              </label>
              <input
                type="email"
                {...register('email', { 
                  required: 'E-Mail ist erforderlich',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Ungültige E-Mail-Adresse'
                  }
                })}
                className="w-full px-4 py-2 bg-bg-primary rounded-lg border border-divider-light focus:border-accent-purple focus:outline-none"
              />
              {errors.email && (
                <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>
          </div>
          
          {/* Appointment Time */}
          <div>
            <label className="block text-sm font-medium text-text-body mb-2">
              Gewünschte Uhrzeit *
            </label>
            <select
              {...register('selectedTime', { required: 'Uhrzeit ist erforderlich' })}
              className="w-full px-4 py-2 bg-bg-primary rounded-lg border border-divider-light focus:border-accent-purple focus:outline-none"
            >
              <option value="">Bitte wählen...</option>
              <option value="10:00">10:00</option>
              <option value="11:00">11:00</option>
              <option value="12:00">12:00</option>
              <option value="13:00">13:00</option>
              <option value="14:00">14:00</option>
              <option value="15:00">15:00</option>
              <option value="16:00">16:00</option>
              <option value="17:00">17:00</option>
            </select>
            {errors.selectedTime && (
              <p className="text-red-400 text-sm mt-1">{errors.selectedTime.message}</p>
            )}
          </div>
          
          {/* Tattoo Style (Required) */}
          <div>
            <label className="block text-sm font-medium text-text-body mb-2">
              Tattoo-Stil *
            </label>
            <input
              type="text"
              {...register('tattooStil', { required: 'Tattoo-Stil ist erforderlich' })}
              className="w-full px-4 py-2 bg-bg-primary rounded-lg border border-divider-light focus:border-accent-purple focus:outline-none"
              placeholder="z.B. Realistisch, Traditional, Watercolor..."
            />
            {errors.tattooStil && (
              <p className="text-red-400 text-sm mt-1">{errors.tattooStil.message}</p>
            )}
          </div>
          
          {/* Color */}
          <div>
            <label className="block text-sm font-medium text-text-body mb-2">
              Farbe *
            </label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="true"
                  {...register('color', { required: 'Bitte wähle eine Option' })}
                  className="mr-2 text-accent-purple"
                />
                <span>Farbig</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="false"
                  {...register('color', { required: 'Bitte wähle eine Option' })}
                  className="mr-2 text-accent-purple"
                />
                <span>Schwarz-Weiß</span>
              </label>
            </div>
            {errors.color && (
              <p className="text-red-400 text-sm mt-1">{errors.color.message}</p>
            )}
          </div>
          
          {/* Tattoo Duration */}
          <div>
            <label className="block text-sm font-medium text-text-body mb-2">
              Geschätzte Dauer *
            </label>
            <select
              {...register('duration', { required: 'Dauer ist erforderlich' })}
              className="w-full px-4 py-2 bg-bg-primary rounded-lg border border-divider-light focus:border-accent-purple focus:outline-none"
            >
              <option value="">Bitte wählen...</option>
              <option value="1">1 Stunde</option>
              <option value="1.5">1,5 Stunden</option>
              <option value="2">2 Stunden</option>
              <option value="2.5">2,5 Stunden</option>
              <option value="3">3 Stunden</option>
              <option value="3.5">3,5 Stunden</option>
              <option value="4">4 Stunden</option>
              <option value="5">5 Stunden</option>
              <option value="6">6+ Stunden</option>
            </select>
            {errors.duration && (
              <p className="text-red-400 text-sm mt-1">{errors.duration.message}</p>
            )}
          </div>
          
          {/* Submit Status Messages */}
          {submitStatus === 'success' && (
            <div className="flex items-center gap-2 p-4 bg-green-900/30 text-green-400 rounded-lg">
              <Check size={20} />
              <span>Termin erfolgreich gebucht! Du erhältst in Kürze eine Bestätigung.</span>
            </div>
          )}
          
          {submitStatus === 'error' && (
            <div className="flex items-center gap-2 p-4 bg-red-900/30 text-red-400 rounded-lg">
              <AlertCircle size={20} />
              <span>{errorMessage || 'Ein Fehler ist aufgetreten. Bitte versuche es erneut.'}</span>
            </div>
          )}
          
          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || submitStatus === 'success'}
            className={`w-full py-3 rounded-lg font-semibold transition-colors ${
              isSubmitting || submitStatus === 'success'
                ? 'bg-accent-gray cursor-not-allowed'
                : 'bg-cta text-white hover:bg-cta-hover'
            }`}
          >
            {isSubmitting ? 'Wird gesendet...' : 'Termin buchen'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default BookingModal
