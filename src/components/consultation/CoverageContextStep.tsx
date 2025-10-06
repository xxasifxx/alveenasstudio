import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Film, Palette, Heart, Sparkles, Users, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ConsultationState } from '@/types/ConsultationTypes';
import { getToneForDecisionMaker } from '@/utils/toneAdapter';

interface CoverageContextStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const CoverageContextStep: React.FC<CoverageContextStepProps> = ({ consultationState, onSelection, onNext }) => {
  const [selectedVision, setSelectedVision] = useState<string>('');
  const [selectedDetails, setSelectedDetails] = useState<string[]>([]);
  const tone = getToneForDecisionMaker(consultationState.decisionMaker);

  const serviceType = consultationState.serviceType || 'wedding';

  // Wedding-specific coverage visions
  const weddingVisions = [
    {
      id: 'documentary',
      icon: Camera,
      title: 'Document the day honestly',
      subtitle: 'Essential/Documentary approach',
      description: 'Authentic moments as they naturally unfold',
      followUp: 'What moments matter most?',
      detailOptions: [
        { id: 'family-emotions', label: 'Family emotions and reactions' },
        { id: 'religious-ceremony', label: 'Religious ceremony (Nikah)' },
        { id: 'traditional-rituals', label: 'Traditional rituals (Mehndi, Baraat)' },
        { id: 'candid-moments', label: 'Candid, unposed moments' }
      ]
    },
    {
      id: 'comprehensive',
      icon: Sparkles,
      title: 'Tell our complete story',
      subtitle: 'Comprehensive coverage',
      description: 'Full narrative from preparation to celebration',
      followUp: 'How important are these elements?',
      detailOptions: [
        { id: 'detail-shots', label: 'Detail shots (rings, henna, décor)' },
        { id: 'creative-direction', label: 'Creative/artistic direction' },
        { id: 'multi-venue', label: 'Multiple venue coordination' },
        { id: 'extended-family', label: 'Extended family portraits' }
      ]
    },
    {
      id: 'cinematic',
      icon: Film,
      title: 'Create a cinematic legacy',
      subtitle: 'Cinematic/Film approach',
      description: 'Artistic storytelling with motion and emotion',
      followUp: 'Your cinematic vision includes:',
      detailOptions: [
        { id: 'video-included', label: 'Video/film coverage (required)' },
        { id: 'dramatic-lighting', label: 'Dramatic lighting and composition' },
        { id: 'editorial-style', label: 'Editorial fashion-style shoots' },
        { id: 'slow-motion', label: 'Slow-motion emotional moments' }
      ]
    }
  ];

  // Atelier-specific coverage visions
  const atelierVisions = [
    {
      id: 'classic-elegance',
      icon: Palette,
      title: 'Classic elegance',
      subtitle: 'Timeless studio portraits',
      description: 'Formal, sophisticated, heritage-worthy',
      followUp: 'Your classic vision needs:',
      detailOptions: [
        { id: 'formal-poses', label: 'Formal poses and composition' },
        { id: 'baroque-backdrops', label: 'Baroque studio backdrops' },
        { id: 'family-groupings', label: 'Traditional family groupings' },
        { id: 'heritage-framing', label: 'Heritage-quality framing' }
      ]
    },
    {
      id: 'fashion-editorial',
      icon: Sparkles,
      title: 'Fashion-forward/Editorial',
      subtitle: 'Creative styling emphasis',
      description: 'Modern, bold, magazine-worthy',
      followUp: 'Your editorial vision includes:',
      detailOptions: [
        { id: 'creative-styling', label: 'Creative styling and direction' },
        { id: 'makeup-services', label: 'Professional makeup/styling services' },
        { id: 'outdoor-mix', label: 'Studio + outdoor location mix' },
        { id: 'outfit-changes', label: 'Multiple outfit changes' }
      ]
    },
    {
      id: 'heritage-preservation',
      icon: Heart,
      title: 'Heritage preservation',
      subtitle: 'Multi-generational legacy',
      description: 'Family history, timeless documentation',
      followUp: 'Your heritage focus includes:',
      detailOptions: [
        { id: 'multi-gen', label: 'Multi-generational portraits' },
        { id: 'archive-quality', label: 'Archive-quality preservation' },
        { id: 'individual-portraits', label: 'Individual + group portraits' },
        { id: 'legacy-albums', label: 'Legacy album design' }
      ]
    }
  ];

