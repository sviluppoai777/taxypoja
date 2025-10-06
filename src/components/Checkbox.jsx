import { Check } from 'lucide-react'

const Checkbox = ({ 
  label, 
  checked, 
  onChange,
  required = false,
  className = '' 
}) => {
  return (
    <label className={`flex items-start gap-3 cursor-pointer ${className}`}>
      <div className="relative flex-shrink-0 mt-0.5">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="sr-only"
        />
        <div className={`
          w-5 h-5 border-2 rounded
          transition-all duration-200
          flex items-center justify-center
          ${checked 
            ? 'bg-primary-500 border-primary-500' 
            : 'bg-white border-gray-300'
          }
        `}>
          {checked && <Check size={14} className="text-white" strokeWidth={3} />}
        </div>
      </div>
      <span className="text-sm text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </span>
    </label>
  )
}

export default Checkbox
