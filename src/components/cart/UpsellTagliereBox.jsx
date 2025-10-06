import { TrendingUp, X, Sparkles } from 'lucide-react'
import Button from '../Button'

const UpsellTagliereBox = ({ 
  currentTagliere, 
  nextTagliere, 
  delta, 
  highlights = [],
  socialProof,
  onUpgrade, 
  onDismiss 
}) => {
  return (
    <div className="suggestion-box relative bg-gradient-to-br from-amber-50 to-yellow-50 border-2 border-amber-400 rounded-lg p-3 sm:p-4 shadow-lg hover:shadow-xl transition-shadow">
      {/* Dismiss Button */}
      <button 
        className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center bg-white hover:bg-gray-100 rounded-full text-gray-500 hover:text-gray-700 transition-colors z-10" 
        onClick={onDismiss}
        aria-label="Chiudi"
      >
        <X size={14} />
      </button>
      
      {/* Header */}
      <div className="mb-3">
        <div className="flex items-center gap-1 sm:gap-2 mb-1">
          <TrendingUp size={18} className="text-amber-600 sm:w-5 sm:h-5" />
          <h4 className="font-heading font-bold text-xs sm:text-sm text-amber-900 uppercase tracking-wide">
            ⬆️ Upgrade Consigliato
          </h4>
        </div>
        <p className="text-base sm:text-lg font-heading font-bold text-gray-900">
          "Fai il Pieno di Gusto!"
        </p>
      </div>
      
      {/* Product Preview */}
      <div className="flex gap-2 sm:gap-3 mb-3">
        <div className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 rounded-lg overflow-hidden bg-white border-2 border-amber-200">
          <img 
            src={nextTagliere.image} 
            alt={nextTagliere.name}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <h5 className="font-heading font-bold text-sm sm:text-base text-gray-900 mb-1">
            {nextTagliere.name}
          </h5>
          <ul className="space-y-0.5">
            {highlights.slice(0, 3).map((h, i) => (
              <li key={i} className="text-[10px] sm:text-xs text-gray-700 flex items-start gap-1">
                <Sparkles size={10} className="text-amber-500 flex-shrink-0 mt-0.5 sm:w-3 sm:h-3" />
                <span className="leading-tight">{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      {/* Meta Info */}
      <div className="space-y-1 sm:space-y-2 mb-3 bg-white/60 rounded-lg p-2">
        <div className="flex items-center justify-between">
          <span className="text-xs sm:text-sm text-gray-600">Aggiungi solo:</span>
          <span className="text-lg sm:text-xl font-heading font-bold text-amber-600">
            +€{delta.toFixed(2)}
          </span>
        </div>
        {socialProof && (
          <div className="text-[10px] sm:text-xs text-gray-600 flex items-center gap-1">
            <span>👥</span>
            <span className="leading-tight">{socialProof}</span>
          </div>
        )}
      </div>
      
      {/* CTA */}
      <Button 
        variant="primary"
        className="w-full !bg-amber-500 hover:!bg-amber-600 !text-white font-bold text-sm sm:text-base shadow-md hover:shadow-lg transition-all"
        onClick={onUpgrade}
      >
        <TrendingUp size={16} className="sm:w-[18px] sm:h-[18px]" />
        <span className="whitespace-nowrap">Fai l'Upgrade</span>
      </Button>
    </div>
  )
}

export default UpsellTagliereBox
