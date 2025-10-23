import { useState } from "react";
import { NavLink } from "react-router";
import { FaRegUser } from "react-icons/fa";
import { FiMenu } from "react-icons/fi";
import { RxCross1 } from "react-icons/rx";
import logo from "../assets/ToyTopiaLogo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="w-full py-3 bg-white shadow-sm relative z-50">
      <div className="max-w-11/12 mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
          <button
            onClick={toggleMenu}
            className={`sm:hidden text-primary transition-transform duration-300 ${
              isOpen ? "rotate-90" : "rotate-0"
            }`}
          >
            {isOpen ? (
              <RxCross1
                size={28}
                className="transition-transform duration-300 transform scale-110"
              />
            ) : (
              <FiMenu
                size={28}
                className="transition-transform duration-300 transform scale-110"
              />
            )}
          </button>

          <figure>
            <img src={logo} alt="ToyTopia Logo" className="h-14" />
          </figure>
        </div>

        <nav className="hidden sm:flex gap-8 font-semibold text-primary list-none">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/about">About</NavLink>
          </li>
          <li>
            <NavLink to="/profile">My Profile</NavLink>
          </li>
        </nav>

        <div className="flex items-center gap-2">
          <FaRegUser size={24} className="text-accent" />
          <NavLink
            to="/auth/login"
            className="px-4 py-2 btn-secondary rounded-lg font-semibold shadow"
          >
            Login
          </NavLink>
        </div>
      </div>

      <nav
        className={`absolute top-20 left-0 w-full bg-white shadow-md sm:hidden flex flex-col items-center gap-4 py-4 font-semibold text-primary list-none transition-all duration-300 ease-in-out transform ${
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-5 pointer-events-none"
        }`}
      >
        <li>
          <NavLink to="/" onClick={toggleMenu}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" onClick={toggleMenu}>
            About
          </NavLink>
        </li>
        <li>
          <NavLink to="/profile" onClick={toggleMenu}>
            My Profile
          </NavLink>
        </li>
      </nav>
    </header>
  );
};

export default Navbar;