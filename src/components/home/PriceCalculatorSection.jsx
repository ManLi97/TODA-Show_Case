import { Calculator } from 'lucide-react'
import Card from '../common/Card'

const PriceCalculatorSection = () => {
  return (
    <section className="container-custom mt-12">
      <Card className="bg-bg-secondary/50 border-2 border-dashed border-divider-light">
        <div className="text-center py-12">
          <Calculator size={48} className="mx-auto mb-4 text-accent-purple" />
          <h2 className="text-accent-purple mb-4">Preiskalkulator - Was kostet mein Tattoo?</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Dieser Bereich wird momentan entwickelt. Bald kannst du hier den ungefähren Preis 
            für dein Wunsch-Tattoo berechnen basierend auf Größe, Komplexität und Platzierung.
          </p>
          <p className="text-gray-500 text-sm mt-4">
            (Diese Sektion wird zunächst ausgeblendet und später integriert)
          </p>
        </div>
      </Card>
    </section>
  )
}

export default PriceCalculatorSection
