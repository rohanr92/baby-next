const ProductSkeleton = () => {
  return (
    <div className=" ">
  <div className="bg-white rounded-2xl shadow-md p-4 animate-pulse flex flex-col">
      
      {/* Image Skeleton */}
      <div className="w-full h-56 bg-gray-200 rounded-xl"></div>

      {/* Text Skeleton */}
      <div className="mt-4 space-y-3 flex-1">
        <div className="h-5 bg-gray-200 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>

        <div className="flex items-center gap-3 mt-2">
          <div className="h-4 bg-gray-200 rounded w-16"></div>
          <div className="h-4 bg-gray-200 rounded w-20"></div>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <div className="h-6 bg-gray-200 rounded w-24"></div>
          <div className="h-4 bg-gray-200 rounded w-16"></div>
        </div>
      </div>

      {/* Button Skeleton */}
      <div className="mt-4 flex gap-3">
        <div className="h-10 bg-gray-200 rounded-xl flex-1"></div>
        <div className="h-10 bg-gray-200 rounded-xl flex-1"></div>
      </div>
    </div>
    </div>
  
  );
};

export default ProductSkeleton;
