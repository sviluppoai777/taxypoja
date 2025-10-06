import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react'
import Header from '../components/Header'
import Button from '../components/Button'
import Card from '../components/Card'
import Badge from '../components/Badge'
import ProgressBar from '../components/ProgressBar'
import { products } from '../data/mockData'
import useBookingStore from '../store/bookingStore'

const BookingStep2 = () => {
  const navigate = useNavigate()
  const { cart, addToCart, updateQuantity, removeFromCart, getCartTotal, getCartItemsCount } = useBookingStore()
  const [selectedCategory, setSelectedCategory] = useState('all')
  
  useEffect(() => {
    // Redirect se non ha completato step 1
    const hasStep1Data = useBookingStore.getState().selectedCity && 
                         useBookingStore.getState().selectedDate && 
                         useBookingStore.getState().selectedPickupPoint
    if (!hasStep1Data) {
      navigate('/prenota/step-1')
    }
  }, [navigate])
  
  const categories = [
    { id: 'all', label: 'Tutti' },
    { id: 'polli', label: 'Polli e Taglieri' },
    { id: 'carne', label: 'Carne' },
    { id: 'contorni', label: 'Contorni' },
    { id: 'focacce', label: 'Focacce' },
  ]
  
  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory)
  
  const getItemQuantity = (productId) => {
    const item = cart.find(item => item.id === productId)
    return item ? item.quantity : 0
  }
  
  const handleContinue = () => {
    if (cart.length === 0) return
    navigate('/prenota/step-3')
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Progress */}
        <div className="mb-6 sm:mb-8">
          <ProgressBar currentStep={2} totalSteps={5} />
        </div>
        
        {/* Title */}
        <div className="mb-6 sm:mb-8">
          <h1 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-gray-900 mb-2">
            Cosa Vuoi Ordinare?
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Scegli i tuoi prodotti preferiti e aggiungili al carrello
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Products Section */}
          <div className="lg:col-span-2 order-last lg:order-first">
            {/* Category Filters */}
            <div className="mb-4 sm:mb-6 overflow-x-auto pb-2">
              <div className="flex gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`
                      px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-medium text-xs sm:text-sm whitespace-nowrap
                      transition-all duration-200
                      ${selectedCategory === cat.id
                        ? 'bg-primary-500 text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                      }
                    `}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredProducts.map((product) => {
                const quantity = getItemQuantity(product.id)
                
                return (
                  <Card key={product.id} className="flex flex-col">
                    <div className="relative mb-3 overflow-hidden rounded-lg">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-36 sm:h-40 object-cover"
                      />
                      {product.badge && (
                        <div className="absolute top-2 right-2">
                          <Badge variant="secondary" className="text-[10px] sm:text-xs">{product.badge}</Badge>
                        </div>
                      )}
                      {quantity > 0 && (
                        <div className="absolute top-2 left-2">
                          <Badge variant="success" className="text-[10px] sm:text-xs">Nel carrello: {quantity}</Badge>
                        </div>
                      )}
                    </div>
                    
                    <h3 className="font-heading font-bold text-sm sm:text-base text-gray-900 mb-1">
                      {product.name}
                    </h3>
                    
                    <p className="text-xs sm:text-sm text-gray-600 mb-2 line-clamp-2 flex-1">
                      {product.description}
                    </p>
                    
                    <div className="text-[10px] sm:text-xs text-gray-500 mb-2 sm:mb-3">
                      {product.portions}
                    </div>
                    
                    <div className="flex items-center justify-between pt-2 sm:pt-3 border-t border-gray-200">
                      <span className="text-lg sm:text-xl font-heading font-bold text-primary-600">
                        €{product.price.toFixed(2)}
                      </span>
                      
                      {quantity === 0 ? (
                        <Button
                          size="small"
                          onClick={() => addToCart(product)}
                          className="text-xs sm:text-sm"
                        >
                          <Plus size={14} className="sm:w-4 sm:h-4" />
                          Aggiungi
                        </Button>
                      ) : (
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <button
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                          >
                            <Minus size={14} className="sm:w-4 sm:h-4" />
                          </button>
                          <span className="w-7 sm:w-8 text-center font-bold text-sm sm:text-base">{quantity}</span>
                          <button
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-primary-500 hover:bg-primary-600 text-white rounded-full transition-colors"
                          >
                            <Plus size={14} className="sm:w-4 sm:h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>
          
          {/* Cart Sidebar */}
          <div className="lg:col-span-1 order-first lg:order-last">
            <div className="lg:sticky lg:top-24">
              <Card className="bg-gray-50">
                <div className="flex items-center gap-2 mb-3 sm:mb-4">
                  <ShoppingBag size={20} className="text-primary-600 sm:w-6 sm:h-6" />
                  <h2 className="font-heading font-bold text-lg sm:text-xl text-gray-900">
                    Il Tuo Carrello
                  </h2>
                </div>
                
                {cart.length === 0 ? (
                  <div className="text-center py-6 sm:py-8">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3">
                      <ShoppingBag size={24} className="text-gray-400 sm:w-8 sm:h-8" />
                    </div>
                    <p className="text-gray-500 text-xs sm:text-sm">
                      Il carrello è vuoto
                    </p>
                    <p className="text-gray-400 text-[10px] sm:text-xs mt-1">
                      Aggiungi prodotti per continuare
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-4 max-h-64 sm:max-h-96 overflow-y-auto">
                      {cart.map((item) => (
                        <div key={item.id} className="bg-white rounded-lg p-2 sm:p-3">
                          <div className="flex gap-2 sm:gap-3">
                            <img 
                              src={item.image} 
                              alt={item.name}
                              className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded"
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="font-bold text-xs sm:text-sm text-gray-900 mb-1 truncate">
                                {item.name}
                              </h4>
                              <div className="flex items-center justify-between">
                                <span className="text-primary-600 font-bold text-sm sm:text-base">
                                  €{(item.price * item.quantity).toFixed(2)}
                                </span>
                                <div className="flex items-center gap-1 sm:gap-2">
                                  <button
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded transition-colors"
                                  >
                                    <Minus size={10} className="sm:w-3 sm:h-3" />
                                  </button>
                                  <span className="text-xs sm:text-sm font-bold w-5 sm:w-6 text-center">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center bg-primary-500 hover:bg-primary-600 text-white rounded transition-colors"
                                  >
                                    <Plus size={10} className="sm:w-3 sm:h-3" />
                                  </button>
                                  <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-red-500 hover:bg-red-50 rounded transition-colors ml-0.5 sm:ml-1"
                                  >
                                    <Trash2 size={10} className="sm:w-3 sm:h-3" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="border-t border-gray-300 pt-3 sm:pt-4 mb-3 sm:mb-4">
                      <div className="flex items-center justify-between mb-2 text-xs sm:text-sm">
                        <span className="text-gray-600">Articoli</span>
                        <span className="font-bold">{getCartItemsCount()}</span>
                      </div>
                      <div className="flex items-center justify-between text-base sm:text-lg">
                        <span className="font-heading font-bold text-gray-900">Totale</span>
                        <span className="font-heading font-bold text-xl sm:text-2xl text-primary-600">
                          €{getCartTotal().toFixed(2)}
                        </span>
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full"
                      size="large"
                      onClick={handleContinue}
                    >
                      Procedi al Checkout
                      <ChevronRight size={18} className="sm:w-5 sm:h-5" />
                    </Button>
                  </>
                )}
              </Card>
            </div>
          </div>
        </div>
        
        {/* Navigation */}
        <div className="flex items-center justify-between pt-6 sm:pt-8 mt-6 sm:mt-8 border-t border-gray-200">
          <Button
            variant="ghost"
            onClick={() => navigate('/prenota/step-1')}
          >
            <ChevronLeft size={18} className="sm:w-5 sm:h-5" />
            Indietro
          </Button>
          
          <Button
            disabled={cart.length === 0}
            onClick={handleContinue}
          >
            Continua
            <ChevronRight size={18} className="sm:w-5 sm:h-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}

export default BookingStep2
