import { useState } from 'react'
import { Calculator, Wallet } from 'lucide-react'
import Card from '../common/Card'
import BudgetModal from './BudgetModal'

const PriceCalculatorSection = () => {
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false)
  const [isCalculatorModalOpen, setIsCalculatorModalOpen] = useState(false)

  return (
    <>
      <section className="container-custom mt-12">
        <Card className="bg-bg-secondary/50 border-2 border-divider-light">
          <div className="text-center py-12">
            <Calculator size={48} className="mx-auto mb-4 text-accent-purple" />
            <h2 className="text-accent-purple mb-6">Preiskalkulator - Was kostet mein Tattoo?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
              Finde heraus, was dein Wunsch-Tattoo kostet. Wähle deinen Einstieg:
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto">
              <button
                onClick={() => setIsBudgetModalOpen(true)}
                className="flex items-center justify-center gap-3 px-6 py-4 bg-cta text-white rounded-lg font-semibold hover:bg-cta-hover transition-colors border border-cta-border shadow-btn-cta"
              >
                <Wallet size={24} />
                Ich habe ein Budget
              </button>
              
              <button
                onClick={() => setIsCalculatorModalOpen(true)}
                className="flex items-center justify-center gap-3 px-6 py-4 bg-bg-primary text-text-body rounded-lg font-semibold hover:bg-divider-light hover:text-white border border-divider-light transition-colors"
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

      {/* Calculator Modal Placeholder */}
      {isCalculatorModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div className="bg-bg-secondary rounded-2xl max-w-2xl w-full p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-accent-purple">Preiskalkulator</h2>
              <button
                onClick={() => setIsCalculatorModalOpen(false)}
                className="p-2 rounded-lg hover:bg-bg-primary transition-colors"
              >
                <Calculator size={24} />
              </button>
            </div>
            <div className="text-center py-12">
              <Calculator size={64} className="mx-auto mb-4 text-accent-purple opacity-50" />
              <p className="text-gray-400 text-lg">
                Dieser Bereich wird in Kürze entwickelt.
              </p>
              <p className="text-gray-500 text-sm mt-4">
                Hier kannst du bald dein Tattoo nach Größe, Komplexität und Platzierung kalkulieren lassen.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default PriceCalculatorSection
