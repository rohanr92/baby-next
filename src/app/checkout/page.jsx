import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { getCart } from "@/lib/cart";
import Image from "next/image";

const Checkout = async () => {
  const session = await getServerSession(authOptions);

  if (!session) {
    return (
      <p className="text-center mt-12 text-gray-600">
        Please login to view your checkout.
      </p>
    );
  }

  const userEmail = session.user.email;
  const cartData = await getCart(userEmail);
  const cartItems = cartData.data || [];

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-10 text-gray-900">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* LEFT — CUSTOMER INFO */}
        <div className="bg-white p-6 rounded-xl shadow-md space-y-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Billing & Shipping Information
          </h2>

          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name"
                className="input"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="input"
              />
            </div>

            <input
              type="email"
              defaultValue={session.user.email}
              disabled
              className="input bg-gray-100 cursor-not-allowed"
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="input"
            />

            <input
              type="text"
              placeholder="Street Address"
              className="input"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input type="text" placeholder="City" className="input" />
              <input type="text" placeholder="State" className="input" />
              <input type="text" placeholder="Zip Code" className="input" />
            </div>

            <textarea
              rows={3}
              placeholder="Order notes (optional)"
              className="input resize-none"
            />
          </form>
        </div>

        {/* RIGHT — ORDER SUMMARY */}
        <div className="bg-white p-6 rounded-xl shadow-md space-y-6 h-fit">
          <h2 className="text-xl font-semibold text-gray-900">
            Order Summary
          </h2>

          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.productId}
                className="flex items-center gap-4 border-b pb-4"
              >
                <div className="relative w-16 h-16">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>

                <div className="flex-1">
                  <p className="font-medium text-gray-900">
                    {item.title}
                  </p>
                  <p className="text-sm text-gray-500">
                    Qty: {item.quantity}
                  </p>
                </div>

                <p className="font-semibold">
                  ৳{item.price * item.quantity}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-2 border-t pt-4">
            <div className="flex justify-between text-gray-700">
              <span>Subtotal</span>
              <span>৳{subtotal}</span>
            </div>

            <div className="flex justify-between text-gray-700">
              <span>Shipping</span>
              <span>৳0</span>
            </div>

            <div className="flex justify-between font-bold text-lg text-gray-900">
              <span>Total</span>
              <span>৳{subtotal}</span>
            </div>
          </div>

          <button className="w-full bg-[#f26624] hover:bg-[#d9541d] text-white py-3 rounded-xl font-semibold transition">
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
