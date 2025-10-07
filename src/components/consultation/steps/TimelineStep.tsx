import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, AlertCircle } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';

interface TimelineStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const TimelineStep: React.FC<TimelineStepProps> = ({ onSelection, onNext }) => {
  const timelines = [
    {
      id: 'emergency',
      title: 'Emergency (2-4 weeks)',
      subtitle: 'Immediate availability needed',
      description: 'Rushed wedding plans or last-minute bookings. We understand life happens.',
      icon: AlertCircle,
      color: 'text-red-400'
    },
    {
      id: 'soon',
      title: 'Soon (1-3 months)',
      subtitle: 'Quick turnaround',
      description: 'Wedding within the next few months. Need to secure date quickly.',
      icon: Clock,
      color: 'text-orange-400'
    },
    {
      id: 'planning',
      title: 'Planning Ahead (3-6 months)',
      subtitle: 'Normal timeline',
      description: 'Traditional planning timeline. Comfortable pace for preparation.',
      icon: Calendar,
      color: 'text-primary'
    },
    {
      id: 'future',
      title: 'Future (6+ months)',
      subtitle: 'Plenty of time',
      description: 'Long-term planning. Plenty of time to prepare everything perfectly.',
      icon: Calendar,
      color: 'text-green-400'
    }
  ];

  const handleTimelineSelect = (timelineId: string) => {
    onSelection({ timeline: timelineId });
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto"
    >
      <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-3 text-center">
        When is your celebration?
      </h2>
      <p className="text-muted-foreground text-center mb-10 font-playfair italic">
        Understanding your timeline helps us serve you better
      </p>

      <div className="grid md:grid-cols-2 gap-4">
        {timelines.map((timeline) => (
          <motion.div
            key={timeline.id}
            className="group relative overflow-hidden rounded-xl border border-primary/30 hover:border-primary/60 bg-black/40 backdrop-blur-sm p-6 cursor-pointer transition-all"
            whileHover={{ scale: 1.02 }}
            onClick={() => handleTimelineSelect(timeline.id)}
          >
            <div className="flex items-start gap-3">
              <timeline.icon className={`w-8 h-8 ${timeline.color} mt-1 flex-shrink-0`} />
              <div className="flex-1">
                <h3 className="text-xl font-playfair text-primary mb-1 font-semibold">
                  {timeline.title}
                </h3>
                <p className="text-sm text-primary/70 font-playfair italic mb-2">
                  {timeline.subtitle}
                </p>
                <p className="text-sm text-foreground/80 font-playfair">
                  {timeline.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default TimelineStep;
