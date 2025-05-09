import React, { use, useRef, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../contexts/AuthContext";
import Swal from "sweetalert2";
import { auth } from "../../firebase.init";

const Login = () => {
  const { signInUSer, googleSignIn, resetPassword } = use(AuthContext);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const emailRef = useRef();

  // login use with email and password
  const handleLogin = (e) => {
    e.preventDefault();
    // console.log(e.target);
    const email = e.target.email.value;
    const password = e.target.password.value;
    // console.log(email, password);
    signInUSer(email, password)
      .then(() => {
        Swal.fire({
          title: "Login Successful",
          icon: "success",
          draggable: true,
        });
        navigate(location?.state || "/");
      })
      .catch((error) => {
        setErrorMessage(error.errorMessage);
      });
  };

  // google sign in onclick function
  const handleGoogleLogin = () => {
    googleSignIn()
      .then(() => {
        Swal.fire({
            title: "Login Successful",
            icon: "success",
            draggable: true,
          });
        navigate(location?.state || "/");
      })
      .catch(() => {});
  };

  // reset password
  const handleResetPassword = () => {
    const email = emailRef.current.value;
    console.log(email);
    setErrorMessage("");

    resetPassword(auth, email)
      .then(() => {
        alert("for reset your password we sent you an email");
      })
      .catch((error) => {
        setErrorMessage(error.message);
      });
  };

  return (
    <div className="bg-gradient-to-r from-[#4783EC] via-[#E99599] to-[#FCBA5D] flex justify-center py-5 lg:py-10 base-font mt-23">
      <div className="card bg-white/10 max-w-lg shrink-0 shadow-2xl lg:p-6">
        <div className="card-body">
          <h1 className="text-lg md:text-2xl lg:text-4xl font-bold lg:mb-10  text-center">
            Login here!
          </h1>
          <form onSubmit={handleLogin}>
            <label className="font-medium">Your Email:</label>
            <input
              type="email"
              name="email"
              ref={emailRef}
              className="input bg-transparent mt-2 mb-4"
              placeholder="Enter Your email"
            />
            <br />
            <label className="font-medium">Password</label>
            <input
              type="password"
              name="password"
              className="input bg-transparent mt-2 mb-2"
              placeholder="Password"
            />

            <div onClick={handleResetPassword}>
              <a className="link link-hover font-medium">Forgot password?</a>
            </div>

            {errorMessage && <p className="text-red-500">{errorMessage}</p>}

            <button type="submit" className="btn btn-info w-full text-white mt-4 ">
              Login
            </button>
          </form>
          <button
            onClick={handleGoogleLogin}
            className="btn bg-white text-black border-[#e5e5e5] mb-10"
          >
            <FcGoogle size={24} />
            Login with Google
          </button>
          <p>
            Don't have any account yet?{" "}
            <Link className="text-primary font-bold underline " to="/register">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
