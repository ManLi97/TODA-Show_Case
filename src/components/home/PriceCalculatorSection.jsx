import { useState } from 'react'
import { Calculator, Wallet } from 'lucide-react'
import Card from '../common/Card'
import BudgetModal from './BudgetModal'
import CalculatorModal from './CalculatorModal'

const PriceCalculatorSection = () => {
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false)
  const [isCalculatorModalOpen, setIsCalculatorModalOpen] = useState(false)

  return (
    <>
      <section id="preiskalkulator" className="container-custom mt-12">
        <Card className="bg-bg-secondary/50 border-2 border-divider-light">
          <div className="text-center py-12">
            <Calculator size={48} className="mx-auto mb-4 text-accent-gold" />
            <h2 className="text-accent-gold mb-6">Preiskalkulator - Was kostet mein Tattoo?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
              Finde heraus, was dein Wunsch-Tattoo kostet. Wähle deinen Einstieg:
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto">
              <button
                onClick={() => setIsBudgetModalOpen(true)}
                className="flex items-center justify-center gap-3 px-6 py-4 bg-bg-primary text-text-body rounded-lg font-semibold hover:bg-divider-light hover:text-white border border-divider-light transition-colors"
              >
                <Wallet size={24} />
                Ich habe ein Budget
              </button>
              
              <button
                onClick={() => setIsCalculatorModalOpen(true)}
                className="flex items-center justify-center gap-3 px-6 py-4 bg-cta text-dana-dark rounded-lg font-semibold hover:bg-cta-hover transition-colors border border-cta-border shadow-btn-cta"
              >
                <Calculator size={24} />
                Mein Tattoo kalkulieren lassen
              </button>
            </div>
          </div>
        </Card>
      </section>

      {/* Budget Modal */}
      <BudgetModal
        isOpen={isBudgetModalOpen}
        onClose={() => setIsBudgetModalOpen(false)}
        onOpenCalculator={() => setIsCalculatorModalOpen(true)}
      />

      {/* Calculator Modal */}
      <CalculatorModal
        isOpen={isCalculatorModalOpen}
        onClose={() => setIsCalculatorModalOpen(false)}
      />
    </>
  )
}

export default PriceCalculatorSection
