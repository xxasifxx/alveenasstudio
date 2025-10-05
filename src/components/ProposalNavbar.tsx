import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';

const ProposalNavbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center">
            <span className="text-black font-bold text-xl">S</span>
          </div>
          <span className="text-white font-playfair text-xl">Sacred Moments</span>
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link to="/">
            <Button 
              variant="ghost" 
              className="text-white hover:bg-white/10 hidden sm:flex"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Main Site
            </Button>
          </Link>
          
          <a 
            href="tel:+18323664983"
            className="text-white hover:text-yellow-400 transition-colors hidden sm:flex items-center gap-2"
          >
            <Phone className="h-5 w-5" />
          </a>
          
          <a 
            href="https://wa.me/18323664983?text=I'm%20interested%20in%20discussing%20a%20partnership%20opportunity"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-yellow-400 transition-colors flex items-center gap-2"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default ProposalNavbar;
