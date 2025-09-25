import Card from '../common/Card'
import Button from '../common/Button'

const GallerySection = () => {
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
      src: "https://v5.airtableusercontent.com/v3/u/45/45/1758808800000/ePqzkMVC3BnvUTkHqxPa7A/vrBY5GZTUo4GDWw1RYOly-0Ot9or-6Lggm-Hmn4vMSYOYyTNmEk68JOF_PqPZJujaC65McYctabZ7YRtMEuDV-HnD7KEpZjeOpf3uo9w-W_ntFUYus4svIdee6oBB_ghqRJUBJ8xSKv1zU-wzqCqtWx8wLq8X832w2ktWiHcKv4/mB14mAlHIYUpi3EeRoXvmFyCIQjYDdFba6Vgq1RSBLk",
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
            <div 
              key={item.id} 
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
