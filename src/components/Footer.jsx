import React from 'react';
import logo from '../assets/logo.png'

const Footer = () => {
    return (
        <footer className="footer bg-base-200 text-base-content p-10 base-font grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            <div className='flex sm:flex-col items-center gap-3'>
                <img className='w-2/10 sm:w-2/5' src={logo} />
                <p>
                    Bill Ease Ltd.
                    <br />
                    Developed by
                    <span className='text-error underline'>
                        <a target='_black' href='https://www.facebook.com/musfikaiqfatmomo21'> Musfika Iqfat</a>
                    </span>
                </p>
            </div>
            <div>
                <h6 className="footer-title">Services</h6>
                <a className="link link-hover">Branding</a>
                <a className="link link-hover">Design</a>
                <a className="link link-hover">Marketing</a>
                <a className="link link-hover">Advertisement</a>
            </div>
            <div>
                <h6 className="footer-title">Company</h6>
                <a className="link link-hover">About us</a>
                <a className="link link-hover">Contact</a>
                <a className="link link-hover">Jobs</a>
                <a className="link link-hover">Press kit</a>
            </div>
            <div>
                <h6 className="footer-title">Legal</h6>
                <a className="link link-hover">Terms of use</a>
                <a className="link link-hover">Privacy policy</a>
                <a className="link link-hover">Cookie policy</a>
            </div>
        </footer>
    );
};

export default Footer;

