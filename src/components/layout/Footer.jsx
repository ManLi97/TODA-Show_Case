import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react'
import Card from '../common/Card'

const Footer = () => {
  return (
    <footer className="mt-20 pb-8">
      <div className="container-custom">
        <Card className="bg-dana-gray">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div>
              <h3 className="text-dana-gold mb-4">Kontakt</h3>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-center gap-3">
                  <Phone size={18} />
                  <span>+49 123 456789</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={18} />
                  <span>info@dana-ink.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={18} />
                  <span>Musterstraße 123, 12345 Berlin</span>
                </div>
              </div>
            </div>
            
            {/* Opening Hours */}
            <div>
              <h3 className="text-dana-gold mb-4">Öffnungszeiten</h3>
              <div className="space-y-2 text-gray-300">
                <div className="flex justify-between">
                  <span>Montag - Freitag</span>
                  <span>10:00 - 19:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Samstag</span>
                  <span>11:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Sonntag</span>
                  <span>Geschlossen</span>
                </div>
              </div>
            </div>
            
            {/* Social & Legal */}
            <div>
              <h3 className="text-dana-gold mb-4">Folge uns</h3>
              <div className="flex gap-4 mb-6">
                <a 
                  href="#" 
                  className="bg-dana-card p-2 rounded-lg hover:bg-dana-gold hover:text-dana-dark transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={24} />
                </a>
                <a 
                  href="#" 
                  className="bg-dana-card p-2 rounded-lg hover:bg-dana-gold hover:text-dana-dark transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={24} />
                </a>
              </div>
              
              <div className="space-y-2">
                <a href="#" className="block text-gray-300 hover:text-dana-gold transition-colors">
                  Datenschutz
                </a>
                <a href="#" className="block text-gray-300 hover:text-dana-gold transition-colors">
                  Impressum
                </a>
              </div>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400">
            <p>&copy; 2024 Dana Ink. Alle Rechte vorbehalten.</p>
          </div>
        </Card>
      </div>
    </footer>
  )
}

export default Footer
