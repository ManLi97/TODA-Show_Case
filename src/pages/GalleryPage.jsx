import { useState } from 'react'
import { ChevronLeft, ChevronRight, X, ZoomIn, Grid3x3, Layers } from 'lucide-react'
import Card from '../components/common/Card'

const GalleryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('alle')
  const [selectedImage, setSelectedImage] = useState(null)
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'carousel'
  
  // Categories
  const categories = [
    { id: 'alle', name: 'Alle Arbeiten' },
    { id: 'realismus', name: 'Realismus' },
    { id: 'blackgrey', name: 'Black & Grey' },
    { id: 'fineline', name: 'Fine Line' },
    { id: 'geometric', name: 'Geometrisch' },
    { id: 'watercolor', name: 'Watercolor' },
    { id: 'mandala', name: 'Mandala' },
  ]
  
  // Gallery items with categories
  const galleryItems = [
    { id: 1, title: "Löwen Portrait", category: "realismus", size: "large", description: "Realistisches Löwen Portrait am Oberarm" },
    { id: 2, title: "Geometrischer Wolf", category: "geometric", size: "medium", description: "Minimalistisches Wolf Design" },
    { id: 3, title: "Rose Fine Line", category: "fineline", size: "small", description: "Zarte Rose am Handgelenk" },
    { id: 4, title: "Sleeve Black & Grey", category: "blackgrey", size: "large", description: "Vollständiger Arm Sleeve" },
    { id: 5, title: "Mandala Rücken", category: "mandala", size: "large", description: "Großes Mandala am Rücken" },
    { id: 6, title: "Watercolor Vogel", category: "watercolor", size: "medium", description: "Bunter Kolibri" },
    { id: 7, title: "Portrait Frau", category: "realismus", size: "medium", description: "Fotorealistisches Portrait" },
    { id: 8, title: "Geometrische Katze", category: "geometric", size: "small", description: "Abstrakte Katze" },
    { id: 9, title: "Blumen Fine Line", category: "fineline", size: "medium", description: "Blumenstrauß am Unterarm" },
    { id: 10, title: "Totenkopf", category: "blackgrey", size: "medium", description: "Detaillierter Totenkopf" },
    { id: 11, title: "Mandala Hand", category: "mandala", size: "small", description: "Handmandala" },
    { id: 12, title: "Watercolor Schmetterling", category: "watercolor", size: "small", description: "Bunter Schmetterling" },
    { id: 13, title: "Tiger Portrait", category: "realismus", size: "large", description: "Tiger am Oberschenkel" },
    { id: 14, title: "Sacred Geometry", category: "geometric", size: "medium", description: "Heilige Geometrie" },
    { id: 15, title: "Schrift Fine Line", category: "fineline", size: "small", description: "Kalligrafie Tattoo" },
  ]
  
  // Filter items by category
  const filteredItems = selectedCategory === 'alle' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory)
  
  // Carousel state
  const [currentIndex, setCurrentIndex] = useState(0)
  
  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredItems.length)
  }
  
  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length)
  }
  
  return (
    <div className="container-custom py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-accent-purple mb-2">Galerie</h1>
        <p className="text-xl text-text-body">Entdecke meine Tattoo-Kunstwerke</p>
      </div>
      
      {/* Controls Card */}
      <Card className="mb-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id)
                  setCurrentIndex(0)
                }}
                className={`px-4 py-2 rounded-lg transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-accent-purple text-text-heading font-semibold'
                    : 'bg-bg-primary text-text-body hover:bg-bg-secondary'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
          
          {/* View Mode Toggle */}
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-all ${
                viewMode === 'grid'
                  ? 'bg-accent-purple text-text-heading'
                  : 'bg-bg-primary text-text-body hover:bg-bg-secondary'
              }`}
              aria-label="Grid Ansicht"
            >
              <Grid3x3 size={20} />
            </button>
            <button
              onClick={() => setViewMode('carousel')}
              className={`p-2 rounded-lg transition-all ${
                viewMode === 'carousel'
                  ? 'bg-accent-purple text-text-heading'
                  : 'bg-bg-primary text-text-body hover:bg-bg-secondary'
              }`}
              aria-label="Carousel Ansicht"
            >
              <Layers size={20} />
            </button>
          </div>
        </div>
      </Card>
      
      {/* Gallery Display */}
      {viewMode === 'grid' ? (
        /* Grid View */
        <Card>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className="group relative cursor-pointer"
                onClick={() => setSelectedImage(item)}
                style={{
                  animationDelay: `${index * 50}ms`,
                  animation: 'fadeIn 0.5s ease-out forwards',
                  opacity: 0,
                }}
              >
                <div className={`
                  relative overflow-hidden rounded-xl bg-gradient-to-br from-bg-secondary to-bg-primary
                  ${item.size === 'large' ? 'aspect-[3/4]' : item.size === 'medium' ? 'aspect-square' : 'aspect-[4/3]'}
                `}>
                  {/* Placeholder Image */}
                  <div className="absolute inset-0 flex items-center justify-center text-accent-gray">
                    <div className="text-center">
                      <div className="text-4xl mb-2">🎨</div>
                      <span className="text-sm">{item.title}</span>
                    </div>
                  </div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-accent-purple/0 group-hover:bg-accent-purple/90 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="text-center text-bg-primary transform scale-95 group-hover:scale-100 transition-transform">
                      <ZoomIn size={32} className="mx-auto mb-2" />
                      <h3 className="font-bold text-lg">{item.title}</h3>
                      <p className="text-sm">{item.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      ) : (
        /* Carousel View */
        <Card className="relative">
          <div className="flex items-center justify-center min-h-[600px]">
            {/* Previous Button */}
            <button
              onClick={prevImage}
              className="absolute left-4 z-10 p-3 bg-bg-primary/80 hover:bg-accent-purple hover:text-text-heading rounded-full transition-all"
              aria-label="Vorheriges Bild"
            >
              <ChevronLeft size={24} />
            </button>
            
            {/* Current Image */}
            <div className="max-w-2xl mx-auto px-16">
              <div className="relative aspect-[3/4] bg-gradient-to-br from-bg-secondary to-bg-primary rounded-2xl overflow-hidden">
                {/* Placeholder Image */}
                <div className="absolute inset-0 flex items-center justify-center text-text-body-2">
                  <div className="text-center">
                    <div className="text-8xl mb-4">🎨</div>
                    <h3 className="text-2xl font-bold text-accent-purple mb-2">
                      {filteredItems[currentIndex]?.title}
                    </h3>
                    <p className="text-text-body-2">
                      {filteredItems[currentIndex]?.description}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Image Info */}
              <div className="text-center mt-6">
                <span className="text-accent-purple">
                  {currentIndex + 1} / {filteredItems.length}
                </span>
              </div>
            </div>
            
            {/* Next Button */}
            <button
              onClick={nextImage}
              className="absolute right-4 z-10 p-3 bg-dana-dark/80 hover:bg-dana-gold hover:text-dana-dark rounded-full transition-all"
              aria-label="Nächstes Bild"
            >
              <ChevronRight size={24} />
            </button>
          </div>
          
          {/* Thumbnail Strip */}
          <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
            {filteredItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setCurrentIndex(index)}
                className={`flex-shrink-0 w-20 h-20 rounded-lg bg-gradient-to-br from-bg-secondary to-bg-primary transition-all ${
                  currentIndex === index ? 'ring-2 ring-accent-purple' : 'opacity-60 hover:opacity-100'
                }`}
              >
                <div className="w-full h-full flex items-center justify-center text-2xl">
                  🎨
                </div>
              </button>
            ))}
          </div>
        </Card>
      )}
      
      {/* Lightbox Modal */}
      {selectedImage && viewMode === 'grid' && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full">
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-accent-purple transition-colors"
              aria-label="Schließen"
            >
              <X size={32} />
            </button>
            
            {/* Image Container */}
            <div className="bg-bg-secondary rounded-2xl p-4">
              <div className="aspect-[3/4] bg-gradient-to-br from-bg-secondary to-bg-primary rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl mb-4">🎨</div>
                  <h2 className="text-3xl font-bold text-accent-purple mb-2">{selectedImage.title}</h2>
                  <p className="text-xl text-text-body">{selectedImage.description}</p>
                  <p className="text-sm text-text-body-2 mt-4">
                    Kategorie: {categories.find(c => c.id === selectedImage.category)?.name}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Call to Action */}
      <Card className="mt-8 text-center">
        <h2 className="text-2xl mb-4">Gefällt dir meine Arbeit?</h2>
        <p className="text-text-body mb-6">
          Lass uns gemeinsam dein Traumtattoo verwirklichen!
        </p>
        <a
          href="/termin-buchen"
          className="inline-block bg-cta text-white px-8 py-3 rounded-lg font-semibold hover:bg-cta-hover transition-colors"
        >
          Jetzt Termin buchen
        </a>
      </Card>
      
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}

export default GalleryPage
