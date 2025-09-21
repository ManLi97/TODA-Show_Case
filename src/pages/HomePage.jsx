import HeroSection from '../components/home/HeroSection'
import AboutSection from '../components/home/AboutSection'
import GallerySection from '../components/home/GallerySection'
import InstagramSection from '../components/home/InstagramSection'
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
      <PartnersSection />
      <TestimonialsSection />
      <PriceCalculatorSection />
    </div>
  )
}

export default HomePage
