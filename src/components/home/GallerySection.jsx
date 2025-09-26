import { useState } from 'react'
import Card from '../common/Card'
import Button from '../common/Button'

const GallerySection = () => {
  const [selected, setSelected] = useState(null)

  // Gallery preview images
  const galleryItems = [
    {
      id: 1,
      src: "https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/IMG_9397.JPG",
      title: "Tattoo Preview",
      category: "Tattoo",
    },
    {
      id: 2,
      src: "https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/IMG_9850.JPG",
      title: "Tattoo Preview",
      category: "Tattoo",
    },
    {
      id: 3,
      src: "https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/IMG_1201.JPG",
      title: "Tattoo Preview",
      category: "Tattoo",
    },
    {
      id: 4,
      src: "https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/nina_ohr_tattoo.jpg",
      title: "Tattoo Preview",
      category: "Tattoo",
    },
    {
      id: 5,
      src: "https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/IMG_2788.JPG",
      title: "Tattoo Preview",
      category: "Tattoo",
    },
    {
      id: 6,
      src: "https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/top6highlights/B4FBBBD2-6499-4872-A790-2EC34218AC0D.JPG",
      title: "Tattoo Preview",
      category: "Tattoo",
    },
  ]
  
  return (
    <section id="galerie" className="container-custom mt-12">
      <Card>
        <h2 className="text-accent-purple mb-8">Galerie</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {galleryItems.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setSelected(item)}
              className="group relative aspect-square bg-gradient-to-br from-bg-secondary to-bg-primary rounded-lg overflow-hidden cursor-pointer"
            >
              {/* Image */}
              <img
                src={item.src}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-accent-purple/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
                <span className="text-bg-primary font-semibold">{item.title}</span>
                <span className="text-bg-primary/70 text-sm">{item.category}</span>
              </div>
            </button>
          ))}
        </div>
        
        <div className="text-center">
          <Button to="/galerie" variant="secondary">
            Alle Tattoos ansehen
          </Button>
        </div>
      </Card>

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button
              onClick={() => setSelected(null)}
              className="absolute -top-12 right-0 text-white hover:text-accent-purple transition-colors"
              aria-label="Schließen"
            >
              ×
            </button>
            
            {/* Image Container */}
            <div className="bg-bg-secondary rounded-2xl p-4">
              <div className="relative rounded-xl overflow-hidden aspect-[3/4] md:aspect-video">
                <img
                  src={selected.src}
                  alt={selected.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              {/* Caption */}
              <div className="mt-4 text-center">
                <h3 className="text-2xl font-bold text-accent-purple mb-1">{selected.title}</h3>
                <p className="text-text-body">{selected.category}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default GallerySection
