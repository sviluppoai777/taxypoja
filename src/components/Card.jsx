const Card = ({ 
  children, 
  hover = false,
  selected = false,
  onClick,
  className = '' 
}) => {
  const baseStyles = 'bg-white border border-gray-200 rounded-md p-6 transition-all duration-200'
  const hoverStyles = hover ? 'hover:shadow-md hover:-translate-y-1 cursor-pointer' : ''
  const selectedStyles = selected ? 'border-primary-500 border-2 ring-2 ring-primary-100' : ''
  
  return (
    <div
      onClick={onClick}
      className={`${baseStyles} ${hoverStyles} ${selectedStyles} ${className}`}
    >
      {children}
    </div>
  )
}

export default Card
