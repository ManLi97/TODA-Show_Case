import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import Card from '../common/Card'

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  
  const testimonials = [
    {
      id: 1,
      name: "Sarah M.",
      rating: 5,
      text: "Professionelle Arbeit und super Beratung! Ich habe mich vom ersten Moment an wohlgefühlt. Das Ergebnis ist genau so geworden, wie ich es mir vorgestellt habe. Absolute Empfehlung!"
    },
    {
      id: 2,
      name: "Michael K.",
      rating: 5,
      text: "Sehr detaillierte und präzise Arbeit. Die Atmosphäre im Studio ist entspannt und hygienisch einwandfrei. Mein Tattoo ist ein echtes Kunstwerk geworden!"
    },
    {
      id: 3,
      name: "Lisa B.",
      rating: 5,
      text: "Tolle Beratung und kreative Umsetzung meiner Ideen. Es wurde sich viel Zeit genommen, um das perfekte Design zu finden. Ich komme definitiv wieder!"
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
        <h2 className="text-accent-gold mb-8 text-center">Was unsere Kunden sagen</h2>
        
        <div className="relative max-w-3xl mx-auto">
          <div className="flex items-center justify-between">
            <button 
              onClick={prevTestimonial}
              className="p-2 rounded-lg bg-bg-primary hover:bg-accent-gold hover:text-text-heading transition-colors"
              aria-label="Vorheriges Testimonial"
            >
              <ChevronLeft size={24} />
            </button>
            
            <div className="flex-1 px-8">
              <div className="text-center">
                {/* Stars */}
                <div className="flex justify-center gap-1 mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} size={20} className="fill-accent-gold text-accent-gold" />
                  ))}
                </div>
                
                {/* Text */}
                <p className="text-gray-300 mb-6 italic">
                  "{testimonials[currentIndex].text}"
                </p>
                
                {/* Name */}
                <p className="font-semibold text-accent-gold">
                  {testimonials[currentIndex].name}
                </p>
              </div>
            </div>
            
            <button 
              onClick={nextTestimonial}
              className="p-2 rounded-lg bg-bg-primary hover:bg-accent-gold hover:text-text-heading transition-colors"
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
                  index === currentIndex ? 'bg-accent-gold' : 'bg-accent-gray'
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
