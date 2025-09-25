import Card from '../common/Card'

const PartnersSection = () => {
  // Placeholder partner studios
  const partners = [
    "Studio Berlin",
    "Ink Masters",
    "Art Tattoo",
    "Black Rose",
    "Needle Works",
    "Tattoo Palace",
  ]
  
  // Duplicate for infinite scroll effect
  const duplicatedPartners = [...partners, ...partners]
  
  return (
    <section className="container-custom mt-12">
      <Card>
        <h2 className="text-accent-purple mb-8 text-center">Partner Studios & Kollaborationen</h2>
        
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll">
            {duplicatedPartners.map((partner, index) => (
              <div 
                key={index}
                className="flex-shrink-0 px-8"
              >
                <div className="bg-bg-primary rounded-lg px-6 py-4 flex items-center justify-center min-w-[150px]">
                  <span className="text-gray-400 font-medium whitespace-nowrap">{partner}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </section>
  )
}

export default PartnersSection
