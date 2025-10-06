import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Heart, Calendar, Shield, Users, Sparkles, ArrowRight, Check, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FilmReel from '@/components/FilmReel';
import ContinuousImageStrip from '@/components/ContinuousImageStrip';
import { sacredMomentVisuals, budgetTierVisuals, dignitasPillarVisuals } from '@/content/ConsultationVisuals';
import { weddingImages } from '@/content/WeddingImageAssets';
import { AdventureDestinationStep, AdventureTravelStep, AdventureStyleStep, AdventureDurationStep } from './AdventureSteps';
import { ConsultationStep, ConsultationState } from '@/types/ConsultationTypes';
import { 
  EntryMotivationStep, 
  ReferralDetailsStep, 
  TraumaResolutionStep, 
  BudgetRealityStep, 
  BudgetEducationStep, 
  DecisionMakerStep 
} from './Phase1Steps';
import PainPointDetectionStep from './PainPointDetectionStep';
import VenueIntelligenceStep from './VenueIntelligenceStep';
import EnhancedVenueIntelligenceStep from './EnhancedVenueIntelligenceStep';
import VenueChallengesStep from './VenueChallengesStep';
import VenueRecommendationsStep from './VenueRecommendationsStep';
import TimelineUrgencyStep from './TimelineUrgencyStep';
import CulturalApproachStep from './CulturalApproachStep';
import ReligiousRequirementsStep from './ReligiousRequirementsStep';
import PrivacyPreferencesStep from './PrivacyPreferencesStep';
import VendorTraumaDetailsStep from './VendorTraumaDetailsStep';
import ScaleIntentStep from './ScaleIntentStep';
import EnhancedScaleIntentStep from './EnhancedScaleIntentStep';
import FamilyDynamicsStep from './FamilyDynamicsStep';
import CoverageContextStep from './CoverageContextStep';
import PriorityRankingStep from './PriorityRankingStep';
import HesitationSurfacingStep from './HesitationSurfacingStep';
import TierCalculationStep from './TierCalculationStep';
import BudgetMismatchEducationStep from './BudgetMismatchEducationStep';
import DignitasQualificationStep from './DignitasQualificationStep';
import LingeringConcernsStep from './LingeringConcernsStep';
import ProgressIndicator from './ProgressIndicator';
import { getToneForDecisionMaker, getMessagingForTone } from '@/utils/toneAdapter';
import { generateRecommendation } from '@/utils/narrativeBuilder';
import { generateIntelligentWhatsAppMessage } from '@/utils/whatsappMessageBuilder';
const ConsultationFlow: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<ConsultationStep>('welcome');
  const [consultationState, setConsultationState] = useState<ConsultationState>({
    pathTaken: [],
    completedSteps: []
  });
  const handleSelection = (key: keyof ConsultationState, value: string) => {
    setConsultationState(prev => ({
      ...prev,
      [key]: value,
      pathTaken: [...(prev.pathTaken || []), currentStep],
      completedSteps: [...(prev.completedSteps || []), currentStep]
    }));
  };
  
  const handlePhase1Selection = (updates: Partial<ConsultationState>) => {
    setConsultationState(prev => ({
      ...prev,
      ...updates,
      pathTaken: [...(prev.pathTaken || []), currentStep],
      completedSteps: [...(prev.completedSteps || []), currentStep]
    }));
  };
  
  const getNextStep = (current: ConsultationStep): ConsultationStep => {
    // Phase 1 routing logic
    if (current === 'welcome') return 'entry-motivation';
    
    if (current === 'entry-motivation') {
      if (consultationState.entryMotivation === 'referred') return 'referral-details';
      if (consultationState.entryMotivation === 'trauma') return 'trauma-resolution';
      return 'budget-reality';
    }
    
    if (current === 'referral-details' || current === 'trauma-resolution') {
      return 'budget-reality';
    }
    
    if (current === 'budget-reality') {
      if (consultationState.budgetRange === 'figuring-out') return 'budget-education';
      return 'decision-maker';
    }
    
    if (current === 'budget-education') {
      return 'budget-reality'; // Loop back to budget selection after education
    }
    
    if (current === 'decision-maker') return 'service-type';
    
    // Phase 2 routing logic (NEW)
    if (current === 'service-type') return 'pain-point-detection';
    
    if (current === 'pain-point-detection') {
      const { primaryPainPoint } = consultationState;
      switch (primaryPainPoint) {
        case 'venue': return 'venue-intelligence';
        case 'timeline': return 'timeline-urgency';
        case 'cultural-balance': return 'cultural-approach';
        case 'privacy': return 'privacy-preferences';
        case 'vendor-trauma': return 'vendor-trauma-details';
        case 'budget-concern':
        case 'none':
        default:
          return consultationState.serviceType === 'adventure' ? 'adventure-destination' : 'event-scale';
      }
    }
    
    // Adventure steps routing
    if (current === 'adventure-destination') return 'adventure-travel';
    if (current === 'adventure-travel') return 'adventure-style';
    if (current === 'adventure-style') return 'adventure-duration';
    if (current === 'adventure-duration') return 'adventure-hesitation';
    if (current === 'adventure-hesitation') return 'adventure-qualification';
    if (current === 'adventure-qualification') return 'lingering-concerns';
    
    if (current === 'venue-intelligence') {
      if (consultationState.venueStatus === 'challenges') return 'venue-challenges';
      if (consultationState.venueStatus === 'looking') return 'venue-recommendations';
      return consultationState.serviceType === 'adventure' ? 'adventure-destination' : 'event-scale';
    }
    
    if (current === 'venue-challenges' || current === 'venue-recommendations') {
      return consultationState.serviceType === 'adventure' ? 'adventure-destination' : 'event-scale';
    }
    
    if (current === 'timeline-urgency') {
      return consultationState.serviceType === 'adventure' ? 'adventure-destination' : 'event-scale';
    }
    
    if (current === 'cultural-approach') {
      if (consultationState.culturalApproach === 'very-traditional') return 'religious-requirements';
      return consultationState.serviceType === 'adventure' ? 'adventure-destination' : 'event-scale';
    }
    
    if (current === 'religious-requirements') {
      return consultationState.serviceType === 'adventure' ? 'adventure-destination' : 'event-scale';
    }
    
    if (current === 'privacy-preferences') {
      return consultationState.serviceType === 'adventure' ? 'adventure-destination' : 'event-scale';
    }
    
    if (current === 'vendor-trauma-details') {
      return consultationState.serviceType === 'adventure' ? 'adventure-destination' : 'event-scale';
    }
    
    // Phase 3 routing logic (NEW)
    if (current === 'event-scale') {
      // For intimate gatherings, ask about intent
      if (consultationState.eventScale === 'Intimate gathering (up to 50 guests)') {
        return 'scale-intent';
      }
      return 'family-dynamics';
    }
    
    if (current === 'scale-intent') return 'family-dynamics';
    if (current === 'family-dynamics') return 'coverage-context';
    if (current === 'coverage-context') return 'priority-ranking';
    if (current === 'priority-ranking') return 'hesitation-surfacing';
    
    // Phase 4 routing logic (NEW)
    if (current === 'hesitation-surfacing') return 'tier-calculation';
    if (current === 'tier-calculation') {
      // Skip budget mismatch education if no mismatch detected
      if (!consultationState.budgetMismatch) {
        return 'dignitas-qualification';
      }
      return 'budget-mismatch-education';
    }
    if (current === 'budget-mismatch-education') return 'dignitas-qualification';
    if (current === 'dignitas-qualification') return 'lingering-concerns';
    
    // Phase 5 routing logic (NEW)
    if (current === 'lingering-concerns') return 'recommendation';
    
    // Existing routing (keep legacy path)
    if (current === 'priorities') return 'timeline';
    if (current === 'timeline') return 'budget';
    if (current === 'budget') return 'recommendation';
    
    return current;
  };
  
  const advanceToNextStep = () => {
    const nextStep = getNextStep(currentStep);
    setCurrentStep(nextStep);
  };
  
  // Calculate progress based on expected path
  const calculateProgress = () => {
    // Use actual path taken for accurate progress
    if (!consultationState.pathTaken || consultationState.pathTaken.length === 0) {
      return 0;
    }
    
    const currentIndex = consultationState.pathTaken.indexOf(currentStep);
    if (currentIndex === -1) {
      // Current step not yet in path, add it conceptually
      return ((consultationState.pathTaken.length + 1) / (consultationState.pathTaken.length + 5)) * 100;
    }
    
    // Estimate remaining steps (rough approximation)
    const estimatedTotal = consultationState.pathTaken.length + 5;
    return ((currentIndex + 1) / estimatedTotal) * 100;
  };
  
  const progress = calculateProgress();
  
  // Get tone profile for messaging adaptation
  const toneProfile = getToneForDecisionMaker(consultationState.decisionMaker);
  
  // Dignitas eligibility based on VALUES and FIT, not just budget
  const isDignatasEligible = () => {
    // Adventure users should ALWAYS see Dignitas invitation
    // They're experiencing one Dignitas product but should learn about the full Digital Heritage OS
    if (consultationState.serviceType === 'adventure') {
      return true; // Always show - they might want Dignitas wedding/family/atelier services too
    }
    
    const hasCulturalDepth = consultationState.priorities?.includes('cultural-authenticity');
    const hasArtisticVision = consultationState.priorities?.includes('artistic-excellence');
    const valuesFamilyLegacy = consultationState.priorities?.includes('family-inclusion');
    const wantsComprehensiveCoverage = consultationState.coverageStyle === 'cinematic' || consultationState.coverageStyle === 'comprehensive';
    const hasComplexEvent = consultationState.eventScale === 'large' || consultationState.eventScale === 'grand';
    
    // Dignitas is about fit: cultural depth + artistic vision + comprehensive needs
    const fitScore = [hasCulturalDepth, hasArtisticVision, valuesFamilyLegacy, wantsComprehensiveCoverage, hasComplexEvent].filter(Boolean).length;
    return fitScore >= 3; // Need at least 3 of these qualities
  };

  // Welcome Step
  const WelcomeStep = () => <motion.div initial={{
    opacity: 0,
    y: 30
  }} animate={{
    opacity: 1,
    y: 0
  }} exit={{
    opacity: 0,
    y: -30
  }} className="text-center max-w-3xl mx-auto">
      <div className="inline-flex items-center gap-2 bg-black/40 backdrop-blur-sm border border-primary/30 rounded-full px-6 py-3 mb-8">
        <Award className="w-5 h-5 text-primary" />
        <span className="text-primary font-playfair text-sm font-semibold">
          Founding Member, Dignitas Professional Network
        </span>
      </div>

      <h1 className="text-5xl md:text-7xl font-ballet gold-text-gradient mb-10 overflow-visible leading-loose py-6 pb-12">
        Alveena Asif
      </h1>

      <h2 className="text-2xl md:text-3xl font-playfair text-primary mb-4 font-semibold">
        Where Your Sacred Moments Become Timeless Heritage
      </h2>

      <p className="text-lg md:text-xl text-muted-foreground font-playfair italic mb-12 leading-relaxed">
        Courtier-level photography for Pakistan's modern families—where cultural authenticity meets artistic excellence
      </p>

      {/* Cultural Trust Indicators */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {[{
        icon: Shield,
        text: 'Modesty Respected'
      }, {
        icon: Heart,
        text: 'Prayer Time Aware'
      }, {
        icon: Users,
        text: 'Ladies-Only Options'
      }, {
        icon: Sparkles,
        text: '200+ Families Trust Us'
      }].map((indicator, idx) => <div key={idx} className="flex flex-col items-center gap-2 p-4 bg-black/20 backdrop-blur-sm rounded-lg border border-primary/10">
            <indicator.icon className="w-6 h-6 text-primary" />
            <span className="text-xs text-muted-foreground font-playfair">{indicator.text}</span>
          </div>)}
      </div>

      <Button size="lg" onClick={() => setCurrentStep('entry-motivation')} className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-6 text-lg font-playfair font-semibold">
        Begin Your Journey
        <ArrowRight className="ml-2 w-5 h-5" />
      </Button>

      
    </motion.div>;

  // Service Type Step with Visual Portfolio
  const ServiceTypeStep = () => {
    const services = [{
      id: 'wedding',
      title: 'Wedding Photography',
      subtitle: 'Sacred Nikah through joyful Walima',
      description: 'Complete coverage honoring every tradition—from Mehndi henna to Baraat celebration',
      visuals: sacredMomentVisuals.wedding
    }, {
      id: 'atelier',
      title: 'The Atelier Studio',
      subtitle: 'Baroque elegance, intimate sessions',
      description: 'Professional portraits in our ornate studio with vintage backdrops and natural light',
      visuals: sacredMomentVisuals.atelier
    }, {
      id: 'family',
      title: 'Family Heritage Portraits',
      subtitle: 'Multi-generational memories',
      description: 'From Dadi\'s wisdom to your children\'s dreams—preserving family bonds beautifully',
      visuals: sacredMomentVisuals.family
    }, {
      id: 'cultural',
      title: 'Cultural Celebrations',
      subtitle: 'Ladies-only events, gatherings',
      description: 'Honoring traditions with privacy and cultural sensitivity you deserve',
      visuals: sacredMomentVisuals.cultural
    }, {
      id: 'adventure',
      title: 'Luxury Adventures',
      subtitle: 'Global destinations with cinematography',
      description: 'Complete travel coordination worldwide—visas, stays, transport, and cinematic documentation',
      visuals: sacredMomentVisuals.wedding // Temporary until we have adventure visuals
    }];
    return <motion.div initial={{
      opacity: 0,
      y: 20
    }} animate={{
      opacity: 1,
      y: 0
    }} exit={{
      opacity: 0,
      y: -20
    }} className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-3 text-center">
          What brings your family to us today?
        </h2>
        <p className="text-muted-foreground text-center mb-10 font-playfair italic">
          See how we honor each sacred moment
        </p>

        <div className="space-y-12">
          {services.map(service => <motion.div key={service.id} className="group relative overflow-hidden rounded-2xl border border-primary/30 hover:border-primary/60 bg-black/40 backdrop-blur-sm transition-all duration-300" whileHover={{
          scale: 1.01
        }}>
              {/* Film Reel Portfolio Showcase */}
              <div className="p-6">
                <FilmReel title={service.title} images={service.visuals.filmReelData} speed={20} direction="left" />
              </div>

              {/* Service Details */}
              <div className="px-6 pb-6">
                <p className="text-sm text-muted-foreground font-playfair italic mb-3">
                  {service.subtitle}
                </p>
                <p className="text-sm text-foreground/80 font-playfair leading-relaxed mb-4">
                  {service.description}
                </p>

                <Button onClick={() => {
              handleSelection('serviceType', service.id);
              advanceToNextStep();
            }} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Explore This Journey
                  <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </motion.div>)}
        </div>
      </motion.div>;
  };

  // Service-specific scales with tone adaptation
  const getScaleOptions = (serviceType: string) => {
    switch(serviceType) {
      case 'wedding':
      case 'cultural':
        return [
          {
            id: 'intimate',
            title: 'Intimate Gathering',
            subtitle: 'Close family and friends',
            description: 'Up to 50 guests, single location, focused moments',
            icon: Heart,
            examples: serviceType === 'wedding' ? 'Simple Nikah ceremony, close family Walima' : 'Private ladies gathering, 30-50 guests'
          },
          {
            id: 'medium',
            title: 'Family Celebration',
            subtitle: 'Extended family and community',
            description: '50-150 guests, 1-2 locations, traditional ceremonies',
            icon: Users,
            examples: serviceType === 'wedding' ? 'Mehndi + Nikah + Walima, extended family' : 'Cultural event with multiple family groups'
          },
          {
            id: 'large',
            title: 'Grand Celebration',
            subtitle: 'Community-wide event',
            description: '150-300 guests, multiple venues, multi-day celebrations',
            icon: Sparkles,
            examples: serviceType === 'wedding' ? 'Full wedding: Dholki + Mehndi + Nikah + Baraat + Walima' : 'Major cultural celebration, 150+ ladies'
          },
          {
            id: 'grand',
            title: 'Legendary Event',
            subtitle: 'Prestigious family occasion',
            description: '300+ guests, luxury venues, comprehensive documentation',
            icon: Award,
            examples: serviceType === 'wedding' ? 'Destination wedding, 5+ events, VIP guests' : 'Prestigious cultural gala, 300+ guests'
          }
        ];
      
      case 'atelier':
        return [
          {
            id: 'individual',
            title: 'Individual/Couple',
            subtitle: 'Personal portrait session',
            description: '1-2 people, studio setting, intimate atmosphere',
            icon: Heart,
            examples: 'Bridal portraits, couple session, individual headshots'
          },
          {
            id: 'small',
            title: 'Small Family',
            subtitle: 'Nuclear family grouping',
            description: '3-6 members, multiple setups, family dynamics',
            icon: Users,
            examples: 'Parents with children, immediate family portraits'
          },
          {
            id: 'extended',
            title: 'Extended Family',
            subtitle: 'Multi-generational session',
            description: '8-12 members, complex groupings, heritage focus',
            icon: Sparkles,
            examples: 'Three generations, extended family reunion portraits'
          }
        ];
      
      case 'family':
        return [
          {
            id: 'immediate',
            title: 'Immediate Family',
            subtitle: 'Parents and children',
            description: '3-8 members, relaxed session, natural interactions',
            icon: Heart,
            examples: 'Nuclear family, parents with young children'
          },
          {
            id: 'extended',
            title: 'Extended Family',
            subtitle: 'Multiple generations',
            description: '10-20 members, coordinated groupings, legacy documentation',
            icon: Users,
            examples: 'Grandparents, aunts, uncles, cousins together'
          },
          {
            id: 'reunion',
            title: 'Family Reunion',
            subtitle: 'Large family gathering',
            description: '20-30 members, event coverage, comprehensive documentation',
            icon: Sparkles,
            examples: 'Annual family reunions, milestone celebrations'
          }
        ];
      
      default:
        return [];
    }
  };

  // Event Scale Step - Understand complexity and size
  const EventScaleStep = () => {
    const scales = getScaleOptions(consultationState.serviceType || 'wedding');
    const introMessage = getMessagingForTone(toneProfile, 'event-scale-intro');

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-3 text-center">
          What&apos;s the scale of your {consultationState.serviceType || 'event'}?
        </h2>
        <p className="text-muted-foreground text-center mb-10 font-playfair italic">
          {introMessage}
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {scales.map((scale) => (
            <motion.div
              key={scale.id}
              className="group relative overflow-hidden rounded-xl border border-primary/30 hover:border-primary/60 bg-black/40 backdrop-blur-sm p-6 cursor-pointer transition-all"
              whileHover={{ scale: 1.02 }}
              onClick={() => {
                handleSelection('eventScale', scale.id);
                advanceToNextStep();
              }}
            >
              <scale.icon className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-xl font-playfair text-primary mb-2 font-semibold">
                {scale.title}
              </h3>
              <p className="text-sm text-primary/70 font-playfair italic mb-3">
                {scale.subtitle}
              </p>
              <p className="text-sm text-foreground/80 font-playfair mb-4">
                {scale.description}
              </p>
              <p className="text-xs text-muted-foreground font-playfair italic border-t border-primary/10 pt-3">
                Example: {scale.examples}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    );
  };

  // Coverage Style Step - Understand depth vs breadth (SERVICE-SPECIFIC)
  const CoverageStyleStep = () => {
    const serviceType = consultationState.serviceType || 'wedding';
    const introMessage = getMessagingForTone(toneProfile, 'coverage-style-intro');
    
    const getCoverageStyles = () => {
      switch(serviceType) {
        case 'wedding':
        case 'cultural':
          return [
            {
              id: 'essential',
              title: 'Essential Documentation',
              subtitle: 'Key moments captured',
              description: 'Single photographer, documentary style. Focus on major moments: vows, family portraits, key traditions. Efficient, professional, dignified.',
              features: ['Single Photographer', 'Documentary Style', 'Key Moments Only', '4-6 Hour Coverage'],
              bestFor: 'Budget-conscious families, simple ceremonies, straightforward documentation'
            },
            {
              id: 'comprehensive',
              title: 'Comprehensive Coverage',
              subtitle: 'Full story documented',
              description: 'Primary photographer + assistant. Artistic direction, detail shots, candid moments, complete ceremony coverage. Professional storytelling.',
              features: ['Lead + Assistant', 'Artistic Direction', 'Detail & Candid Shots', '8-10 Hour Coverage'],
              bestFor: 'Multi-ceremony events, families wanting complete albums, artistic documentation'
            },
            {
              id: 'cinematic',
              title: 'Cinematic Experience',
              subtitle: 'Multi-angle mastery',
              description: 'Full team: multiple photographers + videographer. Simultaneous angles of key moments, drone footage, cinematic films, luxury albums.',
              features: ['Multi-Photographer Team', 'Simultaneous Angles', 'Cinematic Video', 'Unlimited Coverage'],
              bestFor: 'Grand celebrations, families wanting legacy films, events requiring multi-location coverage'
            }
          ];
        
        case 'atelier':
          return [
            {
              id: 'classic',
              title: 'Classic Studio Session',
              subtitle: 'Timeless elegance',
              description: '2-3 hour session in baroque studio. Professional posing direction, classic backdrops, immediate family groupings.',
              features: ['2-3 Hour Session', 'Studio Setting', 'Professional Direction', '20-30 Edited Images'],
              bestFor: 'Couples, small families, professional headshots, traditional portraits'
            },
            {
              id: 'editorial',
              title: 'Editorial Experience',
              subtitle: 'Magazine-worthy artistry',
              description: '4-5 hour extended session. Multiple wardrobe changes, creative lighting setups, fashion-forward styling with artistic vision.',
              features: ['4-5 Hour Session', 'Multiple Outfits', 'Creative Lighting', '40-60 Edited Images'],
              bestFor: 'Fashion-conscious families, bridal portfolios, artistic family portraits'
            },
            {
              id: 'artistic',
              title: 'Artistic Direction',
              subtitle: 'Complete creative vision',
              description: 'Full-day atelier journey. Wardrobe consultation, professional hair/makeup coordination, luxury album design, museum-quality printing.',
              features: ['Full Day Session', 'Styling Coordination', 'Luxury Album', 'Fine Art Prints'],
              bestFor: 'Executive portraits, family legacy projects, heirloom documentation'
            }
          ];
        
        case 'family':
          return [
            {
              id: 'documentary',
              title: 'Documentary Style',
              subtitle: 'Natural family moments',
              description: 'Relaxed 2-3 hour session. Candid interactions, minimal posing, capturing authentic family dynamics in comfortable settings.',
              features: ['2-3 Hours', 'Natural Light', 'Candid Focus', '30-40 Images'],
              bestFor: 'Young families, casual sessions, authentic interactions, outdoor settings'
            },
            {
              id: 'guided',
              title: 'Guided Portraits',
              subtitle: 'Structured family documentation',
              description: '4-5 hour session with professional direction. Multiple family groupings, generational portraits, mix of candid and posed.',
              features: ['4-5 Hours', 'Multiple Groupings', 'Mixed Style', '50-70 Images'],
              bestFor: 'Extended family gatherings, milestone celebrations, formal family albums'
            },
            {
              id: 'heritage',
              title: 'Heritage Film Project',
              subtitle: 'Complete family legacy',
              description: 'Full-day documentary project. Multi-generational interviews, family history documentation, cinematic video, luxury heritage album.',
              features: ['Full Day', 'Video Interviews', 'Cinematic Film', 'Heritage Album'],
              bestFor: 'Family reunions, legacy projects, documenting elder wisdom, generational storytelling'
            }
          ];
        
        default:
          return [];
      }
    };
    
    const styles = getCoverageStyles();

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="max-w-5xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-3 text-center">
          What kind of coverage do you envision?
        </h2>
        <p className="text-muted-foreground text-center mb-10 font-playfair italic">
          Different styles for different storytelling needs
        </p>

        <div className="space-y-6">
          {styles.map((style) => (
            <motion.div
              key={style.id}
              className="group relative overflow-hidden rounded-xl border border-primary/30 hover:border-primary/60 bg-black/40 backdrop-blur-sm p-6 cursor-pointer transition-all"
              whileHover={{ scale: 1.01 }}
              onClick={() => {
                handleSelection('coverageStyle', style.id);
                advanceToNextStep();
              }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-playfair text-primary mb-2 font-semibold">
                    {style.title}
                  </h3>
                  <p className="text-sm text-primary/70 font-playfair italic mb-3">
                    {style.subtitle}
                  </p>
                  <p className="text-sm text-foreground/80 font-playfair mb-4">
                    {style.description}
                  </p>
                  <p className="text-xs text-muted-foreground font-playfair italic">
                    Best for: {style.bestFor}
                  </p>
                </div>
                <div className="md:w-1/3">
                  <div className="bg-black/60 rounded-lg p-4 border border-primary/20">
                    <p className="text-xs text-primary/70 font-playfair mb-2 font-semibold">Includes:</p>
                    <ul className="space-y-1">
                      {style.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-foreground/80">
                          <Check className="w-3 h-3 text-primary" />
                          <span className="font-playfair">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    );
  };

  // Priorities Step - What matters most?
  const PrioritiesStep = () => {
    const [selectedPriorities, setSelectedPriorities] = useState<string[]>(consultationState.priorities || []);

    const priorities = [
      {
        id: 'cultural-authenticity',
        title: 'Cultural Authenticity',
        description: 'Prayer times honored, modesty respected, traditions documented with deep understanding',
        icon: Shield
      },
      {
        id: 'artistic-excellence',
        title: 'Artistic Excellence',
        description: 'Baroque compositions, museum-quality prints, heirloom albums that become family treasures',
        icon: Award
      },
      {
        id: 'family-inclusion',
        title: 'Multi-Generational Legacy',
        description: 'Dadi to grandchildren—every generation honored, family bonds preserved beautifully',
        icon: Users
      },
      {
        id: 'privacy',
        title: 'Privacy & Discretion',
        description: 'Ladies-only options, family-first approach, your boundaries respected completely',
        icon: Heart
      },
      {
        id: 'speed',
        title: 'Quick Delivery',
        description: 'Fast turnaround for albums, sneak peeks within 48 hours, digital galleries expedited',
        icon: Sparkles
      }
    ];

    const togglePriority = (id: string) => {
      setSelectedPriorities(prev => 
        prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
      );
    };

    const handleContinue = () => {
      handleSelection('priorities', selectedPriorities as any);
      advanceToNextStep();
    };

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-3 text-center">
          What matters most to your family?
        </h2>
        <p className="text-muted-foreground text-center mb-10 font-playfair italic">
          Select all that resonate with you (minimum 2)
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {priorities.map((priority) => (
            <motion.div
              key={priority.id}
              className={`group relative overflow-hidden rounded-xl border cursor-pointer transition-all p-5 ${
                selectedPriorities.includes(priority.id)
                  ? 'border-primary bg-primary/10'
                  : 'border-primary/30 hover:border-primary/60 bg-black/40'
              } backdrop-blur-sm`}
              whileHover={{ scale: 1.02 }}
              onClick={() => togglePriority(priority.id)}
            >
              <div className="flex items-start gap-3">
                <priority.icon className={`w-6 h-6 mt-1 ${
                  selectedPriorities.includes(priority.id) ? 'text-primary' : 'text-primary/60'
                }`} />
                <div className="flex-1">
                  <h3 className="text-lg font-playfair text-primary mb-2 font-semibold">
                    {priority.title}
                  </h3>
                  <p className="text-sm text-foreground/70 font-playfair">
                    {priority.description}
                  </p>
                </div>
                {selectedPriorities.includes(priority.id) && (
                  <Check className="w-5 h-5 text-primary" />
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            onClick={handleContinue}
            disabled={selectedPriorities.length < 2}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-6 text-lg font-playfair font-semibold"
          >
            Continue to Timeline
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          {selectedPriorities.length < 2 && (
            <p className="text-xs text-muted-foreground mt-3 font-playfair italic">
              Please select at least 2 priorities
            </p>
          )}
        </div>
      </motion.div>
    );
  };

  // Budget Step with Service-Specific Context
  const BudgetStep = () => {
    // Dynamic content based on service type
    const getBudgetContent = () => {
      const serviceType = consultationState.serviceType || 'wedding';
      
      // Service-specific image collections for each tier
      const serviceImageSets: Record<string, any> = {
        wedding: {
          bronze: {
            stripImages: [
              weddingImages.ceremony.nikah,
              weddingImages.bride.mehndi_hands,
              weddingImages.family.intimate,
              weddingImages.couple.red_door
            ],
            narratives: [
              "Essential ceremonies with professional dignity",
              "Your family's celebration honored beautifully",
              "Budget-conscious, never compromising respect",
              "Quality documentation that values your investment"
            ]
          },
          gold: {
            stripImages: [
              weddingImages.venue.chandeliers,
              weddingImages.ceremony.baraat,
              weddingImages.couple.chandeliers,
              weddingImages.bride.red_bridal
            ],
            narratives: [
              "Comprehensive multi-ceremony excellence",
              "Every tradition documented with artistry",
              "Professional albums preserving your story",
              "Complete coverage of your family's celebration"
            ]
          },
          premium: {
            stripImages: [
              weddingImages.couple.sparklers,
              weddingImages.bride.elegant_pose,
              weddingImages.venue.chandelier_backdrop,
              weddingImages.groom.sherwani
            ],
            narratives: [
              "Legendary documentation for discerning families",
              "Atelier preparation through grand celebration",
              "Luxury albums becoming family heirlooms",
              "Complete journey worthy of your heritage"
            ]
          }
        },
        atelier: {
          bronze: {
            stripImages: [
              weddingImages.bride.elegant_pose,
              weddingImages.couple.formal,
              weddingImages.bride.white_outfit,
              weddingImages.couple.red_door
            ],
            narratives: [
              "Studio portraits with baroque elegance",
              "Professional lighting and timeless composition",
              "Dignified portraits at accessible investment",
              "Your family's legacy begins here"
            ]
          },
          gold: {
            stripImages: [
              weddingImages.bride.traditional_jewelry,
              weddingImages.couple.formal,
              weddingImages.bride.elegant_pose,
              weddingImages.groom.sherwani
            ],
            narratives: [
              "Extended sessions with multiple wardrobe changes",
              "Baroque studio and outdoor location options",
              "Artistic direction worthy of your heritage",
              "Family portraits that span generations"
            ]
          },
          premium: {
            stripImages: [
              weddingImages.bride.elegant_pose,
              weddingImages.bride.traditional_jewelry,
              weddingImages.couple.chandeliers,
              weddingImages.family.three_generations
            ],
            narratives: [
              "Private atelier experience with unlimited time",
              "Multi-generational family compositions",
              "Museum-quality prints and luxury albums",
              "Heirloom portraits for discerning families"
            ]
          }
        },
        family: {
          bronze: {
            stripImages: [
              weddingImages.family.intimate,
              weddingImages.family.group,
              weddingImages.couple.formal,
              weddingImages.family.venue_group
            ],
            narratives: [
              "Multi-generational stories captured with care",
              "Up to 8 family members, dignified composition",
              "Studio or single outdoor location",
              "Legacy documentation at accessible pricing"
            ]
          },
          gold: {
            stripImages: [
              weddingImages.family.three_generations,
              weddingImages.family.group,
              weddingImages.family.venue_group,
              weddingImages.family.intimate
            ],
            narratives: [
              "Extended family portraits with artistic vision",
              "Multiple locations and outfit changes",
              "Up to 15 family members beautifully arranged",
              "Professional albums preserving your lineage"
            ]
          },
          premium: {
            stripImages: [
              weddingImages.family.three_generations,
              weddingImages.family.group,
              weddingImages.family.venue_group,
              weddingImages.couple.chandeliers
            ],
            narratives: [
              "Legendary multi-generational documentation",
              "Unlimited family members and locations",
              "Full-day session with cinematic storytelling",
              "Heritage albums for the entire family"
            ]
          }
        },
        cultural: {
          bronze: {
            stripImages: [
              weddingImages.ceremony.celebration_dance,
              weddingImages.family.intimate,
              weddingImages.bride.mehndi_hands,
              weddingImages.family.venue_group
            ],
            narratives: [
              "Ladies-only events with complete privacy",
              "Cultural celebrations documented with respect",
              "Professional dignity at every moment",
              "Your traditions honored beautifully"
            ]
          },
          gold: {
            stripImages: [
              weddingImages.ceremony.celebration_joy,
              weddingImages.ceremony.festive_moment,
              weddingImages.family.three_generations,
              weddingImages.ceremony.celebration_dance
            ],
            narratives: [
              "Extended ladies-only event coverage",
              "Multiple ceremony and celebration moments",
              "Cultural expertise ensuring comfort",
              "Beautiful documentation respecting boundaries"
            ]
          },
          premium: {
            stripImages: [
              weddingImages.ceremony.celebration_dance,
              weddingImages.ceremony.celebration_joy,
              weddingImages.family.three_generations,
              weddingImages.ceremony.festive_moment
            ],
            narratives: [
              "Full-day ladies-only event documentation",
              "Multiple cultural celebrations and rituals",
              "Cinematic films respecting privacy",
              "Luxury albums celebrating your heritage"
            ]
          }
        }
      };
      
      const imageSets = serviceImageSets[serviceType] || serviceImageSets.wedding;
      
      const contentMap: Record<string, any> = {
        wedding: {
          headline: "What's your wedding budget?",
          subtitle: "Choose coverage that matches your celebration",
          tiers: [{
            id: 'bronze',
            title: 'Bronze Coverage',
            range: '₨70,000 - ₨120,000',
            description: 'Single photographer covering one ceremony—choose Nikah OR Walima. 4-6 hours coverage, 150-200 edited images delivered in digital gallery within 2 weeks.',
            features: ['Single photographer', '1 ceremony (4-6 hours)', '150-200 edited images', 'Digital gallery delivery', 'Prayer time accommodations'],
            visuals: {
              stripImages: imageSets.bronze.stripImages,
              narratives: imageSets.bronze.narratives
            }
          }, {
            id: 'gold',
            title: 'Gold Coverage',
            range: '₨150,000 - ₨250,000',
            description: 'Lead photographer plus assistant covering 3-4 ceremonies. 8-12 hours per event, 400-500 edited images, 5-minute video highlights, 60-page premium album.',
            features: ['Lead photographer + assistant', '3-4 ceremonies (8-12 hours each)', '400-500 edited images', 'Video highlights (5-7 minutes)', '60-page premium album', 'Traditional outfit coordination notes'],
            visuals: {
              stripImages: imageSets.gold.stripImages,
              narratives: imageSets.gold.narratives
            }
          }, {
            id: 'premium',
            title: 'Premium Coverage',
            range: '₨300,000 - ₨500,000',
            description: 'Multi-photographer team for all wedding events including pre-wedding atelier session. Unlimited hours across 5-7 events, 800+ edited images, cinematic 15-minute film, two luxury albums (80 pages each).',
            features: ['Multi-photographer team', 'All wedding events + atelier session', '800+ edited images', 'Cinematic film (15+ minutes)', 'Two luxury albums (80 pages each)', 'Same-day preview edits', 'Archival printing options'],
            highlight: true,
            visuals: {
              stripImages: imageSets.premium.stripImages,
              narratives: imageSets.premium.narratives
            }
          }]
        },
        atelier: {
          headline: "What's your portrait budget?",
          subtitle: "Studio sessions with baroque staging",
          tiers: [{
            id: 'bronze',
            title: 'Bronze Session',
            range: '₨35,000 - ₨60,000',
            description: '2-3 hour studio session with up to 2 outfit changes. Baroque backdrops, basic styling guidance. 30-50 edited portraits delivered digitally, plus 5 8x10 prints.',
            features: ['2-3 hour session', 'Up to 2 outfit changes', '30-50 edited portraits', 'Baroque backdrop options', '5 8x10 prints included', 'Digital file delivery'],
            visuals: {
              stripImages: imageSets.bronze.stripImages,
              narratives: imageSets.bronze.narratives
            }
          }, {
            id: 'gold',
            title: 'Gold Session',
            range: '₨80,000 - ₨120,000',
            description: '4-5 hour extended session for families up to 6 members. Multiple baroque settings, 3-4 outfit changes, artistic direction included. 80-120 edited images, 15 11x14 prints, 20-page portrait book.',
            features: ['4-5 hour session', 'Up to 6 family members', '3-4 outfit changes', '80-120 edited portraits', 'Multiple baroque settings', '15 11x14 prints', '20-page portrait book'],
            visuals: {
              stripImages: imageSets.gold.stripImages,
              narratives: imageSets.gold.narratives
            }
          }, {
            id: 'premium',
            title: 'Premium Experience',
            range: '₨150,000 - ₨200,000',
            description: 'Full-day atelier experience with professional hair and makeup, wardrobe consultation, unlimited outfit changes. 150-200 edited portraits, 25 16x20 luxury prints, custom framing available, 40-page leather-bound portrait book.',
            features: ['Full-day session (6-8 hours)', 'Professional hair & makeup', 'Wardrobe consultation', 'Unlimited outfit changes', '150-200 edited portraits', '25 16x20 luxury prints', 'Custom framing options', '40-page leather-bound book'],
            highlight: true,
            visuals: {
              stripImages: imageSets.premium.stripImages,
              narratives: imageSets.premium.narratives
            }
          }]
        },
        family: {
          headline: "What's your family session budget?",
          subtitle: "Multi-generational documentation",
          tiers: [{
            id: 'bronze',
            title: 'Bronze Session',
            range: '₨45,000 - ₨75,000',
            description: '2-hour session for up to 8 family members at single location. Core family groupings plus individual portraits. 40-60 edited images delivered digitally.',
            features: ['2-hour session', 'Up to 8 family members', 'Single location', 'Core family groupings', '40-60 edited images', 'Digital gallery delivery'],
            visuals: {
              stripImages: imageSets.bronze.stripImages,
              narratives: imageSets.bronze.narratives
            }
          }, {
            id: 'gold',
            title: 'Gold Session',
            range: '₨100,000 - ₨150,000',
            description: '3-4 hour session for up to 15 family members. Multiple generations, various groupings across 2-3 settings. 100-150 edited images, 30-page family album.',
            features: ['3-4 hour session', 'Up to 15 family members', '2-3 location settings', 'Multiple generations & groupings', '100-150 edited images', '30-page family album'],
            visuals: {
              stripImages: imageSets.gold.stripImages,
              narratives: imageSets.gold.narratives
            }
          }, {
            id: 'premium',
            title: 'Premium Legacy',
            range: '₨180,000 - ₨250,000',
            description: 'Full-day multi-generational project. Unlimited family members, individual portraits of each generation, complete family tree documentation. 200-300 edited images, two 60-page heirloom albums, archival printing.',
            features: ['Full-day session (6-8 hours)', 'Unlimited family members', 'Individual portraits per generation', 'Complete family tree groupings', '200-300 edited images', 'Two 60-page heirloom albums', 'Archival quality printing'],
            highlight: true,
            visuals: {
              stripImages: imageSets.premium.stripImages,
              narratives: imageSets.premium.narratives
            }
          }]
        },
        cultural: {
          headline: "What's your event budget?",
          subtitle: "Ladies-only celebrations with female photographers",
          tiers: [{
            id: 'bronze',
            title: 'Bronze Coverage',
            range: '₨50,000 - ₨80,000',
            description: 'Female photographer for 4-hour ladies-only event. Privacy guaranteed, prayer time accommodations. 80-120 edited images delivered digitally within 2 weeks.',
            features: ['Female photographer', '4-hour coverage', 'Privacy guaranteed', '80-120 edited images', 'Prayer time breaks', 'Digital gallery delivery'],
            visuals: {
              stripImages: imageSets.bronze.stripImages,
              narratives: imageSets.bronze.narratives
            }
          }, {
            id: 'gold',
            title: 'Gold Coverage',
            range: '₨110,000 - ₨160,000',
            description: 'Female photography team for full-day ladies celebration—Mehndi, Dholki, or family gathering. 8-10 hours coverage, 250-350 edited images, 3-5 minute video highlights, 40-page album.',
            features: ['Female photography team', '8-10 hour full-day coverage', '250-350 edited images', 'Video highlights (3-5 minutes)', '40-page album', 'Prayer coordination', 'Cultural sensitivity training'],
            visuals: {
              stripImages: imageSets.gold.stripImages,
              narratives: imageSets.gold.narratives
            }
          }, {
            id: 'premium',
            title: 'Premium Coverage',
            range: '₨200,000 - ₨300,000',
            description: 'Dedicated female team for multi-day ladies events. Complete documentation across 2-3 days, artistic direction, 500+ edited images, cinematic film, luxury album, archival options.',
            features: ['Dedicated female team', 'Multi-day coverage (2-3 days)', '500+ edited images', 'Cinematic film (10+ minutes)', 'Luxury 80-page album', 'Artistic event direction', 'Private viewing session'],
            highlight: true,
            visuals: {
              stripImages: imageSets.premium.stripImages,
              narratives: imageSets.premium.narratives
            }
          }]
        }
      };
      
      return contentMap[serviceType] || contentMap.wedding;
    };

    const budgetContent = getBudgetContent();
    
    return <motion.div initial={{
      opacity: 0,
      y: 20
    }} animate={{
      opacity: 1,
      y: 0
    }} exit={{
      opacity: 0,
      y: -20
    }} className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-3 text-center">
          {budgetContent.headline}
        </h2>
        <p className="text-muted-foreground text-center mb-10 font-playfair italic">
          {budgetContent.subtitle}
        </p>

        <div className="space-y-8">
          {budgetContent.tiers.map((tier: any) => <motion.div key={tier.id} className={`overflow-hidden rounded-2xl border transition-all duration-300 ${tier.highlight ? 'border-primary/60 bg-primary/5' : 'border-primary/30 bg-black/40'} backdrop-blur-sm`} whileHover={{
          scale: 1.01
        }}>
              {/* Header */}
              <div className="p-6 border-b border-primary/20">
                <h3 className="text-2xl font-playfair text-primary mb-1">{tier.title}</h3>
                <p className="text-xl text-primary/80 font-semibold">{tier.range}</p>
              </div>

              {/* Visual Portfolio Strip */}
              <div className="p-6 bg-black/20">
                <div className="mb-4">
                  <ContinuousImageStrip images={tier.visuals.stripImages} narratives={tier.visuals.narratives.map((text: string) => <p className="text-base md:text-lg font-playfair italic text-primary/90">{text}</p>)} duration={16} maxWidth={600} maxHeight={250} />
                </div>
              </div>

              {/* Description & Features */}
              <div className="p-6">
                <p className="text-sm text-foreground/80 font-playfair leading-relaxed mb-4">
                  {tier.description}
                </p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {tier.features.map((feature: string, idx: number) => <div key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary" />
                      <span>{feature}</span>
                    </div>)}
                </div>

                <Button onClick={() => {
              handleSelection('budget', tier.id);
              advanceToNextStep();
            }} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" size="lg">
                  Continue with {tier.title} for Your {consultationState.serviceType === 'wedding' ? 'Wedding' : consultationState.serviceType === 'atelier' ? 'Session' : consultationState.serviceType === 'family' ? 'Family' : 'Event'}
                  <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </motion.div>)}
        </div>
      </motion.div>;
  };

  // Timeline Step
  const TimelineStep = () => <motion.div initial={{
    opacity: 0,
    y: 20
  }} animate={{
    opacity: 1,
    y: 0
  }} exit={{
    opacity: 0,
    y: -20
  }} className="max-w-2xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-3 text-center">
        What's your timeline?
      </h2>
      <p className="text-muted-foreground text-center mb-10 font-playfair italic">
        This helps us provide the right planning support
      </p>

      <div className="space-y-4">
        {[{
        id: 'immediate',
        title: 'Within 3 Months',
        subtitle: 'High-priority booking',
        icon: Calendar,
        urgency: 'Urgent—limited availability'
      }, {
        id: 'moderate',
        title: '3-6 Months',
        subtitle: 'Advance planning window',
        icon: Calendar,
        urgency: 'Good timeline for coordination'
      }, {
        id: 'flexible',
        title: '6+ Months',
        subtitle: 'Flexible scheduling',
        icon: Calendar,
        urgency: 'Plenty of time to plan perfectly'
      }].map(option => <motion.button key={option.id} onClick={() => {
        handleSelection('timeline', option.id);
        advanceToNextStep();
      }} className="w-full p-6 rounded-lg border border-primary/30 bg-black/40 hover:border-primary/60 hover:bg-black/50 backdrop-blur-sm transition-all duration-300 text-left" whileHover={{
        scale: 1.02
      }} whileTap={{
        scale: 0.98
      }}>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <option.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-playfair text-primary mb-1">{option.title}</h3>
                <p className="text-sm text-muted-foreground font-playfair italic mb-2">
                  {option.subtitle}
                </p>
                <p className="text-xs text-foreground/60">
                  {option.urgency}
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-primary/50 group-hover:text-primary transition-colors" />
            </div>
          </motion.button>)}
      </div>
    </motion.div>;

  // Immersive Recommendation with Visual Showcase & Personalized Narrative
  const RecommendationStep = () => {
    const getRecommendation = () => {
      // Smart matching based on needs, not just budget
      const serviceType = consultationState.serviceType || 'wedding';
      
      // Adventure consultations handled separately
      if (serviceType === 'adventure') {
        const destination = consultationState.adventureDestination || 'custom destination';
        const travel = consultationState.adventureTravel || 'standard';
        const style = consultationState.adventureStyle || 'luxury';
        const duration = consultationState.adventureDuration || 'custom';
        
        return {
          title: 'Dignitas Luxury Adventure Experience',
          subtitle: 'Your global journey awaits',
          description: `Your ${destination} adventure with ${style} experience requires custom planning. Our travel partners will coordinate ${travel === 'none' ? 'local logistics' : 'visa assistance and international travel'}, while our team documents your ${duration} journey with cinematic excellence.`,
          cta: 'Schedule Custom Adventure Consultation',
          type: 'adventure',
          recommendedTier: 'custom',
          selectedTier: 'custom',
          investment: 'Custom pricing',
          mismatchWarning: false,
          needsGuidance: false
        };
      }
      
      const eventScale = consultationState.eventScale || 'medium';
      const coverageStyle = consultationState.coverageStyle || 'comprehensive';
      const budget = consultationState.budget || consultationState.budgetRange || 'gold';
      
      // Determine recommended tier based on actual needs
      let recommendedTier = budget;
      
      const getCoverageComplexity = (style: string) => {
        if (['essential', 'classic', 'documentary'].includes(style)) return 'basic';
        if (['comprehensive', 'editorial', 'guided'].includes(style)) return 'comprehensive';
        if (['cinematic', 'artistic', 'heritage'].includes(style)) return 'premium';
        return 'comprehensive';
      };
      
      const coverageComplexity = getCoverageComplexity(coverageStyle);
      
      // Override budget if needs don't match
      if (eventScale === 'grand' || eventScale === 'large') {
        if (coverageComplexity === 'premium' && budget === 'bronze') {
          recommendedTier = 'gold';
        } else if (coverageComplexity === 'premium') {
          recommendedTier = 'premium';
        }
      }
      
      if (coverageComplexity === 'basic' && (budget === 'premium' || budget === 'gold')) {
        recommendedTier = 'bronze';
      }
      
      const wantsBasicCoverage = coverageComplexity === 'basic';
      const wantsPremiumCoverage = coverageComplexity === 'premium';
      
      // Investment amounts
      const investments: Record<string, Record<string, string>> = {
        wedding: { bronze: '₨85,000', gold: '₨175,000', premium: '₨320,000' },
        atelier: { bronze: '₨45,000', gold: '₨95,000', premium: '₨180,000' },
        family: { bronze: '₨55,000', gold: '₨115,000', premium: '₨220,000' },
        cultural: { bronze: '₨65,000', gold: '₨140,000', premium: '₨260,000' }
      };
      
      const investment = investments[serviceType]?.[recommendedTier] || 'Contact for pricing';
      
      // Service-specific recommendations with honest guidance
      const recommendationMap: Record<string, Record<string, any>> = {
        wedding: {
          bronze: {
            title: 'Bronze Dignity Wedding Package',
            subtitle: eventScale === 'intimate' ? 'Perfect fit for intimate celebrations' : 'Budget-conscious with professional excellence',
            description: eventScale === 'intimate' 
              ? `Your intimate ${eventScale} wedding with ${coverageStyle} coverage is beautifully suited to Bronze Dignity. We'll document your sacred Nikah or Walima with professional excellence while honoring your budget.`
              : eventScale === 'grand' 
              ? `Given your ${eventScale} event scale, Bronze Dignity covers essential moments but may miss some celebrations. Consider Gold for complete multi-ceremony coverage.`
              : `Perfect for families who value quality within constraints. Your sacred Nikah or Walima deserves professional documentation that honors both your celebration and your budget with dignity.`,
            cta: recommendedTier !== 'bronze' && budget === 'bronze' ? 'Discuss Your Options' : 'Schedule Your Wedding Consultation',
            needsGuidance: eventScale === 'grand' && budget === 'bronze',
            investment
          },
          gold: {
            title: 'Gold Excellence Wedding Package',
            subtitle: 'Comprehensive multi-ceremony coverage',
            description: eventScale === 'grand' && wantsPremiumCoverage
              ? `Your ${eventScale} celebration with ${coverageStyle} coverage desires may benefit from Platinum—multi-angle documentation, full team, unlimited coverage. Gold provides comprehensive single-photographer coverage.`
              : wantsBasicCoverage
              ? `You selected ${coverageStyle} coverage. Gold Excellence includes artistic albums and multi-ceremony documentation. If you prefer simpler delivery, Bronze Dignity may better fit your needs.`
              : `Complete wedding journey from Mehndi to Walima. Artistic albums, video highlights, and cultural styling support ensure every sacred tradition is beautifully preserved.`,
            cta: 'Schedule Your Wedding Consultation',
            needsGuidance: (eventScale === 'grand' && wantsPremiumCoverage) || wantsBasicCoverage,
            investment
          },
          premium: {
            title: 'Platinum Wedding Perfection',
            subtitle: wantsBasicCoverage ? 'Consider if full team matches your vision' : 'Ultimate wedding investment',
            description: wantsBasicCoverage
              ? `Platinum includes multi-photographer team, cinematic films, and unlimited coverage. You indicated preference for ${coverageStyle} coverage—Gold or Bronze may better align with your vision while saving investment.`
              : `Your complete wedding journey—from pre-wedding atelier sessions through every ceremony. Luxury heritage albums, unlimited coverage, perfect for your ${eventScale} ${consultationState.serviceType} needing ${coverageStyle} documentation.`,
            cta: wantsBasicCoverage ? 'Discuss Right Fit' : 'Schedule Your Platinum Consultation',
            needsGuidance: wantsBasicCoverage,
            investment
          }
        },
        atelier: {
          bronze: {
            title: 'Bronze Dignity Atelier Session',
            subtitle: 'Studio excellence accessible to all',
            description: `Your ${eventScale || 'studio'} session with baroque staging and professional direction. Perfect for ${eventScale === 'individual' ? 'personal portraits' : 'small family'} documentation with full dignity and artistic excellence.`,
            cta: 'Schedule Your Atelier Session',
            needsGuidance: false,
            investment
          },
          gold: {
            title: 'Gold Excellence Atelier Experience',
            subtitle: 'Extended studio artistry',
            description: `Your ${eventScale || 'extended family'} session with multiple baroque settings and outfit changes. Ideal for ${eventScale === 'extended' ? 'multi-generational' : 'family'} portraits with artistic storytelling.`,
            cta: 'Schedule Your Atelier Experience',
            needsGuidance: false,
            investment
          },
          premium: {
            title: 'Platinum Atelier Legacy',
            subtitle: 'Full-day heritage documentation',
            description: `Complete atelier experience with professional styling, unlimited outfit changes, and luxury print options. Perfect for creating heirloom portraits of your ${eventScale || 'family'}.`,
            cta: 'Schedule Your Platinum Session',
            needsGuidance: false,
            investment
          }
        },
        family: {
          bronze: {
            title: 'Bronze Dignity Family Session',
            subtitle: 'Accessible multi-generational documentation',
            description: `Your ${eventScale || 'family'} documentation with professional excellence. Perfect for ${eventScale === 'immediate' ? 'immediate family' : 'family'} portraits that honor every member with dignity.`,
            cta: 'Schedule Your Family Session',
            needsGuidance: false,
            investment
          },
          gold: {
            title: 'Gold Excellence Family Legacy',
            subtitle: 'Extended family artistry',
            description: `Comprehensive ${eventScale || 'family'} documentation across multiple settings. Ideal for ${eventScale === 'reunion' ? 'family reunions' : 'extended family'} with artistic albums preserving your lineage.`,
            cta: 'Schedule Your Family Legacy Session',
            needsGuidance: false,
            investment
          },
          premium: {
            title: 'Platinum Family Heritage',
            subtitle: 'Complete generational preservation',
            description: `Full-day multi-generational project documenting your ${eventScale || 'entire family'}. Unlimited members, individual portraits per generation, heirloom albums for the whole family.`,
            cta: 'Schedule Your Heritage Session',
            needsGuidance: false,
            investment
          }
        },
        cultural: {
          bronze: {
            title: 'Bronze Dignity Cultural Event',
            subtitle: 'Ladies-only excellence',
            description: `Your ${eventScale || 'cultural celebration'} with female photographer and complete privacy. Perfect for Mehndi, Dholki, or ladies-only gatherings with professional dignity and cultural respect.`,
            cta: 'Schedule Your Cultural Event',
            needsGuidance: false,
            investment
          },
          gold: {
            title: 'Gold Excellence Cultural Coverage',
            subtitle: 'Extended ladies-only documentation',
            description: `Comprehensive ${eventScale || 'cultural event'} coverage with privacy guarantees. Multiple ceremonies, cultural protocol mastery, beautiful documentation respecting all boundaries.`,
            cta: 'Schedule Your Cultural Coverage',
            needsGuidance: false,
            investment
          },
          premium: {
            title: 'Platinum Cultural Legacy',
            subtitle: 'Complete cultural celebration',
            description: `Full-day ${eventScale || 'cultural'} event documentation with complete privacy. Cinematic films, luxury albums, and perpetual respect for your traditions and values.`,
            cta: 'Schedule Your Cultural Legacy',
            needsGuidance: false,
            investment
          }
        }
      };
      
      // Fallback logic - maintain service type context
      if (!recommendationMap[serviceType]) {
        console.warn(`Missing recommendation map for service type: ${serviceType}, using wedding fallback`);
        recommendationMap[serviceType] = recommendationMap.wedding;
      }
      
      // Ensure tier exists, fallback to gold only if missing
      if (!recommendationMap[serviceType][recommendedTier]) {
        console.warn(`Missing tier ${recommendedTier} for service ${serviceType}, falling back to gold`);
        recommendedTier = 'gold';
      }
      
      const recommendation = recommendationMap[serviceType][recommendedTier];
      
      return {
        ...recommendation,
        type: 'standard',
        recommendedTier,
        selectedTier: budget,
        mismatchWarning: recommendedTier !== budget
      };
    };
    
    const recommendation = getRecommendation();
    
    // Generate personalized narrative using narrative builder
    const narrativeData = generateRecommendation(
      consultationState,
      recommendation.recommendedTier
    );
    
    const handleWhatsAppContact = () => {
      let message = '';
      
      if (consultationState.serviceType === 'adventure') {
        const destination = consultationState.adventureDestination || 'custom destination';
        const travel = consultationState.adventureTravel || 'none';
        const style = consultationState.adventureStyle || 'relaxed';
        const duration = consultationState.adventureDuration || 'custom';
        
        message = `Hi Alveena! I'm interested in Dignitas Luxury Adventures. Destination: ${destination}, Travel support: ${travel}, Adventure style: ${style}, Duration: ${duration}. I'd love to discuss creating a custom adventure experience with cinematic documentation and full travel coordination.`;
      } else {
        // Use intelligent WhatsApp message builder
        message = generateIntelligentWhatsAppMessage(
          consultationState,
          recommendation.recommendedTier,
          recommendation.title,
          recommendation.investment
        );
      }
      
      const whatsappUrl = `https://wa.me/923460346072?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    };

    // Enhanced Recommendation Display with Narrative
    return <motion.div initial={{
      opacity: 0,
      scale: 0.95
    }} animate={{
      opacity: 1,
      scale: 1
    }} exit={{
      opacity: 0,
      scale: 0.95
    }} className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-5xl font-playfair text-primary mb-4 font-semibold">
            {recommendation.title}
          </h2>
          <p className="text-xl text-primary/80 font-playfair italic mb-8">
            {recommendation.subtitle}
          </p>
        </div>

        {/* Personalized Narrative Section */}
        <div className="bg-black/40 backdrop-blur-sm border border-primary/30 rounded-2xl p-8 mb-12">
          <div className="prose prose-invert max-w-none">
            <div className="text-base text-foreground/90 font-playfair leading-relaxed whitespace-pre-line">
              {narrativeData.narrative}
            </div>
          </div>
        </div>

        {/* Package Description */}
        <div className="mb-8">
          <p className="text-lg text-foreground/80 font-playfair leading-relaxed text-center max-w-2xl mx-auto">
            {recommendation.description}
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col items-center gap-6 mb-8">
          <Button size="lg" onClick={handleWhatsAppContact} className="bg-green-600 hover:bg-green-700 text-white px-12 py-7 text-lg font-playfair font-semibold">
            {recommendation.cta} via WhatsApp
          </Button>
          
          {/* Dignitas Invitation for Qualified Users */}
          {isDignatasEligible() && (
            <div className="text-center mt-8 p-6 rounded-xl border-2 border-primary/40 bg-primary/5 max-w-2xl">
              <p className="text-primary font-playfair italic mb-4">
                {consultationState.serviceType === 'adventure'
                  ? "Dignitas Adventures is one pillar of our Digital Heritage OS. Discover how Dignitas serves families across all life moments..."
                  : "Based on your priorities and values, you may qualify for something exceptional..."}
              </p>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => setCurrentStep('dignitas-invitation')}
                className="border-primary/60 text-primary hover:bg-primary/10"
              >
                {consultationState.serviceType === 'adventure'
                  ? "Explore Full Dignitas Ecosystem"
                  : "Discover Dignitas Experience"}
                <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          )}
        </div>

        {/* Start Over Button */}
        <div className="text-center">
          <button onClick={() => setCurrentStep('welcome')} className="text-muted-foreground hover:text-primary font-playfair text-sm transition-colors">
            ← Start over
          </button>
        </div>
      </motion.div>;
  };

  // Dignitas Invitation Step - Separate from pricing, values-based
  const DignitasInvitationStep = () => {
    const handleDignitasWhatsApp = () => {
      let message = '';
      
      if (consultationState.serviceType === 'adventure') {
        // Adventure users are already experiencing Dignitas - message about ecosystem
        message = `Hi Alveena! I'm exploring Dignitas Luxury Adventures and would love to learn more about your complete Digital Heritage OS—including Dignitas weddings, family legacy projects, and atelier experiences. I'm interested in how Dignitas can serve my family's broader storytelling needs.`;
      } else {
        // Standard Dignitas invitation for other service types
        const priorities = consultationState.priorities?.join(', ') || 'not specified';
        message = `Hi Alveena! After completing your consultation, I'm interested in learning about the Dignitas experience. My priorities include: ${priorities}. I'd love to understand how Dignitas could serve my family's needs.`;
      }
      
      const whatsappUrl = `https://wa.me/923460346072?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    };

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="max-w-6xl mx-auto"
      >
        {/* Dignitas Badge */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", duration: 0.8 }}
            className="inline-block p-6 rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-transparent border-2 border-primary/40 mb-6"
          >
            <Award className="w-16 h-16 text-primary mx-auto mb-3" />
            <span className="text-primary font-playfair text-base font-semibold uppercase tracking-wider">
              Dignitas Experience
            </span>
          </motion.div>
          
          <h2 className="text-3xl md:text-5xl font-playfair text-primary mb-4 font-semibold">
            Beyond Photography—A Complete Heritage Experience
          </h2>
          <p className="text-xl text-primary/80 font-playfair italic mb-6">
            Your values suggest you may be seeking something more comprehensive
          </p>
          <p className="text-base text-foreground/80 font-playfair leading-relaxed max-w-3xl mx-auto">
            Based on your emphasis on {consultationState.priorities?.includes('cultural-authenticity') && 'cultural authenticity'}
            {consultationState.priorities?.includes('artistic-excellence') && ', artistic excellence'}
            {consultationState.priorities?.includes('family-inclusion') && ', and multi-generational legacy'}
            —Dignitas offers an integrated experience combining three pillars:
          </p>
        </div>

        {/* Three Pillars */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-black/40 backdrop-blur-sm border border-primary/30 rounded-2xl p-6"
          >
            <h3 className="text-2xl font-playfair text-primary mb-4 text-center">The Atelier</h3>
            <FilmReel 
              title="Baroque Studio Sessions" 
              images={dignitasPillarVisuals.atelier.filmReelData} 
              speed={15} 
              direction="right" 
            />
            <p className="text-sm text-foreground/70 font-playfair italic mt-4 leading-relaxed">
              Private baroque studio for pre-event preparation, family portraits, and intimate creative sessions with ornate staging and professional styling.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-black/40 backdrop-blur-sm border border-primary/30 rounded-2xl p-6"
          >
            <h3 className="text-2xl font-playfair text-primary mb-4 text-center">Curated Encounters</h3>
            <FilmReel 
              title="Exclusive Events & Sessions" 
              images={dignitasPillarVisuals.encounters.filmReelData} 
              speed={15} 
              direction="left" 
            />
            <p className="text-sm text-foreground/70 font-playfair italic mt-4 leading-relaxed">
              Access to exclusive ladies-only events, romantic destination sessions, and curated cultural celebrations—experiences beyond traditional photography.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-black/40 backdrop-blur-sm border border-primary/30 rounded-2xl p-6"
          >
            <h3 className="text-2xl font-playfair text-primary mb-4 text-center">Digital Vault</h3>
            <div className="space-y-3 mb-4">
              {dignitasPillarVisuals.vault.slice(0, 3).map((img, idx) => (
                <motion.img
                  key={idx}
                  src={img}
                  alt={`Vault preview ${idx + 1}`}
                  className="w-full h-20 object-cover rounded-lg border border-primary/20"
                  whileHover={{ scale: 1.03 }}
                />
              ))}
            </div>
            <p className="text-sm text-foreground/70 font-playfair italic leading-relaxed">
              Perpetual heritage preservation platform—your family's digital legacy accessible across generations with cloud archiving and multi-generational access.
            </p>
          </motion.div>
        </div>

        {/* Value Proposition */}
        <div className="bg-black/60 backdrop-blur-sm border border-primary/40 rounded-2xl p-8 mb-8">
          <h3 className="text-2xl font-playfair text-primary mb-4 text-center">
            This is not a photography package
          </h3>
          <p className="text-base text-foreground/80 font-playfair leading-relaxed text-center mb-6">
            Dignitas is a comprehensive relationship—combining event photography with ongoing atelier access, 
            exclusive cultural experiences, and perpetual heritage preservation. It's designed for families who view 
            their visual legacy as a multi-generational investment, not a single transaction.
          </p>
          <div className="flex flex-col md:flex-row gap-4 items-center justify-center text-sm text-muted-foreground font-playfair">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-primary" />
              <span>Annual atelier sessions included</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-primary" />
              <span>Priority event booking</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-primary" />
              <span>Lifetime digital vault access</span>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-lg font-playfair italic text-primary/80 mb-6">
            Dignitas isn't for everyone—it's for families whose values align with long-term heritage preservation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={handleDignitasWhatsApp}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-7 text-lg font-playfair font-semibold"
            >
              Discuss Dignitas Eligibility
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => setCurrentStep('recommendation')}
              className="border-primary/40 text-primary hover:bg-primary/5 px-12 py-7 text-lg font-playfair"
            >
              Return to Standard Options
            </Button>
          </div>
        </div>
      </motion.div>
    );
  };
  return <section className="relative min-h-screen bg-gradient-to-br from-background via-charcoal to-background overflow-hidden flex items-center py-20 px-6">
      {/* Progress Indicator */}
      {currentStep !== 'welcome' && <ProgressIndicator currentStep={currentStep} consultationState={consultationState} />}
      
      {/* Baroque Background Elements */}
      <div className="absolute inset-0 z-0 opacity-5">
        {/* Top right cluster - elegant composition */}
        <div className="absolute top-[15%] right-[12%] w-72 h-72 border border-primary rounded-full" />
        <div className="absolute top-[20%] right-[25%] w-32 h-32 border-2 border-primary rounded-full" />
        <div className="absolute top-[8%] right-[35%] w-20 h-20 border border-primary rounded-full" />
        
        {/* Left side - asymmetric balance */}
        <div className="absolute top-[35%] left-[8%] w-48 h-48 border-2 border-primary rounded-full" />
        <div className="absolute top-[28%] left-[18%] w-16 h-16 border border-primary rounded-full" />
        
        {/* Bottom composition - grounding elements */}
        <div className="absolute bottom-[20%] left-[35%] w-56 h-56 border border-primary rounded-full" />
        <div className="absolute bottom-[15%] right-[20%] w-40 h-40 border-2 border-primary rounded-full" />
        <div className="absolute bottom-[32%] right-[8%] w-24 h-24 border border-primary rounded-full" />
        
        {/* Center accents - subtle focal points */}
        <div className="absolute top-[50%] left-[45%] w-28 h-28 border border-primary rounded-full" />
        <div className="absolute top-[60%] right-[40%] w-12 h-12 border border-primary rounded-full" />
      </div>

      {/* Progress Bar */}
      {currentStep !== 'welcome' && <div className="absolute top-8 left-0 right-0 px-6 z-20">
          <div className="max-w-2xl mx-auto">
            <div className="h-1 bg-black/40 backdrop-blur-sm rounded-full overflow-hidden border border-primary/20">
              <motion.div className="h-full bg-primary" initial={{
            width: 0
          }} animate={{
            width: `${progress}%`
          }} transition={{
            duration: 0.5
          }} />
            </div>
          </div>
        </div>}

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
        {currentStep === 'welcome' && <WelcomeStep key="welcome" />}
          {currentStep === 'entry-motivation' && <EntryMotivationStep 
            key="entry-motivation" 
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          {currentStep === 'referral-details' && <ReferralDetailsStep 
            key="referral-details"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          {currentStep === 'trauma-resolution' && <TraumaResolutionStep 
            key="trauma-resolution"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          {currentStep === 'budget-reality' && <BudgetRealityStep 
            key="budget-reality"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          {currentStep === 'budget-education' && <BudgetEducationStep 
            key="budget-education"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          {currentStep === 'decision-maker' && <DecisionMakerStep 
            key="decision-maker"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          {currentStep === 'service-type' && <ServiceTypeStep key="service-type" />}
          
          {/* Phase 2: Pain Point Detection & Context */}
          {currentStep === 'pain-point-detection' && <PainPointDetectionStep 
            key="pain-point-detection"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          {currentStep === 'venue-intelligence' && <EnhancedVenueIntelligenceStep 
            key="venue-intelligence"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          {currentStep === 'venue-challenges' && <VenueChallengesStep 
            key="venue-challenges"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          {currentStep === 'venue-recommendations' && <VenueRecommendationsStep 
            key="venue-recommendations"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          {currentStep === 'timeline-urgency' && <TimelineUrgencyStep 
            key="timeline-urgency"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          {currentStep === 'cultural-approach' && <CulturalApproachStep 
            key="cultural-approach"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          {currentStep === 'religious-requirements' && <ReligiousRequirementsStep 
            key="religious-requirements"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          {currentStep === 'privacy-preferences' && <PrivacyPreferencesStep 
            key="privacy-preferences"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          {currentStep === 'vendor-trauma-details' && <VendorTraumaDetailsStep 
            key="vendor-trauma-details"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          {currentStep === 'event-scale' && <EventScaleStep key="event-scale" />}
          
          {/* Phase 3: Deep Qualification */}
          {currentStep === 'scale-intent' && <EnhancedScaleIntentStep 
            key="scale-intent"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          {currentStep === 'family-dynamics' && <FamilyDynamicsStep 
            key="family-dynamics"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          {currentStep === 'coverage-context' && <CoverageContextStep 
            key="coverage-context"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          {currentStep === 'priority-ranking' && <PriorityRankingStep
            key="priority-ranking"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          {currentStep === 'hesitation-surfacing' && <HesitationSurfacingStep 
            key="hesitation-surfacing"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          
          {/* Phase 4: Budget Qualification & Dignitas */}
          {currentStep === 'tier-calculation' && <TierCalculationStep 
            key="tier-calculation"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          {currentStep === 'budget-mismatch-education' && <BudgetMismatchEducationStep 
            key="budget-mismatch-education"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          {currentStep === 'dignitas-qualification' && <DignitasQualificationStep 
            key="dignitas-qualification"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={advanceToNextStep}
          />}
          
          {/* Phase 5: Recommendation & Conversion */}
          {currentStep === 'lingering-concerns' && <LingeringConcernsStep 
            key="lingering-concerns"
            consultationState={consultationState}
            onSelection={(concerns) => {
              handlePhase1Selection({ lingeringConcerns: concerns });
              advanceToNextStep();
            }}
          />}
          
          {currentStep === 'priorities' && <PrioritiesStep key="priorities" />}
          {currentStep === 'timeline' && <TimelineStep key="timeline" />}
          {currentStep === 'budget' && <BudgetStep key="budget" />}
          {currentStep === 'adventure-destination' && <AdventureDestinationStep key="adventure-destination" onSelect={(value) => {
            handleSelection('serviceType', value);
            setConsultationState(prev => ({ ...prev, adventureDestination: value }));
            setCurrentStep('adventure-travel');
          }} />}
          {currentStep === 'adventure-travel' && <AdventureTravelStep key="adventure-travel" onSelect={(value) => {
            setConsultationState(prev => ({ ...prev, adventureTravel: value }));
            setCurrentStep('adventure-style');
          }} />}
          {currentStep === 'adventure-style' && <AdventureStyleStep key="adventure-style" onSelect={(value) => {
            setConsultationState(prev => ({ ...prev, adventureStyle: value }));
            setCurrentStep('adventure-duration');
          }} />}
          {currentStep === 'adventure-duration' && <AdventureDurationStep key="adventure-duration" onSelect={(value) => {
            setConsultationState(prev => ({ ...prev, adventureDuration: value }));
            setCurrentStep('adventure-hesitation');
          }} />}
          {currentStep === 'adventure-hesitation' && <HesitationSurfacingStep 
            key="adventure-hesitation"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={() => setCurrentStep('adventure-qualification')}
          />}
          {currentStep === 'adventure-qualification' && <DignitasQualificationStep 
            key="adventure-qualification"
            consultationState={consultationState}
            onSelection={handlePhase1Selection}
            onNext={() => setCurrentStep('lingering-concerns')}
          />}
          {currentStep === 'recommendation' && <RecommendationStep key="recommendation" />}
          {currentStep === 'dignitas-invitation' && <DignitasInvitationStep key="dignitas-invitation" />}
        </AnimatePresence>
      </div>

      {/* Back Button for Non-Welcome Steps */}
      {currentStep !== 'welcome' && currentStep !== 'recommendation' && currentStep !== 'dignitas-invitation' && <button onClick={() => {
      const pathTaken = consultationState.pathTaken || [];
      if (pathTaken.length > 0) {
        const previousStep = pathTaken[pathTaken.length - 1] as ConsultationStep;
        setCurrentStep(previousStep);
        // Remove the last step from pathTaken
        setConsultationState(prev => ({
          ...prev,
          pathTaken: pathTaken.slice(0, -1)
        }));
      }
    }} className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-muted-foreground hover:text-gold-warm font-playfair text-sm transition-colors z-20 cursor-pointer">
          ← Go back
        </button>}
    </section>;
};
export default ConsultationFlow;