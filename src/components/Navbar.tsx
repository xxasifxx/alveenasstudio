import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  return (
    <nav className="relative z-50 flex items-center justify-between px-8 py-6">
      <Link to="/" className="flex items-center space-x-4 group py-2">
        <div className="w-16 h-16 relative">
          {/* Space for logo icon if needed */}
        </div>
        <div className="flex flex-col relative overflow-visible">
          <div className="relative">
            <span className="font-['Dancing_Script'] gold-text-gradient group-hover:scale-105 transition-transform font-medium text-4xl block transform -ml-14 px-0">
              Alveena's
            </span>
          </div>
          <span className="font-playfair text-xs tracking-wider uppercase text-yellow-400 -mt-5 ml-2">
            Photography
          </span>
        </div>
      </Link>
      
      <div className="hidden md:flex items-center space-x-8">
        <a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">Home</a>
        <a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">Services</a>
        <a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">Portfolio</a>
        <a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">About</a>
        <a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">Contact</a>
      </div>
      
      <Button className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-2 font-semibold">
        Book Session
      </Button>
    </nav>
  );
};

export default Navbar;
