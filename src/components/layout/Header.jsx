import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import Button from '../common/Button'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  
  const isActive = (path) => location.pathname === path
  
  return (
    <header className="sticky top-0 z-50 bg-bg-primary/95 backdrop-blur-md border-b border-divider-light">
      <div className="container-custom">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src="https://harvestflowclients.s3.eu-north-1.amazonaws.com/dana_tattoo_business/LOGO-purple_dana_ink_tattoo.png"
              alt="Dana Ink Logo"
              className="h-14 md:h-20 lg:h-24 w-auto"
            />
          </Link>
          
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
