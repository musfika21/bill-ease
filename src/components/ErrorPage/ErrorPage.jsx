import React from 'react';
import { Link } from 'react-router';

const ErrorPage = () => {
    return (
        <div className='pt-[100px] md:pt-[200px] min-h-[calc(100vh-306px)] heading-font mb-10'>
            <div className='flex flex-col justify-center items-center'>
                <h1 className='text-7xl lg:text-9xl font-bold text-primary'>404</h1>
                <p className='text-3xl lg:text-5xl mt-10 text-red-500'>Page not found</p>
                <Link to='/'><button className='btn btn-info text-white mt-3 lg:mt-6'>Go Home</button></Link>
            </div>
        </div>
    );
};

export default ErrorPage;