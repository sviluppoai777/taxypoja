import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, Calendar as CalendarIcon, Clock, Users, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react'
import Header from '../components/Header'
import Button from '../components/Button'
import Card from '../components/Card'
import Select from '../components/Select'
import Badge from '../components/Badge'
import ProgressBar from '../components/ProgressBar'
import { cities, pickupPoints, availableDates } from '../data/mockData'
import useBookingStore from '../store/bookingStore'
import { format, parseISO } from 'date-fns'
import { it } from 'date-fns/locale'

const BookingStep1 = () => {
  const navigate = useNavigate()
  const { selectedCity, selectedDate, selectedPickupPoint, setCity, setDate, setPickupPoint } = useBookingStore()
  
  const [localCity, setLocalCity] = useState(selectedCity || '')
  const [localDate, setLocalDate] = useState(selectedDate || '')
  const [localPoint, setLocalPoint] = useState(selectedPickupPoint || null)
  const [loading, setLoading] = useState(false)
  
  // Filtra punti per città e data
  const filteredPoints = pickupPoints.filter(point => 
    point.cityId === localCity && localDate
  )
  
  const canContinue = localCity && localDate && localPoint
  
  const handleContinue = () => {
    if (!canContinue) return
    
    setLoading(true)
    setCity(localCity)
    setDate(localDate)
    setPickupPoint(localPoint)
    
    setTimeout(() => {
      navigate('/prenota/step-2')
    }, 500)
  }
  
  const openInMaps = (point) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${point.coordinates.lat},${point.coordinates.lng}`
    window.open(url, '_blank')
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress */}
        <div className="mb-8">
          <ProgressBar currentStep={1} totalSteps={5} />
        </div>
        
        {/* Title */}
        <div className="mb-8">
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-gray-900 mb-2">
            Dove Vuoi Ricevere l'Ordine?
          </h1>
          <p className="text-gray-600">
            Scegli la città, la data e il punto di ritrovo più comodo per te
          </p>
        </div>
        
        {/* City Selection */}
        <div className="mb-8">
          <Select
            label="Seleziona la Città"
            placeholder="Scegli una città..."
            value={localCity}
            onChange={(e) => {
              setLocalCity(e.target.value)
              setLocalDate('')
              setLocalPoint(null)
            }}
            options={cities.map(city => ({
              value: city.id,
              label: city.name
            }))}
          />
        </div>
        
        {/* Date Selection */}
        {localCity && (
          <div className="mb-8 animate-in fade-in slide-in-from-top duration-300">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Seleziona la Data
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {availableDates.slice(0, 12).map((date) => {
                const dateObj = parseISO(date)
                const isSelected = localDate === date
                
                return (
                  <button
                    key={date}
                    onClick={() => {
                      setLocalDate(date)
                      setLocalPoint(null)
                    }}
                    className={`
                      p-4 rounded-lg border-2 text-center transition-all duration-200
                      ${isSelected
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 bg-white hover:border-primary-300 hover:bg-primary-50/50'
                      }
                    `}
                  >
                    <div className={`text-xs font-medium mb-1 ${isSelected ? 'text-primary-600' : 'text-gray-500'}`}>
                      {format(dateObj, 'EEE', { locale: it })}
                    </div>
                    <div className={`text-2xl font-heading font-bold ${isSelected ? 'text-primary-600' : 'text-gray-900'}`}>
                      {format(dateObj, 'd')}
                    </div>
                    <div className={`text-xs ${isSelected ? 'text-primary-600' : 'text-gray-500'}`}>
                      {format(dateObj, 'MMM', { locale: it })}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        )}
        
        {/* Pickup Points */}
        {localCity && localDate && (
          <div className="mb-8 animate-in fade-in slide-in-from-top duration-300">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Scegli il Punto di Ritrovo
            </label>
            
            {filteredPoints.length === 0 ? (
              <Card>
                <p className="text-center text-gray-500">
                  Nessun punto di ritrovo disponibile per questa data
                </p>
              </Card>
            ) : (
              <div className="space-y-4">
                {filteredPoints.map((point) => {
                  const isSelected = localPoint?.id === point.id
                  const availableSpots = point.maxCapacity - point.bookedPeople
                  const isAlmostFull = availableSpots <= 5
                  
                  return (
                    <Card
                      key={point.id}
                      hover
                      selected={isSelected}
                      onClick={() => setLocalPoint(point)}
                      className="cursor-pointer"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                          <MapPin size={24} className="text-primary-600" />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h3 className="font-heading font-bold text-lg text-gray-900">
                              {point.name}
                            </h3>
                            {point.badge && (
                              <Badge variant="warning">{point.badge}</Badge>
                            )}
                          </div>
                          
                          <p className="text-sm text-gray-600 mb-3">
                            {point.address}
                          </p>
                          
                          <div className="grid sm:grid-cols-3 gap-3 text-sm">
                            <div className="flex items-center gap-2 text-gray-700">
                              <Clock size={16} className="text-gray-400" />
                              <span>{point.time}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-700">
                              <Users size={16} className="text-gray-400" />
                              <span>
                                {point.bookedPeople}/{point.maxCapacity} prenotati
                              </span>
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                openInMaps(point)
                              }}
                              className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
                            >
                              <ExternalLink size={16} />
                              <span>Apri Maps</span>
                            </button>
                          </div>
                          
                          {point.notes && (
                            <p className="text-xs text-gray-500 mt-3">
                              ℹ️ {point.notes}
                            </p>
                          )}
                          
                          {isAlmostFull && (
                            <div className="mt-3">
                              <Badge variant="warning">
                                Solo {availableSpots} posti disponibili
                              </Badge>
                            </div>
                          )}
                        </div>
                      </div>
                    </Card>
                  )
                })}
              </div>
            )}
          </div>
        )}
        
        {/* Navigation */}
        <div className="flex items-center justify-between pt-6 border-t border-gray-200">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
          >
            <ChevronLeft size={20} />
            Indietro
          </Button>
          
          <Button
            disabled={!canContinue}
            loading={loading}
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

export default BookingStep1
