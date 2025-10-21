import { Instagram, Facebook, Mail, MapPin } from 'lucide-react'
import Card from '../common/Card'

const Footer = () => {
  return (
    <footer className="mt-20 pb-8">
      <div className="container-custom">
        <Card className="bg-bg-secondary">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div>
              <h3 className="text-accent-purple mb-4">Kontakt</h3>
              <div className="space-y-3 text-text-body">
                <div className="flex items-center gap-3">
                  <Mail size={18} />
                  <span>info@dana-ink.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={18} />
                  <span>Osnabrücker Straße 127, 48429 Rheine</span>
                </div>
              </div>
            </div>
            
            {/* Opening Hours */}
            <div>
              <h3 className="text-accent-purple mb-4">Öffnungszeiten</h3>
              <div className="space-y-2 text-text-body">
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
              <h3 className="text-accent-purple mb-4">Folge uns</h3>
              <div className="flex gap-4 mb-6">
                <a 
                  href="https://www.instagram.com/danaink_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-bg-primary p-2 rounded-lg hover:bg-accent-purple hover:text-text-heading transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={24} />
                </a>
                <a 
                  href="https://www.facebook.com/people/Dana-Ink/61582658873688/" 
                  target="_blank"                                    
                  rel="noopener noreferrer"                         
                  className="bg-bg-primary p-2 rounded-lg hover:bg-accent-purple hover:text-text-heading transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={24} />
                </a>
              </div>
              
              <div className="space-y-2">
                <a href="/datenschutz" className="block text-text-body hover:text-link-hover transition-colors">
                  Datenschutz
                </a>
                <a href="/impressum" className="block text-text-body hover:text-link-hover transition-colors">
                  Impressum
                </a>
              </div>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-divider-light text-center text-text-body-2">
            <p>&copy; 2024 Dana Ink. Alle Rechte vorbehalten.</p>
          </div>
        </Card>
      </div>
    </footer>
  )
}

export default Footer
