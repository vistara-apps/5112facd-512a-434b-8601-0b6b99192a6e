export default function Loading() {
  return (
    <div className="min-h-screen bg-background px-4 py-6">
      <div className="animate-pulse space-y-6">
        {/* Header skeleton */}
        <div className="h-8 bg-surface rounded w-1/2"></div>
        
        {/* Search bar skeleton */}
        <div className="h-12 bg-surface rounded-lg"></div>
        
        {/* Filter chips skeleton */}
        <div className="flex gap-2">
          <div className="h-8 bg-surface rounded-full w-20"></div>
          <div className="h-8 bg-surface rounded-full w-24"></div>
          <div className="h-8 bg-surface rounded-full w-16"></div>
        </div>
        
        {/* Match cards skeleton */}
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="match-card space-y-4">
              <div className="flex justify-between items-center">
                <div className="h-6 bg-gray-700 rounded w-32"></div>
                <div className="h-6 bg-success rounded-full w-20"></div>
              </div>
              <div className="h-4 bg-gray-700 rounded w-full"></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="h-16 bg-gray-700 rounded"></div>
                <div className="h-16 bg-gray-700 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
