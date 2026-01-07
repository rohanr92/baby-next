import clientPromise from "./dbConnect";

// Add or increase item in cart
export async function createCart(product, userEmail) {
  const client = await clientPromise;
  const db = client.db();

  const query = { email: userEmail, productId: product.productId };

  const existingCart = await db.collection("cartColl").findOne(query);

  if (existingCart) {
    await db.collection("cartColl").updateOne(query, { $inc: { quantity: 1 } });
  } else {
    await db.collection("cartColl").insertOne({
      ...product,
      email: userEmail,
      quantity: 1,
      createdAt: new Date(),
    });
  }

  return { message: "Added to cart" };
}

// Get all cart items for a user
export async function getCart(userEmail) {
  try {
    const client = await clientPromise;
    const db = client.db();

    const cartItems = await db
      .collection("cartColl")
      .find({ email: userEmail })
      .toArray();

    return {
      success: true,
      data: cartItems,
      message: "Cart fetched successfully",
    };
  } catch (error) {
    console.error("Error fetching cart:", error);
    return {
      success: false,
      data: [],
      message: "Failed to fetch cart",
    };
  }
}

/**
 * Update cart quantity
 * @param {string} productId
 * @param {string} userEmail
 * @param {number} amount - how much to increment/decrement
 * @param {"increase" | "decrease"} action
 */
export async function updateCartQuantity(productId, userEmail, amount = 1, action = "increase") {
  const client = await clientPromise;
  const db = client.db();

  const existingCart = await db.collection("cartColl").findOne({ email: userEmail, productId });

  if (!existingCart) return { message: "Item not found" };

  let newQty = action === "increase" ? existingCart.quantity + amount : existingCart.quantity - amount;

  if (newQty <= 0) {
    await db.collection("cartColl").deleteOne({ email: userEmail, productId });
    return { message: "Item removed from cart" };
  }

  await db.collection("cartColl").updateOne(
    { email: userEmail, productId },
    { $set: { quantity: newQty } }
  );

  return { message: "Quantity updated" };
}

// Delete a cart item directly
export async function deleteCartItem(productId, userEmail) {
  const client = await clientPromise;
  const db = client.db();

  await db.collection("cartColl").deleteOne({ email: userEmail, productId });

  return { message: "Item deleted from cart" };
}
