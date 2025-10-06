import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import PortfolioModal from './PortfolioModal';
import ServicesModal from './ServicesModal';
import AboutModal from './AboutModal';
import ContactModal from './ContactModal';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from './ui/navigation-menu';

const ScrollAwareNavbar = () => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';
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
                  <span className="font-ballet gold-text-gradient group-hover:scale-105 transition-transform font-medium text-4xl block transform -ml-14 px-0">
                    Alveena's
                  </span>
                </div>
                <span className="font-playfair text-xs tracking-wider uppercase text-yellow-400 -mt-5 ml-2">
                  Photography
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              {!isHomePage && (
                <>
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
                    onClick={() => handleNavigation('about')}
                    className="text-white hover:text-yellow-400 transition-colors font-playfair"
                  >
                    Our Story
                  </button>
                </>
              )}
              
              {/* Your Journey Dropdown */}
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="bg-transparent text-white hover:text-yellow-400 hover:bg-white/5 data-[state=open]:bg-white/5 font-playfair">
                      Your Journey
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="bg-black/95 backdrop-blur-sm border border-yellow-400/20">
                      <div className="w-64 p-4">
                        <Link
                          to="/premium-families"
                          className="block px-4 py-3 text-white hover:text-yellow-400 hover:bg-white/5 rounded transition-colors font-playfair"
                        >
                          Premium Families
                        </Link>
                        <Link
                          to="/professional-families"
                          className="block px-4 py-3 text-white hover:text-yellow-400 hover:bg-white/5 rounded transition-colors font-playfair"
                        >
                          Professional Families
                        </Link>
                        <Link
                          to="/budget-conscious"
                          className="block px-4 py-3 text-white hover:text-yellow-400 hover:bg-white/5 rounded transition-colors font-playfair"
                        >
                          Budget Conscious
                        </Link>
                        <Link
                          to="/family-loyalty"
                          className="block px-4 py-3 text-white hover:text-yellow-400 hover:bg-white/5 rounded transition-colors font-playfair"
                        >
                          Family Loyalty
                        </Link>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>

              {/* Dignitas System Dropdown */}
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="bg-transparent text-white hover:text-yellow-400 hover:bg-white/5 data-[state=open]:bg-white/5 font-playfair">
                      Dignitas System
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="bg-black/95 backdrop-blur-sm border border-yellow-400/20">
                      <div className="w-64 p-4">
                        <div className="px-4 py-2 text-yellow-400 text-sm font-semibold uppercase tracking-wider">
                          The Atelier
                        </div>
                        <Link
                          to="/dignitas-luxury-adventures"
                          className="block px-4 py-3 text-white hover:text-yellow-400 hover:bg-white/5 rounded transition-colors font-playfair"
                        >
                          Luxury Adventures
                        </Link>
                        <Link
                          to="/dignitas-romantic-getaway"
                          className="block px-4 py-3 text-white hover:text-yellow-400 hover:bg-white/5 rounded transition-colors font-playfair"
                        >
                          Romantic Getaway
                        </Link>
                        <div className="h-px bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent my-3"></div>
                        <div className="px-4 py-2 text-yellow-400 text-sm font-semibold uppercase tracking-wider">
                          The Encounters
                        </div>
                        <Link
                          to="/hospitality-proposal"
                          className="block px-4 py-3 text-white hover:text-yellow-400 hover:bg-white/5 rounded transition-colors font-playfair"
                        >
                          Cultural Gatherings
                        </Link>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>

              {/* About Dignitas Dropdown */}
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="bg-transparent text-white hover:text-yellow-400 hover:bg-white/5 data-[state=open]:bg-white/5 font-playfair">
                      About Dignitas
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="bg-black/95 backdrop-blur-sm border border-yellow-400/20">
                      <div className="w-64 p-4">
                        <Link
                          to="/dignitas-vision"
                          className="block px-4 py-3 text-white hover:text-yellow-400 hover:bg-white/5 rounded transition-colors font-playfair"
                        >
                          Vision & Strategy
                        </Link>
                        <Link
                          to="/pcp-certification"
                          className="block px-4 py-3 text-white hover:text-yellow-400 hover:bg-white/5 rounded transition-colors font-playfair"
                        >
                          PCP Certification
                        </Link>
                        <Link
                          to="/join-dignitas"
                          className="block px-4 py-3 text-white hover:text-yellow-400 hover:bg-white/5 rounded transition-colors font-playfair"
                        >
                          Careers
                        </Link>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>

              {/* Strategic Partners Dropdown */}
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="bg-transparent text-white hover:text-yellow-400 hover:bg-white/5 data-[state=open]:bg-white/5 font-playfair">
                      Strategic Partners
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="bg-black/95 backdrop-blur-sm border border-yellow-400/20">
                      <div className="w-64 p-4">
                        <Link
                          to="/partnership-proposal"
                          className="block px-4 py-3 text-white hover:text-yellow-400 hover:bg-white/5 rounded transition-colors font-playfair"
                        >
                          Digital Heritage OS
                        </Link>
                        <p className="px-4 py-1 text-xs text-gray-400">Odoo Infrastructure Partnership</p>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
              
              {/* Quick Contact Options */}
              <div className="flex items-center space-x-2">
                <Button
                  size="sm"
                  onClick={() => window.open('tel:+923460346072', '_self')}
                  className="bg-transparent border border-yellow-400 text-yellow-400 hover:bg-yellow-400/10 rounded-full"
                  title="Call Now"
                >
                  <Phone className="h-4 w-4 mr-1" />
                  <span className="text-xs">Call</span>
                </Button>
                <Button
                  size="sm"
                  onClick={() => window.open('https://wa.me/923460346072', '_blank')}
                  className="bg-transparent border border-yellow-400 text-yellow-400 hover:bg-yellow-400/10 rounded-full"
                  title="WhatsApp"
                >
                  <MessageCircle className="h-4 w-4 mr-1" />
                  <span className="text-xs">WhatsApp</span>
                </Button>
              </div>
              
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
                {!isHomePage && (
                  <>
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
                      onClick={() => handleNavigation('about')}
                      className="text-white hover:text-yellow-400 active:text-yellow-300 transition-colors font-playfair text-left py-3 px-2 rounded-lg hover:bg-yellow-400/10 active:bg-yellow-400/20 min-h-[48px] flex items-center"
                    >
                      <span className="text-lg">Our Story</span>
                    </button>
                    <div className="w-full h-px bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent my-2"></div>
                  </>
                )}
                
                {/* Mobile Your Journey Section */}
                <div className="space-y-2">
                  <p className="text-yellow-400 font-playfair font-semibold text-sm uppercase tracking-wider">Your Journey</p>
                  <Link
                    to="/premium-families"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block pl-4 text-white hover:text-yellow-400 transition-colors py-2 font-playfair"
                  >
                    Premium Families
                  </Link>
                  <Link
                    to="/professional-families"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block pl-4 text-white hover:text-yellow-400 transition-colors py-2 font-playfair"
                  >
                    Professional Families
                  </Link>
                  <Link
                    to="/budget-conscious"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block pl-4 text-white hover:text-yellow-400 transition-colors py-2 font-playfair"
                  >
                    Budget Conscious
                  </Link>
                  <Link
                    to="/family-loyalty"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block pl-4 text-white hover:text-yellow-400 transition-colors py-2 font-playfair"
                  >
                    Family Loyalty
                  </Link>
                </div>

                <div className="w-full h-px bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent my-2"></div>

                {/* Mobile Dignitas System Section */}
                <div className="space-y-2">
                  <p className="text-yellow-400 font-playfair font-semibold text-sm uppercase tracking-wider">Dignitas System</p>
                  <p className="pl-4 text-yellow-400/80 text-xs font-semibold uppercase tracking-wider">The Atelier</p>
                  <Link
                    to="/dignitas-luxury-adventures"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block pl-8 text-white hover:text-yellow-400 transition-colors py-2 font-playfair"
                  >
                    Luxury Adventures
                  </Link>
                  <Link
                    to="/dignitas-romantic-getaway"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block pl-8 text-white hover:text-yellow-400 transition-colors py-2 font-playfair"
                  >
                    Romantic Getaway
                  </Link>
                  <p className="pl-4 text-yellow-400/80 text-xs font-semibold uppercase tracking-wider mt-3">The Encounters</p>
                  <Link
                    to="/hospitality-proposal"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block pl-8 text-white hover:text-yellow-400 transition-colors py-2 font-playfair"
                  >
                    Cultural Gatherings
                  </Link>
                </div>

                <div className="w-full h-px bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent my-2"></div>

                {/* Mobile About Dignitas Section */}
                <div className="space-y-2">
                  <p className="text-yellow-400 font-playfair font-semibold text-sm uppercase tracking-wider">About Dignitas</p>
                  <Link
                    to="/dignitas-vision"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block pl-4 text-white hover:text-yellow-400 transition-colors py-2 font-playfair"
                  >
                    Vision & Strategy
                  </Link>
                  <Link
                    to="/pcp-certification"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block pl-4 text-white hover:text-yellow-400 transition-colors py-2 font-playfair"
                  >
                    PCP Certification
                  </Link>
                  <Link
                    to="/join-dignitas"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block pl-4 text-white hover:text-yellow-400 transition-colors py-2 font-playfair"
                  >
                    Careers
                  </Link>
                </div>

                <div className="w-full h-px bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent my-2"></div>

                {/* Mobile Strategic Partners Section */}
                <div className="space-y-2">
                  <p className="text-yellow-400 font-playfair font-semibold text-sm uppercase tracking-wider">Strategic Partners</p>
                  <Link
                    to="/partnership-proposal"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block pl-4 text-white hover:text-yellow-400 transition-colors py-2 font-playfair"
                  >
                    Digital Heritage OS
                  </Link>
                  <p className="pl-4 text-xs text-gray-400">Odoo Infrastructure Partnership</p>
                </div>
                
                <div className="w-full h-px bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent my-2"></div>
                
                {/* Quick Contact Options for Mobile */}
                <div className="flex justify-between gap-2 mb-3">
                  <Button
                    onClick={() => window.open('tel:+923334567890', '_self')}
                    className="flex-1 bg-transparent border border-yellow-400 text-yellow-400 hover:bg-yellow-400/10 rounded-lg py-3"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Call Now
                  </Button>
                  <Button
                    onClick={() => window.open('https://wa.me/923334567890', '_blank')}
                    className="flex-1 bg-transparent border border-green-500 text-green-500 hover:bg-green-500/10 rounded-lg py-3"
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    WhatsApp
                  </Button>
                </div>
                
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
