import { NavLink, useNavigate } from "react-router-dom"; // ✅ added useNavigate
import { assets } from "../assets/assets";
import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

const Navbar = () => {
  const { user, logoutUser } = useContext(StoreContext);
  const navigate = useNavigate(); // ✅ initialize

  const handleLogout = () => {
    logoutUser();              // ✅ call logout
    navigate("/login");        // ✅ redirect to login
  };

  return (
    <nav className="bg-white p-4 sticky top-0 z-50">
      <div className="flex container mx-auto justify-between items-center">
        {/* logo */}
        <div className="flex gap-2 items-center">
          <NavLink to="/">
            <img src={assets.logo} alt="" />
          </NavLink>
          <p className="hidden sm:block text-2xl">
            Byte <span className="font-bold text-2xl">Blog</span>
          </p>
        </div>

        {/* center content */}
        <ul className="hidden sm:flex gap-5 text-xl font-normal justify-center items-center text-gray-700">
          {["/", "/blogs", "/about", "/contact"].map((path, index) => {
            const labels = ["Home", "Blogs", "About", "Contact"];
            return (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  `cursor-pointer hover:text-orange-500 duration-300 pb-1 ${
                    isActive ? "border-b-2 border-orange-500" : ""
                  }`
                }
              >
                {labels[index]}
              </NavLink>
            );
          })}
        </ul>

        {/* right side - auth buttons */}
        {user ? (
          <div className="flex gap-2">
            <NavLink
              to="/dashboard"
              className="bg-black px-6 py-2 rounded-full text-white"
            >
              Dashboard
            </NavLink>
            <button
              onClick={handleLogout} // ✅ updated handler
              className="bg-orange-500 text-white px-6 py-2 rounded-full cursor-pointer hover:bg-orange-600 duration-300"
            >
              Logout
            </button>
          </div>
        ) : (
          <NavLink
            to="/login"
            className="bg-orange-500 text-white px-8 py-2 rounded-full cursor-pointer hover:bg-orange-600 duration-300"
          >
            Signin
          </NavLink>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
