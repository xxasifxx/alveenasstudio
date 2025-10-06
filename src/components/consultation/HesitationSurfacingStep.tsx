import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DollarSign, Award, Clock, Users, XCircle, CheckCircle, ChevronRight } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface HesitationSurfacingStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const hesitationOptions = [
  {
    id: 'budget-concerns',
    title: 'Budget Concerns',
    description: 'Worried about cost or value',
    icon: DollarSign,
    color: 'from-amber-500/20 to-yellow-500/20 border-amber-400/30',
    resolution: 'Every budget is honored with equal dignity. We offer Bronze tier (₨70K+) to Platinum (₨300K+), and families at every level receive the same cultural respect and professional excellence.'
  },
  {
    id: 'quality-questions',
    title: 'Quality Questions',
    description: 'Need proof of expertise',
    icon: Award,
    color: 'from-purple-500/20 to-indigo-500/20 border-purple-400/30',
    resolution: 'We document this through our extensive portfolio, technical case studies, and family testimonials. Would you like to see examples from families with similar priorities?'
  },
  {
    id: 'timeline-worries',
    title: 'Timeline Worries',
    description: 'Concerned about delivery',
    icon: Clock,
    color: 'from-blue-500/20 to-cyan-500/20 border-blue-400/30',
    resolution: 'Our typical delivery is 4-6 weeks for curated galleries. Rush timelines are available with guaranteed delivery dates. We\'ve never missed a deadline in our history.'
  },
  {
    id: 'family-approval',
    title: 'Family Approval',
    description: 'Need elders to agree',
    icon: Users,
    color: 'from-rose-500/20 to-pink-500/20 border-rose-400/30',
    resolution: 'We have testimonials from grandmothers, mothers, and patriarchs who can speak to our cultural understanding and respectful approach. Would you like us to send examples your family can review?'
  },
  {
    id: 'vendor-trust',
    title: 'Vendor Trust Issues',
    description: 'Bad past experiences',
    icon: XCircle,
    color: 'from-red-500/20 to-orange-500/20 border-red-400/30',
    resolution: 'We understand vendor trauma. Our approach: clear contracts, milestone check-ins, real-time gallery previews, and a trust-rebuilding guarantee. What specifically went wrong before?'
  },
  {
    id: 'none',
    title: 'None - Ready to Proceed',
    description: 'No concerns, let\'s continue',
    icon: CheckCircle,
    color: 'from-green-500/20 to-emerald-500/20 border-green-400/30',
    resolution: null
  }
];

const HesitationSurfacingStep: React.FC<HesitationSurfacingStepProps> = ({
  consultationState,
  onSelection,
  onNext
}) => {
  const [selectedHesitations, setSelectedHesitations] = useState<string[]>([]);
  const [showResolutions, setShowResolutions] = useState(false);

  const handleToggle = (hesitationId: string) => {
    if (hesitationId === 'none') {
      setSelectedHesitations(['none']);
      setShowResolutions(false);
    } else {
      setSelectedHesitations(prev => {
        const filtered = prev.filter(h => h !== 'none');
        if (filtered.includes(hesitationId)) {
          return filtered.filter(h => h !== hesitationId);
        }
        return [...filtered, hesitationId];
      });
    }
  };

  const handleContinue = () => {
    onSelection({ hesitations: selectedHesitations });
    if (selectedHesitations.includes('none') || selectedHesitations.length === 0) {
      onNext();
    } else {
      setShowResolutions(true);
    }
  };

  const handleProceedAfterResolutions = () => {
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8"
    >
      <AnimatePresence mode="wait">
        {!showResolutions ? (
          <motion.div
            key="selection"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            <div className="text-center space-y-4">
              <h3 className="text-3xl font-playfair gold-text-gradient">
                Any Final Concerns?
              </h3>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Is anything making you hesitate? Select all that apply, and we'll address them directly.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hesitationOptions.map((option) => {
                const Icon = option.icon;
                const isSelected = selectedHesitations.includes(option.id);
                
                return (
                  <motion.button
                    key={option.id}
                    onClick={() => handleToggle(option.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`bg-gradient-to-br ${option.color} backdrop-blur-sm border rounded-xl p-6 text-left transition-all duration-300 group relative ${
                      isSelected ? 'ring-2 ring-primary shadow-lg' : ''
                    }`}
                  >
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center"
                      >
                        <CheckCircle className="w-5 h-5 text-primary-foreground" />
                      </motion.div>
                    )}
                    
                    <Icon className="w-10 h-10 mb-4 text-primary group-hover:scale-110 transition-transform" />
                    <h4 className="text-lg font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                      {option.title}
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      {option.description}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            <div className="flex justify-center">
              <Button 
                onClick={handleContinue}
                disabled={selectedHesitations.length === 0}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {selectedHesitations.includes('none') ? 'Continue' : 'Address My Concerns'}
                <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="resolutions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            <div className="text-center space-y-4">
              <h3 className="text-3xl font-playfair gold-text-gradient">
                Here's How We Address That
              </h3>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Your concerns are valid. Here's our direct response to each one.
              </p>
            </div>

            <div className="space-y-4 max-w-3xl mx-auto">
              {selectedHesitations
                .filter(id => id !== 'none')
                .map((hesitationId) => {
                  const hesitation = hesitationOptions.find(h => h.id === hesitationId);
                  if (!hesitation || !hesitation.resolution) return null;
                  
                  const Icon = hesitation.icon;
                  
                  return (
                    <Card key={hesitationId} className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
                      <div className="flex gap-4">
                        <Icon className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                        <div className="space-y-2">
                          <h4 className="text-xl font-semibold text-foreground">
                            {hesitation.title}
                          </h4>
                          <p className="text-muted-foreground leading-relaxed">
                            {hesitation.resolution}
                          </p>
                        </div>
                      </div>
                    </Card>
                  );
                })}
            </div>

            <div className="flex justify-center">
              <Button 
                onClick={handleProceedAfterResolutions}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Continue to Recommendations
                <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default HesitationSurfacingStep;
