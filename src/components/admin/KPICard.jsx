import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

const KPICard = ({ 
  icon, 
  value, 
  label, 
  trend, 
  trendPositive = true,
  sublabel,
  alert = false 
}) => {
  return (
    <div className={`
      bg-white rounded-lg p-6 border-2 transition-all duration-200
      ${alert ? 'border-red-200 bg-red-50' : 'border-gray-200 hover:border-primary-300 hover:shadow-md'}
    `}>
      <div className="flex items-start justify-between mb-4">
        <div className="text-3xl">{icon}</div>
        {trend && (
          <div className={`
            flex items-center gap-1 text-sm font-medium
            ${trendPositive ? 'text-green-600' : 'text-red-600'}
          `}>
            {trendPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            {trend}
          </div>
        )}
      </div>
      
      <div className="text-3xl font-heading font-bold text-gray-900 mb-1">
        {value}
      </div>
      
      <div className="text-sm text-gray-600">
        {label}
      </div>
      
      {sublabel && (
        <div className="text-xs text-gray-500 mt-1">
          {sublabel}
        </div>
      )}
    </div>
  )
}

export default KPICard
