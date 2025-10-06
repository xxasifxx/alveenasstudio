import React, { useState } from 'react';
import { motion, Reorder } from 'framer-motion';
import { GripVertical, Heart, Palette, Users, Sparkles, TrendingUp, DollarSign, Shield } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';
import { getToneForDecisionMaker } from '@/utils/toneAdapter';

interface PriorityRankingStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const priorityOptions = [
  { id: 'cultural-authenticity', label: 'Cultural Authenticity', icon: Heart, color: 'text-rose-500' },
  { id: 'artistic-excellence', label: 'Artistic Excellence', icon: Palette, color: 'text-purple-500' },
  { id: 'family-inclusion', label: 'Family Inclusion', icon: Users, color: 'text-blue-500' },
  { id: 'religious-sensitivity', label: 'Religious Sensitivity', icon: Sparkles, color: 'text-amber-500' },
  { id: 'modern-aesthetic', label: 'Modern Aesthetic', icon: TrendingUp, color: 'text-cyan-500' },
  { id: 'community-standing', label: 'Community Standing', icon: Shield, color: 'text-indigo-500' },
  { id: 'budget-consciousness', label: 'Budget Consciousness', icon: DollarSign, color: 'text-green-500' }
];

const PriorityRankingStep: React.FC<PriorityRankingStepProps> = ({
  consultationState,
  onSelection,
  onNext
}) => {
  const [priorities, setPriorities] = useState(priorityOptions);
  const tone = getToneForDecisionMaker(consultationState.decisionMaker);

  const handleContinue = () => {
    const rankedIds = priorities.map(p => p.id);
    onSelection({ prioritiesRanked: rankedIds });
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <div className="text-center space-y-4">
        <h3 className="text-3xl font-playfair gold-text-gradient">
          What Matters Most to You?
        </h3>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          {tone.emphasis === 'family-honor'
            ? 'Rank these values to help us serve with respectful understanding. Your top 3 ensure we honor your family priorities.'
            : tone.emphasis === 'traditional-respect'
            ? 'Share your value priorities so we can align with your cultural authenticity and heritage preservation.'
            : tone.emphasis === 'professional-competency'
            ? 'Priority ranking ensures professional resource allocation aligned with your investment objectives.'
            : 'Drag to reorder these values from most to least important. Your top 3 will guide our approach.'}
        </p>
      </div>

      <div className="max-w-2xl mx-auto">
        <Reorder.Group axis="y" values={priorities} onReorder={setPriorities} className="space-y-3">
          {priorities.map((priority, index) => {
            const Icon = priority.icon;
            return (
              <Reorder.Item key={priority.id} value={priority}>
                <motion.div
                  className={`bg-card/50 backdrop-blur-sm border rounded-xl p-4 cursor-move hover:border-primary/50 transition-all ${
                    index < 3 ? 'border-primary/30 bg-primary/5' : 'border-border'
                  }`}
                  whileHover={{ scale: 1.01 }}
                >
                  <div className="flex items-center gap-4">
                    <GripVertical className="w-5 h-5 text-muted-foreground" />
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold">
                      {index + 1}
                    </div>
                    <Icon className={`w-6 h-6 ${priority.color}`} />
                    <span className="font-semibold text-foreground flex-1">
                      {priority.label}
                    </span>
                    {index < 3 && (
                      <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                        Top Priority
                      </span>
                    )}
                  </div>
                </motion.div>
              </Reorder.Item>
            );
          })}
        </Reorder.Group>

        <div className="mt-8 flex justify-center">
          <Button 
            onClick={handleContinue}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            Continue
            <ChevronRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default PriorityRankingStep;
