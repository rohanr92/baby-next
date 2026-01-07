import clientPromise from "@/lib/dbConnect";
import { NextResponse } from "next/server";


export async function GET(){
  try {
      const client = await clientPromise;
    const db = client.db("toysColl");

    const products = await db.collection("products").find({}).toArray();
    return NextResponse.json(products);
    } catch (error) {

       return NextResponse.json(
      { message: "Failed to fetch products" },
      { status: 500 }
    );
  }

}