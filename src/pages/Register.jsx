import { useContext, useState } from "react";
import { Link } from "react-router";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import logo from "../assets/ToyTopiaLogo.png";
import { AuthContext } from "../provider/AuthProvider";
import { toast } from "react-toastify";
import { updateProfile } from "firebase/auth";

const Register = () => {
  const { createUser } = useContext(AuthContext);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignUp = (e) => {
    e.preventDefault();
    setError("");

    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const photo = form.photo.value;
    const password = form.password.value;

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      toast.error("Password must be at least 6 characters long.");
      return;
    }
    if (!/[A-Z]/.test(password)) {
      setError("Password must include at least one uppercase letter.");
      toast.error("Password must include at least one uppercase letter.");
      return;
    }
    if (!/[a-z]/.test(password)) {
      setError("Password must include at least one lowercase letter.");
      toast.error("Password must include at least one lowercase letter.");
      return;
    }

    createUser(email, password)
      .then((result) => {
        const user = result.user;

        updateProfile(user, {
          displayName: name,
          photoURL: photo,
        })
          .then(() => {
            toast.success("Registration Successful!");
            form.reset();
          })
          .catch(() => {
            toast.error("Profile update failed. Try again!");
          });
      })
      .catch((error) => {
        if (error.code === "auth/email-already-in-use") {
          toast.error("This email is already registered. Try logging in!");
        } else if (error.code === "auth/invalid-email") {
          toast.error("Invalid email format.");
        } else {
          toast.error("Something went wrong. Please try again.");
        }
        setError(error.message);
      });
  };

  return (
    <>
      <title>ToyTopia - Register</title>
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
          onSubmit={handleSignUp}
        >
          <input
            className="outline-none border-b-2 border-gray-400 bg-transparent p-2 text-primary placeholder:text-gray-500"
            type="text"
            placeholder="Full Name"
            required
            name="name"
          />

          <input
            className="outline-none border-b-2 border-gray-400 bg-transparent p-2 text-primary placeholder:text-gray-500"
            type="email"
            placeholder="Your Email"
            required
            name="email"
          />

          <input
            className="outline-none border-b-2 border-gray-400 bg-transparent p-2 text-primary placeholder:text-gray-500"
            type="text"
            placeholder="Photo URL"
            name="photo"
          />

          <div className="relative">
            <input
              className="outline-none border-b-2 border-gray-400 bg-transparent p-2 w-full text-primary placeholder:text-gray-500"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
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

          <button
            type="submit"
            className="btn-secondary text-white font-semibold py-2 px-6 rounded-full hover:bg-[var(--color-btn-primary)] transition-all"
          >
            Register
          </button>

          {error && <p className="text-red-600 text-center text-sm">{error}</p>}

          <p className="text-center text-secondary text-sm">
            Already have an account?{" "}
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

export default Register;