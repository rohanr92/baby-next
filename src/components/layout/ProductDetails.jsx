import Image from "next/image";

async function getProduct(id) {
  const res = await fetch(`/api/products/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch product");
  }

  return res.json();
}

const ProductDetails = async ({ params }) => {
  const { id } = params;
  const product = await getProduct(id);

  const discountedPrice = product.discount
    ? Math.round(product.price - (product.price * product.discount) / 100)
    : product.price;

  return (
    <div className="container mx-auto px-4 py-10">
      {/* Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Image Section */}
        <div className="relative w-full h-[420px] rounded-3xl overflow-hidden shadow-lg">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-cover"
            priority
          />

          {product.discount > 0 && (
            <span className="absolute top-4 left-4 bg-[#f26624] text-white px-4 py-1 rounded-full text-sm font-semibold">
              {product.discount}% OFF
            </span>
          )}
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {product.title}
          </h1>

          <p className="text-gray-500 mt-2">
            {product.bangla}
          </p>

          {/* Ratings */}
          <div className="flex items-center gap-3 mt-4">
            <span className="text-[#f26624] text-lg font-semibold">
              ★ {product.ratings}
            </span>
            <span className="text-sm text-gray-500">
              ({product.reviews} reviews)
            </span>
            <span className="text-sm text-gray-400">
              | {product.sold} sold
            </span>
          </div>

          {/* Price */}
          <div className="mt-6 flex items-center gap-4">
            <span className="text-3xl font-bold text-[#f26624]">
              ৳{discountedPrice}
            </span>

            {product.discount > 0 && (
              <span className="text-lg line-through text-gray-400">
                ৳{product.price}
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="mt-8 flex gap-4">
            <button className="bg-[#f26624] hover:bg-[#e85c1f] text-white px-8 py-3 rounded-xl font-medium transition shadow-md">
              Add to Cart
            </button>

            <button className="border border-[#f26624] text-[#f26624] hover:bg-[#f26624] hover:text-white px-8 py-3 rounded-xl font-medium transition">
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mt-14">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Product Description
        </h2>
        <p className="text-gray-700 leading-relaxed">
          {product.description}
        </p>
      </div>

      {/* Info Highlights */}
      {product.info?.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Why Choose This Product?
          </h2>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.info.map((item, index) => (
              <li
                key={index}
                className="flex items-start gap-3 bg-orange-50 p-4 rounded-xl"
              >
                <span className="text-[#f26624] font-bold">✔</span>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Q&A Section */}
      {product.qna?.length > 0 && (
        <div className="mt-14">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Questions & Answers
          </h2>

          <div className="space-y-5">
            {product.qna.map((qa, index) => (
              <div
                key={index}
                className="border rounded-2xl p-5 hover:shadow transition"
              >
                <p className="font-semibold text-gray-900">
                  Q: {qa.question}
                </p>
                <p className="text-gray-700 mt-2">
                  A: {qa.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
