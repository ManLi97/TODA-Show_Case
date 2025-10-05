import { useState } from 'react'
import { X, ArrowLeft, Check, AlertCircle, Upload, Sparkles, Image as ImageIcon, Trash2 } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { uploadImage } from '../../utils/api'

const BUDGET_OPTIONS = [
  { value: '100', label: '100€', description: 'Kleine Designs' },
  { value: '150', label: '150€', description: 'Mittlere Designs' },
  { value: '200', label: '200€', description: 'Größere Designs' },
  { value: '250', label: '250€', description: 'Komplexe Designs' },
  { value: '300+', label: 'Über 300€', description: 'Große & detaillierte Tattoos' }
]

// Placeholder example images - to be replaced with real images
const EXAMPLE_IMAGES = {
  '100': ['/examples/100-1.jpg', '/examples/100-2.jpg', '/examples/100-3.jpg'],
  '150': ['/examples/150-1.jpg', '/examples/150-2.jpg', '/examples/150-3.jpg'],
  '200': ['/examples/200-1.jpg', '/examples/200-2.jpg', '/examples/200-3.jpg'],
  '250': ['/examples/250-1.jpg', '/examples/250-2.jpg', '/examples/250-3.jpg']
}

// Placeholder wannadoos - to be replaced with real data from backend/database
const WANNADOOS = {
  '100': [
    { id: 1, image: '/wannadoos/w1.jpg', name: 'Small Heart' },
    { id: 2, image: '/wannadoos/w2.jpg', name: 'Tiny Star' }
  ],
  '150': [
    { id: 3, image: '/wannadoos/w3.jpg', name: 'Medium Flower' },
    { id: 4, image: '/wannadoos/w4.jpg', name: 'Small Dragon' }
  ],
  '200': [
    { id: 5, image: '/wannadoos/w5.jpg', name: 'Large Mandala' },
    { id: 6, image: '/wannadoos/w6.jpg', name: 'Medium Portrait' }
  ],
  '250': [
    { id: 7, image: '/wannadoos/w7.jpg', name: 'Large Rose' },
    { id: 8, image: '/wannadoos/w8.jpg', name: 'Complex Design' }
  ]
}

