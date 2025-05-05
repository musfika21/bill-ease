import React from 'react';
import { Link, NavLink } from 'react-router';
import logo from "../../assets/logo.png";

const Navbar = () => {

    const links = <>
        <li className="text-xl font-medium ">
            <NavLink
                className={({ isActive }) =>
                    isActive ? "text-error underline" : ""
                }
                to='/'>
                Home
            </NavLink>
        </li>

        <li className="text-xl font-medium ">
            <NavLink
                className={({ isActive }) =>
                    isActive ? "text-error underline" : ""
                }
                to='/bills'>
                Bills
            </NavLink>
        </li>

        <li className="text-xl font-medium ">
            <NavLink
                className={({ isActive }) =>
                    isActive ? "text-error underline" : ""
                }
                to='/profile'>
                Profile
            </NavLink>
        </li>
    </>

    return (
        <div className='shadow base-font fixed left-0 right-0 bg-base-100 top-0 z-50'>
            <div className="navbar md:max-w-11/12 mx-auto py-4">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-30 p-2 shadow">
                            {links}
                        </ul>
                    </div>
                    <img className='w-2/10 sm:w-1/10' src={logo} alt="" />
                    <h3 className='hidden sm:block sm:text-primary sm:text-xl md:text-2xl lg:text-4xl font-medium sm:ml-2'>Bill<span className='text-warning'> Ease</span></h3>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="flex gap-7">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end space-x-2 lg:space-x-6">
                    <button
                        className='btn btn-info text-white text-sm lg:text-lg rounded-2xl lg:px-6 lg:py-6'>
                        <Link to="/register">
                            Register
                        </Link>
                    </button>

                    <button
                        className='btn btn-info text-white text-sm lg:text-lg rounded-2xl lg:px-6 lg:py-6'>
                        <Link to='/login'>
                            Login
                        </Link>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;