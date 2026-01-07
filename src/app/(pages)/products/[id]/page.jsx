import AddToCartButton from '@/components/AddToCartButton';
import ProductPage from '@/components/layout/ProductDetails';
import NotFound from '@/components/NotFound';

import Image from 'next/image';
import React from 'react';

const getProducts = async (id) => {
    // const {id} = await params;
    // console.log(id);

   const res = await fetch(`http://localhost:3000/api/products/${id}`)
   const data = await res.json();
   return data;
}

const ProductDetails = async ({params}) => {

    const {id} = await params;

    const products = await getProducts(id);



    //  console.log(products);
     

       const finalPrice = products.discount
    ? Math.round(products.price - (products.price * products.discount) / 100)
    : products.price;

   if(products?.message === "Product not found" || !products || !products._id){
      return <NotFound></NotFound>
    }
    // console.log(products);
    
     
    return (
         <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Image */}
        <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-lg">
          <Image
            src={products.image}
            alt={products.title}
            fill
            className="object-cover"
            priority
          />

          {products.discount > 0 && (
            <span className="absolute top-4 left-4 bg-[#f26624] text-white px-4 py-1 rounded-full text-sm font-semibold">
              {products.discount}% OFF
            </span>
          )}
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {products.title}
          </h1>

          <p className="text-gray-500 mt-2">
            {products.bangla}
          </p>

          <div className="flex items-center gap-4 mt-4 text-sm">
            <span className="text-[#f26624] font-semibold">
              ⭐ {products.ratings}
            </span>
            <span className="text-gray-500">
              {products.reviews} reviews
            </span>
            <span className="text-gray-400">
              | {products.sold} sold
            </span>
          </div>

          {/* Price */}
          <div className="mt-6 flex items-center gap-4">
            <span className="text-3xl font-bold text-[#f26624]">
              ৳{finalPrice}
            </span>

            {products.discount > 0 && (
              <span className="line-through text-gray-400 text-lg">
                ৳{products.price}
              </span>
            )}
          </div>

          {/* Buttons */}
          <div className="mt-8 flex gap-4">
           <AddToCartButton  product={{
    productId: products._id,
    title: products.title,
    price: finalPrice,
    image: products.image,
  }}></AddToCartButton>

            <button className="border border-[#f26624] text-[#f26624] hover:bg-[#f26624] hover:text-white px-8 py-3 rounded-xl font-medium transition">
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Product Description
        </h2>
        <p className="text-gray-700 leading-relaxed">
          {products.description}
        </p>
      </div>

      {/* Info Section */}
      {products.info?.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Why You’ll Love It
          </h2>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {products.info.map((item, index) => (
              <li
                key={index}
                className="bg-orange-50 border border-orange-100 px-4 py-3 rounded-xl text-gray-700"
              >
                ✅ {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Q&A */}
      {products.qna?.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Questions & Answers
          </h2>

          <div className="space-y-4">
            {products.qna.map((qa, index) => (
              <div
                key={index}
                className="border rounded-xl p-4 hover:shadow transition"
              >
                <h3 className="font-semibold text-gray-900">
                  {qa.question}
                </h3>
                <p className="text-gray-600 mt-2">
                  {qa.answer}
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