import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getCart } from "@/lib/cart";
import CartItems from "@/components/CartItems";
// import CartItems from "@/components/CartItems";

const CartPage = async () => {
  const session = await getServerSession(authOptions);

  if (!session) {
    return (
      <p className="text-center mt-12 text-gray-600">
        Please login to view your cart.
      </p>
    );
  }

  const userEmail = session.user.email;
  const cartData = await getCart(userEmail);
  const cartItems = cartData.data || [];

  return <CartItems initialCart={cartItems} userEmail={userEmail} />;
};

export default CartPage;
