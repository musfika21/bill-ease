import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../components/Footer';
import { ToastContainer } from 'react-toastify';

const Layout = () => {
    return (
        <>
            <Navbar/>
            <div className='min-h-[calc(100vh-306px)]'>
                <Outlet/>
                <ToastContainer/>
            </div>
            <Footer/>
        </>
    );
};

export default Layout;


{/* <div className='min-h-[calc(100vh-350px)] bg-[#1e1e1e15]'>
                <div className='max-w-11/12 mx-auto px-8 md:px-12 lg:px-16 xl:px-24'>
                    <Outlet className=''></Outlet>
                </div>
            </div> */}