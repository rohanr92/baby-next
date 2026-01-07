// import clientPromise from "./dbConnect";
import bcrypt from 'bcryptjs'; 
import clientPromise from './dbConnect';

export async function createUser({ name, email, password, role }) {

const client = await clientPromise;
  const db = client.db();


  const existingUser = await db.collection("usersnewcoll").findOne({email});

  if(existingUser){
    throw new Error("User already exists");
  }

    const hashedPassword = await bcrypt.hash(password, 12);

    const result = await db.collection("usersnewcoll").insertOne({
    name,
    email,
    password: hashedPassword,
    createdAt: new Date(),
    role,
    })


     return {
    id: result.insertedId.toString(),
    email,
    role
  };


}