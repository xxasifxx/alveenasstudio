
import React from 'react';
import MobileModal from './MobileModal';
import AboutSection from './AboutSection';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AboutModal = ({ isOpen, onClose }: AboutModalProps) => {
  return (
    <MobileModal
      isOpen={isOpen}
      onClose={onClose}
      title="About Alveena"
    >
      <AboutSection />
    </MobileModal>
  );
};

export default AboutModal;
