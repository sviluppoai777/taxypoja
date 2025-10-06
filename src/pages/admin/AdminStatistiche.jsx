import { useState } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import KPICard from '../../components/admin/KPICard'
import Select from '../../components/Select'
import { adminStats } from '../../data/adminMockData'

const AdminStatistiche = () => {
  const [period, setPeriod] = useState('month')
  
  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-heading font-bold text-3xl text-gray-900 mb-2">
            Statistiche e Report
          </h1>
          <p className="text-gray-600">
            1 - 31 Gennaio 2025
          </p>
        </div>
        
        <div className="flex gap-3">
          <Select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            options={[
              { value: 'week', label: 'Questa Settimana' },
              { value: 'month', label: 'Questo Mese' },
              { value: 'custom', label: 'Periodo Personalizzato' },
            ]}
          />
        </div>
      </div>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <KPICard
          icon="📦"
          value={adminStats.month.orders}
          label="Ordini Totali"
          trend={`+${adminStats.month.trend.ordersPercent}%`}
          trendPositive={true}
        />
        <KPICard
          icon="💰"
          value={`€${adminStats.month.revenue.toLocaleString('it-IT', { minimumFractionDigits: 2 })}`}
          label="Incasso Totale"
          trend={`+${adminStats.month.trend.revenuePercent}%`}
          trendPositive={true}
        />
        <KPICard
          icon="⭐"
          value={adminStats.month.avgRating.toFixed(1)}
          label="Rating Medio"
          sublabel="Basato su recensioni clienti"
        />
      </div>
      
      {/* Andamento Ordini */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
        <h2 className="font-heading font-bold text-xl text-gray-900 mb-6">
          📈 Andamento Ordini (Ultimi 14 Giorni)
        </h2>
        
        <div className="h-64 flex items-end justify-between gap-2">
          {adminStats.ordersTimeSeries.map((day, idx) => {
            const maxOrders = Math.max(...adminStats.ordersTimeSeries.map(d => d.orders))
            const height = (day.orders / maxOrders) * 100
            
            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                <div className="text-xs font-bold text-gray-900">
                  {day.orders}
                </div>
                <div 
                  className="w-full bg-primary-500 rounded-t hover:bg-primary-600 transition-colors cursor-pointer"
                  style={{ height: `${height}%` }}
                  title={`${new Date(day.date).toLocaleDateString('it-IT')} - ${day.orders} ordini`}
                />
                <div className="text-xs text-gray-500 rotate-45 origin-top-left mt-2">
                  {new Date(day.date).toLocaleDateString('it-IT', { day: 'numeric', month: 'short' })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
      
      {/* Top Prodotti */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
        <h2 className="font-heading font-bold text-xl text-gray-900 mb-6">
          🍗 Top 5 Prodotti Più Venduti
        </h2>
        
        <div className="space-y-4">
          {adminStats.topProducts.map((product, idx) => {
            const maxCount = adminStats.topProducts[0].count
            const percentage = (product.count / maxCount) * 100
            
            return (
              <div key={idx}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="font-heading font-bold text-lg text-gray-400">
                      {idx + 1}.
                    </span>
                    <span className="font-medium text-gray-900">
                      {product.name}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-gray-900">{product.count}</div>
                    <div className="text-xs text-gray-500">
                      €{product.revenue.toFixed(2)}
                    </div>
                  </div>
                </div>
                <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary-500 rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
      
      {/* Vendite per Città */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="font-heading font-bold text-xl text-gray-900 mb-6">
            📍 Vendite per Città
          </h2>
          
          <div className="space-y-4">
            {adminStats.salesByCity.map((city, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">{city.city}</span>
                  <div className="text-right">
                    <div className="font-bold text-primary-600">{city.percentage}%</div>
                    <div className="text-xs text-gray-500">{city.orders} ordini</div>
                  </div>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary-500 rounded-full"
                    style={{ width: `${city.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Top Clienti */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="font-heading font-bold text-xl text-gray-900 mb-6">
            👥 Top 10 Clienti del Mese
          </h2>
          
          <div className="space-y-3">
            {adminStats.topCustomers.map((customer, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="font-heading font-bold text-gray-400">
                    {idx + 1}
                  </span>
                  <span className="font-medium text-gray-900">
                    {customer.name}
                  </span>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-900">
                    €{customer.total.toFixed(2)}
                  </div>
                  <div className="text-xs text-gray-500">
                    {customer.orders} ordini
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Heatmap Orari */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="font-heading font-bold text-xl text-gray-900 mb-6">
          ⏰ Orari con Più Ordini
        </h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left p-2 text-sm font-medium text-gray-600"></th>
                {['18h', '19h', '20h', '21h', '22h'].map(hour => (
                  <th key={hour} className="p-2 text-sm font-medium text-gray-600 text-center">
                    {hour}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.entries(adminStats.peakHoursHeatmap).map(([day, hours]) => (
                <tr key={day}>
                  <td className="p-2 text-sm font-medium text-gray-900">{day}</td>
                  {Object.values(hours).map((count, idx) => {
                    let bgColor = 'bg-gray-100'
                    if (count > 25) bgColor = 'bg-green-500'
                    else if (count > 15) bgColor = 'bg-green-300'
                    else if (count > 5) bgColor = 'bg-yellow-300'
                    
                    return (
                      <td key={idx} className="p-2">
                        <div 
                          className={`w-12 h-12 ${bgColor} rounded flex items-center justify-center text-sm font-bold text-gray-900 mx-auto`}
                          title={`${count} ordini`}
                        >
                          {count}
                        </div>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          
          <div className="flex items-center gap-4 mt-4 text-sm">
            <span className="text-gray-600">Legenda:</span>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span>Alto (&gt;25)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-300 rounded"></div>
              <span>Medio (5-25)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gray-100 rounded"></div>
              <span>Basso (&lt;5)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminStatistiche
