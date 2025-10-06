import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, ShoppingBag, MapPin, Calendar as CalendarIcon, Edit2, Trash2, Plus, Minus } from 'lucide-react'
import Header from '../components/Header'
import Button from '../components/Button'
import Card from '../components/Card'
import ProgressBar from '../components/ProgressBar'
import SuggestionEngine from '../components/cart/SuggestionEngine'
import useBookingStore from '../store/bookingStore'
import { format, parseISO } from 'date-fns'
import { it } from 'date-fns/locale'

const BookingStep3New = () => {
  const navigate = useNavigate()
  const { 
    selectedCity,
    selectedDate,
    selectedPickupPoint,
    cart,
    addToCart,
    updateQuantity,
    removeFromCart,
    getCartTotal,
    getCartItemsCount
  } = useBookingStore()
  
  useEffect(() => {
    // Redirect se non ha completato step precedenti
    if (!selectedCity || !selectedDate || !selectedPickupPoint || cart.length === 0) {
      navigate('/prenota/step-1')
    }
  }, [navigate, selectedCity, selectedDate, selectedPickupPoint, cart])
  
  const handleContinue = () => {
    if (cart.length === 0) return
    navigate('/prenota/step-4')
  }
  
  const handleUpgrade = (currentItem, nextItem) => {
    // Rimuovi il prodotto corrente e aggiungi quello nuovo
    removeFromCart(currentItem.id)
    addToCart(nextItem)
  }
  
  if (!selectedPickupPoint) return null
  
  const cartTotal = getCartTotal()
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress */}
        <div className="mb-8">
          <ProgressBar currentStep={3} totalSteps={5} />
        </div>
        
        {/* Title */}
        <div className="mb-6 sm:mb-8">
          <h1 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-gray-900 mb-2">
            Riepilogo del Tuo Ordine
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Controlla il tuo ordine e scopri i nostri suggerimenti personalizzati
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Main Content: Cart + Suggestions */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {/* Cart Items */}
            <Card>
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="flex items-center gap-2">
                  <ShoppingBag size={20} className="text-primary-600 sm:w-6 sm:h-6" />
                  <h2 className="font-heading font-bold text-lg sm:text-xl text-gray-900">
                    I Tuoi Prodotti
                  </h2>
                </div>
                <button
                  onClick={() => navigate('/prenota/step-2')}
                  className="flex items-center gap-1 text-xs sm:text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  <Edit2 size={14} className="sm:w-4 sm:h-4" />
                  <span>Modifica</span>
                </button>
              </div>
              
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-3 sm:gap-4 p-3 sm:p-4 bg-white border-2 border-gray-200 rounded-lg hover:border-primary-300 hover:shadow-md transition-all">
                    {/* Immagine Grande */}
                    <div className="relative w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    
                    {/* Info Prodotto */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <h4 className="font-heading font-bold text-sm sm:text-base lg:text-lg text-gray-900 mb-1">
                          {item.name}
                        </h4>
                        <p className="text-xs sm:text-sm text-gray-600 mb-1 sm:mb-2">
                          {item.portions}
                        </p>
                        <p className="text-xs text-gray-500 line-clamp-2 hidden sm:block">
                          {item.description}
                        </p>
                      </div>
                      
                      {/* Prezzo e Controlli */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-gray-200 gap-2 sm:gap-0">
                        <div className="flex items-center gap-2 sm:gap-3">
                          <span className="text-xs sm:text-sm text-gray-500">Prezzo:</span>
                          <span className="text-lg sm:text-xl font-heading font-bold text-primary-600">
                            €{(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded-lg transition-colors"
                            aria-label="Riduci quantità"
                          >
                            <Minus size={14} className="sm:w-4 sm:h-4" />
                          </button>
                          <span className="w-8 sm:w-10 text-center font-heading font-bold text-base sm:text-lg text-gray-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors"
                            aria-label="Aumenta quantità"
                          >
                            <Plus size={14} className="sm:w-4 sm:h-4" />
                          </button>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-red-500 hover:bg-red-50 border border-red-200 rounded-lg transition-colors ml-1 sm:ml-2"
                            aria-label="Rimuovi dal carrello"
                          >
                            <Trash2 size={14} className="sm:w-4 sm:h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
            
            {/* Suggestions */}
            <SuggestionEngine
              cart={cart}
              onAddItem={addToCart}
              onUpgrade={handleUpgrade}
              pickupPoint={selectedPickupPoint}
            />
          </div>
          
          {/* Sidebar: Summary */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-24 space-y-4">
              {/* Pickup Info */}
              <Card className="bg-primary-50">
                <h3 className="font-heading font-bold text-base sm:text-lg text-gray-900 mb-3 sm:mb-4">
                  Dettagli Ritiro
                </h3>
                
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex items-start gap-2 sm:gap-3">
                    <MapPin size={18} className="text-primary-600 flex-shrink-0 mt-0.5 sm:w-5 sm:h-5" />
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] sm:text-xs text-gray-500 mb-1">Punto di Ritrovo</div>
                      <div className="font-bold text-xs sm:text-sm text-gray-900">{selectedPickupPoint.name}</div>
                      <div className="text-[10px] sm:text-xs text-gray-600 truncate">{selectedPickupPoint.address}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-2 sm:gap-3">
                    <CalendarIcon size={18} className="text-primary-600 flex-shrink-0 mt-0.5 sm:w-5 sm:h-5" />
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] sm:text-xs text-gray-500 mb-1">Data e Ora</div>
                      <div className="font-bold text-xs sm:text-sm text-gray-900">
                        {format(parseISO(selectedDate), 'EEEE d MMMM', { locale: it })}
                      </div>
                      <div className="text-[10px] sm:text-xs text-gray-600">{selectedPickupPoint.time}</div>
                    </div>
                  </div>
                </div>
              </Card>
              
              {/* Total Summary */}
              <Card>
                <h3 className="font-heading font-bold text-base sm:text-lg text-gray-900 mb-3 sm:mb-4">
                  Riepilogo Costi
                </h3>
                
                <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-4">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-gray-600">Subtotale ({getCartItemsCount()} articoli)</span>
                    <span className="font-bold text-gray-900">€{cartTotal.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Spese di consegna</span>
                    {cartTotal >= 40 ? (
                      <span className="font-bold text-green-600">GRATIS 🎉</span>
                    ) : (
                      <span className="font-bold text-gray-900">€3,00</span>
                    )}
                  </div>
                  
                  {cartTotal >= 40 && (
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="text-gray-600">Focaccia Omaggio</span>
                      <span className="font-bold text-green-600">GRATIS 🎁</span>
                    </div>
                  )}
                </div>
                
                <div className="border-t border-gray-300 pt-3 sm:pt-4 mb-3 sm:mb-4">
                  <div className="flex items-center justify-between text-lg sm:text-xl">
                    <span className="font-heading font-bold text-gray-900">Totale</span>
                    <span className="font-heading font-bold text-xl sm:text-2xl text-primary-600">
                      €{(cartTotal >= 40 ? cartTotal : cartTotal + 3).toFixed(2)}
                    </span>
                  </div>
                </div>
                
                <Button 
                  className="w-full"
                  size="large"
                  onClick={handleContinue}
                  disabled={cart.length === 0}
                >
                  Procedi al Checkout
                  <ChevronRight size={20} />
                </Button>
                
                <p className="text-[10px] sm:text-xs text-center text-gray-500 mt-2 sm:mt-3">
                  ✅ Pagamento al ritiro • No carta richiesta
                </p>
              </Card>
            </div>
          </div>
        </div>
        
        {/* Navigation */}
        <div className="flex items-center justify-between pt-6 sm:pt-8 mt-6 sm:mt-8 border-t border-gray-200">
          <Button
            variant="ghost"
            onClick={() => navigate('/prenota/step-2')}
          >
            <ChevronLeft size={20} />
            Indietro
          </Button>
          
          <Button
            disabled={cart.length === 0}
            onClick={handleContinue}
          >
            Continua
            <ChevronRight size={20} />
          </Button>
        </div>
      </div>
    </div>
  )
}

export default BookingStep3New
