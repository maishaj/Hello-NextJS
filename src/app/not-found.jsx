import Link from 'next/link';
import React from 'react';

const NotFound= () => {
    return (
        <div className='min-h-screen flex flex-col justify-center items-center gap-5'>
            <h2>404 | Your Page Not Found</h2>
            <Link href={"/"} className='underline'>Go to Home</Link>
        </div>
    );
};

export default NotFound;