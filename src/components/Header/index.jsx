import React, { useState } from 'react';
import { FiShoppingCart, FiMenu, FiX, FiChevronDown } from 'react-icons/fi';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
      
      <header className="absolute top-0 left-0 right-0 z-50 py-6">
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="font-heading text-2xl font-bold text-white">
            Panto
          </a>

          {/* Navigation */}
          <nav className={`
            fixed md:relative top-0 right-0 md:right-auto
            w-72 md:w-auto h-screen md:h-auto
            bg-dark md:bg-transparent
            flex flex-col md:flex-row items-start md:items-center
            pt-20 md:pt-0 px-8 md:px-0
            gap-8 md:gap-10
            transform transition-transform duration-300
            ${isMenuOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
            z-50
          `}>
            <button 
              className="absolute top-4 right-4 text-white text-2xl md:hidden"
              onClick={() => setIsMenuOpen(false)}
            >
              <FiX />
            </button>
            
            <a href="#" className="text-white font-medium flex items-center gap-1 hover:opacity-80 transition-opacity">
              Furniture <FiChevronDown />
            </a>
            <a href="#" className="text-white font-medium hover:opacity-80 transition-opacity">Shop</a>
            <a href="#" className="text-white font-medium hover:opacity-80 transition-opacity">About Us</a>
            <a href="#" className="text-white font-medium hover:opacity-80 transition-opacity">Contact</a>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-6">
            <button className="text-white text-xl hover:opacity-80 transition-opacity relative" aria-label="Shopping cart">
              <FiShoppingCart />
              <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                2
              </span>
            </button>
            <button 
              className="text-white text-2xl md:hidden"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open menu"
            >
              <FiMenu />
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
