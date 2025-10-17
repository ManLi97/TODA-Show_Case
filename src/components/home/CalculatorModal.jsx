import { useState } from 'react'
import { X, ArrowLeft, Check, AlertCircle, Upload, Trash2 } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { uploadImage } from '../../utils/api'

// Style options - 4 tattoo styles
const STYLE_OPTIONS = [
  { value: 'ohr-gesicht-hand', label: 'Ohr/Gesicht/Hand', image: '/styles/ohr-gesicht-hand.jpg' },
  { value: 'fineline', label: 'Fineline', image: '/styles/fineline.jpg' },
  { value: 'ornamental', label: 'Ornamental', image: '/styles/ornamental.jpg' },
  { value: 'dotwork', label: 'Dotwork', image: '/styles/dotwork.jpg' }
]

// Size options
const SIZE_OPTIONS = [
  { value: '1-5', label: '1-5 cm', priceMin: 100, priceMax: 200 },
  { value: '5-10', label: '5-10 cm', priceMin: 200, priceMax: 350 },
  { value: '10-15', label: '10-15 cm', priceMin: 300, priceMax: 500 },
  { value: '15-20', label: '15-20 cm', priceMin: 450, priceMax: 700 },
  { value: '20-40', label: '20-40 cm', priceMin: 650, priceMax: 1200 },
  { value: '40+', label: '40+ cm', priceMin: 1000, priceMax: 2500 }
]

// Color options
const COLOR_OPTIONS = [
  { value: 'bw', label: 'Schwarz-Weiß' },
  { value: 'color', label: 'Farbig' },
  { value: 'mixed', label: 'Gemischt' },
  { value: 'unclear', label: 'Noch unklar' }
]

