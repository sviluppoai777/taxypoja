import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ShoppingBag } from 'lucide-react'
import { useState } from 'react'
import Button from './Button'
import useBookingStore from '../store/bookingStore'

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const cartItemsCount = useBookingStore(state => state.getCartItemsCount())
  
  const isActive = (path) => location.pathname === path
  
  const navigation = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Come Funziona', path: '/#come-funziona' },
    { name: 'Zone', path: '/#zone' },
    { name: 'Contatti', path: '/#contatti' },
  ]
  
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center">
              <span className="text-2xl">🍗</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="font-heading font-bold text-xl text-gray-900">
                Taxi Pollo
              </h1>
              <p className="text-xs text-gray-500">Il Re dei Polli dal 1979</p>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors ${
                  isActive(item.path)
                    ? 'text-primary-600'
                    : 'text-gray-700 hover:text-primary-500'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>
          
          {/* CTA Buttons */}
          <div className="flex items-center gap-4">
            {/* Cart Icon */}
            {cartItemsCount > 0 && (
              <Link to="/prenota/step-2" className="relative">
                <div className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <ShoppingBag size={24} className="text-gray-700" />
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {cartItemsCount}
                  </span>
                </div>
              </Link>
            )}
            
            {/* Prenota Button */}
            <Link to="/prenota/step-1" className="hidden sm:block">
              <Button>
                Prenota Ora
              </Button>
            </Link>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <nav className="px-4 py-4 space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive(item.path)
                    ? 'bg-primary-50 text-primary-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link to="/prenota/step-1" onClick={() => setMobileMenuOpen(false)}>
              <Button className="w-full">
                Prenota Ora
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header
