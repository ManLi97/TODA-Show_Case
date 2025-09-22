import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import Button from '../common/Button'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  
  const isActive = (path) => location.pathname === path
  
  return (
    <header className="sticky top-0 z-50 bg-dana-dark/95 backdrop-blur-md border-b border-gray-800">
      <div className="container-custom">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src="https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/HELL-dana_logo.png"
              alt="Dana Ink Logo"
              className="h-14 md:h-20 lg:h-24 w-auto"
            />
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link 
              to="/" 
              className={`font-medium transition-colors ${isActive('/') ? 'text-dana-gold' : 'text-gray-300 hover:text-white'}`}
            >
              Startseite
            </Link>
            <Link 
              to="/galerie" 
              className={`font-medium transition-colors ${isActive('/galerie') ? 'text-dana-gold' : 'text-gray-300 hover:text-white'}`}
            >
              Galerie
            </Link>
            <Button to="/termin-buchen">
              Jetzt Termin buchen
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
          <nav className="md:hidden py-4 border-t border-gray-800">
            <Link 
              to="/" 
              onClick={() => setIsMenuOpen(false)}
              className={`block py-2 font-medium ${isActive('/') ? 'text-dana-gold' : 'text-gray-300'}`}
            >
              Startseite
            </Link>
            <Link 
              to="/galerie" 
              onClick={() => setIsMenuOpen(false)}
              className={`block py-2 font-medium ${isActive('/galerie') ? 'text-dana-gold' : 'text-gray-300'}`}
            >
              Galerie
            </Link>
            <Button 
              to="/termin-buchen" 
              className="mt-4 w-full text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Jetzt Termin buchen
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header
