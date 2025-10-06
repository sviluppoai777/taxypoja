import { Users, TrendingUp, MapPin, Clock } from 'lucide-react'
import Button from '../Button'
import Badge from '../Badge'

const SocialProofBox = ({ 
  pickupPoint,
  stats = {},
  topChoices = [],
  onAddCombo
}) => {
  return (
    <div className="suggestion-box bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300 rounded-lg p-4 shadow-md">
      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
          <Users size={18} className="text-white" />
        </div>
        <div className="flex-1">
          <h4 className="font-heading font-bold text-sm text-gray-900">
            👥 Al Tuo Punto Ritrovo
          </h4>
          {pickupPoint && (
            <p className="text-xs text-gray-600 flex items-center gap-1">
              <MapPin size={10} />
              {pickupPoint.name} • {pickupPoint.time}
            </p>
          )}
        </div>
        <Badge variant="success" className="!bg-green-500 !text-white animate-pulse">
          🔴 Live
        </Badge>
      </div>
      
      {/* Stats */}
      {stats.totalOrders > 0 && (
        <div className="mb-3 bg-white/70 rounded-lg p-3">
          <p className="text-sm font-bold text-gray-900 mb-2">
            🔥 {stats.totalOrders} persone hanno già ordinato:
          </p>
          <div className="space-y-1.5">
            {stats.taglieri && (
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-700">• Taglieri</span>
                <span className="font-bold text-gray-900">
                  {stats.taglieri.count} ({stats.taglieri.percentage}%)
                </span>
              </div>
            )}
            {stats.bevande && (
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-700">• Bevande</span>
                <span className="font-bold text-gray-900">
                  {stats.bevande.count} ({stats.bevande.percentage}%)
                </span>
              </div>
            )}
            {stats.focacce && (
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-700">• Focacce</span>
                <span className="font-bold text-gray-900">
                  {stats.focacce.count} ({stats.focacce.percentage}%)
                </span>
              </div>
            )}
          </div>
        </div>
      )}
      
      {/* Top Choices */}
      {topChoices.length > 0 && (
        <div className="mb-3">
          <p className="text-xs font-bold text-gray-700 mb-2 flex items-center gap-1">
            <TrendingUp size={14} className="text-green-600" />
            I Più Scelti Oggi:
          </p>
          <div className="space-y-1">
            {topChoices.slice(0, 3).map((choice, index) => (
              <div key={index} className="flex items-center justify-between text-xs bg-white rounded px-2 py-1.5">
                <span className="flex items-center gap-1.5">
                  <span className="font-bold text-green-600">{index + 1}️⃣</span>
                  <span className="text-gray-900">{choice.item}</span>
                </span>
                <span className="text-gray-500">({choice.count} ordini)</span>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* Combo CTA */}
      {onAddCombo && (
        <Button
          variant="outline"
          size="small"
          className="w-full !border-green-500 !text-green-700 hover:!bg-green-50"
          onClick={onAddCombo}
        >
          <TrendingUp size={16} />
          Aggiungi Combo Popolare
        </Button>
      )}
    </div>
  )
}

export default SocialProofBox
