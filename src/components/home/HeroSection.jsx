import Card from '../common/Card'

const HeroSection = () => {
  return (
    <section className="container-custom mt-8">
      <Card className="relative overflow-hidden min-h-[500px] md:min-h-[600px]">
        {/* Background Image Placeholder */}
        <div className="absolute inset-0 bg-gradient-to-l from-dana-dark via-dana-gray to-dana-card opacity-90"></div>
        
        {/* Content */}
        <div className="relative z-10 h-full min-h-[500px] md:min-h-[600px] flex flex-col justify-end items-end pb-12">
          <div className="max-w-2xl text-right">
            <h1 className="text-white mb-6">
              Dein Tattoo von Dana - <br />
              <span className="text-dana-gold">Genauso wie Du es dir vorstellst</span>
            </h1>
            
            <div className="flex flex-wrap gap-4 mb-8 justify-end">
              <span className="bg-dana-gold/20 text-dana-gold px-4 py-2 rounded-lg font-medium">
                Nachsorge
              </span>
              <span className="bg-dana-gold/20 text-dana-gold px-4 py-2 rounded-lg font-medium">
                Hygiene
              </span>
              <span className="bg-dana-gold/20 text-dana-gold px-4 py-2 rounded-lg font-medium">
                Professionalität
              </span>
            </div>
            
          </div>
        </div>
      </Card>
    </section>
  )
}

export default HeroSection
