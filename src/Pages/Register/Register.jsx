import React from 'react';
import { Link } from 'react-router';

const Register = () => {

    const handleRegister = (e) =>{
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const password = e.target.password.value;

        console.log(name, email,password);
    }

    return (
        <div className='bg-gradient-to-r from-[#4783EC] via-[#E99599] to-[#FCBA5D] flex justify-center py-5 lg:py-10 base-font'>
            <div className="card bg-white/10 max-w-lg shrink-0 shadow-2xl lg:p-6">
                <div className="card-body">
                    <h1 className="text-lg md:text-2xl lg:text-4xl font-bold mb-3 lg:mb-10  text-center">Registration Form!</h1>
                    <form onSubmit={handleRegister}>
                        <label className="font-medium">Your Name:</label>
                        <input type="text" name='name' className="input bg-transparent mt-2 mb-4" placeholder="Enter your name" /><br/>

                        <label className="font-medium">Photo URL:</label>
                        <input type="text" className="input bg-transparent mt-2 mb-4" placeholder="Photo url" /><br/>

                        <label className="font-medium">Your Email:</label>
                        <input type="email" name='email' className="input bg-transparent mt-2 mb-4" placeholder="Enter Your email" />
                        <br/>

                        <label className="font-medium">Password</label>
                        <input type="password" name='password' className="input bg-transparent mt-2 mb-4" placeholder="Password" />
                    </form>
                    <button 
                        className="btn btn-info text-white mt-4 mb-10"
                    >
                        Register
                    </button>

                    <p>Already Have an Account? <Link className='text-primary font-bold underline' to='/login'>Login</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Register;