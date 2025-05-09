import React from 'react';
import { BsCreditCard2FrontFill, BsFire } from 'react-icons/bs';
import { FaWifi } from 'react-icons/fa';
import { HiAcademicCap } from 'react-icons/hi';
import { IoWater } from 'react-icons/io5';
import { TbBulbFilled } from 'react-icons/tb';
import { Link } from 'react-router';

const Services = () => {
    return (
        <div className='max-w-[91.66%] mx-auto'>
            <h1 className='text-3xl md:text-4xl lg:text-5xl heading-font mt-15 mb-10 font-bold text-center'>Our Services</h1>
            <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3'>
                <Link to='/bills'>
                    <div className='flex flex-col items-center gap-1 lg:gap-3 bg-accent rounded-xl py-3 hover:bg-warning hover:shadow-2xl cursor-pointer'>
                        <TbBulbFilled className='w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10' />
                        <h1 className='sm:text-xl md:text-2xl lg:text-3xl font-medium'>Electricity</h1>
                    </div>
                </Link>
                <Link to='/bills'>
                    <div className='flex flex-col items-center gap-1 lg:gap-3 bg-accent rounded-xl py-3 hover:bg-warning hover:shadow-2xl cursor-pointer'>
                        <BsFire className='w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10' />
                        <h1 className='sm:text-xl md:text-2xl lg:text-3xl font-medium'>Gas</h1>
                    </div>
                </Link>
                <Link to='/bills'>
                    <div className='flex flex-col items-center gap-1 lg:gap-3 bg-accent rounded-xl py-3 hover:bg-warning hover:shadow-2xl cursor-pointer'>
                        <FaWifi className='w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10' />
                        <h1 className='sm:text-xl md:text-2xl lg:text-3xl font-medium'>Internet</h1>
                    </div>
                </Link>
                <Link to='/bills'>
                    <div className='flex flex-col items-center gap-1 lg:gap-3 bg-accent rounded-xl py-3 hover:bg-warning hover:shadow-2xl cursor-pointer'>
                        <IoWater className='w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10' />
                        <h1 className='sm:text-xl md:text-2xl lg:text-3xl font-medium'>Water</h1>
                    </div>
                </Link>
                <Link to='/bills'>

                    <div className='flex flex-col items-center gap-1 lg:gap-3 bg-accent rounded-xl py-3 hover:bg-warning hover:shadow-2xl cursor-pointer'>
                        <BsCreditCard2FrontFill className='w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10' />
                        <h1 className='sm:text-xl md:text-2xl lg:text-3xl font-medium'>Credit Card</h1>
                    </div>
                </Link>
                <Link to='/bills'>
                    <div className='flex flex-col items-center gap-1 lg:gap-3 bg-accent rounded-xl py-3 hover:bg-warning hover:shadow-2xl cursor-pointer'>
                        <HiAcademicCap className='w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10' />
                        <h1 className='sm:text-xl md:text-2xl lg:text-3xl font-medium'>Academic</h1>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default Services;