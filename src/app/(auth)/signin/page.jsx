'use client';

import Image from "next/image";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const SignInPage = () => {
  const router = useRouter();
  const [error, setError] = useState("");

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError("");

    const email = e.target.email.value;
    const password = e.target.password.value;

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      setError("Invalid email or password");
    } else {
      router.push("/"); // or /dashboard
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      
      {/* Left Brand Section */}
      <div className="hidden lg:flex flex-col justify-center items-center bg-[#f26624] text-white px-12">
        <Image
          src="/logo.png"
          alt="Hero Kidz"
          width={120}
          height={80}
          className="mb-6"
        />
        <h1 className="text-4xl font-bold mb-4">
          Welcome Back 👋
        </h1>
        <p className="text-lg text-orange-100 text-center max-w-md">
          Sign in to explore amazing educational toys and joyful learning
          experiences for your kids.
        </p>
      </div>

      {/* Right Form Section */}
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Sign In
          </h2>
          <p className="text-gray-500 mb-8">
            Enter your details to continue
          </p>

          {/* Error */}
          {error && (
            <p className="mb-4 text-red-500 text-sm">{error}</p>
          )}

          {/* Form */}
          <form className="space-y-5" onSubmit={handleSignIn}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email address
              </label>
              <input
                type="email"
                name="email"
                required
                placeholder="you@example.com"
                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f26624]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                name="password"
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f26624]"
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-[#f26624] hover:bg-[#e85c1f] text-white py-3 rounded-xl font-semibold transition"
            >
              Sign In
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-8">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="px-4 text-gray-400 text-sm">
              OR
            </span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Social Login */}
         <button
  onClick={() => signIn("google")}
  className="w-full border border-gray-300 hover:border-[#f26624] hover:text-[#f26624] py-3 rounded-xl font-medium transition"
>
  Continue with Google
</button>

          {/* Footer Links */}
          <p className="text-center text-sm text-gray-500 mt-6">
            Don’t have an account?{" "}
            <Link
              href="/signup"
              className="text-[#f26624] font-medium hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
