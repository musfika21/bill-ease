import React from 'react';
import banner from '../../assets/bann.webp'; // Added the correct file extension
import { Link } from 'react-router';

const HomeBanner = () => {
    return (
        <div className="w-11/12 mx-auto mt-15 base-font">
            <div
                className="hero min-h-[80vh]"
                style={{
                    backgroundImage: `url(${banner})`,
                }}
            >
                <div className="hero-overlay"></div>
                <div className="hero-content text-neutral-content text-center">
                    <div className="max-w-md">
                        <h1 className="mb-5 text-5xl font-bold heading-font">Pay your bills</h1>
                        <p className="mb-5">
                            Secure, Fast, and Simple Payments – Anytime, Anywhere.
                        </p>
                        <Link to='/bills'>
                            <button className="btn btn-error text-white">Pay your bills</button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomeBanner;