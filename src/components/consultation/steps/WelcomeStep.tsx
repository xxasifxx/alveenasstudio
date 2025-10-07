import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Heart, Camera, Sparkles } from 'lucide-react';

import { ConsultationState } from '@/types/ConsultationTypes';

interface WelcomeStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const WelcomeStep: React.FC<WelcomeStepProps> = ({ onNext }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="max-w-4xl mx-auto text-center"
    >
      <div className="mb-8">
        <Camera className="w-16 h-16 text-primary mx-auto mb-6 opacity-90" />
        <h1 className="text-4xl md:text-5xl font-playfair text-primary mb-4 leading-tight">
          Sacred Moments Photography
        </h1>
        <p className="text-xl text-primary/80 font-playfair italic mb-3">
          Pakistani Wedding & Cultural Photography
        </p>
        <p className="text-muted-foreground font-playfair max-w-2xl mx-auto">
          Modern Pakistani female photographer preserving your family's most treasured celebrations
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="bg-black/40 backdrop-blur-sm rounded-xl p-6 border border-primary/30">
          <Heart className="w-10 h-10 text-primary mx-auto mb-3" />
          <h3 className="text-lg font-playfair text-primary mb-2">Cultural Understanding</h3>
          <p className="text-sm text-foreground/70 font-playfair">
            Islamic traditions, family values, and privacy respected
          </p>
        </div>
        <div className="bg-black/40 backdrop-blur-sm rounded-xl p-6 border border-primary/30">
          <Camera className="w-10 h-10 text-primary mx-auto mb-3" />
          <h3 className="text-lg font-playfair text-primary mb-2">Female Photographer</h3>
          <p className="text-sm text-foreground/70 font-playfair">
            Ladies-only events and female comfort guaranteed
          </p>
        </div>
        <div className="bg-black/40 backdrop-blur-sm rounded-xl p-6 border border-primary/30">
          <Sparkles className="w-10 h-10 text-primary mx-auto mb-3" />
          <h3 className="text-lg font-playfair text-primary mb-2">Artistic Excellence</h3>
          <p className="text-sm text-foreground/70 font-playfair">
            Museum-quality documentation of your family legacy
          </p>
        </div>
      </div>

      <Button
        onClick={onNext}
        size="lg"
        className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-6 text-lg font-playfair"
      >
        Begin Your Consultation
      </Button>
    </motion.div>
  );
};

export default WelcomeStep;
