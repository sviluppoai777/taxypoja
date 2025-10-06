import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center">
                <span className="text-2xl">🍗</span>
              </div>
              <div>
                <h3 className="font-heading font-bold text-xl text-white">
                  Taxi Pollo
                </h3>
                <p className="text-xs text-gray-400">Dal 1979</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Il miglior pollo arrosto a legna della Puglia, consegnato con il balletto del Cavalinho! 💃
            </p>
            <div className="flex gap-3">
              <a 
                href="https://instagram.com/taxipollo_ilredeipolli" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 hover:bg-primary-500 rounded-full transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://facebook.com/focacceriapestilli" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 hover:bg-primary-500 rounded-full transition-colors"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>
          
          {/* Links */}
          <div>
            <h4 className="font-heading font-bold text-white mb-4">Menu</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm hover:text-primary-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="text-sm hover:text-primary-400 transition-colors">
                  Prodotti
                </Link>
              </li>
              <li>
                <Link to="/#come-funziona" className="text-sm hover:text-primary-400 transition-colors">
                  Come Funziona
                </Link>
              </li>
              <li>
                <Link to="/#zone" className="text-sm hover:text-primary-400 transition-colors">
                  Zone Coperte
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Servizio */}
          <div>
            <h4 className="font-heading font-bold text-white mb-4">Servizio</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/prenota/step-1" className="text-sm hover:text-primary-400 transition-colors">
                  Prenota Online
                </Link>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-primary-400 transition-colors">
                  Termini e Condizioni
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-primary-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-primary-400 transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
          
          {/* Contatti */}
          <div>
            <h4 className="font-heading font-bold text-white mb-4">Contatti</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="text-primary-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm">
                  Via Maria SS Ausiliatrice, 59/61<br />
                  71042 Cerignola (FG)
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="text-primary-400 flex-shrink-0" />
                <a href="tel:+393468937707" className="text-sm hover:text-primary-400 transition-colors">
                  +39 346 893 7707
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="text-primary-400 flex-shrink-0" />
                <a href="mailto:matteopestilli6@gmail.com" className="text-sm hover:text-primary-400 transition-colors">
                  matteopestilli6@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-400">
            © {currentYear} Taxi Pollo - Il Re dei Polli. Tutti i diritti riservati.
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Focacceria Pestilli dal 1979 🍗
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
