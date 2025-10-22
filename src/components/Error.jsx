import { NavLink } from "react-router";
import errorImg from "../assets/error.png";

const Error = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-primary text-center px-4 sm:px-0">
      <h1 className="text-4xl sm:text-5xl text-primary mb-6 font-bold">
        404! Page Not Found!
      </h1>
      <h2 className="text-2xl sm:text-4xl text-secondary mb-4 font-normal">
        The Page You're Looking For Is Not Available
      </h2>
      <img
        src={errorImg}
        alt="Error Image"
        className="md:w-[40%] md:h-[40%] animate-pulse"
      />
      <NavLink
        className="mt-3 btn-secondary font-semibold py-2 px-12 rounded-full transition-all duration-300 hover:bg-[var(--color-btn-primary)] hover:scale-105 hover:shadow-md"
        to={-1}
      >
        Go Back
      </NavLink>
    </div>
  );
};

export default Error;