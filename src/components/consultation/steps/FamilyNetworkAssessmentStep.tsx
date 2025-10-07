import React from 'react';
import { motion } from 'framer-motion';
import { Users, Network, UserPlus } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface FamilyNetworkAssessmentStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const FamilyNetworkAssessmentStep: React.FC<FamilyNetworkAssessmentStepProps> = ({ 
  consultationState,
  onSelection, 
  onNext 
}) => {
  const handleNetworkSelect = (size: ConsultationState['familyNetworkSize']) => {
    const referralPotential = size === 'large' ? 'high' : size === 'medium' ? 'medium' : 'low';
    onSelection({ 
      familyNetworkSize: size,
      referralPotential
    });
    onNext();
  };

  const networks = [
    {
      id: 'large' as const,
      icon: Network,
      title: 'Large Extended Family',
      description: 'Many cousins, aunts, uncles - always celebrations happening',
      benefit: 'Multi-event partnership potential, family referral network'
    },
    {
      id: 'medium' as const,
      icon: Users,
      title: 'Close Family Circle',
      description: 'Immediate family and some extended relatives',
      benefit: 'Potential for additional family events'
    },
    {
      id: 'small' as const,
      icon: UserPlus,
      title: 'Intimate Family',
      description: 'Mainly immediate family members',
      benefit: 'Deep personal connection and attention'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto p-6"
    >
      <div className="text-center mb-8">
        <Network className="w-12 h-12 mx-auto mb-4 text-primary" />
        <h2 className="text-3xl font-playfair text-primary mb-3">
          Tell Us About Your Family Network
        </h2>
        <p className="text-lg text-muted-foreground">
          This helps us understand potential for ongoing family partnerships
        </p>
      </div>

      <div className="space-y-4">
        {networks.map((network) => {
          const Icon = network.icon;
          return (
            <Card
              key={network.id}
              className="p-6 cursor-pointer hover:border-primary transition-all group"
              onClick={() => handleNetworkSelect(network.id)}
            >
              <div className="flex items-start gap-4">
                <Icon className="w-8 h-8 text-primary flex-shrink-0 group-hover:scale-110 transition-transform" />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">{network.title}</h3>
                  <p className="text-muted-foreground mb-2">{network.description}</p>
                  <p className="text-sm text-primary/80 italic">{network.benefit}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {consultationState.familyNetworkSize === 'large' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-6 p-6 bg-primary/10 rounded-xl"
        >
          <h3 className="text-lg font-semibold mb-3">Family Partnership Benefits</h3>
          <p className="text-muted-foreground mb-4">
            Large families often become long-term partners with us, documenting multiple celebrations across years.
          </p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>✓ Multi-event discounts for family celebrations</li>
            <li>✓ Priority booking for family members</li>
            <li>✓ Consistent style across all family documentation</li>
            <li>✓ Potential Dignitas family partnership consideration</li>
          </ul>
        </motion.div>
      )}
    </motion.div>
  );
};

export default FamilyNetworkAssessmentStep;
