import { Target, Gift, Zap } from 'lucide-react'

const ThresholdProgressBar = ({ currentTotal, threshold = 40, benefits = [] }) => {
  const remaining = Math.max(0, threshold - currentTotal)
  const progress = Math.min(100, (currentTotal / threshold) * 100)
  const isReached = currentTotal >= threshold
  
  const getMotivationalText = (remaining) => {
    if (remaining <= 3) return "Ci sei quasi! 💪"
    if (remaining <= 5) return "Ancora uno sforzo! 🔥"
    if (remaining <= 10) return "Sei sulla buona strada! 🎯"
    return "Aggiungi qualcosa di buono! 😋"
  }
  
  if (isReached) {
    return (
      <div className="threshold-reached bg-gradient-to-r from-green-500 to-green-600 text-white p-3 sm:p-4 rounded-lg animate-in zoom-in duration-500">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
            <Gift size={20} className="text-white sm:w-6 sm:h-6" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-heading font-bold text-sm sm:text-lg mb-1">
              🎉 Hai Sbloccato la Consegna Gratuita!
            </h4>
            <div className="flex flex-wrap gap-1 sm:gap-2 text-xs sm:text-sm">
              <span className="bg-white/20 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">✅ Consegna Gratis</span>
              <span className="bg-white/20 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">✅ Focaccia Omaggio</span>
              <span className="bg-white/20 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded hidden sm:inline">✅ Priorità</span>
            </div>
          </div>
        </div>
      </div>
    )
  }
  
  return (
    <div className="threshold-progress bg-gradient-to-br from-orange-50 to-amber-50 border-2 border-orange-200 rounded-lg p-3 sm:p-4">
      <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
          <Target size={16} className="text-white sm:w-5 sm:h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs sm:text-sm text-gray-700">
            Ancora <strong className="text-orange-600 text-base sm:text-lg">€{remaining.toFixed(2)}</strong> per
          </p>
          <p className="font-heading font-bold text-sm sm:text-base text-gray-900 leading-tight">CONSEGNA GRATUITA + OMAGGIO 🎁</p>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="mb-2 sm:mb-3">
        <div className="h-2 sm:h-3 bg-gray-200 rounded-full overflow-hidden relative">
          <div 
            className="h-full bg-gradient-to-r from-orange-400 via-orange-500 to-green-500 transition-all duration-500 ease-out relative"
            style={{ width: `${progress}%` }}
          >
            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" 
                 style={{ 
                   backgroundSize: '200% 100%',
                   animation: 'shimmer 2s infinite'
                 }} 
            />
          </div>
        </div>
        <div className="flex justify-between items-center mt-1">
          <span className="text-xs text-gray-500">€{currentTotal.toFixed(2)}</span>
          <span className="text-xs font-bold text-orange-600">{Math.round(progress)}%</span>
          <span className="text-xs text-gray-500">€{threshold}</span>
        </div>
      </div>
      
      {/* Benefits Preview */}
      <div className="flex flex-wrap gap-1 sm:gap-2 mb-2">
        <span className="text-[10px] sm:text-xs bg-white border border-orange-200 text-gray-700 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded flex items-center gap-1">
          <Zap size={10} className="text-orange-500 sm:w-3 sm:h-3" />
          <span className="whitespace-nowrap">Consegna Gratis</span>
        </span>
        <span className="text-[10px] sm:text-xs bg-white border border-orange-200 text-gray-700 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded flex items-center gap-1">
          <Gift size={10} className="text-orange-500 sm:w-3 sm:h-3" />
          <span className="whitespace-nowrap">Focaccia Omaggio</span>
        </span>
        <span className="text-[10px] sm:text-xs bg-white border border-orange-200 text-gray-700 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded items-center gap-1 hidden sm:flex">
          <Target size={10} className="text-orange-500 sm:w-3 sm:h-3" />
          <span className="whitespace-nowrap">Priorità</span>
        </span>
      </div>
      
      {/* Motivational Text */}
      <p className="text-[10px] sm:text-xs text-center text-gray-600 font-medium">
        {getMotivationalText(remaining)}
      </p>
    </div>
  )
}

export default ThresholdProgressBar
