import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import Button from '../common/Button'
import { smoothScrollTo } from '../../utils/smoothScroll'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  
  const isActive = (path) => location.pathname === path
  
  const scrollToPriceCalculator = (e) => {
    e.preventDefault()
    if (location.pathname === '/') {
      // Already on homepage, just scroll
      smoothScrollTo('preiskalkulator')
    } else {
      // Navigate to homepage first, then scroll
      navigate('/')
      setTimeout(() => {
        smoothScrollTo('preiskalkulator')
      }, 100)
    }
    setIsMenuOpen(false)
  }
  
  const handleLogoClick = (e) => {
    e.preventDefault()
    if (location.pathname === '/') {
      // Already on homepage, scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      // Navigate to homepage
      navigate('/')
    }
  }
  
  return (
    <header className="sticky top-0 z-50 bg-bg-primary/95 backdrop-blur-md border-b border-divider-light">
      <div className="container-custom">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <a 
            href="/" 
            onClick={handleLogoClick}
            className="flex items-center cursor-pointer"
          >
            <img
              src="https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/LOGO-purple_dana_ink_tattoo.png"
              alt="Dana Ink Logo"
              className="h-14 md:h-20 lg:h-24 w-auto"
            />
          </a>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link 
              to="/" 
              className={`font-medium transition-colors ${isActive('/') ? 'text-link-hover' : 'text-text-body hover:text-text-heading'}`}
            >
              Startseite
            </Link>
            <Link 
              to="/galerie" 
              className={`font-medium transition-colors ${isActive('/galerie') ? 'text-link-hover' : 'text-text-body hover:text-text-heading'}`}
            >
              Galerie
            </Link>
            <Link 
              to="/wannados" 
              className={`font-medium transition-colors ${isActive('/wannados') ? 'text-link-hover' : 'text-text-body hover:text-text-heading'}`}
            >
              Wanna Dos
            </Link>
            <Button onClick={scrollToPriceCalculator}>
              Preis für mein Tattoo anfragen
            </Button>
          </nav>
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-divider-light">
            <Link 
              to="/" 
              onClick={() => setIsMenuOpen(false)}
              className={`block py-2 font-medium ${isActive('/') ? 'text-link-hover' : 'text-text-body'}`}
            >
              Startseite
            </Link>
            <Link 
              to="/galerie" 
              onClick={() => setIsMenuOpen(false)}
              className={`block py-2 font-medium ${isActive('/galerie') ? 'text-link-hover' : 'text-text-body'}`}
            >
              Galerie
            </Link>
            <Link 
              to="/wannados" 
              onClick={() => setIsMenuOpen(false)}
              className={`block py-2 font-medium ${isActive('/wannados') ? 'text-link-hover' : 'text-text-body'}`}
            >
              Wanna Dos
            </Link>
            <Button 
              className="mt-4 w-full text-center"
              onClick={scrollToPriceCalculator}
            >
              Preis für mein Tattoo anfragen
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header
