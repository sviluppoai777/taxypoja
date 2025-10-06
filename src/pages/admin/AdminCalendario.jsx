import { useState, useMemo } from 'react'
import { ChevronLeft, ChevronRight, MapPin, Plus, Edit2, Trash2, Save, X, Calendar } from 'lucide-react'
import Button from '../../components/Button'
import { adminCalendar, getOrdersByDate } from '../../data/adminMockData'
import { pickupPoints, cities, deliverySchedule } from '../../data/mockData'
import Modal from '../../components/Modal'
import Input from '../../components/Input'
import Select from '../../components/Select'

const AdminCalendario = () => {
  const [selectedDate, setSelectedDate] = useState(null)
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [availableDays, setAvailableDays] = useState(() => {
    // Initialize with default available days (all days except Sunday)
    const days = {}
    for (let i = 0; i < 60; i++) {
      const date = new Date()
      date.setDate(date.getDate() + i)
      const dayOfWeek = date.getDay()
      if (dayOfWeek !== 0) { // Not Sunday
        const dateStr = date.toISOString().split('T')[0]
        days[dateStr] = {
          enabled: true,
          cities: getCitiesForDay(dayOfWeek),
          notes: ''
        }
      }
    }
    return days
  })
  const [editMode, setEditMode] = useState(false)
  const [showDayModal, setShowDayModal] = useState(false)
  const [editingDay, setEditingDay] = useState(null)
  const today = new Date()
  
  // Helper function to get cities for a specific day of week
  function getCitiesForDay(dayOfWeek) {
    const dayNames = ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato']
    const dayName = dayNames[dayOfWeek]
    return deliverySchedule[dayName]?.cities || []
  }
  
  // Generate calendar days for current month
  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startDayOfWeek = firstDay.getDay()
    
    const days = []
    
    // Add empty cells for days before month starts
    for (let i = 0; i < (startDayOfWeek === 0 ? 6 : startDayOfWeek - 1); i++) {
      days.push(null)
    }
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day)
      const dateStr = date.toISOString().split('T')[0]
      days.push({
        date: dateStr,
        dayNumber: day,
        isToday: dateStr === today.toISOString().split('T')[0],
        isPast: date < today && dateStr !== today.toISOString().split('T')[0],
        dayOfWeek: date.getDay(),
        available: availableDays[dateStr] || null
      })
    }
    
    return days
  }, [currentMonth, availableDays, today])
  
  // Group calendar days into weeks
  const weeks = []
  for (let i = 0; i < calendarDays.length; i += 7) {
    weeks.push(calendarDays.slice(i, i + 7))
  }
  
  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))
  }
  
  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))
  }
  
  const toggleDayAvailability = (dateStr) => {
    if (!editMode) return
    
    setAvailableDays(prev => {
      const newDays = { ...prev }
      if (newDays[dateStr]) {
        delete newDays[dateStr]
      } else {
        const date = new Date(dateStr)
        const dayOfWeek = date.getDay()
        newDays[dateStr] = {
          enabled: true,
          cities: getCitiesForDay(dayOfWeek),
          notes: ''
        }
      }
      return newDays
    })
  }
  
  const handleSaveCalendar = () => {
    // In a real app, this would save to backend
    setEditMode(false)
    alert('Calendario salvato con successo!')
  }
  
  const selectedDayData = selectedDate ? adminCalendar.find(d => d.date === selectedDate) : null
  const selectedDayOrders = selectedDate ? getOrdersByDate(selectedDate) : []
  
  // Raggruppa ordini per punto ritrovo
  const ordersByPoint = {}
  selectedDayOrders.forEach(order => {
    if (!ordersByPoint[order.pickupPointId]) {
      ordersByPoint[order.pickupPointId] = []
    }
    ordersByPoint[order.pickupPointId].push(order)
  })
  
  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-heading font-bold text-3xl text-gray-900 mb-2">
            Calendario Consegne
          </h1>
          <p className="text-gray-600">
            {currentMonth.toLocaleDateString('it-IT', { month: 'long', year: 'numeric' })}
          </p>
        </div>
        <div className="flex gap-2">
          {editMode ? (
            <>
              <Button onClick={handleSaveCalendar} variant="primary">
                <Save size={18} />
                Salva Modifiche
              </Button>
              <Button onClick={() => setEditMode(false)} variant="outline">
                <X size={18} />
                Annulla
              </Button>
            </>
          ) : (
            <Button onClick={() => setEditMode(true)} variant="outline">
              <Edit2 size={18} />
              Modifica Calendario
            </Button>
          )}
        </div>
      </div>
      
      {/* Calendario */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
        {/* Month Navigation */}
        <div className="flex items-center justify-between mb-6">
          <Button onClick={handlePrevMonth} variant="outline" size="small">
            <ChevronLeft size={18} />
          </Button>
          <h2 className="font-heading font-bold text-xl text-gray-900">
            {currentMonth.toLocaleDateString('it-IT', { month: 'long', year: 'numeric' })}
          </h2>
          <Button onClick={handleNextMonth} variant="outline" size="small">
            <ChevronRight size={18} />
          </Button>
        </div>
        
        {editMode && (
          <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Modalità Modifica:</strong> Clicca sui giorni per abilitare/disabilitare le consegne.
              I giorni verdi sono disponibili, i giorni grigi sono disabilitati.
            </p>
          </div>
        )}
        
        <div className="grid grid-cols-7 gap-2 mb-4">
          {['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'].map(day => (
            <div key={day} className="text-center font-bold text-gray-600 text-sm py-2">
              {day}
            </div>
          ))}
        </div>
        
        {weeks.map((week, weekIdx) => (
          <div key={weekIdx} className="grid grid-cols-7 gap-2 mb-2">
            {week.map((day, dayIdx) => {
              if (!day) {
                return <div key={`empty-${weekIdx}-${dayIdx}`} className="p-3"></div>
              }
              
              const isAvailable = day.available && day.available.enabled
              const isSelected = selectedDate === day.date
              const dayOfWeekName = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'][day.dayOfWeek]
              
              return (
                <button
                  key={day.date}
                  onClick={() => editMode ? toggleDayAvailability(day.date) : setSelectedDate(day.date)}
                  disabled={day.isPast && !editMode}
                  className={`
                    p-3 rounded-lg border-2 text-left transition-all duration-200 min-h-[100px]
                    ${day.isPast && !editMode ? 'bg-gray-50 border-gray-100 opacity-50 cursor-not-allowed' : ''}
                    ${day.isToday ? 'ring-2 ring-primary-400' : ''}
                    ${isSelected && !editMode ? 'border-primary-600 bg-primary-100 shadow-md' : ''}
                    ${isAvailable && !editMode ? 'border-green-300 bg-green-50' : ''}
                    ${!isAvailable && !day.isPast && !editMode ? 'border-gray-200 bg-gray-50' : ''}
                    ${editMode && isAvailable ? 'border-green-500 bg-green-100' : ''}
                    ${editMode && !isAvailable && !day.isPast ? 'border-gray-300 bg-white hover:bg-gray-50' : ''}
                    ${!day.isPast && !editMode && !isSelected ? 'hover:border-primary-300 hover:bg-primary-50' : ''}
                  `}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-bold text-lg text-gray-900">
                      {day.dayNumber}
                    </div>
                    {editMode && isAvailable && (
                      <Check size={16} className="text-green-600" />
                    )}
                  </div>
                  
                  <div className="text-xs text-gray-500 mb-1">
                    {dayOfWeekName}
                  </div>
                  
                  {isAvailable ? (
                    <>
                      <div className="text-xs font-medium text-gray-700 mb-1">
                        {day.available.cities.slice(0, 2).join(', ')}
                        {day.available.cities.length > 2 && ` +${day.available.cities.length - 2}`}
                      </div>
                      <div className="text-xs text-green-600 font-medium">
                        ✓ Disponibile
                      </div>
                    </>
                  ) : (
                    <div className="text-xs text-gray-400">
                      {day.dayOfWeek === 0 ? 'Chiuso' : 'Non disponibile'}
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        ))}
      </div>
      
      {/* Legend */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
        <h3 className="font-heading font-bold text-lg text-gray-900 mb-4">
          Legenda Calendario
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg border-2 border-green-300 bg-green-50"></div>
            <div>
              <div className="font-medium text-sm text-gray-900">Giorno Disponibile</div>
              <div className="text-xs text-gray-600">Consegne attive</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg border-2 border-gray-200 bg-gray-50"></div>
            <div>
              <div className="font-medium text-sm text-gray-900">Giorno Non Disponibile</div>
              <div className="text-xs text-gray-600">Nessuna consegna</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg border-2 border-primary-400 ring-2 ring-primary-400 bg-white"></div>
            <div>
              <div className="font-medium text-sm text-gray-900">Oggi</div>
              <div className="text-xs text-gray-600">Giorno corrente</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg border-2 border-gray-100 bg-gray-50 opacity-50"></div>
            <div>
              <div className="font-medium text-sm text-gray-900">Giorno Passato</div>
              <div className="text-xs text-gray-600">Non modificabile</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Delivery Schedule Info */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
        <h3 className="font-heading font-bold text-lg text-gray-900 mb-4">
          📅 Programma Settimanale Consegne
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(deliverySchedule).map(([day, info]) => (
            <div key={day} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="font-bold text-gray-900 mb-2">{day}</div>
              <div className="text-sm text-gray-700 mb-2">
                <strong>Città:</strong> {info.cities.join(', ')}
              </div>
              <div className="text-xs text-gray-600">
                <strong>Prenotazioni:</strong> {info.bookingWindow.start} - {info.bookingWindow.end}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Dettaglio Giorno Selezionato */}
      {selectedDayData && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-heading font-bold text-2xl text-gray-900 mb-1">
                {new Date(selectedDate).toLocaleDateString('it-IT', { 
                  weekday: 'long', 
                  day: 'numeric', 
                  month: 'long', 
                  year: 'numeric' 
                })}
              </h2>
              <p className="text-gray-600">
                {selectedDayData.cities.length} città | {Object.keys(ordersByPoint).length} punti ritrovo | {selectedDayData.totalOrders} ordini
              </p>
            </div>
            
            <Button onClick={() => setSelectedDate(null)} variant="outline">
              ← Torna al Calendario
            </Button>
          </div>
          
          {selectedDayData.totalOrders === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📅</div>
              <h3 className="font-heading font-bold text-xl text-gray-900 mb-2">
                Nessuna consegna programmata
              </h3>
              <p className="text-gray-600">
                Non ci sono ordini per questo giorno
              </p>
            </div>
          ) : (
            <>
              {/* Timeline */}
              <div className="mb-8">
                <h3 className="font-heading font-bold text-lg text-gray-900 mb-4">
                  Timeline Consegne
                </h3>
                
                <div className="space-y-4">
                  {Object.entries(ordersByPoint)
                    .sort((a, b) => {
                      const pointA = pickupPoints.find(p => p.id === a[0])
                      const pointB = pickupPoints.find(p => p.id === b[0])
                      return pointA.time.localeCompare(pointB.time)
                    })
                    .map(([pointId, orders]) => {
                      const point = pickupPoints.find(p => p.id === pointId)
                      if (!point) return null
                      
                      const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0)
                      
                      return (
                        <div key={pointId} className="flex gap-4">
                          <div className="flex flex-col items-center">
                            <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold">
                              {point.time.split(':')[0]}:{point.time.split(':')[1].split('-')[0]}
                            </div>
                            <div className="w-0.5 h-full bg-gray-200"></div>
                          </div>
                          
                          <div className="flex-1 pb-8">
                            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <div className="flex items-center gap-2 mb-1">
                                    <MapPin size={16} className="text-primary-600" />
                                    <h4 className="font-bold text-gray-900">{point.name}</h4>
                                  </div>
                                  <div className="text-sm text-gray-600">{point.address}</div>
                                </div>
                                <div className="text-right">
                                  <div className="font-bold text-gray-900">{orders.length} ordini</div>
                                  <div className="text-sm text-primary-600">€{totalRevenue.toFixed(2)}</div>
                                </div>
                              </div>
                              
                              <div className="flex gap-2 mt-3">
                                <Button size="small" variant="outline">
                                  📋 Vedi Ordini
                                </Button>
                                <Button size="small" variant="outline">
                                  🗺️ Naviga
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                </div>
              </div>
              
              {/* Riepilogo */}
              <div className="grid md:grid-cols-3 gap-4 p-4 bg-primary-50 rounded-lg border border-primary-200">
                <div className="text-center">
                  <div className="text-3xl font-heading font-bold text-primary-600 mb-1">
                    {selectedDayData.totalOrders}
                  </div>
                  <div className="text-sm text-gray-600">Ordini Totali</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-heading font-bold text-primary-600 mb-1">
                    €{selectedDayData.totalRevenue}
                  </div>
                  <div className="text-sm text-gray-600">Incasso Previsto</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-heading font-bold text-primary-600 mb-1">
                    {Object.keys(ordersByPoint).length}
                  </div>
                  <div className="text-sm text-gray-600">Punti Ritrovo</div>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default AdminCalendario
