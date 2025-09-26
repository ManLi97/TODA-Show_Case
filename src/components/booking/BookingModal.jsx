import { useState } from 'react'
import { X, Upload, Check, AlertCircle } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { format } from 'date-fns'
import { de } from 'date-fns/locale'
import axios from 'axios'

const BookingModal = ({ isOpen, onClose, selectedDate }) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'success' | 'error' | null
  const [uploadedFile, setUploadedFile] = useState(null)
  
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
    
    try {
      // Convert file to base64 if exists
      let imageBase64 = ''
      if (uploadedFile) {
        const reader = new FileReader()
        imageBase64 = await new Promise((resolve) => {
          reader.onloadend = () => resolve(reader.result)
          reader.readAsDataURL(uploadedFile)
        })
      }
      
      // Prepare data for webhook
      const webhookData = {
        ...data,
        datum: format(selectedDate, 'dd.MM.yyyy'),
        referenzbild: imageBase64,
        timestamp: new Date().toISOString()
      }
      
      // Send to webhook
      const webhookUrl = import.meta.env.VITE_WEBHOOK_URL || 'https://hook.eu2.make.com/0wvie4o52e26wj2bh0smoodu2bsy2gg6'
      await axios.post(webhookUrl, webhookData)
      
      setSubmitStatus('success')
      setTimeout(() => {
        reset()
        setUploadedFile(null)
        onClose()
        setSubmitStatus(null)
      }, 3000)
    } catch (error) {
      console.error('Booking error:', error)
      setSubmitStatus('error')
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
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-text-body mb-2">
              Name *
            </label>
            <input
              type="text"
              {...register('name', { required: 'Name ist erforderlich' })}
              className="w-full px-4 py-2 bg-bg-primary rounded-lg border border-divider-light focus:border-accent-purple focus:outline-none"
            />
            {errors.name && (
              <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>
          
          {/* Email */}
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
              <span>Ein Fehler ist aufgetreten. Bitte versuche es erneut.</span>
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
