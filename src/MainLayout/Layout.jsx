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