import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Briefcase, GraduationCap, Building, Users } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface ProfessionalFamilyAssessmentStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

const ProfessionalFamilyAssessmentStep: React.FC<ProfessionalFamilyAssessmentStepProps> = ({ 
  consultationState,
  onSelection, 
  onNext 
}) => {
  const handleProfessionSelect = (profession: ConsultationState['familyProfession']) => {
    onSelection({ familyProfession: profession });
    onNext();
  };

  const professions = [
    {
      id: 'doctor' as const,
      icon: Stethoscope,
      title: 'Medical Professionals',
      description: 'Doctors, surgeons, medical practitioners',
      expertise: 'We understand professional standards and community expectations'
    },
    {
      id: 'business' as const,
      icon: Briefcase,
      title: 'Business Families',
      description: 'Entrepreneurs, business owners, corporate professionals',
      expertise: 'Professional excellence meets family warmth'
    },
    {
      id: 'education' as const,
      icon: GraduationCap,
      title: 'Educators',
      description: 'Teachers, professors, academic professionals',
      expertise: 'Sophisticated cultural understanding'
    },
    {
      id: 'government' as const,
      icon: Building,
      title: 'Government Service',
      description: 'Civil servants, public sector professionals',
      expertise: 'Respectful representation with dignity'
    },
    {
      id: 'other' as const,
      icon: Users,
      title: 'Other Profession',
      description: 'All families welcome',
      expertise: 'Every family receives our best'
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
          Tell Us About Your Family Background
        </h2>
        <p className="text-lg text-muted-foreground">
          This helps us understand your professional expectations and community context
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {professions.map((profession) => {
          const Icon = profession.icon;
          return (
            <Card
              key={profession.id}
              className="p-6 cursor-pointer hover:border-primary transition-all group"
              onClick={() => handleProfessionSelect(profession.id)}
            >
              <div className="flex items-start gap-4">
                <Icon className="w-8 h-8 text-primary flex-shrink-0 group-hover:scale-110 transition-transform" />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">{profession.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{profession.description}</p>
                  <p className="text-sm text-primary/80 italic">{profession.expertise}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {consultationState.familyProfession === 'doctor' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="p-6 bg-primary/10 rounded-xl"
        >
          <h3 className="text-lg font-semibold mb-3">Trusted by Medical Community</h3>
          <p className="text-muted-foreground mb-4">
            We're honored to serve many medical professional families in Gujranwala. Our understanding of professional 
            standards, cultural sophistication, and discretion makes us the preferred choice for doctor families.
          </p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>✓ Professional-grade quality you'd expect</li>
            <li>✓ Understanding of medical community expectations</li>
            <li>✓ References from other medical families available</li>
            <li>✓ Respectful of professional dignity and privacy</li>
          </ul>
        </motion.div>
      )}
    </motion.div>
  );
};

export default ProfessionalFamilyAssessmentStep;