const BudgetModal = ({ isOpen, onClose, onOpenCalculator }) => {
  const [step, setStep] = useState(1) // 1-5
  const [selectedBudget, setSelectedBudget] = useState(null)
  const [selectedWannadoo, setSelectedWannadoo] = useState(null)
  const [pathType, setPathType] = useState(null) // 'wannadoo' | 'custom'
  const [bodyImages, setBodyImages] = useState([null, null])
  const [bodyImagePreviews, setBodyImagePreviews] = useState([null, null])
  const [referenceImages, setReferenceImages] = useState([null, null])
  const [referenceImagePreviews, setReferenceImagePreviews] = useState([null, null])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [imageError, setImageError] = useState('')
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState({ type: '', text: '' })

  const { register, handleSubmit, formState: { errors }, reset, watch } = useForm()

  if (!isOpen) return null

  const displayToast = (type, text) => {
    setToastMessage({ type, text })
    setShowToast(true)
    setTimeout(() => {
      setShowToast(false)
    }, 4000)
  }

  const handleBudgetSelect = (budget) => {
    if (budget === '300+') {
      onClose()
      onOpenCalculator()
      return
    }
    setSelectedBudget(budget)
    setStep(2)
  }

  const handleBack = () => {
    if (step === 2) {
      setStep(1)
      setSelectedBudget(null)
      setPathType(null)
      setSelectedWannadoo(null)
    } else if (step === 3) {
      setStep(2)
      setPathType(null)
      setSelectedWannadoo(null)
    } else if (step === 4) {
      setStep(pathType === 'wannadoo' ? 3 : 2)
    } else if (step === 5) {
      setStep(4)
    }
  }

  const handlePathSelect = (path) => {
    setPathType(path)
    if (path === 'custom') {
      setStep(4)
    } else {
      setStep(3)
    }
  }

  const handleWannadooSelect = (wannadoo) => {
    setSelectedWannadoo(wannadoo)
    setStep(4)
  }

  const handleBodyImageChange = (index, e) => {
    const file = e.target.files[0]
    if (file) {
      setImageError('')
      const newBodyImages = [...bodyImages]
      newBodyImages[index] = file
      setBodyImages(newBodyImages)

      // Create preview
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

  const handleReferenceImageChange = (index, e) => {
    const file = e.target.files[0]
    if (file) {
      const newReferenceImages = [...referenceImages]
      newReferenceImages[index] = file
      setReferenceImages(newReferenceImages)

      // Create preview
      const reader = new FileReader()
      reader.onloadend = () => {
        const newPreviews = [...referenceImagePreviews]
        newPreviews[index] = reader.result
        setReferenceImagePreviews(newPreviews)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveReferenceImage = (index) => {
    const newReferenceImages = [...referenceImages]
    newReferenceImages[index] = null
    setReferenceImages(newReferenceImages)
    
    const newPreviews = [...referenceImagePreviews]
    newPreviews[index] = null
    setReferenceImagePreviews(newPreviews)
  }

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      // Convert images to base64
      const bodyImage1 = await uploadImage(bodyImages[0])
      const bodyImage2 = await uploadImage(bodyImages[1])
      
      let referenceImage1 = ''
      let referenceImage2 = ''
      if (referenceImages[0]) referenceImage1 = await uploadImage(referenceImages[0])
      if (referenceImages[1]) referenceImage2 = await uploadImage(referenceImages[1])

      // Prepare lead data
      const leadData = {
        name: data.name,
        email: data.email,
        budget: `${selectedBudget}€`,
        pathType,
        wannadoo: selectedWannadoo?.name || null,
        customDescription: data.customDescription || null,
        modificationRequest: data.modificationRequest || null,
        bodyImage1,
        bodyImage2,
        referenceImage1,
        referenceImage2,
        timestamp: new Date().toISOString(),
        source: 'budget_calculator'
      }

      // TODO: Send to Airtable Leads table when it exists
      console.log('Lead data to be saved:', leadData)

      setSubmitStatus('success')
      displayToast('success', 'Anfrage erfolgreich gesendet! Du erhältst in Kürze eine Antwort.')
      setTimeout(() => {
        handleClose()
      }, 2500)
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
    setSelectedBudget(null)
    setSelectedWannadoo(null)
    setPathType(null)
    setBodyImages([null, null])
    setBodyImagePreviews([null, null])
    setReferenceImages([null, null])
    setReferenceImagePreviews([null, null])
    setSubmitStatus(null)
    setImageError('')
    setShowToast(false)
    setToastMessage({ type: '', text: '' })
    reset()
    onClose()
  }

  const handleContinueToContact = () => {
    // Validate images before proceeding to contact step
    if (!bodyImages[0] || !bodyImages[1]) {
      setImageError('Bitte lade 2 Bilder der Körperstelle hoch, um fortzufahren')
      return
    }
    setImageError('')
    setStep(5)
  }

  const totalSteps = 5
  const progressPercentage = (step / totalSteps) * 100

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
        <div className="sticky top-0 bg-bg-secondary border-b border-divider-light p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              {step > 1 && (
                <button
                  onClick={handleBack}
                  className="p-2 rounded-lg hover:bg-bg-primary transition-colors"
                >
                  <ArrowLeft size={24} />
                </button>
              )}
              <h2 className="text-2xl font-bold text-accent-purple">Ich habe ein Budget</h2>
            </div>
            <button
              onClick={handleClose}
              className="p-2 rounded-lg hover:bg-bg-primary transition-colors"
            >
              <X size={24} />
            </button>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-bg-primary rounded-full h-2">
            <div
              className="bg-accent-purple h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <p className="text-sm text-gray-400 mt-2">Schritt {step} von {totalSteps}</p>
        </div>

        {/* Step Content */}
        <div className="p-6">
          {/* Step 1: Budget Selection */}
          {step === 1 && (
            <div>
              <h3 className="text-xl font-semibold mb-2">Wähle dein Budget</h3>
              <p className="text-gray-400 mb-6">
                Wähle eine Preiskategorie, die zu deinem Budget passt
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {BUDGET_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleBudgetSelect(option.value)}
                    className="p-6 bg-bg-primary rounded-lg border-2 border-divider-light hover:border-accent-purple transition-all hover:scale-105 group"
                  >
                    <div className="text-3xl font-bold text-accent-purple mb-2 group-hover:scale-110 transition-transform">
                      {option.label}
                    </div>
                    <div className="text-sm text-gray-400">{option.description}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Decision Point */}
          {step === 2 && (
            <div>
              <div className="mb-6 p-4 bg-bg-primary rounded-lg border border-accent-purple/30">
                <p className="text-sm text-gray-400">Dein Budget:</p>
                <p className="text-2xl font-bold text-accent-purple">{selectedBudget}€</p>
              </div>
              
              <h3 className="text-xl font-semibold mb-2">Was möchtest du tun?</h3>
              <p className="text-gray-400 mb-6">
                Wähle, ob du ein fertiges Design möchtest oder eine eigene Idee hast
              </p>
              
              <div className="space-y-4">
                <button
                  onClick={() => handlePathSelect('wannadoo')}
                  className="w-full p-6 bg-bg-primary rounded-lg border-2 border-divider-light hover:border-accent-purple transition-all hover:scale-[1.02] text-left group"
                >
                  <div className="flex items-start gap-4">
                    <Sparkles className="text-accent-purple mt-1 flex-shrink-0 group-hover:rotate-12 transition-transform" size={24} />
                    <div>
                      <h4 className="font-semibold text-lg mb-1">Wannadoos ansehen</h4>
                      <p className="text-gray-400 text-sm">
                        Durchstöbere fertige Designs in deiner Preiskategorie
                      </p>
                    </div>
                  </div>
                </button>
                
                <button
                  onClick={() => handlePathSelect('custom')}
                  className="w-full p-6 bg-bg-primary rounded-lg border-2 border-divider-light hover:border-accent-purple transition-all hover:scale-[1.02] text-left group"
                >
                  <div className="flex items-start gap-4">
                    <ImageIcon className="text-accent-purple mt-1 flex-shrink-0 group-hover:scale-110 transition-transform" size={24} />
                    <div>
                      <h4 className="font-semibold text-lg mb-1">Eigene Idee einreichen</h4>
                      <p className="text-gray-400 text-sm">
                        Beschreibe deine individuelle Tattoo-Idee
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Wannadoo Selection */}
          {step === 3 && (
            <div>
              <div className="mb-6 p-4 bg-bg-primary rounded-lg border border-accent-purple/30">
                <p className="text-sm text-gray-400">Dein Budget:</p>
                <p className="text-2xl font-bold text-accent-purple">{selectedBudget}€</p>
              </div>

              <h3 className="text-xl font-semibold mb-2">Wähle ein Wannadoo</h3>
              <p className="text-gray-400 mb-6">
                Verfügbare Designs für dein Budget
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {WANNADOOS[selectedBudget]?.map((wannadoo) => (
                  <button
                    key={wannadoo.id}
                    onClick={() => handleWannadooSelect(wannadoo)}
                    className="aspect-square bg-bg-primary rounded-lg border-2 border-divider-light hover:border-accent-purple transition-all hover:scale-105 p-4 flex flex-col items-center justify-center group"
                  >
                    {/* Placeholder for wannadoo images */}
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-gray-500 group-hover:text-accent-purple transition-colors">{wannadoo.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Tattoo Details */}
          {step === 4 && (
            <div className="space-y-6">
              {/* Budget Summary */}
              <div className="p-4 bg-bg-primary rounded-lg border border-accent-purple/30">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Dein Budget:</p>
                    <p className="text-2xl font-bold text-accent-purple">{selectedBudget}€</p>
                  </div>
                  {selectedWannadoo && (
                    <div className="text-right">
                      <p className="text-sm text-gray-400">Ausgewählt:</p>
                      <p className="font-semibold">{selectedWannadoo.name}</p>
                    </div>
                  )}
                </div>
              </div>

              <h3 className="text-xl font-semibold">Tattoo-Details</h3>

              {/* Conditional Fields based on path type */}
              {pathType === 'wannadoo' && (
                <div>
                  <label className="block text-sm font-medium text-text-body mb-2">
                    Änderungswünsche (optional)
                  </label>
                  <p className="text-xs text-gray-400 mb-3">
                    Möchtest du Anpassungen am ausgewählten Design? Beschreibe deine Wünsche
                  </p>
                  <textarea
                    {...register('modificationRequest')}
                    rows={3}
                    className="w-full px-4 py-3 bg-bg-primary rounded-lg border border-divider-light focus:border-accent-purple focus:outline-none resize-none transition-colors"
                    placeholder="z.B. andere Farben, kleinere Größe, zusätzliche Elemente..."
                  />
                </div>
              )}

              {pathType === 'custom' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-text-body mb-2">
                      Beschreibe deine Tattoo-Idee *
                    </label>
                    <textarea
                      {...register('customDescription', { required: 'Beschreibung ist erforderlich' })}
                      rows={4}
                      className="w-full px-4 py-3 bg-bg-primary rounded-lg border border-divider-light focus:border-accent-purple focus:outline-none resize-none transition-colors"
                      placeholder="Beschreibe deine Idee so detailliert wie möglich (Motiv, Stil, Größe, etc.)..."
                    />
                    {errors.customDescription && (
                      <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                        <AlertCircle size={14} />
                        {errors.customDescription.message}
                      </p>
                    )}
                  </div>

                  {/* Reference Images (optional) */}
                  <div>
                    <label className="block text-sm font-medium text-text-body mb-2">
                      Referenzbilder (optional)
                    </label>
                    <p className="text-xs text-gray-400 mb-3">
                      Hast du Bilder, die zeigen, was du dir vorstellst? (bis zu 2 Bilder)
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      {[0, 1].map((index) => (
                        <div key={index} className="relative">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleReferenceImageChange(index, e)}
                            className="hidden"
                            id={`reference-image-${index}`}
                          />
                          {referenceImagePreviews[index] ? (
                            <div className="relative group">
                              <img
                                src={referenceImagePreviews[index]}
                                alt={`Reference preview ${index + 1}`}
                                className="w-full h-40 object-cover rounded-lg border-2 border-accent-purple"
                              />
                              <button
                                type="button"
                                onClick={() => handleRemoveReferenceImage(index)}
                                className="absolute top-2 right-2 p-2 bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                              >
                                <Trash2 size={16} />
                              </button>
                              <div className="absolute bottom-2 left-2 right-2 bg-black/70 backdrop-blur-sm rounded px-2 py-1 text-xs truncate">
                                {referenceImages[index]?.name}
                              </div>
                            </div>
                          ) : (
                            <label
                              htmlFor={`reference-image-${index}`}
                              className="flex flex-col items-center justify-center gap-2 w-full h-40 bg-bg-primary rounded-lg border-2 border-dashed border-divider-light hover:border-accent-purple cursor-pointer transition-colors"
                            >
                              <Upload size={24} className="text-gray-400" />
                              <span className="text-sm text-gray-400">Referenz {index + 1}</span>
                            </label>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Body Area Images (mandatory) */}
              <div>
                <label className="block text-sm font-medium text-text-body mb-2">
                  Bilder der Körperstelle * (2 Bilder erforderlich)
                </label>
                <p className="text-xs text-gray-400 mb-3">
                  Lade 2 Fotos der Stelle hoch, wo du dein Tattoo haben möchtest (z.B. von vorne und von der Seite)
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
              </div>

              {/* Continue Button */}
              <button
                onClick={handleContinueToContact}
                className="w-full py-3 bg-cta text-white rounded-lg font-semibold hover:bg-cta-hover transition-colors"
              >
                Weiter zu Kontaktdaten
              </button>
            </div>
          )}

          {/* Step 5: Contact Information */}
          {step === 5 && (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Budget Summary */}
              <div className="p-4 bg-bg-primary rounded-lg border border-accent-purple/30">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <p className="text-sm text-gray-400">Dein Budget:</p>
                    <p className="text-2xl font-bold text-accent-purple">{selectedBudget}€</p>
                  </div>
                  {selectedWannadoo && (
                    <div className="text-right">
                      <p className="text-sm text-gray-400">Ausgewählt:</p>
                      <p className="font-semibold">{selectedWannadoo.name}</p>
                    </div>
                  )}
                  <div className="text-right">
                    <p className="text-sm text-gray-400">Bilder:</p>
                    <p className="font-semibold">{bodyImages.filter(img => img).length} hochgeladen</p>
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-semibold">Fast geschafft!</h3>
              <p className="text-gray-400">Lass uns deine Kontaktdaten wissen, damit Dana sich bei dir melden kann.</p>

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
                {isSubmitting ? 'Wird gesendet...' : 'Anfrage absenden'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default BudgetModal

