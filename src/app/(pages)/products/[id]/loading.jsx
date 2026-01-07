const loading = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-pulse">
      {/* Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Image Skeleton */}
        <div className="h-[420px] w-full rounded-3xl bg-gray-200" />

        {/* Info Skeleton */}
        <div className="space-y-6">
          <div className="h-8 w-3/4 bg-gray-200 rounded" />
          <div className="h-5 w-1/2 bg-gray-200 rounded" />

          <div className="flex gap-4">
            <div className="h-4 w-20 bg-gray-200 rounded" />
            <div className="h-4 w-24 bg-gray-200 rounded" />
            <div className="h-4 w-20 bg-gray-200 rounded" />
          </div>

          <div className="flex gap-4 mt-6">
            <div className="h-8 w-28 bg-gray-200 rounded" />
            <div className="h-6 w-20 bg-gray-200 rounded" />
          </div>

          <div className="flex gap-4 mt-8">
            <div className="h-12 w-40 bg-gray-200 rounded-xl" />
            <div className="h-12 w-40 bg-gray-200 rounded-xl" />
          </div>
        </div>
      </div>

      {/* Description Skeleton */}
      <div className="mt-16 space-y-4">
        <div className="h-6 w-56 bg-gray-200 rounded" />
        <div className="h-4 w-full bg-gray-200 rounded" />
        <div className="h-4 w-full bg-gray-200 rounded" />
        <div className="h-4 w-3/4 bg-gray-200 rounded" />
      </div>

      {/* Info Skeleton */}
      <div className="mt-12 space-y-4">
        <div className="h-6 w-48 bg-gray-200 rounded" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="h-12 bg-gray-200 rounded-xl"
            />
          ))}
        </div>
      </div>

      {/* Q&A Skeleton */}
      <div className="mt-16 space-y-4">
        <div className="h-6 w-64 bg-gray-200 rounded" />
        {[...Array(2)].map((_, i) => (
          <div
            key={i}
            className="h-20 bg-gray-200 rounded-xl"
          />
        ))}
      </div>
    </div>
  );
};

export default loading;
