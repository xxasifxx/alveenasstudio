import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import PortfolioModal from './PortfolioModal';
import ServicesModal from './ServicesModal';
import AboutModal from './AboutModal';
import ContactModal from './ContactModal';

const ScrollAwareNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    if (isMobile) {
      // For mobile, provide option for both modal and smooth scroll
      // Check if element exists for smooth scroll, otherwise use modal
      const element = document.getElementById(sectionId);
      if (element && sectionId === 'stories') {
        // Stories section should always scroll smoothly to maintain story flow
        element.scrollIntoView({ behavior: 'smooth' });
        setIsMobileMenuOpen(false);
      } else {
        setActiveModal(sectionId);
        setIsMobileMenuOpen(false);
      }
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setIsMobileMenuOpen(false);
      }
    }
  };

  const handleNavigation = (section: string) => {
    if (isMobile) {
      setActiveModal(section);
    } else {
      scrollToSection(section);
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-black/95 backdrop-blur-md py-2 shadow-lg' 
          : 'bg-transparent py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-4 group py-2">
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

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => handleNavigation('portfolio')}
                className="text-white hover:text-yellow-400 transition-colors font-playfair"
              >
                Gallery
              </button>
              <button 
                onClick={() => handleNavigation('services')}
                className="text-white hover:text-yellow-400 transition-colors font-playfair"
              >
                Your Options
              </button>
              <button 
                onClick={() => scrollToSection('stories')}
                className="text-white hover:text-yellow-400 transition-colors font-playfair"
              >
                Client Stories
              </button>
              <button 
                onClick={() => handleNavigation('about')}
                className="text-white hover:text-yellow-400 transition-colors font-playfair"
              >
                Our Story
              </button>
              <button 
                onClick={() => handleNavigation('contact')}
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-6 py-2 rounded-full hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 font-semibold"
              >
                Begin Together
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 bg-black/95 backdrop-blur-md rounded-lg p-4 border border-yellow-400/20">
              {/* Ornate decorations for mobile menu */}
              <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-yellow-400/40"></div>
              <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-yellow-400/40"></div>
              <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-yellow-400/40"></div>
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-yellow-400/40"></div>
              
              <div className="flex flex-col space-y-3 relative">
                <button 
                  onClick={() => handleNavigation('portfolio')}
                  className="text-white hover:text-yellow-400 active:text-yellow-300 transition-colors font-playfair text-left py-3 px-2 rounded-lg hover:bg-yellow-400/10 active:bg-yellow-400/20 min-h-[48px] flex items-center"
                >
                  <span className="text-lg">Gallery</span>
                </button>
                <button 
                  onClick={() => handleNavigation('services')}
                  className="text-white hover:text-yellow-400 active:text-yellow-300 transition-colors font-playfair text-left py-3 px-2 rounded-lg hover:bg-yellow-400/10 active:bg-yellow-400/20 min-h-[48px] flex items-center"
                >
                  <span className="text-lg">Your Options</span>
                </button>
                <button 
                  onClick={() => scrollToSection('stories')}
                  className="text-white hover:text-yellow-400 active:text-yellow-300 transition-colors font-playfair text-left py-3 px-2 rounded-lg hover:bg-yellow-400/10 active:bg-yellow-400/20 min-h-[48px] flex items-center"
                >
                  <span className="text-lg">Client Stories</span>
                </button>
                <button 
                  onClick={() => handleNavigation('about')}
                  className="text-white hover:text-yellow-400 active:text-yellow-300 transition-colors font-playfair text-left py-3 px-2 rounded-lg hover:bg-yellow-400/10 active:bg-yellow-400/20 min-h-[48px] flex items-center"
                >
                  <span className="text-lg">Our Story</span>
                </button>
                <div className="w-full h-px bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent my-2"></div>
                <button 
                  onClick={() => handleNavigation('contact')}
                  className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-6 py-4 rounded-full hover:from-yellow-600 hover:to-yellow-700 active:from-yellow-700 active:to-yellow-800 transition-all duration-300 font-semibold text-center text-lg min-h-[56px] shadow-lg hover:shadow-yellow-400/25"
                >
                  Begin Together
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Modals */}
      <PortfolioModal 
        isOpen={activeModal === 'portfolio'} 
        onClose={() => setActiveModal(null)} 
      />
      <ServicesModal 
        isOpen={activeModal === 'services'} 
        onClose={() => setActiveModal(null)} 
      />
      <AboutModal 
        isOpen={activeModal === 'about'} 
        onClose={() => setActiveModal(null)} 
      />
      <ContactModal 
        isOpen={activeModal === 'contact'} 
        onClose={() => setActiveModal(null)} 
      />
    </>
  );
};

export default ScrollAwareNavbar;
