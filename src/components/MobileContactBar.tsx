import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/use-mobile';

interface MobileContactBarProps {
  currentPage?: string;
  packageDetails?: string;
}

const MobileContactBar: React.FC<MobileContactBarProps> = ({ 
  currentPage = 'website',
  packageDetails 
}) => {
  const isMobile = useIsMobile();

  // Don't render on desktop
  if (!isMobile) return null;

  const generateWhatsAppMessage = () => {
    let message = `Hi! I'm interested in photography services`;
    
    if (currentPage === 'family-return') {
      message = `Hi! I'm a returning client interested in extended family photography services`;
    } else if (currentPage === 'bronze-dignity') {
      message = `Hi! I'm interested in your Bronze tier photography packages`;
    } else if (currentPage === 'doctor-families') {
      message = `Hi! As a medical professional, I'm looking for sophisticated photography services`;
    } else if (currentPage === 'premium-families') {
      message = `Hi! I'm interested in your premium photography packages`;
    }
    
    if (packageDetails) {
      message += `\n\nPackage Interest:\n${packageDetails}`;
    }
    
    message += `\n\nI found you through your website. When would be a good time to discuss my photography needs?`;
    
    return encodeURIComponent(message);
  };

  const handleWhatsAppClick = () => {
    const message = generateWhatsAppMessage();
    const whatsappUrl = `https://wa.me/923275324081?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  const handlePhoneCall = () => {
    window.open('tel:+923275324081', '_self');
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-r from-gray-900 to-black border-t border-yellow-400/30 p-4 safe-area-bottom">
      <div className="max-w-sm mx-auto grid grid-cols-2 gap-3">
        {/* WhatsApp Button */}
        <Button
          onClick={handleWhatsAppClick}
          className="h-14 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl flex items-center justify-center gap-3 transition-all duration-200 active:scale-95"
          aria-label="Contact via WhatsApp"
        >
          <MessageCircle className="h-6 w-6 flex-shrink-0" />
          <div className="flex flex-col items-start">
            <span className="text-sm font-bold">WhatsApp</span>
            <span className="text-xs opacity-90">Quick Chat</span>
          </div>
        </Button>

        {/* Phone Call Button */}
        <Button
          onClick={handlePhoneCall}
          className="h-14 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl flex items-center justify-center gap-3 transition-all duration-200 active:scale-95"
          aria-label="Call directly"
        >
          <Phone className="h-6 w-6 flex-shrink-0" />
          <div className="flex flex-col items-start">
            <span className="text-sm font-bold">Call Now</span>
            <span className="text-xs opacity-90">Direct Line</span>
          </div>
        </Button>
      </div>
      
      {/* Phone number display */}
      <div className="text-center mt-2">
        <span className="text-xs text-gray-400">
          +92 327 532 4081 • Available 9 AM - 9 PM
        </span>
      </div>
    </div>
  );
};

export default MobileContactBar;