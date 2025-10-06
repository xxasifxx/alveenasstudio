import React from 'react';
import { motion } from 'framer-motion';
import { Users, UsersRound, Network, Briefcase, Award } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';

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
  const handleSelection = (dynamics: ConsultationState['familyDynamics']) => {
    onSelection({ familyDynamics: dynamics });
    setTimeout(() => onNext(), 300);
  };

  const dynamicsOptions: Array<{
    id: ConsultationState['familyDynamics'];
    title: string;
    description: string;
    icon: any;
    color: string;
  }> = [
    {
      id: 'close-immediate',
      title: 'Close Immediate Family',
      description: 'Simple coordination with parents and siblings',
      icon: Users,
      color: 'from-blue-500/20 to-cyan-500/20 border-blue-400/30'
    },
    {
      id: 'large-extended',
      title: 'Large Extended Family',
      description: 'Cousins, aunts, uncles all involved',
      icon: UsersRound,
      color: 'from-purple-500/20 to-pink-500/20 border-purple-400/30'
    },
    {
      id: 'multiple-branches',
      title: 'Multiple Family Branches',
      description: 'Complex coordination across family groups',
      icon: Network,
      color: 'from-orange-500/20 to-red-500/20 border-orange-400/30'
    },
    {
      id: 'professional-community',
      title: 'Professional Community',
      description: 'Doctors, lawyers, business leaders attending',
      icon: Briefcase,
      color: 'from-indigo-500/20 to-violet-500/20 border-indigo-400/30'
    },
    {
      id: 'community-standing',
      title: 'Community Standing Important',
      description: 'Social reputation and image matters',
      icon: Award,
      color: 'from-amber-500/20 to-yellow-500/20 border-amber-400/30'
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
          Understanding your family dynamics helps us coordinate and capture what matters most.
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
              className={`bg-gradient-to-br ${option.color} backdrop-blur-sm border rounded-xl p-8 text-left hover:shadow-lg transition-all duration-300 group`}
            >
              <Icon className="w-12 h-12 mb-4 text-primary group-hover:scale-110 transition-transform" />
              <h4 className="text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                {option.title}
              </h4>
              <p className="text-muted-foreground text-sm">
                {option.description}
              </p>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};

export default FamilyDynamicsStep;
