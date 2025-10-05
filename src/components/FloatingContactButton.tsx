import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

interface FloatingContactButtonProps {
  onContactClick: () => void;
}

const FloatingContactButton: React.FC<FloatingContactButtonProps> = ({ onContactClick }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  // Show button after scrolling down a bit
  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = () => {
    if (isExpanded) {
      // If expanded, clicking the main button will trigger the contact action
      onContactClick();
      setIsExpanded(false);
    } else {
      // If not expanded, clicking will expand the options
      setIsExpanded(true);
    }
  };

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open('https://wa.me/923460346072?text=Hi!%20I%27m%20interested%20in%20your%20photography%20services.', '_blank');
  };

  const handleCallClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open('tel:+923460346072', '_self');
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
        >
          {/* Quick contact options that appear when expanded */}
          <AnimatePresence>
            {isExpanded && (
              <>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="mb-2"
                >
                  <Button
                    size="sm"
                    onClick={handleCallClick}
                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-4 shadow-lg"
                  >
                    Call Now
                  </Button>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 10 }}
                  transition={{ duration: 0.2, delay: 0.05 }}
                  className="mb-2"
                >
                  <Button
                    size="sm"
                    onClick={handleWhatsAppClick}
                    className="bg-green-600 hover:bg-green-700 text-white rounded-full px-4 shadow-lg"
                  >
                    WhatsApp
                  </Button>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Main floating button */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              size="lg"
              onClick={handleClick}
              className={`rounded-full shadow-lg ${
                isExpanded 
                  ? 'bg-gray-700 hover:bg-gray-800' 
                  : 'bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700'
              } p-4 h-14 w-14 flex items-center justify-center`}
              aria-label={isExpanded ? "Close contact options" : "Open contact options"}
            >
              {isExpanded ? (
                <X className="h-6 w-6 text-white" />
              ) : (
                <MessageCircle className="h-6 w-6 text-white" />
              )}
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingContactButton;
