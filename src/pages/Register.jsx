import { useState } from "react";
import { Link } from "react-router";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import logo from "../assets/ToyTopiaLogo.png";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="max-w-11/12 mx-auto min-h-screen flex flex-col justify-center items-center">
      <img
        src={logo}
        alt="ToyTopia Logo"
        className="object-contain h-24 w-fit mb-6"
      />
      <h1 className="text-center text-4xl sm:text-5xl text-primary font-bold mb-8">
        Create Account
      </h1>

      <form
        className="flex flex-col bg-primary p-8 rounded-2xl shadow-lg gap-6 w-full max-w-md"
        onSubmit={(e) => e.preventDefault()}
      >
        {/* Name */}
        <input
          className="outline-none border-b-2 border-gray-400 bg-transparent p-2 text-primary placeholder:text-gray-500"
          type="text"
          placeholder="Full Name"
          required
        />

        {/* Email */}
        <input
          className="outline-none border-b-2 border-gray-400 bg-transparent p-2 text-primary placeholder:text-gray-500"
          type="email"
          placeholder="Your Email"
          required
        />

        {/* Photo URL */}
        <input
          className="outline-none border-b-2 border-gray-400 bg-transparent p-2 text-primary placeholder:text-gray-500"
          type="text"
          placeholder="Photo URL"
        />

        {/* Password */}
        <div className="relative">
          <input
            className="outline-none border-b-2 border-gray-400 bg-transparent p-2 w-full text-primary placeholder:text-gray-500"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-2 top-2 text-gray-600 hover:text-primary"
          >
            {showPassword ? (
              <AiOutlineEyeInvisible size={22} />
            ) : (
              <AiOutlineEye size={22} />
            )}
          </button>
        </div>

        {/* Register Button */}
        <button
          type="submit"
          className="btn-secondary text-white font-semibold py-2 px-6 rounded-full hover:bg-[var(--color-btn-primary)] transition-all"
        >
          Register
        </button>

        {/* Google Login */}
        <button
          type="button"
          className="flex justify-center items-center gap-2 border border-gray-300 rounded-full py-2 hover:bg-gray-100 transition-all"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google Logo"
            className="h-5 w-5"
          />
          <span className="text-primary font-medium">Continue with Google</span>
        </button>

        {/* Login Redirect */}
        <p className="text-center text-secondary text-sm">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 font-semibold hover:underline"
          >
            Login Now
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;