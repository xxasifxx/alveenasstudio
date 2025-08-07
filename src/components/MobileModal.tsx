import React from 'react';
import { X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface MobileModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  className?: string;
}

const MobileModal = ({ isOpen, onClose, title, children, className = "" }: MobileModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={`sm:max-w-4xl max-h-[85vh] md:max-h-[90vh] overflow-y-auto bg-black/95 border-yellow-400/20 ${className}`}>
        <DialogHeader className="flex flex-row items-center justify-between border-b border-yellow-400/20 pb-4">
          <DialogTitle className="text-2xl font-playfair gold-text-gradient">
            {title}
          </DialogTitle>
          <button
            onClick={onClose}
            className="text-yellow-400 hover:text-yellow-300 transition-colors p-2"
          >
            <X size={24} />
          </button>
        </DialogHeader>
        <div className="mt-6">
          {children}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MobileModal;
