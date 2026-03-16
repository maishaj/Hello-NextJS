"use client"
import { useRouter } from 'next/navigation';
import React from 'react';

const Banner = () => {

    const router=useRouter();

    const handleBtn=()=>{
        //alert("Button clicked");
        const password=prompt('Enter your password');
        if(password==="1234"){
            router.push('/dashboard');
        }
    }

    return (
        <div className='text-center space-y-5 bg-linear-60 from-sky-50 to-sky-100 text-black p-10 rounded'>
            <h2 className='text-3xl font-bold'>🥝Welcome to Dev Story🥝</h2>
            <button onClick={handleBtn} className='px-4 py-2 bg-sky-500 text-white cursor-pointer hover:bg-sky-600 duration-200'>Share Story</button>
        </div>
    );
};

export default Banner;