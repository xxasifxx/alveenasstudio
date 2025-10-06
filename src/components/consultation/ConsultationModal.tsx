import React from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import ConsultationFlow from './ConsultationFlow';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto bg-black/95 backdrop-blur-xl border-primary/30 p-0">
        <div className="p-6 md:p-12">
          <ConsultationFlow />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ConsultationModal;
