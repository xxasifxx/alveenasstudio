import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Check, Plus } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';

interface MultiEventDetectionStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const MultiEventDetectionStep: React.FC<MultiEventDetectionStepProps> = ({ 
  consultationState,
  onSelection, 
  onNext 
}) => {
  const [selectedEvents, setSelectedEvents] = useState<string[]>(
    consultationState.otherEventsPlanned || []
  );

  const handleEventToggle = (eventId: string) => {
    setSelectedEvents(prev =>
      prev.includes(eventId)
        ? prev.filter(e => e !== eventId)
        : [...prev, eventId]
    );
  };

  const handleContinue = () => {
    onSelection({ 
      otherEventsPlanned: selectedEvents,
      familyNetworkSize: selectedEvents.length > 2 ? 'large' : selectedEvents.length > 0 ? 'medium' : 'small',
      referralPotential: selectedEvents.length > 2 ? 'high' : selectedEvents.length > 0 ? 'medium' : 'low'
    });
    onNext();
  };

  const events = [
    {
      id: 'engagement',
      title: 'Engagement Ceremony',
      description: 'Formal family engagement photography'
    },
    {
      id: 'mehndi',
      title: 'Mehndi Celebration',
      description: 'Vibrant henna ceremony coverage'
    },
    {
      id: 'nikah',
      title: 'Nikah Ceremony',
      description: 'Sacred marriage contract documentation'
    },
    {
      id: 'rukhsati',
      title: 'Rukhsati',
      description: 'Bride departure emotional moments'
    },
    {
      id: 'valima',
      title: 'Valima Reception',
      description: 'Groom family hosted celebration'
    },
    {
      id: 'family-portraits',
      title: 'Family Portraits',
      description: 'Extended family portrait sessions'
    },
    {
      id: 'other-family-events',
      title: 'Other Family Events',
      description: 'Additional celebrations or milestones'
    }
  ];

  const currentEvent = consultationState.serviceType === 'wedding' ? 'Wedding' : 
                       consultationState.serviceType === 'engagement' ? 'Engagement' : 'Event';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto p-6"
    >
      <div className="text-center mb-8">
        <Calendar className="w-12 h-12 mx-auto mb-4 text-primary" />
        <h2 className="text-3xl font-playfair text-primary mb-3">
          Are There Other Events We Should Know About?
        </h2>
        <p className="text-lg text-muted-foreground">
          Pakistani celebrations often span multiple events. Tell us what else you're planning.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        {events.map((event) => (
          <Card
            key={event.id}
            className={`p-4 cursor-pointer transition-all ${
              selectedEvents.includes(event.id) 
                ? 'border-primary bg-primary/5' 
                : 'hover:border-primary/50'
            }`}
            onClick={() => handleEventToggle(event.id)}
          >
            <div className="flex items-start gap-3">
              <Checkbox
                checked={selectedEvents.includes(event.id)}
                className="mt-1"
              />
              <div className="flex-1">
                <h3 className="font-semibold mb-1">{event.title}</h3>
                <p className="text-sm text-muted-foreground">{event.description}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {selectedEvents.length > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mb-8 p-6 bg-primary/10 rounded-xl"
        >
          <h3 className="text-lg font-semibold mb-3">Multi-Event Partnership Benefits</h3>
          <p className="text-muted-foreground mb-4">
            {selectedEvents.length} events selected. We love working with families across multiple celebrations!
          </p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>✓ Package discounts for multiple events</li>
            <li>✓ Consistency in style across all celebrations</li>
            <li>✓ We get to know your family better</li>
            <li>✓ Priority scheduling for subsequent events</li>
            {selectedEvents.length > 2 && <li>✓ Potential Dignitas partnership consideration</li>}
          </ul>
        </motion.div>
      )}

      <div className="flex justify-between items-center">
        <Button
          variant="outline"
          onClick={() => {
            setSelectedEvents([]);
            handleContinue();
          }}
        >
          Just This Event
        </Button>
        <Button
          onClick={handleContinue}
          disabled={selectedEvents.length === 0}
        >
          Continue with {selectedEvents.length} Event{selectedEvents.length !== 1 ? 's' : ''}
          <Plus className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
};

export default MultiEventDetectionStep;
