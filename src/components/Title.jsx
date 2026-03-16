import React from 'react';

const Title = ({children}) => {
    return (
        <div className='bg-linear-60 from-sky-200 to-sky-300 p-3 rounded text-black'>
            <h2 className='text-4xl font-bold text-center'>{children}</h2>
        </div>
    );
};

export default Title;