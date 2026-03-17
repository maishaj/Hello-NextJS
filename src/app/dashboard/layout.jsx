import Link from 'next/link';
import React from 'react';

const DasboardLayout = ({children}) => {
    return (
        <div className='grid grid-cols-12 gap-5 min-h-screen'>
            <div className='col-span-3 border-r-2'>
                <Link href={"/"} className='text-3xl font-semibold'>🥝 Dev-Story</Link>
                <h2 className='mb-3 mt-8 font-bold text-2xl'>Navigation</h2>
                <div className='text-xl font-medium flex flex-col gap-2'>
                    <Link className='bg-gray-400 w-full py-2 px-4 rounded' href={"/dashboard/add-story"}>Add Story</Link>
                    <Link className='bg-gray-400 w-full py-2 px-4 rounded' href={"/dashboard/my-profile"}>My Profile</Link>
                    <Link className='bg-gray-400 w-full py-2 px-4 rounded' href={"/dashboard/settings"}>Settings</Link>
                </div>
            </div>
            <div className='col-span-9'>{children}</div>
        </div>
    );
};

export default DasboardLayout;