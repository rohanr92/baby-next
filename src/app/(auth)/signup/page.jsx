'use server';

import SignUpButton from "@/components/SignUpButton";
import { createUser } from "@/lib/createUser";
// import SignUpForm from "@/components/SignUpForm";
import Image from "next/image";
import Link from "next/link";


const SignUpPage = async () => {


   const register = async (formData) => {

    'use server';
    // formData.preventDefault();


        const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');
    const role = 'user'
    const userPayload = { name, email, password, role };

    console.log({ name, email, password, role });
     await createUser(userPayload);

   

        // const userPayload = { name, email, password };

        // createUser(userPayload);

    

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
          Create Your Account ✨
        </h1>
        <p className="text-lg text-orange-100 text-center max-w-md">
          Join Hero Kidz to discover fun, learning, and joyful experiences for children.
        </p>
      </div>

      {/* Right Form Section */}
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Sign Up
          </h2>
          <p className="text-gray-500 mb-8">
            Fill in your details to get started
          </p>

          {/* Form */}

          <form action={register} className="space-y-5">
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="Your name"
                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f26624]"
              />
            </div>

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
              Create Account
            </button>
            </form>


                     <div className="flex items-center my-8">
                        <div className="flex-1 h-px bg-gray-200" />
                        <span className="px-4 text-gray-400 text-sm">
                          OR
                        </span>
                        <div className="flex-1 h-px bg-gray-200" />
                      </div>
            
                      {/* Social Login */}
                  <SignUpButton></SignUpButton>
         
          {/* Footer */}
          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <Link
              href="/signin"
              className="text-[#f26624] font-medium hover:underline"
            >
              Sign In
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
