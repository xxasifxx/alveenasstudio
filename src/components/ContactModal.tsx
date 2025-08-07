import React, { Suspense, lazy } from 'react';
import MobileModal from './MobileModal';
import { ComponentSkeleton } from './LoadingFallbacks';

// Lazy load ContactSection to avoid dual import conflict
const ContactSection = lazy(() => import('./ContactSection'));

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal = ({ isOpen, onClose }: ContactModalProps) => {
  return (
    <MobileModal
      isOpen={isOpen}
      onClose={onClose}
      title="Get In Touch"
    >
      <Suspense fallback={<ComponentSkeleton />}>
        <ContactSection />
      </Suspense>
    </MobileModal>
  );
};

export default ContactModal;
