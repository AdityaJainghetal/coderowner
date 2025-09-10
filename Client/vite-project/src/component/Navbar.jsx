import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const linkClasses = "block px-4 py-2 rounded hover:bg-gray-200";

  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="container mx-auto flex justify-between items-center px-4 py-3">
       
        <Link to="/" className="text-xl font-bold text-indigo-600">
          Config Manager
        </Link>

        <div className="hidden md:flex space-x-4">
          <Link to="/insert" className={linkClasses}>
            Create
          </Link>
          <Link to="/update" className={linkClasses}>
            Update
          </Link>
          <Link to="/display" className={linkClasses}>
            Display
          </Link>
        </div>

        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-700 focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <Link to="/insert" className={linkClasses} onClick={() => setIsOpen(false)}>
            Insert
          </Link>
          <Link to="/update" className={linkClasses} onClick={() => setIsOpen(false)}>
            Update
          </Link>
          <Link to="/display" className={linkClasses} onClick={() => setIsOpen(false)}>
            Display
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
