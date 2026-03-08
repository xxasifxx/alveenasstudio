import React, { useState, useEffect } from 'react';
import { Camera, Heart, Star } from '@/lib/icons';
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/use-mobile';
import { useModal } from '@/hooks/useModal';
import { scrollToElement } from '@/utils/dom';
import PortfolioModal from './PortfolioModal';
import ContactModal from './ContactModal';

const Hero = () => {
  const [currentText, setCurrentText] = useState(0);
  const { activeModal, openModal, closeModal, isModalOpen } = useModal();
  const isMobile = useIsMobile();

  const heroTexts = [
    "Capturing Life's Precious Moments",
    "Embracing Joy Through the Lens",
    "Where Tradition Meets Timeless Photography",
    "Sacred Moments, Preserved Forever"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % heroTexts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handlePortfolioClick = () => {
    window.open('https://instagram.com/alveenasphotography', '_blank', 'noopener,noreferrer');
  };

  const handleContactClick = () => {
    window.open('https://wa.me/923460346072?text=Assalam%20o%20Alaikum!%20I%20would%20like%20to%20book%20a%20photography%20session.', '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <div id="home" className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden pt-24">
        {/* Enhanced Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23D4A574%22%20fill-opacity%3D%220.6%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%221.5%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 border border-yellow-400/20 rounded-full opacity-30"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 border border-yellow-400/30 rounded-full opacity-40"></div>
        <div className="absolute top-1/2 left-20 w-2 h-2 bg-yellow-400 rounded-full opacity-60"></div>
        <div className="absolute top-1/3 right-32 w-1 h-1 bg-yellow-300 rounded-full opacity-80"></div>

        {/* Main Content */}
        <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-96px)] px-8">
          <div className="text-center max-w-5xl mx-auto">
            {/* Main Heading with Enhanced Animation */}
            <div className="mb-8 relative">
              <h1 className="text-6xl md:text-8xl font-ballet mb-4 leading-tight">
                <span className="gold-text-gradient-alt block animate-fade-in">
                  {heroTexts[currentText].split(' ').slice(0, 2).join(' ')}
                </span>
                <span className="gold-text-gradient block animate-fade-in animation-delay-200">
                  {heroTexts[currentText].split(' ').slice(2).join(' ')}
                </span>
              </h1>
              
              {/* Ornate underline */}
              <div className="flex justify-center mt-6">
                <div className="w-32 h-px bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>
              </div>
            </div>
            
            {/* Enhanced Subtitle */}
            <p className="text-2xl md:text-3xl text-gray-300 mb-16 font-playfair italic max-w-4xl mx-auto leading-relaxed">
              "Connecting Hearts to the Celebration of South Asian Traditions"
            </p>

            {/* Enhanced Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
              <Button 
                onClick={handlePortfolioClick}
                size="lg" 
                className="bg-gradient-to-r from-yellow-500 via-yellow-600 to-yellow-700 hover:from-yellow-600 hover:via-yellow-700 hover:to-yellow-800 text-black px-10 py-4 text-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-yellow-500/25 ornate-border"
              >
                <Camera className="mr-2 h-5 w-5" />
                View Portfolio →
              </Button>
              <Button 
                onClick={handleContactClick}
                size="lg" 
                variant="outline" 
                className="border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black px-10 py-4 text-xl font-semibold transition-all duration-300 hover:scale-105 bg-transparent backdrop-blur-sm ornate-border"
              >
                <Heart className="mr-2 h-5 w-5" />
                Book Session
              </Button>
            </div>

            {/* Enhanced Service Highlights */}
            <div className="grid md:grid-cols-3 gap-10 mb-20">
              <div className="text-center group cursor-pointer">
                <div className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/10 p-6 rounded-xl border border-yellow-400/20 hover:border-yellow-400/40 transition-all duration-300 hover:scale-105">
                  <Heart className="w-10 h-10 text-yellow-400 mb-4 mx-auto group-hover:scale-110 transition-transform" />
                  <h3 className="text-yellow-400 font-semibold text-xl mb-3 font-playfair">Weddings</h3>
                  <p className="text-gray-400">Cultural ceremonies & sacred celebrations</p>
                </div>
              </div>
              
              <div className="text-center group cursor-pointer">
                <div className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/10 p-6 rounded-xl border border-yellow-400/20 hover:border-yellow-400/40 transition-all duration-300 hover:scale-105">
                  <Camera className="w-10 h-10 text-yellow-400 mb-4 mx-auto group-hover:scale-110 transition-transform" />
                  <h3 className="text-yellow-400 font-semibold text-xl mb-3 font-playfair">Portraits</h3>
                  <p className="text-gray-400">Family legacies & personal milestones</p>
                </div>
              </div>
              
              <div className="text-center group cursor-pointer">
                <div className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/10 p-6 rounded-xl border border-yellow-400/20 hover:border-yellow-400/40 transition-all duration-300 hover:scale-105">
                  <Star className="w-10 h-10 text-yellow-400 mb-4 mx-auto group-hover:scale-110 transition-transform" />
                  <h3 className="text-yellow-400 font-semibold text-xl mb-3 font-playfair">Events</h3>
                  <p className="text-gray-400">Special occasions & traditions</p>
                </div>
              </div>
            </div>

            {/* Enhanced Contact Info */}
            <div className="text-center">
              <div className="bg-gradient-to-r from-transparent via-yellow-400/10 to-transparent p-6 rounded-xl border border-yellow-400/20">
                <div className="flex flex-col sm:flex-row gap-8 justify-center items-center text-gray-400">
                  <a href="tel:+923460346072" className="hover:text-yellow-400 transition-colors flex items-center gap-2 group">
                    <span className="text-xl group-hover:scale-110 transition-transform">📞</span>
                    0346 0346072
                  </a>
                  <a href="https://wa.me/923460346072" className="hover:text-yellow-400 transition-colors flex items-center gap-2 group">
                    <span className="text-xl group-hover:scale-110 transition-transform">💬</span>
                    WhatsApp
                  </a>
                  <a href="https://instagram.com/alveenasphotography" className="hover:text-yellow-400 transition-colors flex items-center gap-2 group">
                    <span className="text-xl group-hover:scale-110 transition-transform">📸</span>
                    @AlveenasPhotography
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <PortfolioModal 
        isOpen={isModalOpen('portfolio')} 
        onClose={closeModal} 
      />
      <ContactModal 
        isOpen={isModalOpen('contact')} 
        onClose={closeModal} 
      />
    </>
  );
};

export default Hero;
