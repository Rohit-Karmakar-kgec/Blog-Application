import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) =>
    location.pathname === path
      ? "text-emerald-600 font-semibold"
      : "text-gray-700 hover:text-emerald-600";

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <div
          onClick={() => navigate("/")}
          className="text-2xl font-bold text-emerald-600 cursor-pointer"
        >
          MyBlog
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 font-medium">
          <Link to="/" className={isActive("/")}>
            Home
          </Link>
          <Link to="/blogs" className={isActive("/blogs")}>
            All Blogs
          </Link>
          <Link to="/login" className={isActive("/login")}>
            Login
          </Link>
          <Link
            to="/signup"
            className={`${
              location.pathname === "/signup"
                ? "bg-emerald-700"
                : "bg-emerald-600"
            } text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition`}
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden focus:outline-none"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 pb-4 space-y-3 font-medium">
          <Link to="/" onClick={() => setIsOpen(false)} className={isActive("/")}>
            Home
          </Link>
          <Link
            to="/blogs"
            onClick={() => setIsOpen(false)}
            className={isActive("/blogs")}
          >
            All Blogs
          </Link>
          <Link
            to="/login"
            onClick={() => navigate("/login")}
            className={isActive("/login")}
          >
            Login
          </Link>
          <Link
            to="/signup"
            onClick={() => setIsOpen(false)}
            className="block bg-emerald-600 text-white px-4 py-2 rounded-lg text-center hover:bg-emerald-700 transition"
          >
            Sign Up
          </Link>
        </div>
      )}
    </nav>
  );
}
