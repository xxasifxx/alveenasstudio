import React from 'react';
import { motion } from 'framer-motion';
import { Users, UsersRound, Network, Briefcase, Award } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';
import { getToneForDecisionMaker } from '@/utils/toneAdapter';

interface FamilyDynamicsStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const FamilyDynamicsStep: React.FC<FamilyDynamicsStepProps> = ({
  consultationState,
  onSelection,
  onNext
}) => {
  const tone = getToneForDecisionMaker(consultationState.decisionMaker);
  
  const handleSelection = (dynamics: ConsultationState['familyDynamics']) => {
    onSelection({ familyDynamics: dynamics });
    setTimeout(() => onNext(), 300);
  };

  const dynamicsOptions: Array<{
    id: ConsultationState['familyDynamics'];
    title: string;
    description: string;
    icon: any;
    image: string;
  }> = [
    {
      id: 'close-immediate',
      title: 'Close Immediate Family',
      description: 'Simple coordination with parents and siblings',
      icon: Users,
      image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=600&q=80'
    },
    {
      id: 'large-extended',
      title: 'Large Extended Family',
      description: 'Cousins, aunts, uncles all involved',
      icon: UsersRound,
      image: 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=600&q=80'
    },
    {
      id: 'multiple-branches',
      title: 'Multiple Family Branches',
      description: 'Complex coordination across family groups',
      icon: Network,
      image: 'https://images.unsplash.com/photo-1475503572774-15a45e5d60b9?w=600&q=80'
    },
    {
      id: 'professional-community',
      title: 'Professional Community',
      description: 'Doctors, lawyers, business leaders attending',
      icon: Briefcase,
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&q=80'
    },
    {
      id: 'community-standing',
      title: 'Community Standing Important',
      description: 'Social reputation and image matters',
      icon: Award,
      image: 'https://images.unsplash.com/photo-1464047736614-af63643285bf?w=600&q=80'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <div className="text-center space-y-4">
        <h3 className="text-3xl font-playfair gold-text-gradient">
          Tell Us About Your Family
        </h3>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          {tone.emphasis === 'family-honor'
            ? 'Understanding your family dynamics helps us serve with respectful excellence and honor your family structure.'
            : tone.emphasis === 'traditional-respect'
            ? 'Share your family structure so we can honor cultural authenticity and respect elder wisdom in our coordination.'
            : tone.emphasis === 'professional-competency'
            ? 'Family dynamics inform our professional coordination strategy and resource allocation.'
            : 'Understanding your family dynamics helps us coordinate and capture what matters most.'}
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dynamicsOptions.map((option) => {
          const Icon = option.icon;
          return (
            <motion.button
              key={option.id}
              onClick={() => handleSelection(option.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="relative overflow-hidden border-2 border-gold-warm/30 hover:border-gold-warm rounded-xl p-8 text-left hover:shadow-lg hover:shadow-gold-warm/20 transition-all duration-300 group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background opacity-90"></div>
              <div className="absolute inset-0 opacity-30 group-hover:opacity-40 transition-opacity">
                <img 
                  src={option.image} 
                  alt={option.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-10">
                <Icon className="w-12 h-12 mb-4 text-gold-warm group-hover:scale-110 transition-transform" />
                <h4 className="text-xl font-semibold mb-2 text-foreground group-hover:text-gold-warm transition-colors font-playfair">
                  {option.title}
                </h4>
                <p className="text-muted-foreground text-sm font-playfair">
                  {option.description}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};

export default FamilyDynamicsStep;
