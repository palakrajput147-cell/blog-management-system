
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const Secondnavbar = () => {
  const fullText = " ";
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [token, setToken] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const userToken = localStorage.getItem("token");
    setToken(userToken);
  }, []);

  // Typing animation
  useEffect(() => {
    let index = displayText.length;
    const speed = 220;
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(fullText.slice(0, index + 1));
        if (index + 1 === fullText.length) setIsDeleting(true);
      } else {
        setDisplayText(fullText.slice(0, index - 1));
        if (index - 1 === 0) setIsDeleting(false);
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 w-full px-6 py-4 flex justify-between items-center
                     bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-500 bg-opacity-90
                     backdrop-blur-md shadow-md z-50 transition-colors duration-300">
      {/* Left side: Logo */}
      <div className="text-white text-2xl font-bold tracking-widest flex items-center">
        My BLOGS{displayText}
        <span className="animate-pulse text-pink-300 ml-1">|</span>
      </div>

      {/* Right side */}
      <div className="hidden md:flex space-x-4 items-center">
        <Link
          to="/home"
          className="px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition"
        >
          Home
        </Link>

        <Link
          to="/blogs"
          className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition"
        >
          All Blogs
        </Link>
        <Link
          to="/createblogs"
          className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition"
        >
         Create Blogs
        </Link>
         <Link
          to="/myblogs"
          className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition"
        >
         My Blogs
        </Link>

        {/* Create Account dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown((prev) => !prev)}
            className={`px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded transition ${showDropdown ? "opacity-80" : "hover:opacity-90"
              }`}
          >
            Create Account
          </button>

          {showDropdown && (
            <div
              className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg py-2 z-50 animate-fade-in"
              onClick={() => setShowDropdown(false)}
            >
              <Link
                to="/login"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
              >
                Login
              </Link>
              <Link
                to="/"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
              >
                Signup
              </Link>
            </div>
          )}
        </div>

        {/* User DP + Logout */}
        {token && (
          <div className="flex items-center space-x-3 ml-3">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="User DP"
              className="w-10 h-10 rounded-full border-2 border-white cursor-pointer hover:scale-105 transition"
            />
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>
        )}
      </div>

      {/* Mobile hamburger */}
      <div className="md:hidden">
        <button
          className="text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✖" : "☰"}
        </button>
        {/* Mobile menu */}
        {isOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50">
            <Link
              to="/home"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/blogs"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
              onClick={() => setIsOpen(false)}
            >
              All Blogs
            </Link>
            <Link
              to="/createblogs"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
            >
              Create Blogs
            </Link>
            <Link
              to="/login"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
            <Link
              to="/"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
              onClick={() => setIsOpen(false)}
            >
              Signup
            </Link>
          </div>
        )}

      </div>
    </nav>
  );
};

export default Secondnavbar;
