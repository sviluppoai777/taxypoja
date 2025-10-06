import { useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { CheckCircle, MapPin, Calendar as CalendarIcon, ShoppingBag, Download, ExternalLink, Share2, Home } from 'lucide-react'
import Header from '../components/Header'
import Button from '../components/Button'
import Card from '../components/Card'
import Badge from '../components/Badge'
import useBookingStore from '../store/bookingStore'
import { format, parseISO } from 'date-fns'
import { it } from 'date-fns/locale'

const BookingStep5New = () => {
  const navigate = useNavigate()
  const { orderConfirmation, resetBooking } = useBookingStore()
  
  useEffect(() => {
    // Redirect se non c'è conferma
    if (!orderConfirmation) {
      navigate('/prenota/step-1')
    }
  }, [navigate, orderConfirmation])
  
  if (!orderConfirmation) return null
  
  const handleNewOrder = () => {
    resetBooking()
    navigate('/prenota/step-1')
  }
  
  const openInMaps = () => {
    const point = orderConfirmation.pickupPoint
    const url = `https://www.google.com/maps/search/?api=1&query=${point.coordinates.lat},${point.coordinates.lng}`
    window.open(url, '_blank')
  }
  
  const addToCalendar = () => {
    // Simula download file .ics
    alert('Funzionalità calendario in arrivo! 📅')
  }
  
  const shareWhatsApp = () => {
    const text = `Ho appena prenotato il mio pollo da Taxi Pollo! 🍗💃\nOrdine: ${orderConfirmation.orderNumber}\nPunto: ${orderConfirmation.pickupPoint.name}\nData: ${format(parseISO(orderConfirmation.date), 'd MMMM yyyy', { locale: it })}`
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`
    window.open(url, '_blank')
  }
  
  const downloadPDF = () => {
    // Simula download PDF
    alert('Download PDF ricevuta in arrivo! 📄')
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Success Animation */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6 animate-in zoom-in duration-500">
            <CheckCircle size={48} className="text-green-500" />
          </div>
          
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-gray-900 mb-3">
            Prenotazione Confermata! 🎉
          </h1>
          <p className="text-lg text-gray-600 mb-2">
            Grazie <strong>{orderConfirmation.customer.name}</strong>!
          </p>
          <p className="text-gray-500">
            Riceverai una conferma via email a <strong>{orderConfirmation.customer.email}</strong>
          </p>
        </div>
        
        {/* Order Number */}
        <div className="text-center mb-8">
          <div className="inline-block bg-primary-50 border-2 border-primary-200 rounded-lg px-6 py-3">
            <div className="text-sm text-gray-600 mb-1">Codice Ordine</div>
            <div className="font-heading font-bold text-2xl text-primary-600">
              {orderConfirmation.orderNumber}
            </div>
          </div>
        </div>
        
        {/* Order Details */}
        <Card className="mb-8">
          <h2 className="font-heading font-bold text-xl text-gray-900 mb-6">
            Dettagli Prenotazione
          </h2>
          
          <div className="space-y-6">
            {/* Pickup Point */}
            <div className="flex items-start gap-4 pb-6 border-b border-gray-200">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin size={24} className="text-primary-600" />
              </div>
              <div className="flex-1">
                <div className="text-sm text-gray-500 mb-1">Punto di Ritrovo</div>
                <div className="font-bold text-lg text-gray-900 mb-1">
                  {orderConfirmation.pickupPoint.name}
                </div>
                <div className="text-gray-600 mb-3">
                  {orderConfirmation.pickupPoint.address}
                </div>
                <Button
                  size="small"
                  variant="outline"
                  onClick={openInMaps}
                >
                  <ExternalLink size={16} />
                  Apri in Google Maps
                </Button>
              </div>
            </div>
            
            {/* Date & Time */}
            <div className="flex items-start gap-4 pb-6 border-b border-gray-200">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                <CalendarIcon size={24} className="text-primary-600" />
              </div>
              <div className="flex-1">
                <div className="text-sm text-gray-500 mb-1">Data e Orario</div>
                <div className="font-bold text-lg text-gray-900 mb-1">
                  {format(parseISO(orderConfirmation.date), 'EEEE d MMMM yyyy', { locale: it })}
                </div>
                <div className="text-gray-600 mb-3">
                  Orario ritiro: {orderConfirmation.pickupPoint.time}
                </div>
                <Button
                  size="small"
                  variant="outline"
                  onClick={addToCalendar}
                >
                  <CalendarIcon size={16} />
                  Aggiungi al Calendario
                </Button>
              </div>
            </div>
            
            {/* Products */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                <ShoppingBag size={24} className="text-primary-600" />
              </div>
              <div className="flex-1">
                <div className="text-sm text-gray-500 mb-3">I Tuoi Prodotti</div>
                <div className="space-y-2 mb-4">
                  {orderConfirmation.items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center">
                      <span className="text-gray-700">
                        <strong>{item.quantity}x</strong> {item.name}
                      </span>
                      <span className="font-bold text-gray-900">
                        €{(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                  <span className="font-heading font-bold text-xl text-gray-900">Totale</span>
                  <span className="font-heading font-bold text-2xl text-primary-600">
                    €{orderConfirmation.total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Card>
        
        {/* Actions */}
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <Button
            variant="outline"
            className="w-full"
            onClick={downloadPDF}
          >
            <Download size={20} />
            Scarica Ricevuta PDF
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={shareWhatsApp}
          >
            <Share2 size={20} />
            Condividi su WhatsApp
          </Button>
        </div>
        
        {/* What's Next */}
        <Card className="bg-primary-50 border-2 border-primary-200 mb-8">
          <h3 className="font-heading font-bold text-lg text-gray-900 mb-4">
            🔔 Cosa Succede Ora?
          </h3>
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">
                1
              </div>
              <div>
                <div className="font-bold text-gray-900 mb-1">Email di Conferma</div>
                <div className="text-sm text-gray-700">
                  Riceverai subito un'email con tutti i dettagli della prenotazione
                </div>
              </div>
            </div>
            
            {orderConfirmation.customer.smsReminder && (
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">
                  2
                </div>
                <div>
                  <div className="font-bold text-gray-900 mb-1">Promemoria SMS</div>
                  <div className="text-sm text-gray-700">
                    Il giorno della consegna riceverai un SMS di promemoria
                  </div>
                </div>
              </div>
            )}
            
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">
                {orderConfirmation.customer.smsReminder ? '3' : '2'}
              </div>
              <div>
                <div className="font-bold text-gray-900 mb-1">Ritiro e Balletto! 💃</div>
                <div className="text-sm text-gray-700">
                  Vieni al punto di ritrovo all'orario indicato e balla il Cavalinho con noi!
                </div>
              </div>
            </div>
          </div>
        </Card>
        
        {/* Community Section */}
        <Card className="text-center mb-8">
          <h3 className="font-heading font-bold text-lg text-gray-900 mb-3">
            Unisciti alla Community! 🎉
          </h3>
          <p className="text-gray-600 mb-4">
            Condividi la tua esperienza e tagga @taxipollo_ilredeipolli su Instagram!
          </p>
          <div className="flex justify-center gap-3">
            <a 
              href="https://instagram.com/taxipollo_ilredeipolli" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant="outline">
                Seguici su Instagram
              </Button>
            </a>
            <Button variant="outline" onClick={shareWhatsApp}>
              Condividi
            </Button>
          </div>
        </Card>
        
        {/* Navigation */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <Button variant="outline" size="large" className="w-full sm:w-auto">
              <Home size={20} />
              Torna alla Home
            </Button>
          </Link>
          <Button size="large" onClick={handleNewOrder} className="w-full sm:w-auto">
            Fai un Altro Ordine
          </Button>
        </div>
      </div>
    </div>
  )
}

export default BookingStep5New
