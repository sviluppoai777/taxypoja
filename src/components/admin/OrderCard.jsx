import { useState } from 'react'
import { Phone, Mail, Eye, ChevronDown, ChevronUp } from 'lucide-react'
import StatusBadge from './StatusBadge'
import Button from '../Button'

const OrderCard = ({ order, onStatusChange, onViewDetails }) => {
  const [expanded, setExpanded] = useState(false)
  
  const statusOptions = [
    { value: 'pending', label: 'Ricevuto' },
    { value: 'preparing', label: 'In Preparazione' },
    { value: 'ready', label: 'Pronto' },
    { value: 'completed', label: 'Ritirato' },
  ]
  
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:border-primary-300 transition-colors">
      {/* Header - Always Visible */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-sm font-bold text-gray-900">
              #{order.orderNumber}
            </span>
            <StatusBadge status={order.status} />
          </div>
          
          <div className="font-bold text-gray-900 mb-1">
            {order.customerName}
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
            <Phone size={14} />
            <a 
              href={`tel:${order.customerPhone}`}
              className="hover:text-primary-600"
            >
              {order.customerPhone}
            </a>
          </div>
          
          <div className="text-sm text-gray-700">
            🛒 {order.items.map(item => `${item.productName} x${item.quantity}`).join(', ')}
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-2xl font-heading font-bold text-primary-600 mb-1">
            €{order.total.toFixed(2)}
          </div>
          <div className="text-xs text-gray-500">
            {order.paymentMethod === 'cash' ? '💵 Contanti' : '💳 Online'}
          </div>
        </div>
      </div>
      
      {/* Notes if present */}
      {order.customerNotes && (
        <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded text-sm">
          <strong className="text-yellow-800">📝 Note:</strong>{' '}
          <span className="text-yellow-900">{order.customerNotes}</span>
        </div>
      )}
      
      {/* Actions */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <select
          value={order.status}
          onChange={(e) => onStatusChange(order.id, e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
        >
          {statusOptions.map(opt => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        
        {order.status === 'preparing' && (
          <Button
            size="small"
            onClick={() => onStatusChange(order.id, 'ready')}
          >
            ✅ Segna Pronto
          </Button>
        )}
        
        {order.status === 'ready' && (
          <Button
            size="small"
            onClick={() => onStatusChange(order.id, 'completed')}
          >
            ✅ Segna Ritirato
          </Button>
        )}
        
        <button
          onClick={() => onViewDetails(order)}
          className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          title="Vedi dettagli"
        >
          <Eye size={18} />
        </button>
        
        <a
          href={`tel:${order.customerPhone}`}
          className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          title="Chiama"
        >
          <Phone size={18} />
        </a>
        
        <a
          href={`mailto:${order.customerEmail}`}
          className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          title="Email"
        >
          <Mail size={18} />
        </a>
      </div>
    </div>
  )
}

export default OrderCard
