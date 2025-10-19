import { useEffect, useRef, useState } from 'react'
import { Canvas, PencilBrush, FabricImage } from 'fabric'
import { X, Trash2, Check } from 'lucide-react'

const DrawingCanvas = ({ imageUrl, imageIndex, totalImages, onComplete, onClose }) => {
  const canvasRef = useRef(null)
  const canvasContainerRef = useRef(null)
  const [fabricCanvas, setFabricCanvas] = useState(null)
  const [isDrawn, setIsDrawn] = useState(false)

  useEffect(() => {
    if (!canvasRef.current || !imageUrl || !canvasContainerRef.current) return

    let canvas = null
    let isMounted = true

    // Dispose any existing canvas on the element before creating a new one
    if (fabricCanvas) {
      fabricCanvas.dispose()
      setFabricCanvas(null)
    }

    // Load the image first to get its dimensions
    FabricImage.fromURL(imageUrl, { crossOrigin: 'anonymous' }).then((img) => {
      if (!isMounted || !canvasContainerRef.current) return

      const container = canvasContainerRef.current
      const containerWidth = container.offsetWidth
      const containerHeight = container.offsetHeight
      
      // Calculate optimal canvas size based on image aspect ratio
      const imageAspectRatio = img.width / img.height
      const containerAspectRatio = containerWidth / containerHeight
      
      let canvasWidth, canvasHeight
      
      if (imageAspectRatio > containerAspectRatio) {
        // Image is wider (landscape) - fit to container width
        canvasWidth = containerWidth * 0.96
        canvasHeight = canvasWidth / imageAspectRatio
      } else {
        // Image is taller (portrait) - fit to container height
        canvasHeight = containerHeight * 0.96
        canvasWidth = canvasHeight * imageAspectRatio
      }
      
      // Initialize fabric canvas with calculated dimensions
      canvas = new Canvas(canvasRef.current, {
        isDrawingMode: true,
        width: canvasWidth,
        height: canvasHeight
      })
      
      // Configure drawing brush
      canvas.freeDrawingBrush = new PencilBrush(canvas)
      canvas.freeDrawingBrush.width = 5
      canvas.freeDrawingBrush.color = '#8b5cf6' // accent-purple
      
      // Scale image to fit canvas perfectly
      const scaleX = canvasWidth / img.width
      const scaleY = canvasHeight / img.height
      const scale = Math.min(scaleX, scaleY)
      
      img.scale(scale)
      img.left = (canvasWidth - img.width * scale) / 2
      img.top = (canvasHeight - img.height * scale) / 2
      img.selectable = false
      img.evented = false
      
      canvas.add(img)
      canvas.sendObjectToBack(img)
      canvas.renderAll()
      
      // Track when user starts drawing
      canvas.on('path:created', () => {
        setIsDrawn(true)
      })
      
      if (isMounted) {
        setFabricCanvas(canvas)
      }
    })

    // Cleanup function - properly returned from useEffect
    return () => {
      isMounted = false
      if (canvas) {
        canvas.dispose()
      }
    }
  }, [imageUrl])

  const handleClear = () => {
    if (fabricCanvas) {
      const objects = fabricCanvas.getObjects()
      // Keep the background image, remove all drawn paths
      objects.forEach((obj) => {
        if (obj.type === 'path') {
          fabricCanvas.remove(obj)
        }
      })
      fabricCanvas.renderAll()
      setIsDrawn(false)
    }
  }

  const handleConfirm = () => {
    if (fabricCanvas && isDrawn) {
      // Export canvas as base64 image
      const markedImage = fabricCanvas.toDataURL({
        format: 'jpeg',
        quality: 0.85
      })
      onComplete(markedImage, imageIndex)
    }
  }

  return (
    <div className="fixed inset-0 z-[100] bg-gray-950 flex flex-col">
      {/* Header */}
      <div className="bg-bg-secondary border-b border-divider-light p-4">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-white">
              Markiere die Tattoo-Stelle auf deinem Bild
            </h3>
            <p className="text-sm text-gray-400 mt-1">
              Bild {imageIndex + 1} von {totalImages}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-bg-primary transition-colors text-white"
            aria-label="Schließen"
          >
            <X size={24} />
          </button>
        </div>
      </div>

      {/* Canvas Container */}
      <div 
        ref={canvasContainerRef}
        className="flex-1 relative overflow-hidden flex items-center justify-center"
        style={{ touchAction: 'none' }}
      >
        <canvas ref={canvasRef} />
      </div>

      {/* Footer Controls */}
      <div className="bg-bg-secondary border-t border-divider-light p-4">
        <div className="flex gap-3 max-w-4xl mx-auto">
          <button
            onClick={handleClear}
            className="flex-1 py-3 px-6 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
          >
            <Trash2 size={20} />
            Löschen
          </button>
          <button
            onClick={handleConfirm}
            disabled={!isDrawn}
            className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 ${
              isDrawn
                ? 'bg-green-500 text-white hover:bg-green-600'
                : 'bg-gray-600 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Check size={20} />
            Fertig
          </button>
        </div>
      </div>
    </div>
  )
}

export default DrawingCanvas

