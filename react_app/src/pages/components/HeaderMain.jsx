aW1wb3J0 React from 'react';
import { Link } from 'react-router-dom';
import DropdownIcon from './DropdownIcon';

const HeaderMain = () => {
  return (
    <div className="w-full flex justify-center py-6 border-b border-gray-200">
      <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 px-4">
        <Link to="/" className="text-2xl font-bold text-black">Exclusive</Link>
        <nav className="flex gap-12 text-base font-normal">
          <Link to="/" className="hover:text-red-500 relative group">
            Home
            <span className="absolute left-0 bottom-0 w-full h-px bg-black scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
          </Link>
          <Link to="/contact" className="hover:text-red-500">Contact</Link>
          <Link to="/about" className="hover:text-red-500 relative group">
            About
            <span className="absolute left-0 bottom-0 w-full h-px bg-black scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
          </Link>
          <Link to="/signup" className="hover:text-red-500">Sign Up</Link>
        </nav>
        <div className="flex items-center gap-6">
          <div className="relative">
            <input type="text" placeholder="What are you looking for?"
                   className="py-2 px-4 pr-10 bg-gray-100 rounded-md text-sm outline-none focus:ring-2 focus:ring-gray-300" />
            <button className="absolute right-3 top-1/2 -translate-y-1/2">
              <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </button>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
              <span className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 bg-red-500 text-white text-xs rounded-full">4</span>
            </button>
            <Link to="/cart" className="relative">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
              <span className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 bg-red-500 text-white text-xs rounded-full">2</span>
            </Link>
            <button>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderMain;
