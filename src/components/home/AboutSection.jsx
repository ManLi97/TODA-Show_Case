import Card from '../common/Card'
import Button from '../common/Button'

const AboutSection = () => {
  return (
    <section className="container-custom mt-12">
      <Card>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-accent-purple mb-2">Mit Dana</h2>
            <p className="text-3xl mb-6">Dein Partner für individuelle Tattoo-Kunst</p>
            
            <p className="text-gray-300 mb-4">
              Mit über 10 Jahren Erfahrung in der Tattoo-Kunst bringe ich deine Visionen 
              auf die Haut. Jedes Tattoo ist ein Kunstwerk, das mit Leidenschaft und 
              Präzision geschaffen wird.
            </p>
            <p className="text-gray-300 mb-4">
              In meinem Studio in Berlin lege ich größten Wert auf Hygiene, individuelle 
              Beratung und eine entspannte Atmosphäre. Vom ersten Gespräch bis zur 
              vollständigen Heilung begleite ich dich durch den gesamten Prozess.
            </p>
            <p className="text-gray-300 mb-6">
              Spezialisiert auf Realismus, Black & Grey und Fine Line Tattoos, arbeite 
              ich ausschließlich mit hochwertigen Farben und modernster Ausrüstung.
            </p>
            
            <Button to="/termin-buchen">
              Jetzt Termin buchen
            </Button>
          </div>
          
          <div className="relative">
            {/* Portrait Placeholder */}
            <div className="aspect-square bg-gradient-to-br from-bg-secondary to-bg-secondary rounded-2xl flex items-center justify-center">
              <span className="text-gray-500 text-lg">Dana Portrait</span>
            </div>
          </div>
        </div>
      </Card>
    </section>
  )
}

export default AboutSection
