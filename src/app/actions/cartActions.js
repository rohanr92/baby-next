"use server";
import { createCart, deleteCartItem, getCart, updateCartQuantity } from "@/lib/cart";

 
// import { createCart } from "@/lib/cart";

export async function addToCartServer(product, userEmail) {

  // First, add/update cart
  await createCart(product, userEmail);

  // Then, fetch the updated cart
  const cart = await getCart(userEmail);

  return cart; // return the updated cart
}


export async function increaseQuantity(productId, userEmail) {
  return updateCartQuantity(productId, userEmail, 1, "increase"); // You can adjust your lib function to handle increase/decrease
}

export async function decreaseQuantity(productId, userEmail) {
  return updateCartQuantity(productId, userEmail, 1, "decrease"); // FIXED here
}

export async function removeItem(productId, userEmail) {
  return deleteCartItem(productId, userEmail);
}