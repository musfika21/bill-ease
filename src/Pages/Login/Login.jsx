import React from 'react';
import { Link } from 'react-router';

const Login = () => {
    return (
        <div className='bg-gradient-to-r from-[#4783EC] via-[#E99599] to-[#FCBA5D] flex justify-center py-5 lg:py-10 base-font'>
            <div className="card bg-white/10 max-w-lg shrink-0 shadow-2xl lg:p-6">
                <div className="card-body">
                    <h1 className="text-lg md:text-2xl lg:text-4xl font-bold lg:mb-10  text-center">Login here!</h1>
                    <form>
                        
                        <label className="font-medium">Your Email:</label>
                        <input type="email" className="input bg-transparent mt-2 mb-4" placeholder="Enter Your email" />
                        <br/>

                        <label className="font-medium">Password</label>
                        <input type="password" className="input bg-transparent mt-2 mb-2" placeholder="Password" />

                        <div>
                            <a className="link link-hover font-medium">Forgot password?</a>
                        </div>

                    </form>
                    <button className="btn btn-info text-white mt-4 mb-10">Register</button>
                    <p>Don't have any account yet? <Link className='text-primary font-bold underline ' to='/register'>Register here</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Login;