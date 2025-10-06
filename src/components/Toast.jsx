import { X, CheckCircle, AlertCircle, Info } from 'lucide-react'
import { useEffect } from 'react'

const Toast = ({ 
  message, 
  type = 'success',
  onClose,
  duration = 3000 
}) => {
  useEffect(() => {
    if (duration) {
      const timer = setTimeout(onClose, duration)
      return () => clearTimeout(timer)
    }
  }, [duration, onClose])
  
  const types = {
    success: {
      icon: CheckCircle,
      className: 'bg-green-50 text-green-800 border-green-200',
      iconColor: 'text-green-500',
    },
    error: {
      icon: AlertCircle,
      className: 'bg-red-50 text-red-800 border-red-200',
      iconColor: 'text-red-500',
    },
    info: {
      icon: Info,
      className: 'bg-blue-50 text-blue-800 border-blue-200',
      iconColor: 'text-blue-500',
    },
  }
  
  const config = types[type]
  const Icon = config.icon
  
  return (
    <div className={`
      fixed top-4 right-4 z-50
      flex items-center gap-3
      px-4 py-3 rounded-lg border shadow-lg
      min-w-[300px] max-w-md
      animate-in slide-in-from-top duration-300
      ${config.className}
    `}>
      <Icon size={20} className={config.iconColor} />
      <p className="flex-1 text-sm font-medium">{message}</p>
      <button
        onClick={onClose}
        className="p-1 hover:bg-black/5 rounded transition-colors"
      >
        <X size={16} />
      </button>
    </div>
  )
}

export default Toast
