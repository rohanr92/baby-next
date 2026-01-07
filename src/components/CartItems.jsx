"use client";

import Image from "next/image";
import { useState } from "react";
import { increaseQuantity, decreaseQuantity, removeItem } from "@/app/actions/cartActions";
import { useRouter } from "next/navigation";

const CartItems = ({ initialCart, userEmail }) => {
  const [items, setItems] = useState(initialCart || []);
  const router = useRouter();

  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

  const handleIncrease = async (item) => {
    await increaseQuantity(item.productId, userEmail);
    setItems((prev) =>
      prev.map((i) =>
        i.productId === item.productId ? { ...i, quantity: i.quantity + 1 } : i
      )
    );
  };

  const handleDecrease = async (item) => {
    if (item.quantity <= 1) {
      await removeItem(item.productId, userEmail);
      setItems((prev) => prev.filter((i) => i.productId !== item.productId));
    } else {
      await decreaseQuantity(item.productId, userEmail);
      setItems((prev) =>
        prev.map((i) =>
          i.productId === item.productId ? { ...i, quantity: i.quantity - 1 } : i
        )
      );
    }
  };

  const handleDelete = async (item) => {
    await removeItem(item.productId, userEmail);
    setItems((prev) => prev.filter((i) => i.productId !== item.productId));
  };

  if (!items || items.length === 0) {
    return <p className="text-gray-500 text-center text-lg mt-12">Your cart is empty 😢</p>;
  }

  const handleCheckout = () => {
    router.push('/checkout')
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Cart Items */}
      <div className="lg:col-span-2 space-y-6">
        {items.map((item) => (
          <div
            key={item.productId}
            className="flex items-center gap-4 p-4 border rounded-xl shadow-sm hover:shadow-md transition"
          >
            <div className="relative w-24 h-24 flex-shrink-0">
              <Image src={item.image} alt={item.title} fill className="object-cover rounded-lg" />
            </div>
            <div className="flex-1 flex flex-col gap-2">
              <h2 className="font-semibold text-lg text-gray-900">{item.title}</h2>
              <p className="text-gray-500">৳{item.price}</p>

              <div className="flex items-center gap-2 mt-2">
                <button
                  onClick={() => handleDecrease(item)}
                  className="px-3 py-1 bg-gray-200 rounded-lg font-bold hover:bg-gray-300 transition"
                >
                  -
                </button>
                <span className="px-3 py-1 border rounded-lg">{item.quantity}</span>
                <button
                  onClick={() => handleIncrease(item)}
                  className="px-3 py-1 bg-gray-200 rounded-lg font-bold hover:bg-gray-300 transition"
                >
                  +
                </button>
                <button
                  onClick={() => handleDelete(item)}
                  className="ml-4 text-red-500 hover:text-red-700 font-semibold"
                >
                  Remove
                </button>
              </div>
            </div>
            <p className="font-semibold text-gray-900">৳{item.price * item.quantity}</p>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="bg-white p-6 rounded-xl shadow-md flex flex-col gap-6 h-fit">
        <h2 className="text-2xl font-semibold">Order Summary</h2>

        <div className="flex justify-between text-gray-700">
          <span>Subtotal</span>
          <span>৳{subtotal}</span>
        </div>

        <div className="flex justify-between text-gray-700">
          <span>Shipping</span>
          <span>৳0</span>
        </div>

        <div className="flex justify-between font-bold text-gray-900 text-lg">
          <span>Total</span>
          <span>৳{subtotal}</span>
        </div>

        <button onClick={handleCheckout} className="bg-[#f26624] hover:bg-[#d9541d] text-white py-3 rounded-xl font-semibold transition">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default CartItems;
