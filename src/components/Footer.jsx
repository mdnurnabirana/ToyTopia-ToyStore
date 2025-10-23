import React from "react";
import { Link } from "react-router";
import { FaFacebookF, FaGithub, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import logo from "../assets/ToyTopiaLogo.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary mt-10">
      <div className="max-w-11/12 mx-auto py-10 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="flex flex-col items-start space-y-3">
          <Link to="/" className="mx-auto sm:mx-0">
            <img src={logo} alt="ToyTopia Logo" className="h-20 w-auto mb-2" />
          </Link>
          <p className="text-secondary text-center sm:text-left text-sm">
            ToyTopia is an interactive toy marketplace project that brings joy
            to kids and collectors alike. Explore, play, and shop safely.
          </p>
        </div>

        <div className="flex flex-col items-center space-y-2">
          <h2 className="font-semibold text-lg text-secondary mb-2">
            Quick Links
          </h2>
          <Link to="/" className="hover:text-[#FFB5A7] transition-colors">
            Home
          </Link>
          <Link
            to="/private/all-toys"
            className="hover:text-[#FFB5A7] transition-colors"
          >
            All Toys
          </Link>
          <Link
            to="/private/profile"
            className="hover:text-[#FFB5A7] transition-colors"
          >
            My Profile
          </Link>
        </div>

        <div className="flex flex-col items-center space-y-2">
          <h2 className="font-semibold text-lg text-secondary mb-2">
            Follow Us
          </h2>
          <div className="flex space-x-4 text-secondary">
            <a
              href="https://github.com/mdnurnabirana"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FFB5A7] transition-colors"
            >
              <FaGithub size={28} />
            </a>
            <a
              href="https://www.facebook.com/mdNurnabiRana00/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FFB5A7] transition-colors"
            >
              <FaFacebookF size={28} />
            </a>
            <a
              href="https://www.linkedin.com/in/md-nurnabi-rana-/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FFB5A7] transition-colors"
            >
              <FaLinkedinIn size={28} />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-11/12 mx-auto border-t-2 border-gray-300/80 mt-2 py-4 text-center text-sm text-secondary">
        &copy; {new Date().getFullYear()} ToyTopia. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
