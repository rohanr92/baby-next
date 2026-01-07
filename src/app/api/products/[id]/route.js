import clientPromise from "@/lib/dbConnect";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";

export async function GET(req, context) {
  const params = await context.params; // <-- unwrap the promise
  const id = params.id;

  console.log(params.id);

//   console.log("Requested product ID:", data);

  try {
    const client = await clientPromise;
    const db = client.db("toysColl");
    const collection = db.collection("products"); 

    let query;

    
    if (ObjectId.isValid(id)) {
      query = { _id: new ObjectId(id) };
    } else {
      query = { _id: id }; // fallback to string
    }

    const product = await collection.findOne(query);

    if (!product) {
      console.log("Product not found in DB");
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { message: "Failed to fetch product" },
      { status: 500 }
    );
  }
}