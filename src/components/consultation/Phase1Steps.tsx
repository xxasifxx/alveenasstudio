import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, CheckCircle2, Users, AlertCircle, Clock, 
  Calendar, Heart, Shield, BookOpen, DollarSign, User,
  UserCircle, UsersRound, Baby
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ConsultationState } from '@/types/ConsultationTypes';
import { findTestimonialByName, getRandomTestimonial } from '@/content/ReferralTestimonials';
import MicroConsultationModal from './MicroConsultationModal';

interface Phase1StepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

export const EntryMotivationStep: React.FC<Phase1StepProps> = ({ onSelection, onNext }) => {
  const motivations = [
    {
      id: 'exploring',
      title: 'Just Exploring',
      subtitle: 'Learning about your services',
      description: 'I want to see what you offer and understand your approach',
      icon: Search,
      color: 'text-blue-400'
    },
    {
      id: 'serious',
      title: 'Serious About Booking',
      subtitle: 'Ready to move forward',
      description: 'I know what I need and want to discuss availability',
      icon: CheckCircle2,
      color: 'text-green-400'
    },
    {
      id: 'referred',
      title: 'Referred by Family/Friend',
      subtitle: 'Someone recommended you',
      description: 'A family we trust sent us to you',
      icon: Users,
      color: 'text-primary'
    },
    {
      id: 'trauma',
      title: 'Had Bad Experience Before',
      subtitle: 'Previous photographer disappointed',
      description: 'Looking for someone who understands what went wrong',
      icon: AlertCircle,
      color: 'text-red-400'
    },
    {
      id: 'urgent',
      title: 'Urgent Timeline',
      subtitle: 'Event coming soon',
      description: 'Wedding/event is within 4 weeks, need fast response',
      icon: Clock,
      color: 'text-orange-400'
    },
    {
      id: 'planning',
      title: 'Planning Ahead Thoughtfully',
      subtitle: 'Taking time to decide',
      description: 'Event is months away, want to make the right choice',
      icon: Calendar,
      color: 'text-purple-400'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-5xl mx-auto"
    >
      <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-3 text-center">
        What brings you here today?
      </h2>
      <p className="text-muted-foreground text-center mb-10 font-playfair italic">
        Help us serve you better by sharing where you are in your journey
      </p>

      <div className="grid md:grid-cols-2 gap-4">
        {motivations.map((motivation) => (
          <motion.div
            key={motivation.id}
            className="group relative overflow-hidden rounded-xl border border-primary/30 hover:border-primary/60 bg-black/40 backdrop-blur-sm p-6 cursor-pointer transition-all"
            whileHover={{ scale: 1.02 }}
            onClick={() => {
              onSelection({ entryMotivation: motivation.id as ConsultationState['entryMotivation'] });
              onNext();
            }}
          >
            <motivation.icon className={`w-8 h-8 ${motivation.color} mb-4`} />
            <h3 className="text-xl font-playfair text-primary mb-2 font-semibold">
              {motivation.title}
            </h3>
            <p className="text-sm text-primary/70 font-playfair italic mb-3">
              {motivation.subtitle}
            </p>
            <p className="text-sm text-foreground/80 font-playfair">
              {motivation.description}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export const ReferralDetailsStep: React.FC<Phase1StepProps> = ({ consultationState, onSelection, onNext }) => {
  const [referralName, setReferralName] = useState('');
  const [showTestimonial, setShowTestimonial] = useState(false);
  const [testimonial, setTestimonial] = useState(getRandomTestimonial());

  const handleSearch = () => {
    const found = findTestimonialByName(referralName);
    setTestimonial(found || getRandomTestimonial());
    setShowTestimonial(true);
  };

  const handleContinue = () => {
    onSelection({ referredBy: referralName });
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-3xl mx-auto"
    >
      <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-3 text-center">
        Who recommended us to you?
      </h2>
      <p className="text-muted-foreground text-center mb-8 font-playfair italic">
        We love serving families who trust us through word-of-mouth
      </p>

      <div className="bg-black/40 backdrop-blur-sm border border-primary/30 rounded-xl p-8 mb-6">
        <div className="flex gap-3 mb-6">
          <Input
            type="text"
            placeholder="Enter family name (e.g., Khan Family, Ahmed)"
            value={referralName}
            onChange={(e) => setReferralName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            className="flex-1 bg-background/50"
          />
          <Button onClick={handleSearch} variant="outline">
            <Search className="w-4 h-4 mr-2" />
            Find
          </Button>
        </div>

        {showTestimonial && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="border border-primary/20 rounded-lg p-6 bg-background/30"
          >
            <div className="flex items-start gap-4 mb-4">
              <img 
                src={testimonial.image} 
                alt={testimonial.familyName}
                className="w-20 h-20 rounded-lg object-cover"
              />
              <div>
                <h3 className="font-playfair text-primary font-semibold text-lg">
                  {testimonial.familyName}
                </h3>
                <p className="text-sm text-muted-foreground font-playfair italic">
                  {testimonial.relationship}
                </p>
              </div>
            </div>
            <p className="text-foreground/90 font-playfair italic leading-relaxed">
              "{testimonial.quote}"
            </p>
          </motion.div>
        )}
      </div>

      <div className="text-center">
        <Button onClick={handleContinue} size="lg" className="px-12">
          Continue
        </Button>
        <p className="text-xs text-muted-foreground mt-4 font-playfair">
          Referrals receive priority scheduling
        </p>
      </div>
    </motion.div>
  );
};

export const TraumaResolutionStep: React.FC<Phase1StepProps> = ({ onSelection, onNext }) => {
  const [selectedIssues, setSelectedIssues] = useState<string[]>([]);

  const vendorIssues = [
    {
      id: 'cultural-insensitivity',
      title: 'Didn\'t understand our culture',
      solution: 'I\'m Pakistani. I understand nikah vs. rukhsati, prayer times, modesty needs, and family dynamics.',
      icon: Shield
    },
    {
      id: 'missed-moments',
      title: 'Missed important moments',
      solution: 'I document Pakistani weddings full-time. I know which moments matter, from dua to doli.',
      icon: AlertCircle
    },
    {
      id: 'poor-quality',
      title: 'Poor quality photos',
      solution: 'Professional equipment, backup systems, and 15+ years of technical mastery.',
      icon: CheckCircle2
    },
    {
      id: 'unprofessional',
      title: 'Unprofessional behavior',
      solution: 'Courtier-level service. I treat every family with dignity and respect they deserve.',
      icon: Heart
    },
    {
      id: 'privacy-violations',
      title: 'Didn\'t respect modesty/privacy',
      solution: 'Ladies-only events, gender-separated coverage, hijab-friendly photography available.',
      icon: Users
    },
    {
      id: 'late-delivery',
      title: 'Late delivery or no delivery',
      solution: 'Guaranteed delivery timelines in contract. Albums within 8 weeks, digitals within 2 weeks.',
      icon: Clock
    }
  ];

  const toggleIssue = (issueId: string) => {
    setSelectedIssues(prev => 
      prev.includes(issueId) 
        ? prev.filter(id => id !== issueId)
        : [...prev, issueId]
    );
  };

  const handleContinue = () => {
    onSelection({ previousVendorIssues: selectedIssues });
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
        What went wrong last time?
      </h2>
      <p className="text-muted-foreground text-center mb-8 font-playfair italic">
        Select all that apply—let me show you how we're different
      </p>

      <div className="space-y-4 mb-8">
        {vendorIssues.map((issue) => {
          const isSelected = selectedIssues.includes(issue.id);
          return (
            <motion.div
              key={issue.id}
              className={`border rounded-xl p-6 cursor-pointer transition-all ${
                isSelected 
                  ? 'border-primary bg-primary/10' 
                  : 'border-primary/30 bg-black/40 hover:border-primary/60'
              }`}
              onClick={() => toggleIssue(issue.id)}
              whileHover={{ scale: 1.01 }}
            >
              <div className="flex items-start gap-4">
                <issue.icon className={`w-6 h-6 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                <div className="flex-1">
                  <h3 className="font-playfair text-lg text-primary mb-2 font-semibold">
                    {issue.title}
                  </h3>
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                    >
                      <div className="bg-primary/5 border-l-2 border-primary pl-4 py-2">
                        <p className="text-sm text-foreground/90 font-playfair italic">
                          <strong className="text-primary">Here&apos;s how we&apos;re different:</strong> {issue.solution}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </div>
                {isSelected && (
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="text-center">
        <Button 
          onClick={handleContinue} 
          size="lg" 
          className="px-12"
          disabled={selectedIssues.length === 0}
        >
          I understand how you&apos;re different
        </Button>
      </div>
    </motion.div>
  );
};

export const BudgetRealityStep: React.FC<Phase1StepProps> = ({ onSelection, onNext }) => {
  const budgetOptions = [
    {
      id: 'platinum',
      title: 'Sacred moments deserve premium investment',
      range: '₨200,000+',
      description: 'Comprehensive documentation with full artistic vision',
      icon: Shield,
      emphasis: 'Legacy preservation and cultural mastery'
    },
    {
      id: 'gold',
      title: 'Beautiful and dignified photography',
      range: '₨100,000 - 200,000',
      description: 'Professional excellence with artistic direction',
      icon: Heart,
      emphasis: 'Quality and respect at every moment'
    },
    {
      id: 'silver',
      title: 'Respectful documentation we can afford',
      range: '₨70,000 - 100,000',
      description: 'Bronze Dignity—professional service, cultural respect',
      icon: BookOpen,
      emphasis: 'Every family deserves dignified photography'
    },
    {
      id: 'figuring-out',
      title: 'Still figuring out what photography costs',
      range: 'Help me understand',
      description: 'Let me show you what different investments look like',
      icon: DollarSign,
      emphasis: 'Education first, then decision'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto"
    >
      <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-3 text-center">
        What feels right for your family's investment?
      </h2>
      <p className="text-muted-foreground text-center mb-10 font-playfair italic">
        No judgment—just helping us recommend the right service tier
      </p>

      <div className="space-y-4">
        {budgetOptions.map((option) => (
          <motion.div
            key={option.id}
            className="group relative overflow-hidden rounded-xl border border-primary/30 hover:border-primary/60 bg-black/40 backdrop-blur-sm p-6 cursor-pointer transition-all"
            whileHover={{ scale: 1.01 }}
            onClick={() => {
              onSelection({ budgetRange: option.id as ConsultationState['budgetRange'] });
              onNext();
            }}
          >
            <div className="flex items-start gap-4">
              <option.icon className="w-8 h-8 text-primary flex-shrink-0" />
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-playfair text-primary font-semibold">
                    {option.title}
                  </h3>
                  <Badge variant="outline" className="ml-2">
                    {option.range}
                  </Badge>
                </div>
                <p className="text-sm text-foreground/80 font-playfair mb-2">
                  {option.description}
                </p>
                <p className="text-xs text-primary/70 font-playfair italic">
                  {option.emphasis}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export const BudgetEducationStep: React.FC<Phase1StepProps> = ({ onNext }) => {
  const tiers = [
    {
      name: 'Bronze Dignity',
      range: '₨70,000 - 100,000',
      includes: ['Single photographer', 'Essential coverage (4-6 hours)', 'Digital gallery', 'Cultural respect guaranteed'],
      image: '/lovable-uploads/wedding-couple-portrait.jpg',
      bestFor: 'Budget-conscious families, intimate ceremonies'
    },
    {
      name: 'Silver Excellence',
      range: '₨100,000 - 150,000',
      includes: ['Lead + assistant photographer', 'Comprehensive coverage (8-10 hours)', 'Luxury album + digitals', 'Artistic direction'],
      image: '/lovable-uploads/couple-chandeliers-backdrop.jpg',
      bestFor: 'Full wedding events, multi-ceremony coverage'
    },
    {
      name: 'Gold Mastery',
      range: '₨150,000 - 200,000+',
      includes: ['Multi-photographer team', 'Cinematic video', 'Full-day coverage', 'Premium albums + prints'],
      image: '/lovable-uploads/couple-sparklers-entry.jpg',
      bestFor: 'Grand celebrations, legacy documentation'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-5xl mx-auto"
    >
      <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-3 text-center">
        Understanding Photography Investment
      </h2>
      <p className="text-muted-foreground text-center mb-10 font-playfair italic">
        Here's what different investments look like
      </p>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {tiers.map((tier) => (
          <div key={tier.name} className="border border-primary/30 rounded-xl overflow-hidden bg-black/40">
            <img src={tier.image} alt={tier.name} className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-playfair text-primary font-semibold mb-2">
                {tier.name}
              </h3>
              <p className="text-lg text-primary/80 font-playfair mb-4">
                {tier.range}
              </p>
              <ul className="space-y-2 mb-4">
                {tier.includes.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-foreground/80 font-playfair">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground font-playfair italic border-t border-primary/10 pt-3">
                Best for: {tier.bestFor}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <Button onClick={onNext} size="lg" className="px-12">
          Now I understand, let&apos;s continue
        </Button>
      </div>
    </motion.div>
  );
};

export const DecisionMakerStep: React.FC<Phase1StepProps> = ({ consultationState, onSelection, onNext }) => {
  const [showFamilyApprovalModal, setShowFamilyApprovalModal] = useState(false);

  const handleSelection = (makerId: string) => {
    onSelection({ decisionMaker: makerId as ConsultationState['decisionMaker'] });
    
    if (makerId === 'council') {
      setShowFamilyApprovalModal(true);
    } else {
      setTimeout(() => onNext(), 300);
    }
  };

  const decisionMakers = [
    {
      id: 'couple',
      title: 'We\'ll decide together as a couple',
      description: 'Both of us will make the final choice',
      icon: Heart,
      tone: 'Contemporary balance with personal vision'
    },
    {
      id: 'mother',
      title: 'My mother/Ammi will decide',
      description: 'She has the final say in family matters',
      icon: UserCircle,
      tone: 'Maternal respect, family honor emphasis'
    },
    {
      id: 'grandmother',
      title: 'My grandmother/Dadi has the final say',
      description: 'Elder wisdom guides our family decisions',
      icon: User,
      tone: 'Traditional respect, cultural credibility'
    },
    {
      id: 'father',
      title: 'My father/Abbu decides',
      description: 'He makes important financial decisions',
      icon: Shield,
      tone: 'Professional competency, investment value'
    },
    {
      id: 'council',
      title: 'Extended family council',
      description: 'Multiple family members will decide together',
      icon: UsersRound,
      tone: 'Multi-generational coordination',
      image: 'https://images.unsplash.com/photo-1511-c8-d-fc-c8?w=600&q=80'
    },
    {
      id: 'discussing',
      title: 'Still discussing among family',
      description: 'We haven\'t decided who will finalize',
      icon: Users,
      tone: 'Flexible, balanced messaging',
      image: 'https://images.unsplash.com/photo-1573-c8-d-fc-c8?w=600&q=80'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto"
    >
      <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-3 text-center">
        Who will make the final decision?
      </h2>
      <p className="text-muted-foreground text-center mb-10 font-playfair italic">
        This helps us communicate in the way that honors your family
      </p>

      <div className="grid md:grid-cols-2 gap-4">
        {decisionMakers.map((maker) => (
          <motion.div
            key={maker.id}
            className="group relative overflow-hidden rounded-xl border border-primary/30 hover:border-primary/60 bg-black/40 p-6 cursor-pointer transition-all"
            whileHover={{ scale: 1.02 }}
            onClick={() => handleSelection(maker.id)}
          >
            <div className="absolute inset-0 opacity-40 group-hover:opacity-50 transition-opacity">
              <img 
                src={maker.image} 
                alt={maker.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative z-10">
              <maker.icon className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-lg font-playfair text-primary mb-2 font-semibold">
                {maker.title}
              </h3>
              <p className="text-sm text-foreground/90 font-playfair mb-3">
                {maker.description}
              </p>
              <p className="text-xs text-primary/70 font-playfair italic">
                {maker.tone}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <MicroConsultationModal 
        type="family-approval"
        isOpen={showFamilyApprovalModal}
        onClose={() => {
          setShowFamilyApprovalModal(false);
          onNext();
        }}
        context={consultationState}
      />
    </motion.div>
  );
};
