import { Plus, X, Flame } from 'lucide-react'
import Button from '../Button'

const CrossSellBox = ({ 
  title,
  subtitle,
  icon,
  products = [],
  socialProof,
  bgGradient = "from-blue-50 to-cyan-50",
  borderColor = "border-blue-300",
  onAddProduct,
  onDismiss 
}) => {
  return (
    <div className={`suggestion-box relative bg-gradient-to-br ${bgGradient} border-2 ${borderColor} rounded-lg p-3 sm:p-4 shadow-md hover:shadow-lg transition-shadow`}>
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
          <span className="text-xl sm:text-2xl">{icon}</span>
          <h4 className="font-heading font-bold text-xs sm:text-sm text-gray-700 uppercase tracking-wide">
            {title}
          </h4>
        </div>
        <p className="text-sm sm:text-base font-heading font-bold text-gray-900">
          "{subtitle}"
        </p>
      </div>
      
      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3">
        {products.slice(0, 3).map((product) => (
          <div 
            key={product.id}
            className="bg-white rounded-lg p-2 border border-gray-200 hover:border-primary-300 hover:shadow-md transition-all"
          >
            <div className="aspect-square rounded overflow-hidden mb-1 sm:mb-2 bg-gray-100">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h5 className="text-[10px] sm:text-xs font-bold text-gray-900 mb-1 truncate leading-tight">
              {product.name}
            </h5>
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-sm font-heading font-bold text-primary-600">
                €{product.price.toFixed(2)}
              </span>
              <button
                onClick={() => onAddProduct(product)}
                className="w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center bg-green-500 hover:bg-green-600 text-white rounded-full transition-colors flex-shrink-0"
                aria-label={`Aggiungi ${product.name}`}
              >
                <Plus size={14} className="sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {/* Social Proof */}
      {socialProof && (
        <div className="text-[10px] sm:text-xs text-center text-gray-600 bg-white/60 rounded py-2 px-2">
          💡 <span className="font-medium leading-tight">{socialProof}</span>
        </div>
      )}
    </div>
  )
}

export default CrossSellBox
