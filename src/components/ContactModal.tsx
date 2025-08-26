import React, { Suspense, lazy } from 'react';
import MobileModal from './MobileModal';
import { ComponentSkeleton } from './LoadingFallbacks';

// Lazy load EnhancedContactSection to avoid dual import conflict
const EnhancedContactSection = lazy(() => import('./EnhancedContactSection'));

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
        <EnhancedContactSection audience="general" />
      </Suspense>
    </MobileModal>
  );
};

export default ContactModal;
