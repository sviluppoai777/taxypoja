const StatusBadge = ({ status }) => {
  const statusConfig = {
    pending: {
      label: 'Ricevuto',
      className: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    },
    preparing: {
      label: 'In Preparazione',
      className: 'bg-blue-100 text-blue-700 border-blue-200',
    },
    ready: {
      label: 'Pronto',
      className: 'bg-green-100 text-green-700 border-green-200',
    },
    completed: {
      label: 'Ritirato',
      className: 'bg-gray-100 text-gray-700 border-gray-200',
    },
    cancelled: {
      label: 'Annullato',
      className: 'bg-red-100 text-red-700 border-red-200',
    },
  }
  
  const config = statusConfig[status] || statusConfig.pending
  
  return (
    <span className={`
      inline-flex items-center px-3 py-1 rounded-full 
      text-xs font-semibold border
      ${config.className}
    `}>
      {config.label}
    </span>
  )
}

export default StatusBadge