  const visionOptions = serviceType === 'atelier' ? atelierVisions : weddingVisions;
  const selectedVisionData = visionOptions.find(v => v.id === selectedVision);

  const handleVisionSelect = (visionId: string) => {
    setSelectedVision(visionId);
    setSelectedDetails([]);
    
    // Map vision to coverage style
    const coverageStyleMap: Record<string, string> = {
      'documentary': 'documentary',
      'comprehensive': 'comprehensive',
      'cinematic': 'cinematic',
      'classic-elegance': 'classic',
      'fashion-editorial': 'editorial',
      'heritage-preservation': 'heritage'
    };
    
    onSelection({ 
      coverageStyle: coverageStyleMap[visionId] || 'comprehensive',
      coverageContext: visionId
    });
  };

  const handleDetailToggle = (detailId: string) => {
    setSelectedDetails(prev => 
      prev.includes(detailId) 
        ? prev.filter(d => d !== detailId)
        : [...prev, detailId]
    );
  };

  const handleContinue = () => {
    onSelection({ 
      coverageDetails: selectedDetails
    });
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto"
    >
      {!selectedVision ? (
        <>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-4">
              What's your vision for {serviceType === 'atelier' ? 'your session' : 'photography'}?
            </h2>
            <p className="text-lg text-muted-foreground font-playfair">
              {tone.emphasis === 'family-honor'
                ? 'Share your vision so we can capture moments that bring family pride and honor.'
                : tone.emphasis === 'traditional-respect'
                ? 'Tell us your story vision so we can preserve your heritage with cultural authenticity.'
                : tone.emphasis === 'modern-balance'
                ? 'Help us understand your artistic vision so we can tell your personal story beautifully.'
                : 'Help us understand the story you want to tell'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visionOptions.map((vision) => {
              const Icon = vision.icon;
              
              return (
                <motion.button
                  key={vision.id}
                  onClick={() => handleVisionSelect(vision.id)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="text-left p-6 rounded-lg border-2 border-border hover:border-primary bg-card hover:bg-accent/10 transition-all"
                >
                  <div className="flex flex-col items-center text-center gap-4">
                    <div className="p-4 rounded-full bg-primary/10">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-playfair font-semibold text-foreground mb-1">
                        {vision.title}
                      </h3>
                      <p className="text-sm text-accent font-playfair italic mb-2">
                        {vision.subtitle}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {vision.description}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </>
      ) : (
        <>
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-4">
              {selectedVisionData?.followUp}
            </h2>
            <p className="text-lg text-muted-foreground font-playfair">
              Select all that apply to your vision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {selectedVisionData?.detailOptions.map((detail) => {
              const isSelected = selectedDetails.includes(detail.id);
              
              return (
                <motion.button
                  key={detail.id}
                  onClick={() => handleDetailToggle(detail.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`text-left p-4 rounded-lg border-2 transition-all ${
                    isSelected
                      ? 'border-primary bg-primary/10'
                      : 'border-border bg-card hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      isSelected ? 'border-primary bg-primary' : 'border-border'
                    }`}>
                      {isSelected && (
                        <ChevronRight className="w-4 h-4 text-primary-foreground" />
                      )}
                    </div>
                    <span className="font-playfair text-foreground">
                      {detail.label}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="outline"
              onClick={() => {
                setSelectedVision('');
                setSelectedDetails([]);
              }}
            >
              ← Change Vision
            </Button>
            <Button
              onClick={handleContinue}
              disabled={selectedDetails.length === 0}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Continue
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </>
      )}
    </motion.div>
  );
};

export default CoverageContextStep;
