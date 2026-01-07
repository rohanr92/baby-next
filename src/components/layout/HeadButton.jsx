'use client';
import { IoCartSharp } from "react-icons/io5";
import { signIn, useSession } from "next-auth/react";
import { signOut } from "next-auth/react"

import Link from "next/link";
import { useRouter } from "next/navigation";

const HeadButton = () => {
    const router = useRouter();
    const handleCart = () => {
        router.push('/cart')
    }

    const {data: session, status} = useSession();
    
    console.log(session);

    return (
        <div className="flex items-center gap-4">

            {
                status == 'authenticated' ? <>

                <IoCartSharp onClick={handleCart} className="text-4xl cursor-pointer" />
            <button onClick={() => signOut()} className="cursor-pointer btn border-2 border-primary hover:bg-primary hover:text-white">Sign Out</button>
                
                </> : 
                
                
                <>
                <IoCartSharp onClick={handleCart} className="text-4xl cursor-pointer" />
            <button onClick={() => signIn()} className="cursor-pointer btn border-2 border-primary hover:bg-primary hover:text-white">Sign In</button>
            </>
            }
            
        </div>
    );
};

export default HeadButton;