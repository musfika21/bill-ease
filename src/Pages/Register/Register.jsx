import React, { useContext, useState } from 'react';
import { IoWarningOutline } from 'react-icons/io5';
import { Link } from 'react-router';
import { AuthContext } from '../../contexts/AuthContext';

const Register = () => {

    // user info from auth provider
    const {createUser} = useContext(AuthContext)
    
    const [ success, setSuccess ] = useState(false);
    const [ errorMessage, setErrorMessage ] = useState('');

    const validationOfPassword = (password) =>{
        if(!password){
            return "Password is Required";
        } if(password.length <6){
            return "Password must be 6 character"
        } if (!/[a-z]/.test(password)) {
            return "Password must contain at least one lowercase letter";
        } if (!/[A-Z]/.test(password)) {
            return "Password must contain at least one uppercase letter";
        }
    }

    const handleRegister = (e) =>{
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const password = e.target.password.value;

        // console.log(name, email,password);
        const validatePassword = validationOfPassword(password);
        // console.log(validatePassword);
        setErrorMessage(validatePassword);

        // create user
        createUser( email, password)
        .then((result) =>{
            console.log(result)
        })
        .then((error) =>{
            console.log(error)
        })
        
    }

    return (
        <div className='bg-gradient-to-r from-[#4783EC] via-[#E99599] to-[#FCBA5D] flex justify-center py-5 lg:py-10 base-font mt-18 lg:mt-22'>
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
                        {
                            errorMessage && <p className="text-red-500 flex items-center"><IoWarningOutline className='text-base' />{errorMessage}</p>
                        }
                    <button 
                        className="btn btn-info text-white mt-4 mb-10 "
                    >
                        Register
                    </button>
                    </form>

                    <p>Already Have an Account? <Link className='text-primary font-bold underline' to='/login'>Login</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Register;