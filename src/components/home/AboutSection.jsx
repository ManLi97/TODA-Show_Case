import Card from '../common/Card'
import Button from '../common/Button'
import { smoothScrollTo } from '../../utils/smoothScroll'

const AboutSection = () => {
  const scrollToPriceCalculator = (e) => {
    e.preventDefault()
    smoothScrollTo('preiskalkulator')
  }
  
  return (
    <section className="container-custom mt-12">
      <Card>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-accent-purple mb-2">Mit Dana</h2>
            <p className="text-3xl mb-6">Dein Tattoo verwirklichen</p>
            <p className="text-gray-300 mb-4">
              Mit 2 Jahren Erfahrung in der Tattoo-Kunst bin ich noch "frish dabei", aber bringe deine Visionen 
              auf die Haut. Jedes Tattoo ist ein Kunstwerk, das mit Leidenschaft und 
              Präzision geschaffen wird.
            </p>
            <p className="text-gray-300 mb-4">
              In den Studios, in denen ich arbeite, lege ich größten Wert auf Hygiene, individuelle 
              Beratung und eine entspannte Atmosphäre. Vom ersten Gespräch bis zur 
              vollständigen Heilung begleite ich dich durch den gesamten Prozess.
            </p>
            <p className="text-gray-300 mb-6">
              Spezialisiert auf Ornamental & Dotwork, arbeite 
              ich ausschließlich mit hochwertigen Farben und modernster Ausrüstung.
            </p>
            
            <Button onClick={scrollToPriceCalculator}>
              Preis für mein Tattoo anfragen
            </Button>
          </div>
          
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden">
              <img
                src="https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/dana_portrait_website.jpg"
                alt="Dana Portrait"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </Card>
    </section>
  )
}

export default AboutSection
