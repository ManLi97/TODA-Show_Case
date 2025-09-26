import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import Card from '../common/Card'

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  
  const testimonials = [
    {
      id: 1,
      name: "Lena H.",
      rating: 5,
      text: "Super liebe Tätowiererin, tolle Beratung und sehr saubere Arbeit. Ich habe mich rundum wohlgefühlt – das Ergebnis ist hat meine Erwartungen zu 100% übertroffen ☺️ Absolute Empfehlung!"
    },
    {
      id: 2,
      name: "Tom S.",
      rating: 5,
      text: "Ich war heute spontan zum tätowieren bei Dana und mein tattoo wurde sowas von genau und detailliert gemacht. Ich bin total begeistert, Dana ist super lieb und ich bin mehr als zufrieden mit dem tattoo!"
    },
    {
      id: 3,
      name: "Olivia",
      rating: 5,
      text: "Bin super zufrieden, tolle Beratung! Ich habe mein tattoo bei Dana stechen lassen sie hat mir ein tolles Motiv zusammengestellt und mit viel Geduld geschaut wie es am besten aussieht Dankeschön 😊❤️"
    },
  ]
  
  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }
  
  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }
  
  return (
    <section className="container-custom mt-12">
      <Card>
        <h2 className="text-accent-purple mb-8 text-center">Was unsere Kunden sagen</h2>
        
        <div className="relative max-w-3xl mx-auto">
          <div className="flex items-center justify-between">
            <button 
              onClick={prevTestimonial}
              className="p-2 rounded-lg bg-bg-primary hover:bg-accent-purple hover:text-text-heading transition-colors"
              aria-label="Vorheriges Testimonial"
            >
              <ChevronLeft size={24} />
            </button>
            
            <div className="flex-1 px-8">
              <div className="text-center">
                {/* Stars */}
                <div className="flex justify-center gap-1 mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} size={20} className="fill-accent-purple text-accent-purple" />
                  ))}
                </div>
                
                {/* Text */}
                <p className="text-gray-300 mb-6 italic">
                  "{testimonials[currentIndex].text}"
                </p>
                
                {/* Name */}
                <p className="font-semibold text-accent-purple">
                  {testimonials[currentIndex].name}
                </p>
              </div>
            </div>
            
            <button 
              onClick={nextTestimonial}
              className="p-2 rounded-lg bg-bg-primary hover:bg-accent-purple hover:text-text-heading transition-colors"
              aria-label="Nächstes Testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </div>
          
          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-accent-purple' : 'bg-accent-gray'
                }`}
                aria-label={`Gehe zu Testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </Card>
    </section>
  )
}

export default TestimonialsSection
