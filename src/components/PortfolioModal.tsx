
import React from 'react';
import MobileModal from './MobileModal';
import PortfolioSection from './PortfolioSection';

interface PortfolioModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PortfolioModal = ({ isOpen, onClose }: PortfolioModalProps) => {
  return (
    <MobileModal
      isOpen={isOpen}
      onClose={onClose}
      title="Portfolio Gallery"
      className="p-0"
    >
      <div className="max-h-[70vh] overflow-y-auto">
        <PortfolioSection />
      </div>
    </MobileModal>
  );
};

export default PortfolioModal;
