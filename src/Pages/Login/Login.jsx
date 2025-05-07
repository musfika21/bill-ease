import React, { use } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../contexts/AuthContext';

const Login = () => {

    const {signInUSer, googleSignIn } = use(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    // login use with email and password
    const handleLogin = (e) =>{
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;

        signInUSer(email, password)
        .then((result) =>{

        })
        .catch((error) =>{
            
        })
    }

    // google sign in onclick function
    const handleGoogleLogin = () =>{
        googleSignIn()
        .then(() =>{
            navigate(location?.state || '/')
        })
        .catch(() =>{

        })
    }

    return (
        <div className='bg-gradient-to-r from-[#4783EC] via-[#E99599] to-[#FCBA5D] flex justify-center py-5 lg:py-10 base-font mt-23'>
            <div className="card bg-white/10 max-w-lg shrink-0 shadow-2xl lg:p-6">
                <div className="card-body">
                    <h1 className="text-lg md:text-2xl lg:text-4xl font-bold lg:mb-10  text-center">Login here!</h1>
                    <form onSubmit={handleLogin}>
                        <label className="font-medium">Your Email:</label>
                        <input type="email" name='email' className="input bg-transparent mt-2 mb-4" placeholder="Enter Your email" />
                        <br />

                        <label className="font-medium">Password</label>
                        <input type="password" name='password' className="input bg-transparent mt-2 mb-2" placeholder="Password" />

                        <div>
                            <a className="link link-hover font-medium">Forgot password?</a>
                        </div>

                    </form>
                    <button className="btn btn-info text-white mt-4 ">Login</button>
                    <button
                        onClick={handleGoogleLogin}
                        className="btn bg-white text-black border-[#e5e5e5] mb-10">
                    <FcGoogle size={24} />
                        Login with Google
                    </button>
                    <p>Don't have any account yet? <Link className='text-primary font-bold underline ' to='/register'>Register here</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Login;