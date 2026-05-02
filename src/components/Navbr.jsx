import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navClass = ({ isActive }) =>
    isActive
      ? "text-green-200 font-semibold"
      : "hover:text-green-200 transition";

  return (
    <header className="bg-green-700 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-wide">
          EcoWare Solutions
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-8 font-medium">
          <NavLink to="/" className={navClass}>
            Home
          </NavLink>

          <NavLink to="/about" className={navClass}>
            About
          </NavLink>

          <NavLink to="/products" className={navClass}>
            Products
          </NavLink>

          <NavLink to="/reviews" className={navClass}>
            Reviews
          </NavLink>

          <NavLink to="/contact" className={navClass}>
            Contact
          </NavLink>
        </nav>

        {/* CTA Button */}
        <Link
          to="/contact"
          className="hidden md:block bg-white text-green-700 px-5 py-2 rounded-lg font-semibold hover:bg-green-100 transition"
        >
          Get Quote
        </Link>

        {/* Mobile Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-green-800 px-6 pb-4 space-y-4 text-center">
          <NavLink
            to="/"
            className="block hover:text-green-200"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className="block hover:text-green-200"
            onClick={() => setMenuOpen(false)}
          >
            About
          </NavLink>

          <NavLink
            to="/products"
            className="block hover:text-green-200"
            onClick={() => setMenuOpen(false)}
          >
            Products
          </NavLink>

          <NavLink
            to="/reviews"
            className="block hover:text-green-200"
            onClick={() => setMenuOpen(false)}
          >
            Reviews
          </NavLink>

          <NavLink
            to="/contact"
            className="block hover:text-green-200"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </NavLink>

          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="inline-block bg-white text-green-700 px-5 py-2 rounded-lg font-semibold"
          >
            Get Quote
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;