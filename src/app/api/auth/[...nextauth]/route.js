import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
// import clientPromise from "@/lib/mongodb"; // your mongo connection
import bcrypt from "bcryptjs";
import clientPromise from "@/lib/dbConnect";
import GoogleProvider from "next-auth/providers/google";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      

      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const client = await clientPromise;
        const db = client.db();

        const user = await db
          .collection("usersnewcoll")
          .findOne({ email: credentials.email });

        if (!user) {
          return null;
        }

        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!isPasswordValid) {
          return null;
        }

        // ✅ MUST return a plain object
        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),


    GoogleProvider({
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET
  })
  ],

  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      // console.log('Details', {user, account, profile, email, credentials});

      try {
    const client = await clientPromise;
    const db = client.db();

    const existingUser = await db
      .collection("usersnewcoll")
      .findOne({ email: user.email });

    // ✅ Allow existing users
    if (existingUser) {
      return true;
    }

    // ✅ Create new Google user
    const newUser = {
      name: user.name,
      email: user.email,
      image: user.image,
      provider: "google",
      providerId: account.providerAccountId,
      role: "user",
      createdAt: new Date(),
    };

    await db.collection("usersnewcoll").insertOne(newUser);

    return newUser;
  } catch (error) {
    console.error("Google sign-in error:", error);
    return false;
  }

   
    },

    async redirect({ url, baseUrl }) {
      return baseUrl;
    },

    async session({ session, token, user }) {
    // console.log("SESSION CALLBACK 🔥");
    // console.log("session:", session);
    // console.log("token:", token);
    // console.log("user:", user);
    if(token){
      session.role = token.role;
      session.user.id = token.sub;
    }



      
      return session;
    },

    async jwt({ token, user }) {
  // First login
  if (user) {
    token.id = user.id;
    token.email = user.email;

    // Credentials login already has role
    if (user.role) {
      token.role = user.role;
    } else {
      // Google login: fetch role from DB if not provided
      try {
        const client = await clientPromise;
        const db = client.db();
        const dbUser = await db.collection("usersnewcoll").findOne({ email: user.email });
        token.role = dbUser?.role || "user";
      } catch (err) {
        console.error("Error fetching user role:", err);
        token.role = "user"; // fallback
      }
    }
  }

  // Subsequent requests: token already has role
  return token;
}
,
  },

  pages: {
    signIn: "/signin",
  },

  session: {
    strategy: "jwt",
  },

  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
