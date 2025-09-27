import { useState } from 'react'
import { X, Upload, Check, AlertCircle } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { format } from 'date-fns'
import { de } from 'date-fns/locale'
import { submitBookingToAirTable } from '../../utils/api'

const BookingModal = ({ isOpen, onClose, selectedDate }) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'success' | 'error' | null
  const [uploadedFile, setUploadedFile] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm()
  
  if (!isOpen) return null
  
  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setUploadedFile(file)
    }
  }
  
  const onSubmit = async (data) => {
    setIsSubmitting(true)
    setSubmitStatus(null)
    setErrorMessage('')
    
    try {
      // Submit to AirTable
      const result = await submitBookingToAirTable(data, selectedDate, uploadedFile)
      
      if (result.success) {
        setSubmitStatus('success')
        setTimeout(() => {
          reset()
          setUploadedFile(null)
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
          
          {/* Phone */}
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
          
          {/* Tattoo Description */}
          <div>
            <label className="block text-sm font-medium text-text-body mb-2">
              Tattoo-Beschreibung *
            </label>
            <textarea
              {...register('beschreibung', { required: 'Beschreibung ist erforderlich' })}
              rows={4}
              className="w-full px-4 py-2 bg-bg-primary rounded-lg border border-divider-light focus:border-accent-purple focus:outline-none resize-none"
              placeholder="Beschreibe deine Tattoo-Idee..."
            />
            {errors.beschreibung && (
              <p className="text-red-400 text-sm mt-1">{errors.beschreibung.message}</p>
            )}
          </div>
          
          {/* Body Part */}
          <div>
            <label className="block text-sm font-medium text-text-body mb-2">
              Gewünschte Körperstelle *
            </label>
            <select
              {...register('koerperstelle', { required: 'Körperstelle ist erforderlich' })}
              className="w-full px-4 py-2 bg-bg-primary rounded-lg border border-divider-light focus:border-accent-purple focus:outline-none"
            >
              <option value="">Bitte wählen...</option>
              <option value="arm">Arm</option>
              <option value="bein">Bein</option>
              <option value="ruecken">Rücken</option>
              <option value="brust">Brust</option>
              <option value="schulter">Schulter</option>
              <option value="nacken">Nacken</option>
              <option value="hand">Hand</option>
              <option value="fuss">Fuß</option>
              <option value="andere">Andere</option>
            </select>
            {errors.koerperstelle && (
              <p className="text-red-400 text-sm mt-1">{errors.koerperstelle.message}</p>
            )}
          </div>
          
          {/* Tattoo Style (Optional) */}
          <div>
            <label className="block text-sm font-medium text-text-body mb-2">
              Tattoo-Stil (optional)
            </label>
            <input
              type="text"
              {...register('tattooStil')}
              className="w-full px-4 py-2 bg-bg-primary rounded-lg border border-divider-light focus:border-accent-purple focus:outline-none"
              placeholder="z.B. Realistisch, Traditional, Watercolor..."
            />
          </div>
          
          {/* Size */}
          <div>
            <label className="block text-sm font-medium text-text-body mb-2">
              Ungefähre Größe *
            </label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="klein"
                  {...register('groesse', { required: 'Größe ist erforderlich' })}
                  className="mr-2 text-accent-purple"
                />
                <span>Klein (bis 5cm)</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="mittel"
                  {...register('groesse', { required: 'Größe ist erforderlich' })}
                  className="mr-2 text-accent-purple"
                />
                <span>Mittel (5-15cm)</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="gross"
                  {...register('groesse', { required: 'Größe ist erforderlich' })}
                  className="mr-2 text-accent-purple"
                />
                <span>Groß (über 15cm)</span>
              </label>
            </div>
            {errors.groesse && (
              <p className="text-red-400 text-sm mt-1">{errors.groesse.message}</p>
            )}
          </div>
          
          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium text-text-body mb-2">
              Referenzbild hochladen
            </label>
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-bg-primary rounded-lg border border-divider-light hover:border-accent-purple cursor-pointer transition-colors"
              >
                <Upload size={20} />
                {uploadedFile ? uploadedFile.name : 'Datei auswählen'}
              </label>
            </div>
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
