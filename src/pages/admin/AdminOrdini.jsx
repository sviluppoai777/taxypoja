import { useState, useMemo } from 'react'
import { FileDown, Filter, Search, MapPin, Clock, Users, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'
import KPICard from '../../components/admin/KPICard'
import OrderCard from '../../components/admin/OrderCard'
import Button from '../../components/Button'
import Select from '../../components/Select'
import Input from '../../components/Input'
import Modal from '../../components/Modal'
import { adminOrders, adminStats, getTodayOrders, getOrdersByPickupPoint } from '../../data/adminMockData'
import { pickupPoints, cities } from '../../data/mockData'

const AdminOrdini = () => {
  const [selectedDate, setSelectedDate] = useState('today')
  const [selectedCity, setSelectedCity] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedPoints, setExpandedPoints] = useState({})
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [showExportModal, setShowExportModal] = useState(false)
  
  // Filtra ordini
  const filteredOrders = useMemo(() => {
    // Filtra per data
    let orders = []
    const todayDate = new Date().toISOString().split('T')[0]
    const tomorrowDate = new Date(Date.now() + 86400000).toISOString().split('T')[0]
    
    if (selectedDate === 'today') {
      orders = adminOrders.filter(o => o.pickupDate === todayDate)
    } else if (selectedDate === 'tomorrow') {
      orders = adminOrders.filter(o => o.pickupDate === tomorrowDate)
    } else if (selectedDate === 'week') {
      const weekFromNow = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]
      orders = adminOrders.filter(o => o.pickupDate >= todayDate && o.pickupDate <= weekFromNow)
    } else {
      orders = [...adminOrders]
    }
    
    // Filtra per città
    if (selectedCity !== 'all') {
      const cityPoints = pickupPoints.filter(p => p.cityId === selectedCity).map(p => p.id)
      orders = orders.filter(o => cityPoints.includes(o.pickupPointId))
    }
    
    // Filtra per stato
    if (selectedStatus !== 'all') {
      if (selectedStatus === 'active') {
        orders = orders.filter(o => ['pending', 'preparing'].includes(o.status))
      } else if (selectedStatus === 'ready') {
        orders = orders.filter(o => o.status === 'ready')
      } else if (selectedStatus === 'completed') {
        orders = orders.filter(o => o.status === 'completed')
      } else {
        orders = orders.filter(o => o.status === selectedStatus)
      }
    }
    
    // Ricerca testuale
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim()
      orders = orders.filter(o => 
        o.orderNumber.toLowerCase().includes(query) ||
        o.customerName.toLowerCase().includes(query) ||
        o.customerPhone.includes(query) ||
        o.customerEmail.toLowerCase().includes(query)
      )
    }
    
    return orders
  }, [selectedDate, selectedCity, selectedStatus, searchQuery])
  
  // Raggruppa per punto ritrovo
  const ordersByPoint = useMemo(() => {
    const grouped = {}
    
    filteredOrders.forEach(order => {
      if (!grouped[order.pickupPointId]) {
        grouped[order.pickupPointId] = []
      }
      grouped[order.pickupPointId].push(order)
    })
    
    return grouped
  }, [filteredOrders])
  
  // Calcola KPI basati sui filtri applicati
  const kpiStats = useMemo(() => {
    const totalOrders = filteredOrders.length
    const totalRevenue = filteredOrders.reduce((sum, o) => sum + o.total, 0)
    const completedOrders = filteredOrders.filter(o => o.status === 'completed').length
    const pendingOrders = filteredOrders.filter(o => ['pending', 'preparing'].includes(o.status)).length
    const readyOrders = filteredOrders.filter(o => o.status === 'ready').length
    
    return {
      totalOrders,
      totalRevenue,
      completedOrders,
      pendingOrders,
      readyOrders,
    }
  }, [filteredOrders])
  
  const handleStatusChange = (orderId, newStatus) => {
    // In produzione: API call
    console.log(`Cambio stato ordine ${orderId} a ${newStatus}`)
    // Simula cambio stato con toast notification
    alert(`Ordine #${orderId} → ${newStatus}`)
  }
  
  const handleViewDetails = (order) => {
    setSelectedOrder(order)
  }
  
  const togglePointExpansion = (pointId) => {
    setExpandedPoints(prev => ({
      ...prev,
      [pointId]: !prev[pointId]
    }))
  }
  
  const openInMaps = (point) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${point.coordinates.lat},${point.coordinates.lng}`
    window.open(url, '_blank')
  }
  
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="font-heading font-bold text-3xl text-gray-900">
            {selectedDate === 'today' ? 'Ordini di Oggi' : 
             selectedDate === 'tomorrow' ? 'Ordini di Domani' :
             selectedDate === 'week' ? 'Ordini della Settimana' : 'Tutti gli Ordini'}
          </h1>
          {(selectedCity !== 'all' || selectedStatus !== 'all' || searchQuery) && (
            <span className="px-3 py-1 bg-primary-100 text-primary-700 text-sm font-medium rounded-full">
              Filtri attivi
            </span>
          )}
        </div>
        <p className="text-gray-600 capitalize">
          {new Date().toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
      </div>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KPICard
          icon="📦"
          value={kpiStats.totalOrders}
          label={selectedDate === 'today' ? 'Ordini Oggi' : 'Ordini Filtrati'}
          trend={selectedDate === 'today' ? '+15%' : null}
          trendPositive={true}
        />
        <KPICard
          icon="💰"
          value={`€${kpiStats.totalRevenue.toFixed(2)}`}
          label="Incasso Previsto"
          trend={selectedDate === 'today' && adminStats.yesterday ? `+€${(kpiStats.totalRevenue - adminStats.yesterday.revenue).toFixed(0)}` : null}
          trendPositive={selectedDate === 'today' && kpiStats.totalRevenue > adminStats.yesterday.revenue}
        />
        <KPICard
          icon="✅"
          value={kpiStats.completedOrders}
          label="Ordini Ritirati"
          sublabel={kpiStats.totalOrders > 0 ? `${Math.round((kpiStats.completedOrders / kpiStats.totalOrders) * 100)}% completato` : '0%'}
        />
        <KPICard
          icon="⏰"
          value={kpiStats.pendingOrders}
          label="In Attesa"
          alert={kpiStats.pendingOrders > 30}
        />
      </div>
      
      {/* Filtri e Azioni */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <Select
            label="Data"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            options={[
              { value: 'today', label: 'Oggi' },
              { value: 'tomorrow', label: 'Domani' },
              { value: 'week', label: 'Questa Settimana' },
              { value: 'all', label: 'Tutti' },
            ]}
          />
          
          <Select
            label="Città"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            options={[
              { value: 'all', label: 'Tutte le città' },
              ...cities.map(c => ({ value: c.id, label: c.name }))
            ]}
          />
          
          <Select
            label="Stato"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            options={[
              { value: 'all', label: 'Tutti gli stati' },
              { value: 'active', label: 'Da preparare' },
              { value: 'ready', label: 'Pronti' },
              { value: 'completed', label: 'Completati' },
            ]}
          />
          
          <Input
            label="Cerca"
            placeholder="Ordine, cliente, telefono..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={Search}
          />
        </div>
        
        <div className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            onClick={() => setShowExportModal(true)}
          >
            <FileDown size={18} />
            Esporta Lista
          </Button>
          <Button variant="outline">
            📊 Statistiche
          </Button>
          {(selectedCity !== 'all' || selectedStatus !== 'all' || searchQuery || selectedDate !== 'today') && (
            <Button
              variant="ghost"
              onClick={() => {
                setSelectedDate('today')
                setSelectedCity('all')
                setSelectedStatus('all')
                setSearchQuery('')
              }}
            >
              ✕ Reset Filtri
            </Button>
          )}
        </div>
      </div>
      
      {/* Ordini Raggruppati per Punto */}
      <div className="space-y-6">
        {Object.keys(ordersByPoint).length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="font-heading font-bold text-xl text-gray-900 mb-2">
              Nessun ordine trovato
            </h3>
            <p className="text-gray-600">
              Prova a modificare i filtri di ricerca
            </p>
          </div>
        ) : (
          Object.entries(ordersByPoint).map(([pointId, orders]) => {
            const point = pickupPoints.find(p => p.id === pointId)
            if (!point) return null
            
            const city = cities.find(c => c.id === point.cityId)
            const isExpanded = expandedPoints[pointId] !== false // Default expanded
            const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0)
            const completedCount = orders.filter(o => o.status === 'completed').length
            const progress = (completedCount / orders.length) * 100
            
            return (
              <div key={pointId} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                {/* Point Header */}
                <div 
                  className="p-6 bg-gray-50 border-b border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => togglePointExpansion(pointId)}
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin size={20} className="text-primary-600" />
                        <h3 className="font-heading font-bold text-xl text-gray-900">
                          {city?.name.toUpperCase()} - {point.name}
                        </h3>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Clock size={16} />
                          {point.time}
                        </div>
                        <div className="flex items-center gap-1">
                          <Users size={16} />
                          {orders.length} ordini
                        </div>
                        <div className="font-bold text-primary-600">
                          💰 €{totalRevenue.toFixed(2)}
                        </div>
                      </div>
                    </div>
                    
                    <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                      {isExpanded ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                    </button>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-600">Progresso</span>
                      <span className="font-bold text-gray-900">
                        {completedCount}/{orders.length} ritirati ({Math.round(progress)}%)
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-green-500 transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                  
                  {/* Actions */}
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="small"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation()
                        openInMaps(point)
                      }}
                    >
                      <ExternalLink size={16} />
                      Naviga
                    </Button>
                    <Button
                      size="small"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation()
                        alert('Export lista punto')
                      }}
                    >
                      <FileDown size={16} />
                      Esporta Punto
                    </Button>
                  </div>
                </div>
                
                {/* Orders List */}
                {isExpanded && (
                  <div className="p-6 space-y-4">
                    {orders.map(order => (
                      <OrderCard
                        key={order.id}
                        order={order}
                        onStatusChange={handleStatusChange}
                        onViewDetails={handleViewDetails}
                      />
                    ))}
                  </div>
                )}
              </div>
            )
          })
        )}
      </div>
      
      {/* Modal Dettaglio Ordine */}
      {selectedOrder && (
        <Modal
          isOpen={!!selectedOrder}
          onClose={() => setSelectedOrder(null)}
          title={`Dettaglio Ordine ${selectedOrder.orderNumber}`}
          size="large"
        >
          <div className="space-y-6">
            {/* Cliente */}
            <div>
              <h3 className="font-heading font-bold text-lg mb-3">👤 Cliente</h3>
              <div className="space-y-2 text-sm">
                <div><strong>Nome:</strong> {selectedOrder.customerName}</div>
                <div className="flex items-center gap-2">
                  <strong>Telefono:</strong> {selectedOrder.customerPhone}
                  <a href={`tel:${selectedOrder.customerPhone}`} className="text-primary-600 hover:underline">
                    📞 Chiama
                  </a>
                  <a href={`https://wa.me/${selectedOrder.customerPhone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">
                    💬 WhatsApp
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <strong>Email:</strong> {selectedOrder.customerEmail}
                  <a href={`mailto:${selectedOrder.customerEmail}`} className="text-primary-600 hover:underline">
                    ✉️ Invia
                  </a>
                </div>
              </div>
            </div>
            
            {/* Consegna */}
            <div>
              <h3 className="font-heading font-bold text-lg mb-3">📍 Consegna</h3>
              <div className="space-y-2 text-sm">
                <div><strong>Punto:</strong> {pickupPoints.find(p => p.id === selectedOrder.pickupPointId)?.name}</div>
                <div><strong>Data:</strong> {new Date(selectedOrder.pickupDate).toLocaleDateString('it-IT')}</div>
                <div><strong>Orario:</strong> {selectedOrder.pickupTimeStart} - {selectedOrder.pickupTimeEnd}</div>
              </div>
            </div>
            
            {/* Prodotti */}
            <div>
              <h3 className="font-heading font-bold text-lg mb-3">🛒 Prodotti</h3>
              <div className="space-y-2">
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between p-3 bg-gray-50 rounded">
                    <div>
                      <div className="font-medium">{item.productName}</div>
                      <div className="text-sm text-gray-600">€{item.unitPrice.toFixed(2)} × {item.quantity}</div>
                      {item.notes && <div className="text-xs text-gray-500 mt-1">Note: {item.notes}</div>}
                    </div>
                    <div className="font-bold">€{item.totalPrice.toFixed(2)}</div>
                  </div>
                ))}
                <div className="flex justify-between pt-3 border-t-2 border-gray-300 font-heading font-bold text-lg">
                  <span>TOTALE</span>
                  <span className="text-primary-600">€{selectedOrder.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            {/* Note */}
            {selectedOrder.customerNotes && (
              <div>
                <h3 className="font-heading font-bold text-lg mb-3">📝 Note Cliente</h3>
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded text-sm">
                  {selectedOrder.customerNotes}
                </div>
              </div>
            )}
          </div>
        </Modal>
      )}
      
      {/* Modal Export */}
      <Modal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        title="Esporta Lista Preparazione"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Seleziona cosa esportare per la cucina
          </p>
          
          <div className="space-y-3">
            <label className="flex items-center gap-2">
              <input type="radio" name="export" defaultChecked />
              <span>Tutti i punti ritrovo di oggi</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="export" />
              <span>Solo punto specifico</span>
            </label>
          </div>
          
          <div className="flex gap-3 pt-4">
            <Button onClick={() => {
              alert('Anteprima PDF lista preparazione')
              setShowExportModal(false)
            }}>
              📄 Esporta PDF
            </Button>
            <Button variant="outline" onClick={() => setShowExportModal(false)}>
              Annulla
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default AdminOrdini
