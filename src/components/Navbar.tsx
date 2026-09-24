
import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle } from 'lucide-react';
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
            <span className="font-ballet gold-text-gradient group-hover:scale-105 transition-transform font-medium text-4xl block transform -ml-14 px-0">
              Alveena's
            </span>
          </div>
          <span className="font-playfair text-sm tracking-wider uppercase text-yellow-400 -mt-5 ml-2">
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
      
      <div className="flex items-center gap-3">
        {/* Phone number - visible on larger screens */}
        <a 
          href="tel:+923275324081" 
          className="hidden md:flex items-center gap-2 text-gray-300 hover:text-yellow-400 transition-colors"
        >
          <Phone className="h-4 w-4" />
          <span className="font-medium">+92 327 532 4081</span>
        </a>
        
        {/* WhatsApp Button - mobile friendly */}
        <Button
          onClick={() => {
            const message = encodeURIComponent("Hi! I'm interested in your photography services. When would be a good time to discuss my needs?");
            window.open(`https://wa.me/923275324081?text=${message}`, '_blank');
          }}
          variant="outline"
          className="bg-green-600/10 border-green-600/30 text-green-400 hover:bg-green-600/20 px-3 py-2"
        >
          <MessageCircle className="h-4 w-4 md:mr-2" />
          <span className="hidden md:inline">WhatsApp</span>
        </Button>
        
        <Button className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-2 font-semibold">
          Book Session
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
