"use client";

import { addToCartServer } from "@/app/actions/cartActions";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
// import { addToCartServer } from "@/actions/cartActions"; // server action

export default function AddToCartButton({ product }) {
  const { data: session, status } = useSession();
  const router = useRouter();

  const handleClick = async () => {
    if (status === "unauthenticated") {
      router.push(`/signin?callbackUrl=/products/${product.productId}`);
      return;
    }

    try {
      // ✅ Call server action directly
      const result = await addToCartServer(product, session.user.email);
      console.log("Cart Result:", result);
      alert(result.message || "Added to cart");
      router.push('/cart')
    } catch (err) {
      console.error(err);
      alert("Failed to add to cart");
    }
  };

  return (
    <button
      onClick={handleClick}
      className="bg-[#f26624] hover:bg-[#d9541d] text-white px-8 py-3 rounded-xl font-medium transition"
    >
      Add to Cart
    </button>
  );
}