const CalculatorModal = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1) // 1-7 (7 = success screen)
  const [selectedStyle, setSelectedStyle] = useState(null)
  const [selectedSize, setSelectedSize] = useState(null)
  const [selectedColor, setSelectedColor] = useState(null)
  const [bodyImages, setBodyImages] = useState([null, null])
  const [bodyImagePreviews, setBodyImagePreviews] = useState([null, null])
  const [hasReferenceImages, setHasReferenceImages] = useState(null)
  const [inspirationImages, setInspirationImages] = useState([null, null, null])
  const [inspirationImagePreviews, setInspirationImagePreviews] = useState([null, null, null])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [imageError, setImageError] = useState('')
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState({ type: '', text: '' })
  const [descriptionError, setDescriptionError] = useState('')

  const { register, handleSubmit, formState: { errors }, reset, getValues, trigger } = useForm()

  if (!isOpen) return null

  const displayToast = (type, text) => {
    setToastMessage({ type, text })
    setShowToast(true)
    setTimeout(() => {
      setShowToast(false)
    }, 4000)
  }

  const handleBack = () => {
    if (step > 1 && step < 7) {
      setStep(step - 1)
    }
  }

  const handleContinueFromStep1 = () => {
    setStep(2)
  }

  const handleContinueFromStep2 = () => {
    if (!bodyImages[0] || !bodyImages[1]) {
      setImageError('Bitte lade 2 Bilder der Körperstelle hoch, um fortzufahren')
      return
    }
    setImageError('')
    setStep(3)
  }

  const handleContinueFromStep3 = () => {
    if (!selectedStyle) {
      displayToast('error', 'Bitte wähle einen Stil aus')
      return
    }
    setStep(4)
  }

  const handleContinueFromStep4 = () => {
    if (!selectedSize) {
      displayToast('error', 'Bitte wähle eine Größe aus')
      return
    }
    if (!selectedColor) {
      displayToast('error', 'Bitte wähle eine Farboption aus')
      return
    }
    setStep(5)
  }

  const handleContinueFromStep5 = async () => {
    // Validate description
    const description = getValues('description')
    if (!description || description.trim() === '') {
      setDescriptionError('Beschreibung ist erforderlich')
      return
    }
    setDescriptionError('')

    // Check if reference images question is answered
    if (hasReferenceImages === null) {
      displayToast('error', 'Bitte beantworte die Frage zu Referenzbildern')
      return
    }

    // If YES to reference images, check if at least one image is uploaded
    if (hasReferenceImages === true) {
      const hasAtLeastOneImage = inspirationImages.some(img => img !== null)
      if (!hasAtLeastOneImage) {
        displayToast('error', 'Bitte lade mindestens ein Referenzbild hoch oder wähle "NEIN"')
        return
      }
    }

    setStep(6)
  }

  const handleBodyImageChange = (index, e) => {
    const file = e.target.files[0]
    if (file) {
      setImageError('')
      const newBodyImages = [...bodyImages]
      newBodyImages[index] = file
      setBodyImages(newBodyImages)

      const reader = new FileReader()
      reader.onloadend = () => {
        const newPreviews = [...bodyImagePreviews]
        newPreviews[index] = reader.result
        setBodyImagePreviews(newPreviews)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveBodyImage = (index) => {
    const newBodyImages = [...bodyImages]
    newBodyImages[index] = null
    setBodyImages(newBodyImages)
    
    const newPreviews = [...bodyImagePreviews]
    newPreviews[index] = null
    setBodyImagePreviews(newPreviews)
  }

  const handleInspirationImageChange = (index, e) => {
    const file = e.target.files[0]
    if (file) {
      const newInspirationImages = [...inspirationImages]
      newInspirationImages[index] = file
      setInspirationImages(newInspirationImages)

      const reader = new FileReader()
      reader.onloadend = () => {
        const newPreviews = [...inspirationImagePreviews]
        newPreviews[index] = reader.result
        setInspirationImagePreviews(newPreviews)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveInspirationImage = (index) => {
    const newInspirationImages = [...inspirationImages]
    newInspirationImages[index] = null
    setInspirationImages(newInspirationImages)
    
    const newPreviews = [...inspirationImagePreviews]
    newPreviews[index] = null
    setInspirationImagePreviews(newPreviews)
  }

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      // Convert images to base64
      const bodyImage1 = await uploadImage(bodyImages[0])
      const bodyImage2 = await uploadImage(bodyImages[1])
      
      const inspirationImage1 = inspirationImages[0] ? await uploadImage(inspirationImages[0]) : ''
      const inspirationImage2 = inspirationImages[1] ? await uploadImage(inspirationImages[1]) : ''
      const inspirationImage3 = inspirationImages[2] ? await uploadImage(inspirationImages[2]) : ''

      // Prepare lead data (NO PRICE CALCULATION)
      const leadData = {
        name: data.name,
        email: data.email,
        phone: data.phone,
        bodyPart: 'Nicht angegeben',
        style: selectedStyle,
        size: selectedSize,
        color: selectedColor,
        description: data.description,
        hasExistingTattoo: data.hasExistingTattoo,
        availability: data.availability || '',
        bodyImage1,
        bodyImage2,
        inspirationImage1,
        inspirationImage2,
        inspirationImage3,
        timestamp: new Date().toISOString(),
        source: 'price_calculator'
      }

      // TODO: Send to Airtable Leads table when it exists
      console.log('Calculator lead data to be saved:', leadData)

      setSubmitStatus('success')
      setStep(7) // Go to success screen
    } catch (error) {
      console.error('Submission error:', error)
      setSubmitStatus('error')
      displayToast('error', 'Ein Fehler ist aufgetreten. Bitte versuche es erneut.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    setStep(1)
    setSelectedStyle(null)
    setSelectedSize(null)
    setSelectedColor(null)
    setBodyImages([null, null])
    setBodyImagePreviews([null, null])
    setHasReferenceImages(null)
    setInspirationImages([null, null, null])
    setInspirationImagePreviews([null, null, null])
    setSubmitStatus(null)
    setImageError('')
    setDescriptionError('')
    setShowToast(false)
    setToastMessage({ type: '', text: '' })
    reset()
    onClose()
  }

  const totalSteps = 6
  const progressPercentage = step <= 6 ? (step / totalSteps) * 100 : 100

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
      {/* Toast Notification */}
      {showToast && (
        <div className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-[60] animate-slide-down ${
          toastMessage.type === 'success' ? 'bg-green-900/95' : 'bg-red-900/95'
        } backdrop-blur-sm text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 min-w-[320px] border ${
          toastMessage.type === 'success' ? 'border-green-500/50' : 'border-red-500/50'
        }`}>
          {toastMessage.type === 'success' ? (
            <Check size={24} className="flex-shrink-0 text-green-400" />
          ) : (
            <AlertCircle size={24} className="flex-shrink-0 text-red-400" />
          )}
          <span className="font-medium">{toastMessage.text}</span>
        </div>
      )}
      
      <div className="bg-bg-secondary rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-bg-secondary border-b border-divider-light p-6 z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              {step > 1 && step < 7 && (
                <button
                  onClick={handleBack}
                  className="p-2 rounded-lg hover:bg-bg-primary transition-colors"
                >
                  <ArrowLeft size={24} />
                </button>
              )}
              <h2 className="text-2xl font-bold text-accent-purple">Mein Tattoo kalkulieren lassen</h2>
            </div>
            <button
              onClick={handleClose}
              className="p-2 rounded-lg hover:bg-bg-primary transition-colors"
            >
              <X size={24} />
            </button>
          </div>
          
          {/* Progress Bar */}
          {step < 7 && (
            <>
              <div className="w-full bg-bg-primary rounded-full h-2">
                <div
                  className="bg-accent-purple h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <p className="text-sm text-gray-400 mt-2">Schritt {step} von {totalSteps}</p>
            </>
          )}
        </div>

        {/* Step Content */}
        <div className="p-6">
          {/* Step 1: Body Part Selection - PLACEHOLDER */}
          {step === 1 && (
            <div>
              <h3 className="text-xl font-semibold mb-2">Wo möchtest du dein Tattoo haben?</h3>
              <p className="text-gray-400 mb-6">
                Die Körperauswahl wird in Kürze verfügbar sein.
              </p>

              {/* Placeholder Box */}
              <div className="mb-6 bg-bg-primary rounded-lg border-2 border-dashed border-divider-light p-16 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4 opacity-20">🧍</div>
                  <p className="text-gray-500 text-lg font-medium">
                    Hier kommt das Körpermodell
                  </p>
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                className="w-full py-3 bg-cta text-white rounded-lg font-semibold hover:bg-cta-hover transition-colors"
              >
                Weiter
              </button>
            </div>
          )}

          {/* Step 2: Body Part Photos */}
          {step === 2 && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold">Lade 2 Fotos der zu tattoowierenden Stelle hoch</h3>
              <p className="text-gray-400">
                Dana benötigt diese, um Proportionen und Hauttyp einzuschätzen
              </p>

              <div className="grid grid-cols-2 gap-4">
                {[0, 1].map((index) => (
                  <div key={index} className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleBodyImageChange(index, e)}
                      className="hidden"
                      id={`body-image-${index}`}
                    />
                    {bodyImagePreviews[index] ? (
                      <div className="relative group">
                        <img
                          src={bodyImagePreviews[index]}
                          alt={`Body preview ${index + 1}`}
                          className="w-full h-40 object-cover rounded-lg border-2 border-accent-purple"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveBodyImage(index)}
                          className="absolute top-2 right-2 p-2 bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                        >
                          <Trash2 size={16} />
                        </button>
                        <div className="absolute bottom-2 left-2 right-2 bg-black/70 backdrop-blur-sm rounded px-2 py-1 text-xs truncate">
                          {bodyImages[index]?.name}
                        </div>
                      </div>
                    ) : (
                      <label
                        htmlFor={`body-image-${index}`}
                        className="flex flex-col items-center justify-center gap-2 w-full h-40 bg-bg-primary rounded-lg border-2 border-dashed border-divider-light hover:border-accent-purple cursor-pointer transition-colors"
                      >
                        <Upload size={24} className="text-gray-400" />
                        <span className="text-sm text-gray-400">Bild {index + 1} hochladen</span>
                      </label>
                    )}
                  </div>
                ))}
              </div>
              {imageError && (
                <p className="text-red-400 text-sm mt-2 flex items-center gap-1">
                  <AlertCircle size={14} />
                  {imageError}
                </p>
              )}

              <button
                onClick={handleContinueFromStep2}
                className="w-full py-3 bg-cta text-white rounded-lg font-semibold hover:bg-cta-hover transition-colors"
              >
                Weiter
              </button>
            </div>
          )}

          {/* Step 3: Style Selection */}
          {step === 3 && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold">Wähle deinen Stil</h3>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {STYLE_OPTIONS.map((style) => (
                  <button
                    key={style.value}
                    onClick={() => setSelectedStyle(style.value)}
                    className={`p-4 rounded-lg border-2 transition-all hover:scale-105 ${
                      selectedStyle === style.value
                        ? 'border-accent-purple bg-accent-purple/10'
                        : 'border-divider-light bg-bg-primary hover:border-accent-purple'
                    }`}
                  >
                    <div className="aspect-square bg-bg-primary rounded-lg mb-3 flex items-center justify-center">
                      {/* Placeholder for style image */}
                      <span className="text-3xl opacity-50">🎨</span>
                    </div>
                    <p className="font-semibold text-center text-sm">{style.label}</p>
                  </button>
                ))}
              </div>

              <button
                onClick={handleContinueFromStep3}
                className="w-full py-3 bg-cta text-white rounded-lg font-semibold hover:bg-cta-hover transition-colors"
              >
                Weiter
              </button>
            </div>
          )}

          {/* Step 4: Color & Size */}
          {step === 4 && (
            <div className="space-y-8">
              <h3 className="text-xl font-semibold">Farbe & Größe</h3>

              {/* Color Selection */}
              <div>
                <label className="block text-sm font-medium text-text-body mb-3">
                  Farbe *
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {COLOR_OPTIONS.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => setSelectedColor(color.value)}
                      className={`p-4 rounded-lg border-2 transition-all hover:scale-105 ${
                        selectedColor === color.value
                          ? 'border-accent-purple bg-accent-purple/10'
                          : 'border-divider-light bg-bg-primary hover:border-accent-purple'
                      }`}
                    >
                      <p className="font-semibold text-center">{color.label}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div>
                <label className="block text-sm font-medium text-text-body mb-3">
                  Größe *
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {SIZE_OPTIONS.map((size) => (
                    <button
                      key={size.value}
                      onClick={() => setSelectedSize(size.value)}
                      className={`p-4 rounded-lg border-2 transition-all hover:scale-105 ${
                        selectedSize === size.value
                          ? 'border-accent-purple bg-accent-purple/10'
                          : 'border-divider-light bg-bg-primary hover:border-accent-purple'
                      }`}
                    >
                      <p className="font-bold text-lg text-center">{size.label}</p>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleContinueFromStep4}
                className="w-full py-3 bg-cta text-white rounded-lg font-semibold hover:bg-cta-hover transition-colors"
              >
                Weiter
              </button>
            </div>
          )}

          {/* Step 5: Description & Reference Images */}
          {step === 5 && (
            <div className="space-y-6">
              <h3 className="text-xl font-semibold">Beschreibe deine Tattoo-Idee</h3>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-text-body mb-2">
                  Beschreibung *
                </label>
                <p className="text-xs text-gray-400 mb-3">
                  Beschreibe deine Idee so detailliert wie möglich (Motiv, Stil, besondere Wünsche)
                </p>
                <textarea
                  {...register('description', { required: 'Beschreibung ist erforderlich' })}
                  rows={5}
                  className="w-full px-4 py-3 bg-bg-primary rounded-lg border border-divider-light focus:border-accent-purple focus:outline-none resize-none transition-colors"
                  placeholder="z.B. Ich möchte eine realistische Rose mit feinen Details..."
                  onChange={() => setDescriptionError('')}
                />
                {(errors.description || descriptionError) && (
                  <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                    <AlertCircle size={14} />
                    {descriptionError || errors.description?.message}
                  </p>
                )}
              </div>

              {/* Reference Images Question */}
              <div>
                <label className="block text-sm font-medium text-text-body mb-3">
                  Hast du Referenzbilder? *
                </label>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setHasReferenceImages(true)}
                    className={`flex-1 py-3 px-6 rounded-lg border-2 font-semibold transition-all ${
                      hasReferenceImages === true
                        ? 'border-accent-purple bg-accent-purple/10'
                        : 'border-divider-light bg-bg-primary hover:border-accent-purple'
                    }`}
                  >
                    JA
                  </button>
                  <button
                    type="button"
                    onClick={() => setHasReferenceImages(false)}
                    className={`flex-1 py-3 px-6 rounded-lg border-2 font-semibold transition-all ${
                      hasReferenceImages === false
                        ? 'border-accent-purple bg-accent-purple/10'
                        : 'border-divider-light bg-bg-primary hover:border-accent-purple'
                    }`}
                  >
                    NEIN
                  </button>
                </div>
              </div>

              {/* Reference Images Upload (shown only if YES) */}
              {hasReferenceImages === true && (
                <div>
                  <label className="block text-sm font-medium text-text-body mb-2">
                    Referenzbilder (optional, bis zu 3 Bilder)
                  </label>
                  <div className="grid grid-cols-3 gap-4">
                    {[0, 1, 2].map((index) => (
                      <div key={index} className="relative">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleInspirationImageChange(index, e)}
                          className="hidden"
                          id={`inspiration-image-${index}`}
                        />
                        {inspirationImagePreviews[index] ? (
                          <div className="relative group">
                            <img
                              src={inspirationImagePreviews[index]}
                              alt={`Inspiration preview ${index + 1}`}
                              className="w-full h-32 object-cover rounded-lg border-2 border-accent-purple"
                            />
                            <button
                              type="button"
                              onClick={() => handleRemoveInspirationImage(index)}
                              className="absolute top-2 right-2 p-2 bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                            >
                              <Trash2 size={16} />
                            </button>
                            <div className="absolute bottom-2 left-2 right-2 bg-black/70 backdrop-blur-sm rounded px-2 py-1 text-xs truncate">
                              {inspirationImages[index]?.name}
                            </div>
                          </div>
                        ) : (
                          <label
                            htmlFor={`inspiration-image-${index}`}
                            className="flex flex-col items-center justify-center gap-2 w-full h-32 bg-bg-primary rounded-lg border-2 border-dashed border-divider-light hover:border-accent-purple cursor-pointer transition-colors"
                          >
                            <Upload size={20} className="text-gray-400" />
                            <span className="text-xs text-gray-400">Bild {index + 1}</span>
                          </label>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={handleContinueFromStep5}
                className="w-full py-3 bg-cta text-white rounded-lg font-semibold hover:bg-cta-hover transition-colors"
              >
                Weiter
              </button>
            </div>
          )}

          {/* Step 6: Contact Information */}
          {step === 6 && (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <h3 className="text-xl font-semibold">Kontaktdaten</h3>
              <p className="text-gray-400">Fast geschafft! Lass uns deine Kontaktdaten wissen.</p>

              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-text-body mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  {...register('name', { required: 'Name ist erforderlich' })}
                  className="w-full px-4 py-3 bg-bg-primary rounded-lg border border-divider-light focus:border-accent-purple focus:outline-none transition-colors"
                  placeholder="Dein Name"
                />
                {errors.name && (
                  <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                    <AlertCircle size={14} />
                    {errors.name.message}
                  </p>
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
                  className="w-full px-4 py-3 bg-bg-primary rounded-lg border border-divider-light focus:border-accent-purple focus:outline-none transition-colors"
                  placeholder="deine@email.de"
                />
                {errors.email && (
                  <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                    <AlertCircle size={14} />
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-text-body mb-2">
                  Telefon *
                </label>
                <input
                  type="tel"
                  {...register('phone', { 
                    required: 'Telefonnummer ist erforderlich',
                    pattern: {
                      value: /^[+]?[\d\s\-\(\)]+$/,
                      message: 'Bitte gib eine gültige Telefonnummer ein (nur Zahlen, +, -, Leerzeichen)'
                    },
                    minLength: {
                      value: 5,
                      message: 'Telefonnummer muss mindestens 5 Zeichen lang sein'
                    }
                  })}
                  className="w-full px-4 py-3 bg-bg-primary rounded-lg border border-divider-light focus:border-accent-purple focus:outline-none transition-colors"
                  placeholder="+49 123 456789"
                />
                {errors.phone && (
                  <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                    <AlertCircle size={14} />
                    {errors.phone.message}
                  </p>
                )}
              </div>

              {/* Existing Tattoo Question */}
              <div>
                <label className="block text-sm font-medium text-text-body mb-3">
                  Hast du bereits ein Tattoo? *
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      value="yes"
                      {...register('hasExistingTattoo', { required: 'Bitte wähle eine Option' })}
                      className="w-4 h-4 text-accent-purple focus:ring-accent-purple"
                    />
                    <span>Ja</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      value="no"
                      {...register('hasExistingTattoo', { required: 'Bitte wähle eine Option' })}
                      className="w-4 h-4 text-accent-purple focus:ring-accent-purple"
                    />
                    <span>Nein</span>
                  </label>
                </div>
                {errors.hasExistingTattoo && (
                  <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                    <AlertCircle size={14} />
                    {errors.hasExistingTattoo.message}
                  </p>
                )}
              </div>

              {/* Zeitliche Verfügbarkeit */}
              <div>
                <label className="block text-sm font-medium text-text-body mb-2">
                  Zeitliche Verfügbarkeit (optional)
                </label>
                <textarea
                  {...register('availability')}
                  rows={3}
                  className="w-full px-4 py-3 bg-bg-primary rounded-lg border border-divider-light focus:border-accent-purple focus:outline-none resize-none transition-colors"
                  placeholder="z.B.: Wochentags ab 15 Uhr"
                />
              </div>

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
                {isSubmitting ? 'Wird gesendet...' : 'Absenden'}
              </button>
            </form>
          )}

          {/* Step 7: Success Screen */}
          {step === 7 && (
            <div className="text-center py-8">
              <div className="mb-8">
                <div className="w-20 h-20 mx-auto mb-4 bg-green-500/20 rounded-full flex items-center justify-center">
                  <Check size={40} className="text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-accent-purple mb-4">
                  Anfrage erfolgreich versendet!
                </h3>
              </div>

              {/* Info Box */}
              <div className="mb-8">
                <div className="bg-bg-primary rounded-lg p-6 border border-divider-light">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">📧</span>
                    <div className="text-left flex-1">
                      <p className="text-text-body font-medium">
                        Dana meldet sich innerhalb von 12 Stunden mit einem exakten Preis.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={handleClose}
                className="w-full py-3 bg-cta text-white rounded-lg font-semibold hover:bg-cta-hover transition-colors"
              >
                Modal schließen
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CalculatorModal

