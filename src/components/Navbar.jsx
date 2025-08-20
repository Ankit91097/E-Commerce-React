import React from "react";
import { FaShoppingCart, FaUser, FaSearch } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-3 shadow-md bg-white">
      {/* Logo */}
      <h1 className="text-2xl font-bold text-blue-600">E-Commerce</h1>

      {/* Search Box */}
      <div className="flex items-center w-1/3 border rounded-lg px-3 py-1">
        <input
          className="w-full outline-none px-2"
          type="text"
          placeholder="Search products..."
        />
        <FaSearch className="text-gray-500 cursor-pointer" />
      </div>

      {/* Icons */}
      <div className="flex items-center space-x-6 text-gray-700 text-xl cursor-pointer">
        <FaUser className="hover:text-blue-600 transition" />
        <FaShoppingCart className="hover:text-blue-600 transition" />
      </div>
    </nav>
  );
};

export default Navbar;
