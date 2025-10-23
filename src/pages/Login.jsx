import { use, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import logo from "../assets/ToyTopiaLogo.png";
import { AuthContext } from "../provider/AuthProvider";
import { toast } from "react-toastify";

const Login = () => {
  const { signInUser, signInWithGoogle } = use(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    signInUser(email, password)
      .then((result) => {
        toast.success(`Welcome back, ${result.user.displayName || "User"}!`);
        navigate(location.state || "/");
        form.reset();
      })
      .catch((error) => {
        const msg =
          error.code === "auth/invalid-email"
            ? "Invalid email format."
            : error.code === "auth/user-not-found"
            ? "No account found with this email."
            : error.code === "auth/wrong-password"
            ? "Incorrect password. Try again."
            : "Something went wrong. Please try again.";
        setErrorMsg(msg);
        toast.error(errorMsg);
      });
  };

  const handleGoogleSignin = (e) => {
    e.preventDefault();
    signInWithGoogle()
      .then((result) => {toast.success(result.user); navigate(location.state || "/"); })
      .catch((err) => toast.error(err));
  };

  return (
    <>
      <title>ToyTopia - Login</title>
      <div className="max-w-11/12 mx-auto min-h-screen flex flex-col justify-center items-center">
        <img
          src={logo}
          alt="ToyTopia Logo"
          className="object-contain h-24 w-fit mb-6"
        />
        <h1 className="text-center text-4xl sm:text-5xl text-primary font-bold mb-8">
          User Login
        </h1>

        <form
          className="flex flex-col bg-primary p-8 rounded-2xl shadow-lg gap-6 w-full max-w-md"
          onSubmit={handleLogin}
        >
          {/* Email */}
          <input
            className="outline-none border-b-2 border-gray-400 bg-transparent p-2 text-primary placeholder:text-gray-500"
            type="email"
            placeholder="Your Email"
            required
            name="email"
          />

          <div className="relative">
            <input
              className="outline-none border-b-2 border-gray-400 bg-transparent p-2 w-full text-primary placeholder:text-gray-500"
              type={showPassword ? "text" : "password"}
              placeholder="Your Password"
              required
              name="password"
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

          <div className="text-right">
            <Link
              to="/auth/forget-password"
              className="text-sm text-blue-600 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            className="btn-secondary text-white font-semibold py-2 px-6 rounded-full hover:bg-[var(--color-btn-primary)] transition-all"
          >
            Login Now
          </button>

          <button
            onClick={handleGoogleSignin}
            type="submit"
            className="flex justify-center items-center gap-2 border border-gray-300 rounded-full py-2 hover:bg-gray-100 transition-all"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google Logo"
              className="h-5 w-5"
            />
            <span className="text-primary font-medium">Login with Google</span>
          </button>

          <p className="text-center text-secondary text-sm">
            Don’t have an account?{" "}
            <Link
              to="/auth/register"
              className="text-blue-600 font-semibold hover:underline"
            >
              Register Now
            </Link>
          </p>
        </form>
      </div>
    </>
  );
};

export default Login;