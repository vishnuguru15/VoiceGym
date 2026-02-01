import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Logged in if token exists (JWT)
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <header className="w-full bg-gray-900 shadow-lg fixed top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* LEFT: LOGO */}
        <Link
          to="/"
          className="text-2xl font-extrabold text-transparent bg-clip-text 
                     bg-linear-to-r from-purple-400 to-pink-500
                     hover:scale-105 transform transition duration-300"
        >
          VoiceGym
        </Link>

        {/* CENTER: NAV LINKS */}
        <nav className="hidden md:flex items-center gap-4">
          {["Home", "Speech", "Breathing", "Games"].map((item) => (
            <Link
              key={item}
              to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              className="relative px-4 py-2 rounded-lg font-medium text-gray-200 
                         transition-all duration-300 hover:text-white 
                         hover:bg-linear-to-r hover:from-purple-500 hover:to-pink-500 
                         hover:shadow-lg"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* RIGHT: LOGIN / LOGOUT BUTTON (same styling) */}
        <div className="flex items-center">
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="px-6 py-2 border-2 border-purple-500 text-white font-semibold 
                         rounded-lg hover:bg-linear-to-r hover:from-purple-500 hover:to-pink-500 
                         hover:border-transparent hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              Login
            </button>
          ) : (
            <Link
              to="/login"
              className="px-6 py-2 border-2 border-purple-500 text-white font-semibold 
                         rounded-lg hover:bg-linear-to-r hover:from-purple-500 hover:to-pink-500 
                         hover:border-transparent hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
