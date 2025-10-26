import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { X, ZoomIn } from 'lucide-react'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import { smoothScrollTo } from '../utils/smoothScroll'

const WannaDosPage = () => {
  const [selectedImage, setSelectedImage] = useState(null)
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
  
  // Wanna Dos data with price-tag system
  // priceTags: array of prices (optional/nullable field) - NOT displayed on UI
  // Later: Used for filtering in Budget Modal
  const wannaDosItems = [
    {
      id: 'wannado_001',
      title: 'Wanna Do 1',
      size: 'large',
      imageUrl: 'https://i.ibb.co/VWf50x1t/Whats-App-Image-2025-10-20-at-16-18-56.jpg',
      priceTags: [100, 150], // Optional field for budget filtering
    },
    {
      id: 'wannado_002',
      title: 'Wanna Do 2',
      size: 'medium',
      imageUrl: 'https://i.ibb.co/3YS865nS/Whats-App-Image-2025-10-20-at-16-19-18.jpg',
      priceTags: [150, 200],
    },
    {
      id: 'wannado_003',
      title: 'Wanna Do 3',
      size: 'small',
      imageUrl: 'https://i.ibb.co/9myph8vg/Whats-App-Image-2025-10-20-at-16-19-23.jpg',
      priceTags: [100],
    },
    {
      id: 'wannado_004',
      title: 'Wanna Do 4',
      size: 'medium',
      imageUrl: 'https://i.ibb.co/MF2jRSN/Whats-App-Image-2025-10-20-at-16-19-28.jpg',
      priceTags: [200, 250],
    },
    {
      id: 'wannado_005',
      title: 'Wanna Do 5',
      size: 'large',
      imageUrl: 'https://via.placeholder.com/400x600/6B46C1/FFFFFF?text=Wanna+Do+5',
      priceTags: [250],
    },
    {
      id: 'wannado_006',
      title: 'Wanna Do 6',
      size: 'small',
      imageUrl: 'https://via.placeholder.com/400x300/6B46C1/FFFFFF?text=Wanna+Do+6',
      priceTags: null, // No prices assigned
    },
    {
      id: 'wannado_007',
      title: 'Wanna Do 7',
      size: 'medium',
      imageUrl: 'https://via.placeholder.com/400x400/6B46C1/FFFFFF?text=Wanna+Do+7',
      priceTags: [150, 200],
    },
    {
      id: 'wannado_008',
      title: 'Wanna Do 8',
      size: 'large',
      imageUrl: 'https://via.placeholder.com/400x600/6B46C1/FFFFFF?text=Wanna+Do+8',
      priceTags: [200],
    },
    {
      id: 'wannado_009',
      title: 'Wanna Do 9',
      size: 'medium',
      imageUrl: 'https://via.placeholder.com/400x400/6B46C1/FFFFFF?text=Wanna+Do+9',
      priceTags: [100, 150, 200],
    },
  ]
  
  return (
    <div className="container-custom py-8">
      {/* Page Header (Hero Section) */}
      <div className="mb-8">
        <h1 className="text-accent-purple mb-2">Wanna Dos</h1>
        <p className="text-xl text-text-body">Meine Tattoos, die ich gerne stechen möchte</p>
      </div>
      
      {/* Masonry Grid */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wannaDosItems.map((item, index) => (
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
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-accent-purple/0 group-hover:bg-accent-purple/90 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="text-center text-bg-primary transform scale-95 group-hover:scale-100 transition-transform">
                    <ZoomIn size={32} className="mx-auto mb-2" />
                    <h3 className="font-bold text-lg">{item.title}</h3>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
      
      {/* Lightbox Modal (Zoom View) */}
      {selectedImage && (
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
                <img
                  src={selectedImage.imageUrl}
                  alt={selectedImage.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              
              {/* Button Below Image */}
              <div className="mt-6 text-center">
                <button
                  className="bg-cta text-white px-8 py-3 rounded-lg font-semibold hover:bg-cta-hover transition-colors"
                  // TODO: Future functionality
                  // When clicked: Open Preiskalkulator Modal
                  // Pass this Wanna Do's ID as reference image to inquiry form
                  // Implementation: Later integration task
                >
                  Dieses Wanna Do anfragen
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Call to Action Section */}
      <Card className="mt-8 text-center">
        <h2 className="text-2xl mb-4">Meine Inspiration für dich</h2>
        <p className="text-text-body mb-6">
          Lass uns gemeinsam dein Traumtattoo verwirklichen!
        </p>
        <Button onClick={scrollToPriceCalculator}>
          Preis für mein Tattoo anfragen
        </Button>
      </Card>
      
      <style>{`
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

export default WannaDosPage

