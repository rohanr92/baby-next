"use client"
import React from 'react';
import { signIn } from "next-auth/react";

const SignUpButton = () => {
    return (
           <button
              onClick={() => signIn("google")}
              className="w-full border border-gray-300 hover:border-[#f26624] hover:text-[#f26624] py-3 rounded-xl font-medium transition"
            >
              Continue with Google
            </button>
    );
};

export default SignUpButton;