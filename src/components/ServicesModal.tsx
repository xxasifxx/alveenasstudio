
import React from 'react';
import MobileModal from './MobileModal';
import ServicesSection from './ServicesSection';

interface ServicesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ServicesModal = ({ isOpen, onClose }: ServicesModalProps) => {
  return (
    <MobileModal
      isOpen={isOpen}
      onClose={onClose}
      title="Photography Services"
    >
      <ServicesSection />
    </MobileModal>
  );
};

export default ServicesModal;
