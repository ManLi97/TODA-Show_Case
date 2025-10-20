import HeroSection from '../components/home/HeroSection'
import AboutSection from '../components/home/AboutSection'
import GallerySection from '../components/home/GallerySection'
import InstagramSection from '../components/home/InstagramSection'
import WannaDosSection from '../components/home/WannaDosSection'
import PartnersSection from '../components/home/PartnersSection'
import TestimonialsSection from '../components/home/TestimonialsSection'
import PriceCalculatorSection from '../components/home/PriceCalculatorSection'

const HomePage = () => {
  return (
    <div className="pb-8">
      <HeroSection />
      <AboutSection />
      <GallerySection />
      <InstagramSection />
      <WannaDosSection />
      <PartnersSection />
      <TestimonialsSection />
      <PriceCalculatorSection />
    </div>
  )
}

export default HomePage
