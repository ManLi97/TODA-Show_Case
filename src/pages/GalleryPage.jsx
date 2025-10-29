import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, X, ZoomIn, Grid3x3, Layers } from 'lucide-react'
import Card from '../components/common/Card'
import { smoothScrollTo } from '../utils/smoothScroll'

// Gallery size pattern (repeats every 9 images)
const GALLERY_SIZE_PATTERN = [
  'large', 'medium', 'small',
  'medium', 'small', 'large',
  'small', 'large', 'medium'
]

const GalleryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('alle')
  const [selectedImage, setSelectedImage] = useState(null)
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'carousel'
  const navigate = useNavigate()
  
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  
  const scrollToPriceCalculator = (e) => {
    e.preventDefault()
    navigate('/')
    setTimeout(() => {
      smoothScrollTo('preiskalkulator')
    }, 100)
  }
  
  // Helper function to get size based on index
  const getSizeByIndex = (index) => {
    return GALLERY_SIZE_PATTERN[index % GALLERY_SIZE_PATTERN.length]
  }
  
  // Categories
  const categories = [
    { id: 'alle', name: 'Alle Arbeiten' },
    { id: 'stil1', name: '[Stil/Thema 1]' },
    { id: 'stil2', name: '[Stil/Thema 2]' },
    { id: 'stil3', name: '[Stil/Thema 3]' },
    { id: 'sonstiges', name: 'Sonstiges' },
  ]
  
  /* ------------------------------------------------------------------
   * Galerie-Daten nach Kategorie (einfach erweiterbar)
   * Füge neue Objekte in der jeweiligen Kategorie-Konstante hinzu.
   * ----------------------------------------------------------------*/

  // Stock Photo Gallery - Distributed across categories
  const stil1 = [
    {
      id: 1,
      title: 'Tattoo Beispiel 1',
      description: 'Stock Photo',
      image: 'https://i.ibb.co/5XbMBdm5/pexels-photo-1461816.jpg',
    },
    {
      id: 2,
      title: 'Tattoo Beispiel 2',
      description: 'Stock Photo',
      image: 'https://i.ibb.co/27Rx6jth/pexels-photo-2183131.jpg',
    },
  ]
  
  const stil2 = [
    {
      id: 3,
      title: 'Tattoo Beispiel 3',
      description: 'Stock Photo',
      image: 'https://i.ibb.co/m56vdnDj/Tattoo-by-Joe-Murphy-joe-murphy-tattoo.webp',
    },
    {
      id: 4,
      title: 'Tattoo Beispiel 4',
      description: 'Stock Photo',
      image: 'https://i.ibb.co/PZhjG9fw/Collaboration-Sergey-Shanko-Natasha-Animal-sergey-shanko-animal-tattooer.webp',
    },
  ]

  const stil3 = [
    {
      id: 5,
      title: 'Tattoo Beispiel 5',
      description: 'Stock Photo',
      image: 'https://i.ibb.co/21QKXmyB/Tattoo-by-Oozy-oozy-tattoo.webp',
    },
  ]

  const sonstiges = [
    {
      id: 6,
      title: 'Tattoo Beispiel 6',
      description: 'Stock Photo',
      image: 'https://i.ibb.co/tPb8qP9s/close-up-of-neck-tattoo-on-man-against-colored-background-MASF19826.jpg',
    },
  ]

  const empty = [
    {
      id: 999,
      title: 'Freestyle Tattoo',
      description: 'Individuelles Freestyle Design',
    },
    {
      id: 302,
      title: 'Kalligrafie',
      description: 'Schriftzug in Freestyle',
    },
  ]

  // Gesamt-Array inkl. category-Feld erzeugen
  const galleryItems = [
    ...stil1.map((i) => ({ ...i, category: 'stil1' })),
    ...stil2.map((i) => ({ ...i, category: 'stil2' })),
    ...stil3.map((i) => ({ ...i, category: 'stil3' })),
    ...sonstiges.map((i) => ({ ...i, category: 'sonstiges' })),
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
        <h1 className="text-accent-gold mb-2">Galerie</h1>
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
                    ? 'bg-accent-gold text-text-heading font-semibold'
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
                  ? 'bg-accent-gold text-text-heading'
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
                  ? 'bg-accent-gold text-text-heading'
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
            {filteredItems.map((item, index) => {
              const size = getSizeByIndex(index)
              return (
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
                    relative overflow-hidden rounded-xl bg-dana-gray/10
                    ${size === 'large' ? 'aspect-[3/4]' : size === 'medium' ? 'aspect-square' : 'aspect-[4/3]'}
                  `}>
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-gray-600">
                      <div className="text-center">
                        <div className="text-4xl mb-2">🎨</div>
                        <span className="text-sm">{item.title}</span>
                      </div>
                    </div>
                  )}
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-accent-gold/0 group-hover:bg-accent-gold/90 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="text-center text-bg-primary transform scale-95 group-hover:scale-100 transition-transform">
                      <ZoomIn size={32} className="mx-auto mb-2" />
                      <h3 className="font-bold text-lg">{item.title}</h3>
                      <p className="text-sm">{item.description}</p>
                    </div>
                  </div>
                </div>
              </div>
              )
            })}
          </div>
        </Card>
      ) : (
        /* Carousel View */
        <Card className="relative">
          <div className="flex items-center justify-center min-h-[600px]">
            {/* Previous Button */}
            <button
              onClick={prevImage}
              className="absolute left-4 z-10 p-3 bg-bg-primary/80 hover:bg-accent-gold hover:text-text-heading rounded-full transition-all"
              aria-label="Vorheriges Bild"
            >
              <ChevronLeft size={24} />
            </button>
            
            {/* Current Image */}
            <div className="max-w-2xl mx-auto px-16">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                {filteredItems[currentIndex]?.image ? (
                  <img
                    src={filteredItems[currentIndex].image}
                    alt={filteredItems[currentIndex].title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-gray-500 bg-dana-gray/20">
                    <div className="text-center">
                      <div className="text-8xl mb-4">🎨</div>
                      <h3 className="text-2xl font-bold text-dana-gold mb-2">
                        {filteredItems[currentIndex]?.title}
                      </h3>
                      <p className="text-gray-400">
                        {filteredItems[currentIndex]?.description}
                      </p>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Image Info */}
              <div className="text-center mt-6">
                <span className="text-accent-gold">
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
                  currentIndex === index ? 'ring-2 ring-accent-gold' : 'opacity-60 hover:opacity-100'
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
              className="absolute -top-12 right-0 text-white hover:text-accent-gold transition-colors"
              aria-label="Schließen"
            >
              <X size={32} />
            </button>
            
            {/* Image Container */}
            <div className="bg-bg-secondary rounded-2xl p-4" onClick={(e) => e.stopPropagation()}>
              <div className={`relative rounded-xl overflow-hidden ${
                (() => {
                  const selectedIndex = filteredItems.findIndex(item => item.id === selectedImage.id)
                  const size = getSizeByIndex(selectedIndex)
                  return size === 'large' ? 'aspect-[3/4]' : size === 'medium' ? 'aspect-square' : 'aspect-[4/3]'
                })()
              }`}>
                {selectedImage.image ? (
                  <img
                    src={selectedImage.image}
                    alt={selectedImage.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-gray-500 bg-dana-gray/20">
                    <div className="text-center">
                      <div className="text-8xl mb-4">🎨</div>
                      <h2 className="text-3xl font-bold text-accent-gold mb-2">{selectedImage.title}</h2>
                      <p className="text-xl text-text-body">{selectedImage.description}</p>
                      <p className="text-sm text-text-body-2 mt-4">
                        Kategorie: {categories.find(c => c.id === selectedImage.category)?.name}
                      </p>
                    </div>
                  </div>
                )}
              </div>
              {/* Caption */}
              <div className="mt-4 text-center">
                <h2 className="text-2xl font-bold text-accent-gold mb-1">{selectedImage.title}</h2>
                <p className="text-text-body">{selectedImage.description}</p>
                <p className="text-sm text-text-body-2 mt-2">
                  Kategorie: {categories.find(c => c.id === selectedImage.category)?.name}
                </p>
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
        <button
          onClick={scrollToPriceCalculator}
          className="inline-block bg-cta text-dana-dark px-8 py-3 rounded-lg font-semibold hover:bg-cta-hover transition-colors"
        >
          Preis für mein Tattoo anfragen
        </button>
      </Card>
      
     
    </div>
  )
}

export default GalleryPage
