import { use, useState } from "react";
import { Link, NavLink } from "react-router";
import { FaRegUser } from "react-icons/fa";
import { FiMenu } from "react-icons/fi";
import { RxCross1 } from "react-icons/rx";
import logo from "../assets/ToyTopiaLogo.png";
import { AuthContext } from "../provider/AuthProvider";
import { toast } from "react-toastify";
import avatar from "../assets/avatar.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const { user, logOut, loading } = use(AuthContext);

  const handleLogout = () => {
    logOut()
      .then(() => {
        toast.success("User logged out");
      })
      .catch((err) => toast.error(err));
  };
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
          <Link to="/">
            <figure>
              <img  src={logo} alt="ToyTopia Logo" className="h-14" />
            </figure>
          </Link>
        </div>

        <nav className="hidden sm:flex gap-8 font-semibold text-primary list-none">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "text-[#FFB5A7]" : "text-primary"
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/private/all-toys"
              className={({ isActive }) =>
                isActive ? "text-[#FFB5A7]" : "text-primary"
              }
            >
              All Toys
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/private/profile"
              className={({ isActive }) =>
                isActive ? "text-[#FFB5A7]" : "text-primary"
              }
            >
              My Profile
            </NavLink>
          </li>
        </nav>

        <div className="flex items-center gap-3 relative">
          {user ? (
            <>
              <div className="relative group">
                {!loading && (
                  <img
                     referrerPolicy="no-referrer"
                    src={user?.photoURL || avatar}
                    alt={user.displayName || "User"}
                    onError={(e) => (e.currentTarget.src = avatar)}
                    className="w-10 h-10 rounded-full outline-2 outline-offset-2 outline-amber-200 object-cover cursor-pointer"
                  />
                )}
                <span
                  className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2
             bg-primary text-primary px-2 py-1 rounded shadow-lg text-sm opacity-0
             group-hover:opacity-100 transition-opacity whitespace-nowrap"
                >
                  {user.displayName || "User"}
                </span>
              </div>

              <button
                onClick={handleLogout}
                className="px-4 py-2 btn-secondary rounded-lg font-semibold shadow hover:bg-[var(--color-btn-primary)] transition-all"
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink
              to="/auth/login"
              className="flex items-center gap-2 px-4 py-2 btn-secondary rounded-lg font-semibold shadow"
            >
              <FaRegUser size={24} className="text-accent" />
              Login
            </NavLink>
          )}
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
          <NavLink
            to="/"
            onClick={toggleMenu}
            className={({ isActive }) =>
              isActive ? "text-[#FFB5A7]" : "text-primary"
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/private/all-toys"
            onClick={toggleMenu}
            className={({ isActive }) =>
              isActive ? "text-[#FFB5A7]" : "text-primary"
            }
          >
            All Toys
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/private/profile"
            onClick={toggleMenu}
            className={({ isActive }) =>
              isActive ? "text-[#FFB5A7]" : "text-primary"
            }
          >
            My Profile
          </NavLink>
        </li>
      </nav>
    </header>
  );
};

export default Navbar;
