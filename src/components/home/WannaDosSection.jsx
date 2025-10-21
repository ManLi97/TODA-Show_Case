import { useState } from 'react'
import Card from '../common/Card'
import Button from '../common/Button'

const WannaDosSection = () => {
  const [selected, setSelected] = useState(null)

  // Wanna Dos preview images - 3 placeholder images
  const wannaDosItems = [
    {
      id: 1,
      src: "https://i.ibb.co/VWf50x1t/Whats-App-Image-2025-10-20-at-16-18-56.jpg",
      title: "Wanna Do 1",
    },
    {
      id: 2,
      src: "https://i.ibb.co/3YS865nS/Whats-App-Image-2025-10-20-at-16-19-18.jpg",
      title: "Wanna Do 2",
    },
    {
      id: 3,
      src: "https://i.ibb.co/9myph8vg/Whats-App-Image-2025-10-20-at-16-19-23.jpg",
      title: "Wanna Do 3",
    },
  ]
  
  return (
    <section className="container-custom mt-12">
      <Card>
        <h2 className="text-accent-purple mb-8">Wanna Dos</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {wannaDosItems.map((item) => (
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
              </div>
            </button>
          ))}
        </div>
        
        <div className="text-center">
          <Button to="/wannados" variant="secondary">
            Alle Wanna Dos ansehen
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
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default WannaDosSection

