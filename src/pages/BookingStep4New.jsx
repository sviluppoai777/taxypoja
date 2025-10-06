import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, User, Phone, Mail, MessageSquare, MapPin, Calendar as CalendarIcon, ShoppingBag } from 'lucide-react'
import Header from '../components/Header'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'
import Textarea from '../components/Textarea'
import Checkbox from '../components/Checkbox'
import ProgressBar from '../components/ProgressBar'
import useBookingStore from '../store/bookingStore'
import { format, parseISO } from 'date-fns'
import { it } from 'date-fns/locale'

const BookingStep4New = () => {
  const navigate = useNavigate()
  const { 
    customerData, 
    setCustomerData, 
    selectedCity, 
    selectedDate, 
    selectedPickupPoint,
    cart,
    getCartTotal,
    confirmOrder
  } = useBookingStore()
  
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  
  useEffect(() => {
    // Redirect se non ha completato step precedenti
    if (!selectedCity || !selectedDate || !selectedPickupPoint || cart.length === 0) {
      navigate('/prenota/step-1')
    }
  }, [navigate, selectedCity, selectedDate, selectedPickupPoint, cart])
  
  const validateForm = () => {
    const newErrors = {}
    
    if (!customerData.name.trim()) {
      newErrors.name = 'Il nome è obbligatorio'
    }
    
    if (!customerData.phone.trim()) {
      newErrors.phone = 'Il telefono è obbligatorio'
    } else if (!/^[\d\s+()-]+$/.test(customerData.phone)) {
      newErrors.phone = 'Numero di telefono non valido'
    }
    
    if (!customerData.email.trim()) {
      newErrors.email = "L'email è obbligatoria"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerData.email)) {
      newErrors.email = 'Email non valida'
    }
    
    if (!customerData.acceptTerms) {
      newErrors.acceptTerms = 'Devi accettare i termini e condizioni'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    setLoading(true)
    
    // Simula invio
    setTimeout(() => {
      confirmOrder()
      navigate('/prenota/step-5')
    }, 2000)
  }
  
  const handleInputChange = (field, value) => {
    setCustomerData({ [field]: value })
    // Clear error when user types
    if (errors[field]) {
      setErrors({ ...errors, [field]: null })
    }
  }
  
  if (!selectedPickupPoint) return null
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress */}
        <div className="mb-8">
          <ProgressBar currentStep={4} totalSteps={5} />
        </div>
        
        {/* Title */}
        <div className="mb-6 sm:mb-8">
          <h1 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-gray-900 mb-2">
            I Tuoi Dati
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Inserisci i tuoi dati per completare la prenotazione
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Input
                    label="Nome e Cognome"
                    placeholder="Mario Rossi"
                    icon={User}
                    value={customerData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    error={errors.name}
                    required
                  />
                </div>
                
                <div className="grid sm:grid-cols-2 gap-6">
                  <Input
                    label="Telefono"
                    type="tel"
                    placeholder="+39 333 123 4567"
                    icon={Phone}
                    value={customerData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    error={errors.phone}
                    required
                  />
                  
                  <Input
                    label="Email"
                    type="email"
                    placeholder="mario.rossi@email.com"
                    icon={Mail}
                    value={customerData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    error={errors.email}
                    required
                  />
                </div>
                
                <div>
                  <Textarea
                    label="Note (opzionale)"
                    placeholder="Eventuali richieste speciali o note per la preparazione..."
                    rows={4}
                    value={customerData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                  />
                </div>
                
                <div className="border-t border-gray-200 pt-6 space-y-4">
                  <Checkbox
                    label={
                      <span>
                        Accetto i{' '}
                        <a href="#" className="text-primary-600 hover:underline">
                          termini e condizioni
                        </a>{' '}
                        e la{' '}
                        <a href="#" className="text-primary-600 hover:underline">
                          privacy policy
                        </a>
                      </span>
                    }
                    checked={customerData.acceptTerms}
                    onChange={(e) => handleInputChange('acceptTerms', e.target.checked)}
                    required
                  />
                  {errors.acceptTerms && (
                    <p className="text-sm text-red-500 -mt-2">{errors.acceptTerms}</p>
                  )}
                  
                  <Checkbox
                    label="Voglio ricevere un promemoria SMS il giorno della consegna"
                    checked={customerData.smsReminder}
                    onChange={(e) => handleInputChange('smsReminder', e.target.checked)}
                  />
                  
                  <Checkbox
                    label="Voglio ricevere offerte e novità via email"
                    checked={customerData.newsletter}
                    onChange={(e) => handleInputChange('newsletter', e.target.checked)}
                  />
                </div>
              </form>
            </Card>
          </div>
          
          {/* Summary Sidebar */}
          <div className="lg:col-span-1 order-first lg:order-last">
            <div className="lg:sticky lg:top-24">
              <Card className="bg-gray-50">
                <h2 className="font-heading font-bold text-base sm:text-lg lg:text-xl text-gray-900 mb-3 sm:mb-4">
                  Riepilogo Ordine
                </h2>
                
                {/* Pickup Info */}
                <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                  <div className="flex items-start gap-2 sm:gap-3">
                    <MapPin size={18} className="text-primary-600 flex-shrink-0 mt-0.5 sm:w-5 sm:h-5" />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs sm:text-sm text-gray-500 mb-1">Punto di Ritrovo</div>
                      <div className="font-bold text-sm sm:text-base text-gray-900">{selectedPickupPoint.name}</div>
                      <div className="text-xs sm:text-sm text-gray-600 truncate">{selectedPickupPoint.address}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-2 sm:gap-3">
                    <CalendarIcon size={18} className="text-primary-600 flex-shrink-0 mt-0.5 sm:w-5 sm:h-5" />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs sm:text-sm text-gray-500 mb-1">Data e Ora</div>
                      <div className="font-bold text-sm sm:text-base text-gray-900">
                        {format(parseISO(selectedDate), 'EEEE d MMMM yyyy', { locale: it })}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-600">{selectedPickupPoint.time}</div>
                    </div>
                  </div>
                </div>
                
                {/* Products */}
                <div className="border-t border-gray-300 pt-3 sm:pt-4 mb-3 sm:mb-4">
                  <div className="flex items-center gap-2 mb-2 sm:mb-3">
                    <ShoppingBag size={16} className="text-gray-600 sm:w-[18px] sm:h-[18px]" />
                    <span className="font-bold text-sm sm:text-base text-gray-900">Prodotti</span>
                  </div>
                  <div className="space-y-1.5 sm:space-y-2">
                    {cart.map((item) => (
                      <div key={item.id} className="flex justify-between text-xs sm:text-sm">
                        <span className="text-gray-700">
                          {item.quantity}x {item.name}
                        </span>
                        <span className="font-bold text-gray-900">
                          €{(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Total */}
                <div className="border-t border-gray-300 pt-3 sm:pt-4">
                  <div className="flex items-center justify-between text-lg sm:text-xl mb-4 sm:mb-6">
                    <span className="font-heading font-bold text-base sm:text-lg text-gray-900">Totale</span>
                    <span className="font-heading font-bold text-xl sm:text-2xl text-primary-600">
                      €{getCartTotal().toFixed(2)}
                    </span>
                  </div>
                  
                  <Button
                    type="submit"
                    className="w-full"
                    size="large"
                    loading={loading}
                    onClick={handleSubmit}
                  >
                    Conferma Prenotazione
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
        
        {/* Navigation */}
        <div className="flex items-center justify-between pt-6 sm:pt-8 mt-6 sm:mt-8 border-t border-gray-200">
          <Button
            variant="ghost"
            onClick={() => navigate('/prenota/step-3')}
            disabled={loading}
          >
            <ChevronLeft size={20} />
            Indietro
          </Button>
        </div>
      </div>
    </div>
  )
}

export default BookingStep4New
