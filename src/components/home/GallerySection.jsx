import Card from '../common/Card'
import Button from '../common/Button'

const GallerySection = () => {
  // Placeholder gallery items
  const galleryItems = [
    { id: 1, title: "Realistisches Portrait", category: "Realismus" },
    { id: 2, title: "Geometrisches Design", category: "Geometric" },
    { id: 3, title: "Fine Line Rose", category: "Fine Line" },
    { id: 4, title: "Black & Grey Sleeve", category: "Black & Grey" },
    { id: 5, title: "Mandala Design", category: "Mandala" },
    { id: 6, title: "Watercolor Tattoo", category: "Watercolor" },
  ]
  
  return (
    <section id="galerie" className="container-custom mt-12">
      <Card>
        <h2 className="text-dana-gold mb-8">Galerie</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {galleryItems.map((item) => (
            <div 
              key={item.id} 
              className="group relative aspect-square bg-gradient-to-br from-dana-gray to-dana-dark rounded-lg overflow-hidden cursor-pointer"
            >
              {/* Placeholder for image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-gray-600">{item.title}</span>
              </div>
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-dana-gold/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
                <span className="text-dana-dark font-semibold">{item.title}</span>
                <span className="text-dana-dark/70 text-sm">{item.category}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <Button to="/galerie" variant="secondary">
            Alle Tattoos ansehen
          </Button>
        </div>
      </Card>
    </section>
  )
}

export default GallerySection
