import React from 'react';
import { motion } from 'framer-motion';
import { Users, Heart, Shield } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface CommunityStandingAssessmentStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const CommunityStandingAssessmentStep: React.FC<CommunityStandingAssessmentStepProps> = ({ 
  consultationState,
  onSelection, 
  onNext 
}) => {
  const handleStandingSelect = (standing: ConsultationState['communityStanding']) => {
    onSelection({ communityStanding: standing });
    onNext();
  };

  const decisionMakerContext = consultationState.decisionMaker === 'grandmother' ? 'Dadi' :
                                consultationState.decisionMaker === 'mother' ? 'Ammi' :
                                consultationState.decisionMaker === 'father' ? 'Abbu' : 'your family';

  const standings = [
    {
      id: 'very-important' as const,
      icon: Shield,
      title: 'Community Reputation Matters Deeply',
      description: `${decisionMakerContext === 'Dadi' || decisionMakerContext === 'Ammi' || decisionMakerContext === 'Abbu' 
                      ? `${decisionMakerContext} cares about` 
                      : 'Your family cares about'} what the community thinks`,
      approach: 'We provide community references and emphasize dignified representation'
    },
    {
      id: 'somewhat-important' as const,
      icon: Users,
      title: 'Community Standing Matters',
      description: 'Respectful representation is important, but not the top priority',
      approach: 'Balanced approach with cultural respect'
    },
    {
      id: 'not-important' as const,
      icon: Heart,
      title: 'Focus is on Our Family',
      description: 'What matters most is capturing your family moments authentically',
      approach: 'Personal storytelling emphasis'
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
        <Users className="w-12 h-12 mx-auto mb-4 text-primary" />
        <h2 className="text-3xl font-playfair text-primary mb-3">
          How Important Is Community Standing?
        </h2>
        <p className="text-lg text-muted-foreground">
          Understanding this helps us emphasize the right aspects of our service
        </p>
      </div>

      <div className="space-y-4">
        {standings.map((standing) => {
          const Icon = standing.icon;
          return (
            <Card
              key={standing.id}
              className="p-6 cursor-pointer hover:border-primary transition-all group"
              onClick={() => handleStandingSelect(standing.id)}
            >
              <div className="flex items-start gap-4">
                <Icon className="w-8 h-8 text-primary flex-shrink-0 group-hover:scale-110 transition-transform" />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">{standing.title}</h3>
                  <p className="text-muted-foreground mb-2">{standing.description}</p>
                  <p className="text-sm text-primary/80 italic">Our approach: {standing.approach}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {consultationState.communityStanding === 'very-important' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-6 p-6 bg-primary/10 rounded-xl"
        >
          <h3 className="text-lg font-semibold mb-3">Community Trust Matters to Us Too</h3>
          <p className="text-muted-foreground mb-4">
            We understand that {decisionMakerContext}'s reputation in the community is precious. 
            That's why we can provide references from local families and show you how we maintain 
            the highest standards of dignity and respect.
          </p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>✓ References from respected community families</li>
            <li>✓ Mosque and community endorsements available</li>
            <li>✓ Professional representation that honors your family name</li>
            <li>✓ Cultural protocols that reflect well on your family</li>
          </ul>
        </motion.div>
      )}
    </motion.div>
  );
};

export default CommunityStandingAssessmentStep;
