import Image from 'next/image';
import React from 'react';
import HomeButton from './HomeButton';

const Banner = () => {
    return (
        <div className='flex items-center justify-between flex-wrap py-10'>
            <div className='flex-1'>
                <h1 className="text-4xl font-bold my-8">Welcome to the Banner Component</h1>
                <p className="">
                   Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s
                </p>
                <HomeButton></HomeButton>
            </div>


            <div className='flex-1'>

                <Image src="/hero.png" alt="Banner Image" width={700} height={300}></Image>

            </div>

        </div>
    );
};

export default Banner;