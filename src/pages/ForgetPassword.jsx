import React, { useState, useContext } from "react";
import { Link, useLocation } from "react-router";
import { toast } from "react-toastify";
import logo from "../assets/ToyTopiaLogo.png";
import { AuthContext } from "../provider/AuthProvider";

const ForgetPassword = () => {
  const { resetPassword } = useContext(AuthContext);
  const location = useLocation();
  const prefilledEmail = location.state?.email || "";
  const [email, setEmail] = useState(prefilledEmail);

  const handleResetPassword = (e) => {
    e.preventDefault();

    resetPassword(email)
      .then(() => {
        toast.success(
          `Password reset link sent to your email. Check your inbox / spam box!`
        );
        setEmail(""); 
      })
      .catch((err) => {
        let msg = "Something went wrong. Try again.";
        if (err.code === "auth/user-not-found")
          msg = "No account found with this email.";
        else if (err.code === "auth/invalid-email")
          msg = "Invalid email format.";
        toast.error(msg);
      });
  };

  return (
    <>
      <title>ToyTopia - Forgot Password</title>
      <div className="max-w-11/12 mx-auto min-h-screen flex flex-col justify-center items-center">
        <img
          src={logo}
          alt="ToyTopia Logo"
          className="object-contain h-24 w-fit mb-6"
        />
        <h1 className="text-center text-4xl sm:text-5xl text-primary font-bold mb-8">
          Forgot Password
        </h1>

        <form
          onSubmit={handleResetPassword}
          className="flex flex-col bg-primary p-8 rounded-2xl shadow-lg gap-6 w-full max-w-md"
        >
          <p className="text-secondary text-center mb-2">
            Enter your email to receive a password reset link.
          </p>

          <input
            className="outline-none border-b-2 border-gray-400 bg-transparent p-2 text-primary placeholder:text-gray-500"
            type="email"
            placeholder="Your Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button
            type="submit"
            className="btn-secondary text-white font-semibold py-2 px-6 rounded-full hover:bg-[var(--color-btn-primary)] transition-all"
          >
            Reset Password
          </button>

          <p className="text-center text-secondary text-sm mt-4">
            Remembered your password?{" "}
            <Link
              to="/auth/login"
              className="text-blue-600 font-semibold hover:underline"
            >
              Login Now
            </Link>
          </p>
        </form>
      </div>
    </>
  );
};

export default ForgetPassword;