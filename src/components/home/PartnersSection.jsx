import Card from '../common/Card'

const PartnersSection = () => {
  // Placeholder partner studios with hilarious placeholder links
  const partners = [
    { name: "Ferrari Tattoo", url: "https://ferrari.com" },
    { name: "Apple iInk", url: "https://apple.com" },
    { name: "Nike Swoosh Studio", url: "https://nike.com" },
    { name: "Porsche Needles", url: "https://porsche.com" },
    { name: "Gucci Ink", url: "https://gucci.com" },
    { name: "Tesla Tattoo", url: "https://tesla.com" },
  ]
  
  // Duplicate for infinite scroll effect
  const duplicatedPartners = [...partners, ...partners]
  
  return (
    <section className="container-custom mt-12">
      <Card>
        <h2 className="text-accent-gold mb-8 text-center">Partner Studios & Kollaborationen</h2>
        
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll">
            {duplicatedPartners.map((partner, index) => (
              <div 
                key={index}
                className="flex-shrink-0 px-8"
              >
                <a
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-bg-primary rounded-lg px-6 py-4 flex items-center justify-center min-w-[150px] hover:bg-accent-gold hover:scale-105 transition-all duration-300 cursor-pointer"
                >
                  <span className="text-gray-400 font-medium whitespace-nowrap hover:text-dana-dark transition-colors">{partner.name}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </section>
  )
}

export default PartnersSection
