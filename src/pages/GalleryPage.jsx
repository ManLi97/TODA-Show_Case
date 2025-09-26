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
    { id: 'ear-face-hand', name: 'Ear/Face/Hand' },
    { id: 'ornamental', name: 'Ornamental' },
    { id: 'dotwork', name: 'Dotwork' },
    { id: 'sonstiges', name: 'Sonstiges' },
  ]
  
  /* ------------------------------------------------------------------
   * Galerie-Daten nach Kategorie (einfach erweiterbar)
   * Füge neue Objekte in der jeweiligen Kategorie-Konstante hinzu.
   * ----------------------------------------------------------------*/

  // Ear / Face / Hand – max 10 Bilder
  const earFaceHand = [
    {
      id: 1,
      title: 'Ohr Tattoo',
      size: 'medium',
      description: 'Fineline/Dotwork Tattoo',
      image:
        'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/nina_ohr_tattoo.jpg',
    },
    {
      id: 2,
      title: 'Gesichts Tattoo',
      size: 'large',
      description: 'Mandala Tattoo',
      image:
        'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/galerie_page/ear_face_hand/large1.jpg',
    },
    {
      id: 3,
      title: 'Hand Tattoo',
      size: 'small',
      description: 'Ornamental Hand Tattoo',
      image:
        'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/galerie_page/ear_face_hand/1.jpg',
    },
    {
      id: 4,
      title: 'Gesichts Tattoo',
      size: 'medium',
      description: 'Mandala Tattoo',
      image:
        'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/galerie_page/ear_face_hand/large2.jpg',
    },
    {
      id: 5,
      title: 'Gesichts Tattoo',
      size: 'small',
      description: 'Ornamental Tattoo',
      image:
        'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/galerie_page/ear_face_hand/5.jpg',
    },
    {
      id: 6,
      title: 'Gesichts Tattoo',
      size: 'medium',
      description: 'Mandala Tattoo',
      image:
        'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/galerie_page/ear_face_hand/4.jpg',
    },
    {
      id: 7,
      title: 'Ohr Tattoo',
      size: 'large',
      description: 'Fineline/Dotwork Tattoo',
      image:
        'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/galerie_page/ear_face_hand/large3.jpg',
    },
    {
      id: 8,
      title: 'Gesichts Tattoo',
      size: 'small',
      description: 'Mandala Tattoo',
      image:
        'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/galerie_page/ear_face_hand/2.jpg',
    },
    {
      id: 9,
      title: 'Hand Tattoo',
      size: 'medium',
      description: 'Ornamental Finger Tattoo',
      image:
        'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/galerie_page/ear_face_hand/3.jpg',
    },
    {
      id: 10,
      title: 'Ohr Tattoo',
      size: 'medium',
      description: 'Fineline/Dotwork Tattoo',
      image:
        'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/galerie_page/ear_face_hand/large4.jpg',
    },
    {
      id: 11,
      title: 'Ohr Tattoo',
      size: 'small',
      description: 'Dotwork Tattoo',
      image:
        'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/galerie_page/ear_face_hand/6.jpg',
    },
    {
      id: 12,
      title: 'Hand Tattoo',
      size: 'medium',
      description: 'Fineline Tattoo',
      image:
        'https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/galerie_page/ear_face_hand/large11.jpg',
    },
    // …weitere Ear/Face/Hand Bilder hier einfügen
  ]
  
  const ornamental = [
    {
      id: 101,
      title: 'Ornamentaler Sleeve',
      size: 'large',
      description: 'Ornamentaler Arm Sleeve',
    },
    {
      id: 102,
      title: 'Blumen Ornament',
      size: 'medium',
      description: 'Floral Ornament',
    },
  ]

  const dotwork = [
    {
      id: 201,
      title: 'Dotwork Schädel',
      size: 'medium',
      description: 'Dotwork Totenkopf',
    },
    {
      id: 202,
      title: 'Geometrisches Dotwork',
      size: 'medium',
      description: 'Geometrisches Muster in Dotwork',
    },
  ]

  const sonstiges = [
    {
      id: 301,
      title: 'Freestyle Tattoo',
      size: 'medium',
      description: 'Individuelles Freestyle Design',
    },
    {
      id: 302,
      title: 'Kalligrafie',
      size: 'small',
      description: 'Schriftzug in Freestyle',
    },
  ]

  // Gesamt-Array inkl. category-Feld erzeugen
  const galleryItems = [
    ...earFaceHand.map((i) => ({ ...i, category: 'ear-face-hand' })),
    ...ornamental.map((i) => ({ ...i, category: 'ornamental' })),
    ...dotwork.map((i) => ({ ...i, category: 'dotwork' })),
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
                  relative overflow-hidden rounded-xl bg-dana-gray/10
                  ${item.size === 'large' ? 'aspect-[3/4]' : item.size === 'medium' ? 'aspect-square' : 'aspect-[4/3]'}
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
            <div className="bg-bg-secondary rounded-2xl p-4" onClick={(e) => e.stopPropagation()}>
              <div className={`relative rounded-xl overflow-hidden ${
                selectedImage.size === 'large' ? 'aspect-[3/4]' : selectedImage.size === 'medium' ? 'aspect-square' : 'aspect-[4/3]'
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
                      <h2 className="text-3xl font-bold text-accent-purple mb-2">{selectedImage.title}</h2>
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
                <h2 className="text-2xl font-bold text-accent-purple mb-1">{selectedImage.title}</h2>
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
