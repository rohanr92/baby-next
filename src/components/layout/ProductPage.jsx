import Image from "next/image";
import Link from "next/link";

const ProductPage = ({ product }) => {
  const {
    _id,
    title,
    bangla,
    image,
    price,
    discount,
    ratings,
    reviews,
  } = product;

  const discountedPrice = discount
    ? Math.round(price - (price * discount) / 100)
    : price;

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-4 flex flex-col">
      
      {/* Product Image */}
      <div className="relative w-full h-56 rounded-xl overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />

        {discount > 0 && (
          <span className="absolute top-3 left-3 bg-[#f26624] text-white text-sm font-semibold px-3 py-1 rounded-full">
            {discount}% OFF
          </span>
        )}
      </div>

      {/* Product Info */}
      <div className="flex-1 mt-4">
        <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
          {title}
        </h3>

        <p className="text-sm text-gray-500 mt-1">{bangla}</p>

        {/* Ratings */}
        <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
          <span className="text-[#f26624] font-semibold">
            ★ {ratings}
          </span>
          <span>({reviews} reviews)</span>
        </div>

        {/* Price */}
        <div className="mt-3 flex items-center gap-2">
          <span className="text-xl font-bold text-[#f26624]">
            ৳{discountedPrice}
          </span>

          {discount > 0 && (
            <span className="text-sm line-through text-gray-400">
              ৳{price}
            </span>
          )}
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-4 flex gap-3">
        <button
          className="flex-1 bg-[#f26624] hover:bg-[#e85c1f] text-white font-medium py-2 rounded-xl transition"
        >
          Add to Cart
        </button>

        <Link
          href={`/products/${_id}`}
          className="flex-1 text-center border border-[#f26624] text-[#f26624] hover:bg-[#f26624] hover:text-white font-medium py-2 rounded-xl transition"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProductPage;
