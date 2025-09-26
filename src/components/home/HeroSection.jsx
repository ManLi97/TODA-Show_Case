import Card from '../common/Card'

const HeroSection = () => {
  return (
    <section className="container-custom mt-8">
      <Card className="relative overflow-hidden min-h-[500px] md:min-h-[600px]">
        {/* Background Image */}
        <img
          src="https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/hero+image_dana_website.jpg"
          alt="Dana im Tattoo Studio Deutschland"
          className="absolute inset-0 w-full h-full object-cover rounded-2xl"
        />
        {/* Background Image Placeholder */}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-l from-bg-primary via-bg-secondary to-bg-secondary opacity-90"></div>
        
        {/* Content */}
        <div className="relative z-10 h-full min-h-[500px] md:min-h-[600px] flex flex-col justify-end items-end pb-12">
          <div className="max-w-2xl text-right">
            <h1 className="text-white mb-6">
              Dein Tattoo von Dana - <br />
              <span className="text-accent-purple">Genauso wie Du es dir vorstellst</span>
            </h1>
            
            <div className="flex flex-wrap gap-4 mb-8 justify-end">
              <span className="bg-accent-purple/20 text-accent-purple px-4 py-2 rounded-lg font-medium">
                Hygiene
              </span>
              <span className="bg-accent-purple/20 text-accent-purple px-4 py-2 rounded-lg font-medium">
                Kundenorientiert
              </span>
              <span className="bg-accent-purple/20 text-accent-purple px-4 py-2 rounded-lg font-medium">
                Nachsorge
              </span>
            </div>
            
          </div>
        </div>
      </Card>
    </section>
  )
}

export default HeroSection
