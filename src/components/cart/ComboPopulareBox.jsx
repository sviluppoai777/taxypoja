import { Sparkles, X, TrendingUp, Users } from 'lucide-react'
import Button from '../Button'
import Badge from '../Badge'

const ComboPopulareBox = ({ 
  combo,
  onAddCombo, 
  onDismiss 
}) => {
  if (!combo) return null
  
  return (
    <div className="suggestion-box relative bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 border-2 border-amber-400 rounded-lg p-4 shadow-lg hover:shadow-xl transition-all">
      {/* Dismiss Button */}
      <button 
        className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center bg-white hover:bg-gray-100 rounded-full text-gray-500 hover:text-gray-700 transition-colors z-10" 
        onClick={onDismiss}
        aria-label="Chiudi"
      >
        <X size={14} />
      </button>
      
      {/* Badge Popolare */}
      <div className="absolute top-2 left-2">
        <Badge variant="secondary" className="!bg-red-500 !text-white animate-pulse">
          🔥 POPOLARE
        </Badge>
      </div>
      
      {/* Header */}
      <div className="mb-3 sm:mb-4 mt-6">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles size={20} className="text-amber-600 sm:w-6 sm:h-6" />
          <h4 className="font-heading font-bold text-base sm:text-xl text-amber-900 uppercase tracking-wide">
            Combo del Giorno
          </h4>
        </div>
        <p className="text-lg sm:text-2xl font-heading font-bold text-gray-900 mb-1">
          "{combo.name}"
        </p>
        <p className="text-xs sm:text-sm text-gray-600">
          {combo.description}
        </p>
      </div>
      
      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 mb-3 sm:mb-4">
        {combo.products.map((product, index) => (
          <div 
            key={index}
            className="bg-white rounded-lg p-2 sm:p-3 border-2 border-amber-200 relative overflow-hidden"
          >
            <div className="aspect-square rounded overflow-hidden mb-1 sm:mb-2 bg-gray-100">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h5 className="text-[10px] sm:text-xs font-bold text-gray-900 mb-0.5 sm:mb-1 truncate leading-tight">
              {product.name}
            </h5>
            <p className="text-[10px] sm:text-xs text-gray-600">
              x{product.quantity}
            </p>
            {/* Decorative corner */}
            <div className="absolute top-0 right-0 w-8 h-8 bg-amber-400/20 transform rotate-45 translate-x-4 -translate-y-4"></div>
          </div>
        ))}
      </div>
      
      {/* Value Proposition */}
      <div className="bg-white/80 rounded-lg p-2 sm:p-3 mb-3 sm:mb-4 border-2 border-dashed border-amber-300">
        <div className="flex items-center justify-between mb-1 sm:mb-2">
          <span className="text-xs sm:text-sm text-gray-600">Prezzo Separato:</span>
          <span className="text-xs sm:text-sm text-gray-500 line-through">
            €{combo.regularPrice.toFixed(2)}
          </span>
        </div>
        <div className="flex items-center justify-between flex-wrap sm:flex-nowrap gap-1">
          <span className="text-sm sm:text-base font-bold text-gray-900">Prezzo Combo:</span>
          <div className="flex items-center gap-1 sm:gap-2">
            <span className="text-xl sm:text-2xl font-heading font-bold text-green-600">
              €{combo.comboPrice.toFixed(2)}
            </span>
            <Badge variant="success" className="!bg-green-500 !text-white text-[10px] sm:text-xs">
              -€{(combo.regularPrice - combo.comboPrice).toFixed(2)}
            </Badge>
          </div>
        </div>
      </div>
      
      {/* Social Proof */}
      <div className="flex items-center justify-center gap-1 sm:gap-2 mb-3 sm:mb-4 text-xs sm:text-sm text-gray-700 bg-white/60 rounded-lg py-2 px-2">
        <Users size={14} className="text-amber-600 flex-shrink-0 sm:w-4 sm:h-4" />
        <span className="text-center">
          <strong className="text-amber-700">{combo.ordersToday}</strong> persone l'hanno già ordinato
        </span>
      </div>
      
      {/* CTA */}
      <Button 
        variant="primary"
        className="w-full !bg-gradient-to-r !from-amber-500 !to-orange-500 hover:!from-amber-600 hover:!to-orange-600 !text-white font-bold text-sm sm:text-lg shadow-lg hover:shadow-xl transition-all"
        onClick={onAddCombo}
      >
        <Sparkles size={16} className="sm:w-5 sm:h-5" />
        <span className="whitespace-nowrap">Aggiungi Combo</span>
        <TrendingUp size={16} className="sm:w-5 sm:h-5" />
      </Button>
      
      <p className="text-[10px] sm:text-xs text-center text-gray-500 mt-1 sm:mt-2">
        ✨ Risparmi €{(combo.regularPrice - combo.comboPrice).toFixed(2)}
      </p>
    </div>
  )
}

export default ComboPopulareBox
