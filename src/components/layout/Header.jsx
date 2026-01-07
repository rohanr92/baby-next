import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import HeadButton from './HeadButton';
import ActiveLink from './ActiveLink';

const Header = () => {

  
  const headerMenu = (
  <>
       <ActiveLink href="/">Home</ActiveLink>
    <ActiveLink href="/products">All Toys</ActiveLink>
    <ActiveLink href="/about-us">About Us</ActiveLink>
    <ActiveLink href="/add-toy">Add A Toy</ActiveLink>
    <ActiveLink href="/blogs">Blogs</ActiveLink>
  </>
);



    return (
        <div className=' bg-base-100  shadow-sm'>
            <div className="navbar container mx-auto">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                          {headerMenu}
                        </ul>
                    </div>
                    <div className='flex items-center gap-2 justify-center'>
                       <Link href="/"><Image src="/logo.png" alt="Logo" width={80} height={50}></Image></Link>
                         <h2 className='text-3xl font-bold'>Hero <span className='text-primary'>Kidz</span> </h2>
                    </div>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {headerMenu}
                    </ul>
                </div>
                <div className="navbar-end">
                    <HeadButton></HeadButton>   
                </div>
            </div>
        </div>
    );
};

export default Header;