import { useState } from 'react'
import { X, ArrowLeft, Check, AlertCircle, Upload } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { uploadImage } from '../../utils/api'

const BUDGET_OPTIONS = [
  { value: '100', label: '100€' },
  { value: '150', label: '150€' },
  { value: '200', label: '200€' },
  { value: '250', label: '250€' },
  { value: '300+', label: 'Über 300€' }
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
  const [referenceImages, setReferenceImages] = useState([null, null])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const { register, handleSubmit, formState: { errors }, reset, watch } = useForm()

  if (!isOpen) return null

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
    } else if (step === 3) {
      setStep(2)
    } else if (step === 4) {
      setStep(3)
      setPathType(null)
      setSelectedWannadoo(null)
    } else if (step === 5) {
      setStep(pathType === 'wannadoo' ? 4 : 3)
    }
  }

  const handlePathSelect = (path) => {
    setPathType(path)
    if (path === 'custom') {
      setStep(5)
    } else {
      setStep(4)
    }
  }

  const handleWannadooSelect = (wannadoo) => {
    setSelectedWannadoo(wannadoo)
    setStep(5)
  }

  const handleBodyImageChange = (index, e) => {
    const file = e.target.files[0]
    if (file) {
      const newBodyImages = [...bodyImages]
      newBodyImages[index] = file
      setBodyImages(newBodyImages)
    }
  }

  const handleReferenceImageChange = (index, e) => {
    const file = e.target.files[0]
    if (file) {
      const newReferenceImages = [...referenceImages]
      newReferenceImages[index] = file
      setReferenceImages(newReferenceImages)
    }
  }

  const onSubmit = async (data) => {
    // Validate body images
    if (!bodyImages[0] || !bodyImages[1]) {
      alert('Bitte lade 2 Bilder der Körperstelle hoch')
      return
    }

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
      setTimeout(() => {
        handleClose()
      }, 3000)
    } catch (error) {
      console.error('Submission error:', error)
      setSubmitStatus('error')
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
    setReferenceImages([null, null])
    setSubmitStatus(null)
    reset()
    onClose()
  }

  const totalSteps = 5
  const progressPercentage = (step / totalSteps) * 100

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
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
              <h3 className="text-xl font-semibold mb-4">Wähle dein Budget</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {BUDGET_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleBudgetSelect(option.value)}
                    className="p-6 bg-bg-primary rounded-lg border-2 border-divider-light hover:border-accent-purple transition-colors"
                  >
                    <span className="text-2xl font-bold text-accent-purple">{option.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Example Images */}
          {step === 2 && (
            <div>
              <h3 className="text-xl font-semibold mb-2">Beispiele für {selectedBudget}€</h3>
              <p className="text-gray-400 mb-6">
                Diese Beispiele zeigen, was in deiner Preiskategorie möglich ist
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {EXAMPLE_IMAGES[selectedBudget]?.map((img, idx) => (
                  <div key={idx} className="aspect-square bg-bg-primary rounded-lg border border-divider-light flex items-center justify-center">
                    {/* Placeholder for images */}
                    <span className="text-gray-500">Beispiel {idx + 1}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setStep(3)}
                className="w-full py-3 bg-cta text-white rounded-lg font-semibold hover:bg-cta-hover transition-colors"
              >
                Weiter
              </button>
            </div>
          )}

          {/* Step 3: Decision Point */}
          {step === 3 && (
            <div>
              <h3 className="text-xl font-semibold mb-6">Was möchtest du tun?</h3>
              <div className="space-y-4">
                <button
                  onClick={() => handlePathSelect('wannadoo')}
                  className="w-full p-6 bg-bg-primary rounded-lg border-2 border-divider-light hover:border-accent-purple transition-colors text-left"
                >
                  <h4 className="font-semibold text-lg mb-2">Wannadoos in dieser Preiskategorie ansehen</h4>
                  <p className="text-gray-400 text-sm">
                    Durchstöbere verfügbare Designs in deinem Budget
                  </p>
                </button>
                
                <button
                  onClick={() => handlePathSelect('custom')}
                  className="w-full p-6 bg-bg-primary rounded-lg border-2 border-divider-light hover:border-accent-purple transition-colors text-left"
                >
                  <h4 className="font-semibold text-lg mb-2">Ich habe eine eigene Idee</h4>
                  <p className="text-gray-400 text-sm">
                    Beschreibe deine individuelle Tattoo-Idee
                  </p>
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Wannadoo Selection */}
          {step === 4 && (
            <div>
              <h3 className="text-xl font-semibold mb-2">Wähle ein Wannadoo</h3>
              <p className="text-gray-400 mb-6">
                Verfügbare Designs für {selectedBudget}€
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {WANNADOOS[selectedBudget]?.map((wannadoo) => (
                  <button
                    key={wannadoo.id}
                    onClick={() => handleWannadooSelect(wannadoo)}
                    className="aspect-square bg-bg-primary rounded-lg border-2 border-divider-light hover:border-accent-purple transition-colors p-4 flex flex-col items-center justify-center"
                  >
                    {/* Placeholder for wannadoo images */}
                    <div className="w-full h-full flex items-center justify-center mb-2">
                      <span className="text-gray-500">{wannadoo.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 5: Inquiry Form */}
          {step === 5 && (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <h3 className="text-xl font-semibold">Deine Kontaktdaten</h3>

              {/* Show selected wannadoo if applicable */}
              {selectedWannadoo && (
                <div className="p-4 bg-bg-primary rounded-lg border border-divider-light">
                  <p className="text-sm text-gray-400 mb-2">Ausgewähltes Wannadoo:</p>
                  <p className="font-semibold">{selectedWannadoo.name}</p>
                </div>
              )}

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

              {/* Body Area Images (mandatory) */}
              <div>
                <label className="block text-sm font-medium text-text-body mb-2">
                  Bilder der Körperstelle * (2 Bilder erforderlich)
                </label>
                <div className="grid grid-cols-2 gap-4">
                  {[0, 1].map((index) => (
                    <div key={index}>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleBodyImageChange(index, e)}
                        className="hidden"
                        id={`body-image-${index}`}
                      />
                      <label
                        htmlFor={`body-image-${index}`}
                        className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-bg-primary rounded-lg border border-divider-light hover:border-accent-purple cursor-pointer transition-colors"
                      >
                        <Upload size={20} />
                        <span className="text-sm">
                          {bodyImages[index] ? bodyImages[index].name : `Bild ${index + 1}`}
                        </span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Conditional Fields based on path type */}
              {pathType === 'wannadoo' && (
                <div>
                  <label className="block text-sm font-medium text-text-body mb-2">
                    Änderungswünsche (optional)
                  </label>
                  <textarea
                    {...register('modificationRequest')}
                    rows={3}
                    className="w-full px-4 py-2 bg-bg-primary rounded-lg border border-divider-light focus:border-accent-purple focus:outline-none resize-none"
                    placeholder="Möchtest du Änderungen am Design?"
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
                      className="w-full px-4 py-2 bg-bg-primary rounded-lg border border-divider-light focus:border-accent-purple focus:outline-none resize-none"
                      placeholder="Beschreibe deine Idee so detailliert wie möglich..."
                    />
                    {errors.customDescription && (
                      <p className="text-red-400 text-sm mt-1">{errors.customDescription.message}</p>
                    )}
                  </div>

                  {/* Reference Images (optional) */}
                  <div>
                    <label className="block text-sm font-medium text-text-body mb-2">
                      Referenzbilder (optional)
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      {[0, 1].map((index) => (
                        <div key={index}>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleReferenceImageChange(index, e)}
                            className="hidden"
                            id={`reference-image-${index}`}
                          />
                          <label
                            htmlFor={`reference-image-${index}`}
                            className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-bg-primary rounded-lg border border-divider-light hover:border-accent-purple cursor-pointer transition-colors"
                          >
                            <Upload size={20} />
                            <span className="text-sm">
                              {referenceImages[index] ? referenceImages[index].name : `Referenz ${index + 1}`}
                            </span>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Submit Status Messages */}
              {submitStatus === 'success' && (
                <div className="flex items-center gap-2 p-4 bg-green-900/30 text-green-400 rounded-lg">
                  <Check size={20} />
                  <span>Anfrage erfolgreich gesendet! Du erhältst in Kürze eine Antwort.</span>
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

