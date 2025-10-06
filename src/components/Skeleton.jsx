const Skeleton = ({ 
  width = '100%', 
  height = '20px',
  className = '' 
}) => {
  return (
    <div 
      className={`animate-shimmer rounded ${className}`}
      style={{ width, height }}
    />
  )
}

export const SkeletonCard = () => {
  return (
    <div className="bg-white border border-gray-200 rounded-md p-6">
      <Skeleton height="200px" className="mb-4" />
      <Skeleton width="70%" height="24px" className="mb-2" />
      <Skeleton width="100%" height="16px" className="mb-2" />
      <Skeleton width="90%" height="16px" className="mb-4" />
      <Skeleton width="40%" height="32px" />
    </div>
  )
}

export default Skeleton
