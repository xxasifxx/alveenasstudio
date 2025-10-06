import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ConsultationState } from '@/types/ConsultationTypes';
import { getToneForDecisionMaker } from '@/utils/toneAdapter';
import MicroConsultationModal from './MicroConsultationModal';

interface TimelineUrgencyStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const TimelineUrgencyStep: React.FC<TimelineUrgencyStepProps> = ({
  consultationState,
  onSelection,
  onNext
}) => {
  const tone = getToneForDecisionMaker(consultationState.decisionMaker);
  const [showModal, setShowModal] = useState(false);
  
  const handleSelection = (urgency: string) => {
    onSelection({ timelineUrgency: urgency as any });
    
    // Show timeline guarantee modal for emergency/rushed timelines
    if (urgency === 'emergency' || urgency === 'rushed') {
      setShowModal(true);
    } else {
      setTimeout(() => onNext(), 300);
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setTimeout(() => onNext(), 300);
  };

  const timelineOptions = [
    {
      id: 'emergency',
      title: 'Less Than 1 Month',
      description: 'We specialize in delivering excellence even with tight timelines',
      badge: 'Rush Service Available',
      color: 'text-red-500',
      icon: '🚨'
    },
    {
      id: 'rushed',
      title: '1-3 Months',
      description: 'Faster planning requires efficient coordination - we excel at this',
      badge: 'Streamlined Process',
      color: 'text-orange-500',
      icon: '⚡'
    },
    {
      id: 'comfortable',
      title: '3-6 Months',
      description: 'Perfect timeframe for thorough planning and preparation',
      badge: 'Ideal Timeline',
      color: 'text-green-500',
      icon: '✅'
    },
    {
      id: 'planning-ahead',
      title: '6+ Months',
      description: 'Excellent! More time allows for deeper creative collaboration',
      badge: 'Premium Planning',
      color: 'text-blue-500',
      icon: '🌟'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-3xl mx-auto px-4"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-4">
          When Is Your Celebration?
        </h2>
        <p className="text-lg text-muted-foreground">
          {tone.emphasis === 'professional-competency'
            ? 'Understanding your timeline ensures proper resource allocation and quality delivery'
            : tone.emphasis === 'family-honor'
            ? 'Every timeline receives our full dedication and respect'
            : 'Timeline helps us ensure we deliver excellence for your special day'}
        </p>
      </div>

      <div className="space-y-4">
        {timelineOptions.map((option) => (
          <motion.button
            key={option.id}
            onClick={() => handleSelection(option.id)}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full bg-card border border-border rounded-lg p-6 text-left transition-all hover:border-primary hover:shadow-lg group"
          >
            <div className="flex items-start gap-4">
              <span className="text-4xl">{option.icon}</span>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {option.title}
                  </h3>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full bg-background ${option.color}`}>
                    {option.badge}
                  </span>
                </div>
                <p className="text-muted-foreground">
                  {option.description}
                </p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {consultationState.budgetRange === 'bronze' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg"
        >
          <p className="text-sm text-muted-foreground text-center">
            💎 <span className="font-semibold">Bronze Dignity Promise:</span> Every timeline receives professional excellence and cultural respect
          </p>
        </motion.div>
      )}

      {/* Timeline Guarantee Micro-Consultation Modal */}
      <MicroConsultationModal
        type="timeline-guarantee"
        isOpen={showModal}
        onClose={handleModalClose}
        context={consultationState}
      />
    </motion.div>
  );
};

export default TimelineUrgencyStep;
