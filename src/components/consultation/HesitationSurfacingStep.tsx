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
    image: 'https://images.unsplash.com/photo-1554224311-beee460ae6a7?w=800&auto=format&fit=crop',
    resolution: 'Every budget is honored with equal dignity. We offer Bronze tier (₨70K+) to Platinum (₨300K+), and families at every level receive the same cultural respect and professional excellence.',
    proofLink: null,
    testimonialType: 'budget-dignity'
  },
  {
    id: 'quality-questions',
    title: 'Quality Questions',
    description: 'Need proof of expertise',
    icon: Award,
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop',
    resolution: 'Our portfolio speaks volumes. 200+ Muslim families, PCP certification, Sony professional systems. See real weddings at your budget tier to judge for yourself.',
    proofLink: '#portfolio',
    testimonialType: 'professional-validation'
  },
  {
    id: 'timeline-worries',
    title: 'Timeline Worries',
    description: 'Concerned about delivery',
    icon: Clock,
    image: 'https://images.unsplash.com/photo-1501139083538-0139583c060f?w=800&auto=format&fit=crop',
    resolution: 'Our typical delivery is 4-6 weeks for curated galleries. Rush timelines available with guaranteed delivery dates. Contract includes automatic compensation for delays.',
    proofLink: null,
    testimonialType: 'delivery-guarantee'
  },
  {
    id: 'family-approval',
    title: 'Family Approval',
    description: 'Need elders to agree',
    icon: Users,
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&auto=format&fit=crop',
    resolution: 'We provide family consultation calls where Ammi, Dadi, or Abbu can ask direct questions. References available from grandmothers and patriarchs who can vouch for our cultural respect.',
    proofLink: null,
    testimonialType: 'elder-testimonials'
  },
  {
    id: 'vendor-trust',
    title: 'Vendor Trust Issues',
    description: 'Bad past experiences',
    icon: XCircle,
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&auto=format&fit=crop',
    resolution: 'We understand vendor trauma. Our approach: clear contracts, milestone check-ins, real-time gallery previews, and a trust-rebuilding guarantee. What specifically went wrong before?'
  },
  {
    id: 'none',
    title: 'None - Ready to Proceed',
    description: 'No concerns, let\'s continue',
    icon: CheckCircle,
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&auto=format&fit=crop',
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
                    className={`relative overflow-hidden backdrop-blur-sm border border-gold-warm/30 rounded-xl p-6 text-left transition-all duration-300 group ${
                      isSelected ? 'ring-2 ring-gold-pure shadow-lg shadow-gold-warm/20' : ''
                    }`}
                  >
                    <div 
                      className="absolute inset-0 bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity"
                      style={{ backgroundImage: `url(${option.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-gold-warm/10 to-gold-deep/10" />
                    
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-2 -right-2 w-8 h-8 bg-gold-pure rounded-full flex items-center justify-center shadow-lg"
                      >
                        <CheckCircle className="w-5 h-5 text-gold-deep" />
                      </motion.div>
                    )}
                    
                    <div className="relative z-10">
                      <Icon className="w-10 h-10 mb-4 text-gold-pure group-hover:scale-110 transition-transform" />
                      <h4 className="text-lg font-semibold mb-2 text-foreground group-hover:text-gold-pure transition-colors">
                        {option.title}
                      </h4>
                      <p className="text-muted-foreground text-sm">
                        {option.description}
                      </p>
                    </div>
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
                        <div className="space-y-3">
                          <h4 className="text-xl font-semibold text-foreground">
                            {hesitation.title}
                          </h4>
                          <p className="text-muted-foreground leading-relaxed">
                            {hesitation.resolution}
                          </p>
                          {hesitation.proofLink && (
                            <div className="pt-2">
                              <a 
                                href={hesitation.proofLink}
                                className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 font-semibold transition-colors"
                                onClick={(e) => {
                                  e.preventDefault();
                                  // Scroll to portfolio or trigger modal
                                  document.querySelector(hesitation.proofLink)?.scrollIntoView({ behavior: 'smooth' });
                                }}
                              >
                                <Award className="w-4 h-4" />
                                View Evidence & Case Studies →
                              </a>
                            </div>
                          )}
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
