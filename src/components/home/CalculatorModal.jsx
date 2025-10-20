import { useState } from 'react'
import { X, ArrowLeft, Check, AlertCircle, Upload, Trash2 } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { supabase } from '../../lib/supabaseClient'
import { uploadRequestImages } from '../../utils/imageStorage'
import DrawingCanvas from '../common/DrawingCanvas'

// Style options - 4 tattoo styles
const STYLE_OPTIONS = [
  { value: 'ohr-gesicht-hand', label: 'Ohr/Gesicht/Hand', image: '/styles/ohr-gesicht-hand.jpg' },
  { value: 'fineline', label: 'Fineline', image: '/styles/fineline.jpg' },
  { value: 'ornamental', label: 'Ornamental', image: '/styles/ornamental.jpg' },
  { value: 'dotwork', label: 'Dotwork', image: '/styles/dotwork.jpg' }
]

// Color options - Boolean for database
const COLOR_OPTIONS = [
  { value: true, label: 'Ja, mit Farbe' },
  { value: false, label: 'Nein, klassisch in Schwarz' }
]

const CalculatorModal = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1) // 1-7 (7 = success screen)
  const [selectedZones, setSelectedZones] = useState([])
  const [selectedStyle, setSelectedStyle] = useState(null)
  const [selectedColor, setSelectedColor] = useState(null)
  const [bodyImages, setBodyImages] = useState([null, null])
  const [bodyImagePreviews, setBodyImagePreviews] = useState([null, null])
  const [markedImages, setMarkedImages] = useState([null, null]) // Marked images with drawings
  const [showDrawingCanvas, setShowDrawingCanvas] = useState(false)
  const [currentDrawingIndex, setCurrentDrawingIndex] = useState(0)
  const [hasReferenceImages, setHasReferenceImages] = useState(null)
  const [inspirationImages, setInspirationImages] = useState([null, null, null])
  const [inspirationImagePreviews, setInspirationImagePreviews] = useState([null, null, null])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [imageError, setImageError] = useState('')
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState({ type: '', text: '' })
  const [descriptionError, setDescriptionError] = useState('')
  const [showHeadSubmenu, setShowHeadSubmenu] = useState(false)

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

  const handleZoneClick = (zoneId) => {
    setSelectedZones(prev => {
      if (prev.includes(zoneId)) {
        // Deselect if already selected
        return prev.filter(id => id !== zoneId)
      } else {
        // Select if not selected
        return [...prev, zoneId]
      }
    })
  }

  const handleHeadClick = () => {
    setShowHeadSubmenu(true)
  }

  const handleHeadOptionSelect = (option) => {
    const zoneId = `head_${option}`
    setSelectedZones(prev => {
      // Remove any existing head_ zones
      const filtered = prev.filter(z => !z.startsWith(`head_`))
      // Add the new one
      return [...filtered, zoneId]
    })
    setShowHeadSubmenu(false)
  }

  const handleContinueFromStep1 = () => {
    if (selectedZones.length === 0) {
      displayToast('error', 'Bitte wähle mindestens eine Körperstelle aus')
      return
    }
    setStep(2)
  }

  const handleContinueFromStep2 = () => {
    if (!bodyImages[0] || !bodyImages[1]) {
      setImageError('Bitte lade 2 Bilder der Körperstelle hoch, um fortzufahren')
      return
    }
    setImageError('')
    // Open drawing canvas for first image
    setCurrentDrawingIndex(0)
    setShowDrawingCanvas(true)
  }

  const handleDrawingComplete = (markedImageData, imageIndex) => {
    // Save the marked image
    const newMarkedImages = [...markedImages]
    newMarkedImages[imageIndex] = markedImageData
    setMarkedImages(newMarkedImages)

    // If this was the first image, show the second
    if (imageIndex === 0) {
      setCurrentDrawingIndex(1)
    } else {
      // Both images marked, proceed to next step
      setShowDrawingCanvas(false)
      setStep(3)
    }
  }

  const handleDrawingCanvasClose = () => {
    setShowDrawingCanvas(false)
  }

  const handleContinueFromStep3 = () => {
    if (!selectedStyle) {
      displayToast('error', 'Bitte wähle einen Stil aus')
      return
    }
    setStep(4)
  }

  const handleContinueFromStep4 = () => {
    if (selectedColor === null) {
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
      // Upload all images to Supabase Storage
      // markedImages and inspirationImagePreviews are already base64 strings
      console.log('Uploading images to Supabase Storage...')
      const uploadedUrls = await uploadRequestImages({
        bodyImage1: markedImages[0],
        bodyImage2: markedImages[1],
        inspirationImage1: inspirationImagePreviews[0] || '',
        inspirationImage2: inspirationImagePreviews[1] || '',
        inspirationImage3: inspirationImagePreviews[2] || ''
      })
      console.log('Images uploaded successfully:', uploadedUrls)

      // Prepare data for database
      const requestData = {
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        phone: data.phone.trim(),
        has_existing_tattoo: data.hasExistingTattoo === 'yes',
        body_part: selectedZones.join(', '),
        selected_zones: selectedZones,
        style: selectedStyle,
        color: selectedColor,
        description: data.description,
        body_image_1: uploadedUrls.body_image_1,
        body_image_2: uploadedUrls.body_image_2,
        inspiration_image_1: uploadedUrls.inspiration_image_1,
        inspiration_image_2: uploadedUrls.inspiration_image_2,
        inspiration_image_3: uploadedUrls.inspiration_image_3,
        source: 'price_calculator',
        submitted_at: new Date().toISOString()
      }

      // Insert into Supabase database
      console.log('Inserting data into Supabase database...')
      const { data: insertedData, error: insertError } = await supabase
        .from('price_requests')
        .insert([requestData])
        .select()

      if (insertError) {
        console.error('Database insertion error:', insertError)
        throw new Error(`Database error: ${insertError.message}`)
      }

      console.log('Successfully saved to database:', insertedData)
      setSubmitStatus('success')
      setStep(7) // Go to success screen
    } catch (error) {
      console.error('Submission error:', error)
      setSubmitStatus('error')
      displayToast('error', 'Es gab einen Fehler beim Speichern deiner Anfrage. Bitte versuche es erneut oder kontaktiere uns direkt.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    setStep(1)
    setSelectedZones([])
    setSelectedStyle(null)
    setSelectedColor(null)
    setBodyImages([null, null])
    setBodyImagePreviews([null, null])
    setMarkedImages([null, null])
    setShowDrawingCanvas(false)
    setCurrentDrawingIndex(0)
    setHasReferenceImages(null)
    setInspirationImages([null, null, null])
    setInspirationImagePreviews([null, null, null])
    setSubmitStatus(null)
    setImageError('')
    setDescriptionError('')
    setShowToast(false)
    setToastMessage({ type: '', text: '' })
    setShowHeadSubmenu(false)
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
          {/* Step 1: Body Zone Selection */}
          {step === 1 && (
            <div>
              <h3 className="text-xl font-semibold mb-2">Wo möchtest du dein Tattoo haben?</h3>
              <p className="text-gray-400 mb-6">
                Wähle eine oder mehrere Körperstellen aus. Du kannst Zonen durch erneutes Klicken abwählen.
              </p>

              {/* Body Zone Selector */}
              <div className="mb-6">
                <style>{`
                  .body-zone {
                    fill: #e6e6e6;
                    stroke: #c3c3c3;
                    stroke-miterlimit: 10;
                    stroke-width: 1px;
                    cursor: pointer;
                    transition: all 0.2s ease;
                  }
                  .body-zone:hover {
                    fill: #d0d0d0;
                  }
                  .body-zone.selected {
                    fill: #8b5cf6;
                    stroke: #7c3aed;
                  }
                `}</style>
                
                {/* 2 Column Grid: Front and Back views only */}
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  {[
                    { id: 'front', title: 'Vorderseite', viewBox: '205 0 140 512' },
                    { id: 'back', title: 'Rückseite', viewBox: '420 0 110 512' }
                  ].map((view) => (
                    <div key={view.id} className="bg-bg-primary rounded-lg p-2 md:p-3 border border-divider-light">
                      <p className="text-xs font-medium text-center mb-2 text-gray-400">{view.title}</p>
                      <svg viewBox={view.viewBox} xmlns="http://www.w3.org/2000/svg" className="w-full h-auto max-h-[280px] md:max-h-[320px] mx-auto" preserveAspectRatio="xMidYMid meet">
                        {view.id === 'front' && (
                          <g id="front_view">
                            {/* Right Leg */}
                            <path className={`body-zone ${selectedZones.includes('calf_right_front') ? 'selected' : ''}`} onClick={() => handleZoneClick('calf_right_front')} d="M500.6,595.7c9.7,8.5,26.9,7.7,34.4,1.8a.9.9,0,0,1,1.4.6c6,44.6-5,88.8-2.6,131a10.5,10.5,0,0,0,.8,3.9,8.8,8.8,0,0,1,0,2.3l.2,16.9c-.1,2.1-1.4,5.1-3.4,5.6-12.9,3.2-24.9,4.8-21.2-7,0,0,7.6-10.8,8.1-18.7h0a2.5,2.5,0,0,0-.1-.8C517,719.6,493.8,630.5,500.6,595.7Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('foot_right_front') ? 'selected' : ''}`} onClick={() => handleZoneClick('foot_right_front')} d="M518.2,731.3H534c.2.4.3.9.5,1.3a7.8,7.8,0,0,1,.4,2.1c-.1,4.5-.1,10.5-.1,16.9a5.7,5.7,0,0,1-.4,2.2,7,7,0,0,1-1.6,3.1,4,4,0,0,1-2.1,1.2,115.4,115.4,0,0,1-12,2c-5.7.2-10.1-1-9.4-6.3a10.4,10.4,0,0,1,1.8-4.5C514.6,744.1,517.6,738.5,518.2,731.3Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('thigh_right_front') ? 'selected' : ''}`} onClick={() => handleZoneClick('thigh_right_front')} d="M482.2,482.9c.6,24.5,2.3,50,10.8,75.4a175.8,175.8,0,0,1,7.6,37.4c8.8,7.6,26.6,8,35.5.8-4.1-37.2,7.2-81.4-3.3-99.5-17.2-10.9-32.9-16.5-48.6-14.4C483.4,482.7,482.2,482.1,482.2,482.9Z" transform="translate(-294.4 -245)" />
                            {/* Left Leg */}
                            <path className={`body-zone ${selectedZones.includes('calf_left_front') ? 'selected' : ''}`} onClick={() => handleZoneClick('calf_left_front')} d="M577.8,596.6c-9.8,8.5-26.9,7.8-34.4,1.8a.9.9,0,0,0-1.4.6c-6.1,44.7,5,88.8,2.6,131.1a13.6,13.6,0,0,1-.8,3.9,8.8,8.8,0,0,0,0,2.3l-.2,16.9c.1,2.1,1.3,5.1,3.4,5.6,12.9,3.2,24.9,4.7,21.1-7,0-.1-7.5-10.9-8-18.7h0C560.1,725.3,584.7,632.4,577.8,596.6Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('foot_left_front') ? 'selected' : ''}`} onClick={() => handleZoneClick('foot_left_front')} d="M560.1,731.7H544.3c-.2.4-.3.9-.5,1.3a7.8,7.8,0,0,0-.4,2.1c.1,4.6.1,10.8.1,17.3a6.2,6.2,0,0,0,.4,2.3,8.2,8.2,0,0,0,1.6,3.1,4,4,0,0,0,2.1,1.2,94.8,94.8,0,0,0,12,2.1c5.7.2,10.1-1,9.4-6.5a11.4,11.4,0,0,0-1.8-4.6C563.7,744.7,560.7,739,560.1,731.7Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('thigh_left_front') ? 'selected' : ''}`} onClick={() => handleZoneClick('thigh_left_front')} d="M596.2,483.8c-.6,24.6-2.4,50-10.8,75.5a167.8,167.8,0,0,0-7.6,37.3c-8.9,7.7-26.6,8.1-35.6.8,4.2-37.2-7.2-81.3,3.3-99.5,17.3-10.9,33-16.9,48.8-14.8C595.1,483.1,596.2,483.1,596.2,483.8Z" transform="translate(-294.4 -245)" />
                            {/* Torso */}
                            <path className={`body-zone ${selectedZones.includes('hip_left_front') ? 'selected' : ''}`} onClick={() => handleZoneClick('hip_left_front')} d="M587.9,448.9c3,11.9,5,21.9,8.4,33.8a.5.5,0,0,1-.5.7,54.2,54.2,0,0,0-20.7,1.2.9.9,0,0,1-1-.7c-1.6-10-5.3-22.2-9.6-35.1-.2-.5.2-1.3.7-1.2l22.1.8C587.7,448.4,587.8,448.6,587.9,448.9Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('hip_right_front') ? 'selected' : ''}`} onClick={() => handleZoneClick('hip_right_front')} d="M490.7,448.3c-3,11.9-5,21.9-8.4,33.8-.2.3.1.7.5.7a52.3,52.3,0,0,1,20.7,1.2.9.9,0,0,0,1-.7c1.6-10.1,5.3-22.2,9.7-35.1.1-.5-.3-1.3-.8-1.3l-22.1.9C490.9,447.8,490.8,448,490.7,448.3Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('groin_front') ? 'selected' : ''}`} onClick={() => handleZoneClick('groin_front')} d="M514.5,447.2h49.7a292,292,0,0,1,10.1,37.6c-6.8,1.2-15.2,4.4-27.1,11.8a14.9,14.9,0,0,1-15.4.4c-9.9-5.8-19.4-10.5-27.5-12.7A350.1,350.1,0,0,1,514.5,447.2Z" transform="translate(-294.4 -245)" />
                            {/* Arms */}
                            <path className={`body-zone ${selectedZones.includes('hand_right_front') ? 'selected' : ''}`} onClick={() => handleZoneClick('hand_right_front')} d="M463.7,501.6c3.6-4,7.3-5.2,11-3.2a.1.1,0,0,1,.1.1c4.7,6.1,7,19.5,6.2,29.7a2,2,0,0,1-3.8.8,62.6,62.6,0,0,0-4.6-7.8.2.2,0,0,0-.4.1c-.7,5.4,2.6,11,6.8,18.5.6,1.1-.5,2.3-1.5,1.7-8.4-4-15.4-10.3-13.8-39.7Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('forearm_right_front') ? 'selected' : ''}`} onClick={() => handleZoneClick('forearm_right_front')} d="M465.5,428.6a37.6,37.6,0,0,0,19.8-1.3c1.3,17.3-4.3,44.3-10.2,71.8-3.8-1.6-7.5-.7-11.1,3.3C463.1,473,461.9,443.1,465.5,428.6Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('upper_arm_right_front') ? 'selected' : ''}`} onClick={() => handleZoneClick('upper_arm_right_front')} d="M488.1,336.5c-19-1.1-27.6,16-24.6,49.6,1.7,12.7,3.4,27.1,2.1,41.8,5.1,2.3,12,1.3,19.7-1.4C492.1,402.6,494.6,348.4,488.1,336.5Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('hand_left_front') ? 'selected' : ''}`} onClick={() => handleZoneClick('hand_left_front')} d="M614.7,503.1c-3.6-4-7.3-5.2-11-3.2h-.1c-4.6,6.2-7,19.6-6.2,29.8a2,2,0,0,0,3.8.8,62.6,62.6,0,0,1,4.6-7.8c.1-.2.4-.1.5.1.6,5.4-2.7,11-6.9,18.5-.6,1.1.5,2.3,1.5,1.7,8.4-4,15.4-10.3,13.8-39.7Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('forearm_left_front') ? 'selected' : ''}`} onClick={() => handleZoneClick('forearm_left_front')} d="M613.1,429.3a38.7,38.7,0,0,1-19.8-1.4c-1.3,17.3,4.3,44.4,10.2,71.9,3.8-1.7,7.5-.8,11.1,3.3C615.5,473.7,616.7,443.7,613.1,429.3Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('upper_arm_left_front') ? 'selected' : ''}`} onClick={() => handleZoneClick('upper_arm_left_front')} d="M590.5,337.1c19-1.1,27.6,16,24.6,49.6-1.6,12.7-3.3,27.2-2.1,41.8-5.1,2.4-12,1.4-19.7-1.3C586.5,403.2,584.1,349,590.5,337.1Z" transform="translate(-294.4 -245)" />
                            {/* Sides & Chest */}
                            <path className={`body-zone ${selectedZones.includes('side_left_front') ? 'selected' : ''}`} onClick={() => handleZoneClick('side_left_front')} d="M586.9,378c-2.6,38,.1,57.2.9,70.3l-23.6-.8c-3.6-17.2-4.8-41-2.7-64.3,9.8-.4,17-2.4,24-6.5C586.1,376.1,587,377.2,586.9,378Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('side_right_front') ? 'selected' : ''}`} onClick={() => handleZoneClick('side_right_front')} d="M491.7,377.4c2.6,38-.1,57.1-.9,70.3l23.7-.8c3.5-17.2,4.7-41,2.6-64.3-9.8-.4-17-2.5-24-6.5C492.5,375.5,491.6,376.5,491.7,377.4Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('underboob_front') ? 'selected' : ''}`} onClick={() => handleZoneClick('underboob_front')} d="M514.5,447.2h49.7l-2.8-62.8c-12.9-.9-15.9-1.5-19.7-4.7a3.1,3.1,0,0,0-4.5,0c-6,5.8-12.7,2.9-20,3.5Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('chest_left_front') ? 'selected' : ''}`} onClick={() => handleZoneClick('chest_left_front')} d="M540.1,326v55.5c14.3,4.7,32.3,3.3,46.2-2.8a12.6,12.6,0,0,0,7.4-11.4c-.1-11.1-1.4-21.1-1.7-30.2-14.8-4.8-27-9.6-36-14.5a40.5,40.5,0,0,1-15.9,3.4" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('chest_right_front') ? 'selected' : ''}`} onClick={() => handleZoneClick('chest_right_front')} d="M540,326.2v55.5c-14.3,4.7-32.2,3.3-46.1-2.9a12.3,12.3,0,0,1-7.4-11.4c.1-11,1.4-21.9,1.6-30.9,14.9-4.8,27.1-8.8,36.1-13.7a40,40,0,0,0,15.8,3.4" transform="translate(-294.4 -245)" />
                            {/* Head */}
                            <path className={`body-zone ${selectedZones.includes('neck_right_front') ? 'selected' : ''}`} onClick={() => handleZoneClick('neck_right_front')} d="M523.5,303.1a45,45,0,0,1,.7,19.7c5.4,2.8,15.8,3.2,15.8,3.2l.2-18.2C538.6,307.8,527.3,305.8,523.5,303.1Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('neck_left_front') ? 'selected' : ''}`} onClick={() => handleZoneClick('neck_left_front')} d="M555.4,303.7c-1.6,6.1-1,12.3.5,18.9-5.5,2.8-15.9,3.4-15.9,3.4V307.8C541.6,307.8,551.2,306.1,555.4,303.7Z" transform="translate(-294.4 -245)" />
                            {/* Merged Head Zone - clickable with submenu (both face halves combined) */}
                            <path className={`body-zone ${selectedZones.some(z => z.startsWith('head_')) ? 'selected' : ''}`} onClick={() => handleHeadClick()} d="M539.9,308.5c36,.8,35.3-63.6,0-63c-36.1.8-35.4,63.7,0,63Z" transform="translate(-294.4 -245)" />
                          </g>
                        )}
                        {view.id === 'back' && (
                          <g id="back_view">
                            {/* Left Leg */}
                            <path className={`body-zone ${selectedZones.includes('calf_left_back') ? 'selected' : ''}`} onClick={() => handleZoneClick('calf_left_back')} d="M714.1,596c9.8,8.6,26.7,7.7,34.2,1.7a.9.9,0,0,1,1.4.6c6,44.7-4.7,91.2-2.3,133.4,3.9,26.9-1.1,29.4-4.4,29.4l-9.1.3c-2.9.4-9.6,1-8.3-16.6l2.9-17.8C728.5,719.3,707.2,631.8,714.1,596Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('foot_left_back') ? 'selected' : ''}`} onClick={() => handleZoneClick('foot_left_back')} d="M727.7,731.3h19.5c2.6,15.6,3.7,29.1-3.8,29.7l-11.6.7C722.7,761.1,725.5,745.8,727.7,731.3Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('thigh_left_back') ? 'selected' : ''}`} onClick={() => handleZoneClick('thigh_left_back')} d="M695.7,483.3c.6,24.5,2.4,50,10.8,75.4a167.8,167.8,0,0,1,7.6,37.3c8.9,7.7,26.6,8.1,35.6.9-4.2-37.3,7.2-81.4-3.3-99.6-17.3-10.8-32.9-16.4-48.7-14.4C697,483,695.7,482.5,695.7,483.3Z" transform="translate(-294.4 -245)" />
                            {/* Right Leg */}
                            <path className={`body-zone ${selectedZones.includes('calf_right_back') ? 'selected' : ''}`} onClick={() => handleZoneClick('calf_right_back')} d="M792.3,597c-9.7,8.5-26.4,7-33.9,1.1a.9.9,0,0,0-1.4.6c-6.1,44.6,4.7,91.1,2.3,133.3-4,26.9,1.1,29.5,4.3,29.4,1.1,0,8.1.2,9.2.4,2.8.3,9.5,1,8.2-16.7,0,0-2.9-17.7-2.9-17.8C778.2,719.7,799.2,632.8,792.3,597Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('foot_right_back') ? 'selected' : ''}`} onClick={() => handleZoneClick('foot_right_back')} d="M778.8,731.3H759.2c-2.6,15.7-3.7,29.3,3.8,30l11.6.6C783.8,761.3,781,745.9,778.8,731.3Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('thigh_right_back') ? 'selected' : ''}`} onClick={() => handleZoneClick('thigh_right_back')} d="M810.7,484.2c-.6,24.6-2.3,50-10.8,75.4a175.8,175.8,0,0,0-7.6,37.4c-8.8,7.7-26.6,8.1-35.5.8,4.1-37.2-7.2-81.4,3.3-99.5,17.2-10.9,32.9-16.9,48.7-14.8C809.7,483.5,810.7,483.5,810.7,484.2Z" transform="translate(-294.4 -245)" />
                            {/* Buttocks */}
                            <path className={`body-zone ${selectedZones.includes('buttocks_left_back') ? 'selected' : ''}`} onClick={() => handleZoneClick('buttocks_left_back')} d="M705,448.2c-1.2,11.2-7.2,22.4-9.4,34.7.7,9.8,22.2,21.9,49.7,17.7,4.1-.7,8-.6,8-4.7V448.8c0-.2-.3-.4-.5-.4l-47.3-.7A.5.5,0,0,0,705,448.2Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('buttocks_right_back') ? 'selected' : ''}`} onClick={() => handleZoneClick('buttocks_right_back')} d="M802.6,447.9c1.2,11.2,6.6,22.4,8.1,34.8q0,.2-.3.3c-2.7,9.3-23.9,20-48.7,18-3.8-.3-7.8-.6-8.2-4.2V448.5l48.9-.7Z" transform="translate(-294.4 -245)" />
                            {/* Back */}
                            <polygon className={`body-zone ${selectedZones.includes('back_center') ? 'selected' : ''}`} onClick={() => handleZoneClick('back_center')} points="434.8 203 484.4 203.1 483.3 133.1 435.7 133.2 434.8 203" />
                            {/* Sides */}
                            <path className={`body-zone ${selectedZones.includes('side_left_back') ? 'selected' : ''}`} onClick={() => handleZoneClick('side_left_back')} d="M706.6,378.7c2,5.2,4.4,56.5-1.6,69-.1.2.1.4.3.4h23.5a.3.3,0,0,0,.3-.3l.9-69.2a.3.3,0,0,0-.3-.3H706.9C706.7,378.3,706.5,378.5,706.6,378.7Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('side_right_back') ? 'selected' : ''}`} onClick={() => handleZoneClick('side_right_back')} d="M801.1,379c-2,6.1-4.3,55.9,1.5,68.6.2.3-.1.6-.4.6H779.1a.5.5,0,0,1-.5-.4l-.8-68.9a.5.5,0,0,1,.4-.5h22.4A.5.5,0,0,1,801.1,379Z" transform="translate(-294.4 -245)" />
                            {/* Shoulders */}
                            <path className={`body-zone ${selectedZones.includes('shoulder_left_back') ? 'selected' : ''}`} onClick={() => handleZoneClick('shoulder_left_back')} d="M737.8,319.5c-1.7,2.8-13.6,10.1-43.4,17,9.7-2.5,10.3,16.3,7.5,41.7h52V317.8C749.2,316.7,743.7,317.2,737.8,319.5Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('shoulder_right_back') ? 'selected' : ''}`} onClick={() => handleZoneClick('shoulder_right_back')} d="M770,319.5c1.7,2.8,13.6,10.1,43.4,17-9.7-2.5-10.3,16.3-7.5,41.7H754V317.8C758.5,316.7,764.2,317.2,770,319.5Z" transform="translate(-294.4 -245)" />
                            {/* Left Arm */}
                            <path className={`body-zone ${selectedZones.includes('hand_left_back') ? 'selected' : ''}`} onClick={() => handleZoneClick('hand_left_back')} d="M678.4,500.8c3.6-4,7.2-5.2,11-3.2h.1c4.6,6.1,6.9,19.5,6.2,29.7a2.1,2.1,0,0,1-3.9.8,60.8,60.8,0,0,0-4.5-7.8c-.1-.2-.4-.1-.5.1-.6,5.4,2.6,11,6.9,18.5a1.3,1.3,0,0,1-1.6,1.8c-8.4-4.1-15.3-10.4-13.8-39.8C678.3,500.9,678.4,500.9,678.4,500.8Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('forearm_left_back') ? 'selected' : ''}`} onClick={() => handleZoneClick('forearm_left_back')} d="M679.9,427.1a37.3,37.3,0,0,0,19.7-1.3c1.4,17.3-4.2,44.3-10.2,71.8-3.8-1.6-7.5-.8-11.1,3.3C677.4,471.5,676.3,441.6,679.9,427.1Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('upper_arm_left_back') ? 'selected' : ''}`} onClick={() => handleZoneClick('upper_arm_left_back')} d="M702.4,335.2c-18.7.1-25.6,17-22.5,50.6,1.6,12.7,1.3,26.7,0,41.3,5.1,2.4,12,1.4,19.7-1.3C706.8,380.3,708.9,347.1,702.4,335.2Z" transform="translate(-294.4 -245)" />
                            {/* Right Arm */}
                            <path className={`body-zone ${selectedZones.includes('hand_right_back') ? 'selected' : ''}`} onClick={() => handleZoneClick('hand_right_back')} d="M829.3,501.6c-3.6-4-7.2-5.2-11-3.2h-.1c-4.6,6.2-6.9,19.6-6.2,29.8a2.1,2.1,0,0,0,3.9.8,60.8,60.8,0,0,1,4.5-7.8c.1-.2.4-.1.5.1.6,5.4-2.6,11-6.9,18.5a1.2,1.2,0,0,0,1.6,1.7c8.4-4,15.3-10.3,13.8-39.7C829.4,501.7,829.3,501.7,829.3,501.6Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('forearm_right_back') ? 'selected' : ''}`} onClick={() => handleZoneClick('forearm_right_back')} d="M827.7,427.8a38.7,38.7,0,0,1-19.8-1.4c-1.3,17.3,4.3,44.4,10.2,71.9,3.8-1.7,7.5-.8,11.1,3.3C830.2,472.2,831.3,442.2,827.7,427.8Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('upper_arm_right_back') ? 'selected' : ''}`} onClick={() => handleZoneClick('upper_arm_right_back')} d="M805.1,334.8c19.2,0,25.6,17.3,22.5,50.9-1.6,12.7-1.2,26.7,0,41.3-5.1,2.4-12,1.4-19.7-1.3C800.7,380.2,798.6,346.7,805.1,334.8Z" transform="translate(-294.4 -245)" />
                            {/* Head */}
                            <path className={`body-zone ${selectedZones.includes('neck_left_back') ? 'selected' : ''}`} onClick={() => handleZoneClick('neck_left_back')} d="M738.9,298.2c1.1,8,.8,15.5-1.3,22.1,7.6-3.6,12.3-3.4,16.1-1.8l-.3-22.5a.4.4,0,0,0-.6-.4,23.2,23.2,0,0,1-13.9,2.6Z" transform="translate(-294.4 -245)" />
                            <path className={`body-zone ${selectedZones.includes('neck_right_back') ? 'selected' : ''}`} onClick={() => handleZoneClick('neck_right_back')} d="M768.8,298.2c-1.1,8.1-.8,15.6,1.4,22.2-7.2-3.5-11.8-3.4-15.5-2.1a.5.5,0,0,1-.7-.5V296a.4.4,0,0,1,.6-.3A24,24,0,0,0,768.8,298.2Z" transform="translate(-294.4 -245)" />
                            {/* Merged Head Zone - clickable with submenu (both back head halves combined) */}
                            <path className={`body-zone ${selectedZones.some(z => z.startsWith('head_')) ? 'selected' : ''}`} onClick={() => handleHeadClick()} d="M754.5,247c-30.4-3.5-41,57.9,0,53.5c30.3.1,41-57,0-53.5Z" transform="translate(-294.4 -245)" />
                          </g>
                        )}
                      </svg>
                      </div>
                  ))}
                </div>
              </div>

              {/* Head Submenu Overlay */}
              {showHeadSubmenu && (
                <>
                  {/* Backdrop */}
                  <div 
                    className="fixed inset-0 z-[60]" 
                    onClick={() => setShowHeadSubmenu(false)}
                  />
                  {/* Submenu */}
                  <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[61] bg-bg-secondary border-2 border-accent-purple rounded-lg p-6 shadow-2xl min-w-[280px]">
                    <p className="text-sm text-gray-400 mb-4 text-center">Wo genau am Kopf?</p>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { value: 'lippen', label: 'Lippen' },
                        { value: 'ohr', label: 'Ohr' },
                        { value: 'gesicht', label: 'Gesicht' },
                        { value: 'stirn', label: 'Stirn' }
                      ].map(option => (
                        <button
                          key={option.value}
                          onClick={() => handleHeadOptionSelect(option.value)}
                          className="px-4 py-3 bg-bg-primary rounded-lg hover:bg-accent-purple hover:text-white transition-colors font-medium border border-divider-light hover:border-accent-purple"
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => setShowHeadSubmenu(false)}
                      className="mt-4 w-full py-2 text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      Abbrechen
                    </button>
                  </div>
                </>
              )}

              {/* Selected Zones List */}
              {selectedZones.length > 0 && (
                <div className="mb-6 p-4 bg-accent-purple/10 border border-accent-purple/30 rounded-lg">
                  <p className="text-sm font-medium mb-2">Ausgewählte Körperstellen ({selectedZones.length}):</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedZones.map((zone) => (
                      <span
                        key={zone}
                        onClick={() => handleZoneClick(zone)}
                        className="px-3 py-1 bg-accent-purple text-white text-xs rounded-full cursor-pointer hover:bg-accent-purple/80 transition-colors flex items-center gap-1"
                      >
                        {zone.replace(/_/g, ' ')}
                        <X size={12} />
                      </span>
                  ))}
                </div>
                </div>
              )}

              <button
                onClick={handleContinueFromStep1}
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

          {/* Step 4: Color */}
          {step === 4 && (
            <div className="space-y-8">
              <h3 className="text-xl font-semibold">Farbe</h3>

              {/* Color Selection */}
              <div>
                <label className="block text-sm font-medium text-text-body mb-2">
                  Farbe *
                </label>
                <p className="text-sm text-gray-400 mb-4">
                  Möchtest du, dass dein Tattoo mit Farben gestochen wird oder klassisch in Schwarz und Schattierung?
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {COLOR_OPTIONS.map((color) => (
                    <button
                      key={String(color.value)}
                      onClick={() => setSelectedColor(color.value)}
                      className={`p-6 rounded-lg border-2 transition-all hover:scale-105 ${
                        selectedColor === color.value
                          ? 'border-accent-purple bg-accent-purple/10'
                          : 'border-divider-light bg-bg-primary hover:border-accent-purple'
                      }`}
                    >
                      <p className="font-semibold text-center text-lg">{color.label}</p>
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
                  {...register('name', { 
                    required: 'Name ist erforderlich',
                    minLength: {
                      value: 2,
                      message: 'Name muss mindestens 2 Zeichen lang sein'
                    },
                    maxLength: {
                      value: 50,
                      message: 'Name darf maximal 50 Zeichen lang sein'
                    },
                    pattern: {
                      value: /^[a-zA-ZäöüÄÖÜß\s\-]+$/,
                      message: 'Name darf nur Buchstaben, Leerzeichen und Bindestriche enthalten'
                    }
                  })}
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
                    validate: (value) => {
                      // Remove spaces, dashes, parentheses for validation
                      const cleaned = value.replace(/[\s\-\(\)]/g, '')
                      // Check if it starts with + or 0 and has 10-15 digits
                      const isValid = /^(\+|0)\d{9,14}$/.test(cleaned)
                      return isValid || 'Bitte gib eine gültige Telefonnummer ein (z.B. +49151234567 oder 0151234567)'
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

      {/* Drawing Canvas Overlay */}
      {showDrawingCanvas && bodyImagePreviews[currentDrawingIndex] && (
        <DrawingCanvas
          key={currentDrawingIndex}
          imageUrl={bodyImagePreviews[currentDrawingIndex]}
          imageIndex={currentDrawingIndex}
          totalImages={2}
          onComplete={handleDrawingComplete}
          onClose={handleDrawingCanvasClose}
        />
      )}
    </div>
  )
}

export default CalculatorModal

