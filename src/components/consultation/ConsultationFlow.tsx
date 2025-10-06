import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';

type ConsultationType = 'wedding' | 'portrait' | 'event' | 'preservation' | null;
type BudgetRange = 'accessible' | 'elevated' | 'premium' | null;
type CeremonyTypes = string[];
type TimelineUrgency = 'flexible' | 'moderate' | 'urgent' | null;

interface ConsultationState {
  type: ConsultationType;
  budgetRange: BudgetRange;
  ceremonies: CeremonyTypes;
  timeline: TimelineUrgency;
  atelierInterest: boolean;
  vaultInterest: boolean;
  encountersInterest: boolean;
}

interface PackageRecommendation {
  tier: string;
  includes: string[];
  investment: string;
  dignitasEligible: boolean;
  description: string;
}

export const ConsultationFlow = () => {
  const [step, setStep] = useState(0);
  const [state, setState] = useState<ConsultationState>({
    type: null,
    budgetRange: null,
    ceremonies: [],
    timeline: null,
    atelierInterest: false,
    vaultInterest: false,
    encountersInterest: false
  });
  const [showResults, setShowResults] = useState(false);

  // Hardcoded intelligent routing logic
  const getRecommendations = (): PackageRecommendation[] => {
    const recommendations: PackageRecommendation[] = [];

    // Wedding Photography Packages
    if (state.type === 'wedding') {
      if (state.budgetRange === 'accessible') {
        recommendations.push({
          tier: 'Bronze Dignity',
          includes: [
            '6-8 hours coverage',
            'Single photographer',
            '200+ edited images',
            'Online gallery',
            'Same cultural honor'
          ],
          investment: '₨70,000 - ₨120,000',
          dignitasEligible: false,
          description: 'Respectful, beautiful coverage for intimate celebrations'
        });
      }

      if (state.budgetRange === 'elevated') {
        recommendations.push({
          tier: 'Gold Excellence',
          includes: [
            '10-12 hours coverage',
            'Lead photographer + assistant',
            '400+ edited images',
            'Premium album (30 pages)',
            'Highlight video (3-5 min)',
            'Online gallery'
          ],
          investment: '₨150,000 - ₨250,000',
          dignitasEligible: false,
          description: 'Comprehensive coverage with cinematic storytelling'
        });
      }

      if (state.budgetRange === 'premium') {
        recommendations.push({
          tier: 'Platinum Perfection',
          includes: [
            'Full day coverage (14+ hours)',
            'Team of 3 photographers',
            '600+ edited images',
            'Premium heirloom album (60 pages)',
            'Cinematic film (8-12 min)',
            'Same-day highlights',
            'Online gallery + USB'
          ],
          investment: '₨300,000 - ₨500,000',
          dignitasEligible: true,
          description: 'Ultimate comprehensive documentation with luxury presentation'
        });
      }
    }

    // Atelier Portrait Sessions
    if (state.type === 'portrait' || state.atelierInterest) {
      recommendations.push({
        tier: 'Atelier Portrait Experience',
        includes: [
          'Private studio session (2-3 hours)',
          'Professional makeup and styling',
          'Baroque/vintage backdrop selection',
          '30+ edited images',
          'Consultation and wardrobe guidance',
          'Same-week gallery delivery'
        ],
        investment: '₨45,000 - ₨85,000',
        dignitasEligible: state.budgetRange === 'premium',
        description: 'Intimate studio experience with our signature ornate aesthetic'
      });
    }

    // The Encounters (Events)
    if (state.type === 'event' || state.encountersInterest) {
      recommendations.push({
        tier: 'Encounters Experience',
        includes: [
          'Private event planning consultation',
          'Venue coordination support',
          'Photography coverage',
          'Event styling direction',
          'Digital gallery for all attendees',
          'Optional: Ladies-only arrangement'
        ],
        investment: '₨150,000+ (varies by scope)',
        dignitasEligible: true,
        description: 'Exclusive curated experiences for your community'
      });
    }

    // Digital Vault
    if (state.vaultInterest || state.type === 'preservation') {
      recommendations.push({
        tier: 'Digital Vault Preservation',
        includes: [
          'Lifetime cloud storage',
          'Multi-generational access',
          'Organized family galleries',
          'Private sharing links',
          'Archive of all events',
          'Annual family updates'
        ],
        investment: '₨25,000 setup + ₨8,000/year',
        dignitasEligible: false,
        description: 'Preserve your family memories for generations'
      });
    }

    // Dignitas Premium Bundle (if eligible)
    if (isDignitasEligible()) {
      recommendations.push({
        tier: 'Dignitas Premium Experience',
        includes: [
          '✦ The Atelier: Exclusive studio preparation',
          '✦ The Encounters: Private celebration event',
          '✦ The Digital Vault: Lifetime preservation',
          'Complete photography coverage',
          'Dedicated creative team',
          'Premium heirloom album',
          'Cinematic documentary film',
          'Multi-generational legacy'
        ],
        investment: '₨650,000 - ₨1,200,000',
        dignitasEligible: true,
        description: 'The ultimate three-pillar heritage experience'
      });
    }

    return recommendations;
  };

  // Dignitas eligibility logic (hardcoded)
  const isDignitasEligible = (): boolean => {
    // Premium budget + any multi-component interest = Dignitas eligible
    if (state.budgetRange === 'premium') return true;
    
    // Multiple pillar interest = Dignitas eligible
    const pillarsInterested = [
      state.atelierInterest,
      state.encountersInterest,
      state.vaultInterest
    ].filter(Boolean).length;
    
    if (pillarsInterested >= 2) return true;

    // Wedding + Atelier + Vault = Dignitas eligible
    if (state.type === 'wedding' && state.atelierInterest && state.vaultInterest) {
      return true;
    }

    return false;
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);
  
  const selectType = (type: ConsultationType) => {
    setState(prev => ({ ...prev, type }));
    nextStep();
  };

  const selectBudget = (budget: BudgetRange) => {
    setState(prev => ({ ...prev, budgetRange: budget }));
    nextStep();
  };

  const toggleCeremony = (ceremony: string) => {
    setState(prev => ({
      ...prev,
      ceremonies: prev.ceremonies.includes(ceremony)
        ? prev.ceremonies.filter(c => c !== ceremony)
        : [...prev.ceremonies, ceremony]
    }));
  };

  const selectTimeline = (timeline: TimelineUrgency) => {
    setState(prev => ({ ...prev, timeline }));
    nextStep();
  };

  const completeConsultation = () => {
    setShowResults(true);
  };

  // Step rendering
  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-playfair gold-text-gradient">
                What brings you here today?
              </h2>
              <p className="text-gray-300 text-lg">
                Let's find the perfect way to preserve your precious moments
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card 
                className="p-8 cursor-pointer hover:border-yellow-400/60 transition-all duration-300 bg-gradient-to-br from-gray-900/80 to-black/60 border-yellow-400/30"
                onClick={() => selectType('wedding')}
              >
                <h3 className="text-2xl font-playfair text-yellow-400 mb-3">
                  Wedding Photography
                </h3>
                <p className="text-gray-300">
                  From Mehndi to Walima, honor every sacred ceremony of your celebration
                </p>
              </Card>

              <Card 
                className="p-8 cursor-pointer hover:border-yellow-400/60 transition-all duration-300 bg-gradient-to-br from-gray-900/80 to-black/60 border-yellow-400/30"
                onClick={() => selectType('portrait')}
              >
                <h3 className="text-2xl font-playfair text-yellow-400 mb-3">
                  Atelier Portrait Session
                </h3>
                <p className="text-gray-300">
                  Intimate studio experience with professional styling and baroque elegance
                </p>
              </Card>

              <Card 
                className="p-8 cursor-pointer hover:border-yellow-400/60 transition-all duration-300 bg-gradient-to-br from-gray-900/80 to-black/60 border-yellow-400/30"
                onClick={() => selectType('event')}
              >
                <h3 className="text-2xl font-playfair text-yellow-400 mb-3">
                  Exclusive Event
                </h3>
                <p className="text-gray-300">
                  Private celebrations, ladies-only gatherings, and curated experiences
                </p>
              </Card>

              <Card 
                className="p-8 cursor-pointer hover:border-yellow-400/60 transition-all duration-300 bg-gradient-to-br from-gray-900/80 to-black/60 border-yellow-400/30"
                onClick={() => selectType('preservation')}
              >
                <h3 className="text-2xl font-playfair text-yellow-400 mb-3">
                  Digital Preservation
                </h3>
                <p className="text-gray-300">
                  Lifetime vault for your family memories across generations
                </p>
              </Card>
            </div>
          </div>
        );

      case 1:
        if (state.type === 'wedding') {
          return (
            <div className="space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-playfair gold-text-gradient">
                  What's your investment range?
                </h2>
                <p className="text-gray-300 text-lg">
                  Every budget receives the same cultural honor and professional excellence
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <Card 
                  className="p-8 cursor-pointer hover:border-yellow-400/60 transition-all duration-300 bg-gradient-to-br from-gray-900/80 to-black/60 border-yellow-400/30"
                  onClick={() => selectBudget('accessible')}
                >
                  <h3 className="text-2xl font-playfair text-yellow-400 mb-2">
                    Bronze Dignity
                  </h3>
                  <p className="text-3xl font-bold text-white mb-3">
                    ₨70K - ₨120K
                  </p>
                  <p className="text-gray-300">
                    Beautiful, respectful coverage for intimate celebrations
                  </p>
                </Card>

                <Card 
                  className="p-8 cursor-pointer hover:border-yellow-400/60 transition-all duration-300 bg-gradient-to-br from-gray-900/80 to-black/60 border-yellow-400/30"
                  onClick={() => selectBudget('elevated')}
                >
                  <h3 className="text-2xl font-playfair text-yellow-400 mb-2">
                    Gold Excellence
                  </h3>
                  <p className="text-3xl font-bold text-white mb-3">
                    ₨150K - ₨250K
                  </p>
                  <p className="text-gray-300">
                    Comprehensive coverage with cinematic storytelling
                  </p>
                </Card>

                <Card 
                  className="p-8 cursor-pointer hover:border-yellow-400/60 transition-all duration-300 bg-gradient-to-br from-gray-900/80 to-black/60 border-yellow-400/30 relative overflow-hidden"
                  onClick={() => selectBudget('premium')}
                >
                  <div className="absolute top-4 right-4">
                    <Sparkles className="h-6 w-6 text-yellow-400" />
                  </div>
                  <h3 className="text-2xl font-playfair text-yellow-400 mb-2">
                    Platinum Perfection
                  </h3>
                  <p className="text-3xl font-bold text-white mb-3">
                    ₨300K - ₨500K
                  </p>
                  <p className="text-gray-300">
                    Ultimate luxury with Dignitas eligibility
                  </p>
                </Card>
              </div>

              <div className="flex justify-center">
                <Button
                  variant="outline"
                  onClick={prevStep}
                  className="border-yellow-400/30 text-yellow-400 hover:bg-yellow-400/10"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
              </div>
            </div>
          );
        }
        
        // For non-wedding types, ask about additional interests
        return (
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-playfair gold-text-gradient">
                Are you interested in any of these experiences?
              </h2>
              <p className="text-gray-300 text-lg">
                Select all that interest you
              </p>
            </div>

            <div className="space-y-4 max-w-2xl mx-auto">
              <Card 
                className={`p-6 cursor-pointer transition-all duration-300 ${
                  state.atelierInterest 
                    ? 'border-yellow-400 bg-yellow-400/10' 
                    : 'border-yellow-400/30 hover:border-yellow-400/60 bg-gradient-to-br from-gray-900/80 to-black/60'
                }`}
                onClick={() => setState(prev => ({ ...prev, atelierInterest: !prev.atelierInterest }))}
              >
                <h3 className="text-xl font-playfair text-yellow-400 mb-2">
                  The Atelier Studio Experience
                </h3>
                <p className="text-gray-300">
                  Professional makeup, styling, and baroque backdrop portraits
                </p>
              </Card>

              <Card 
                className={`p-6 cursor-pointer transition-all duration-300 ${
                  state.encountersInterest 
                    ? 'border-yellow-400 bg-yellow-400/10' 
                    : 'border-yellow-400/30 hover:border-yellow-400/60 bg-gradient-to-br from-gray-900/80 to-black/60'
                }`}
                onClick={() => setState(prev => ({ ...prev, encountersInterest: !prev.encountersInterest }))}
              >
                <h3 className="text-xl font-playfair text-yellow-400 mb-2">
                  Exclusive Encounters Events
                </h3>
                <p className="text-gray-300">
                  Private celebrations and curated community experiences
                </p>
              </Card>

              <Card 
                className={`p-6 cursor-pointer transition-all duration-300 ${
                  state.vaultInterest 
                    ? 'border-yellow-400 bg-yellow-400/10' 
                    : 'border-yellow-400/30 hover:border-yellow-400/60 bg-gradient-to-br from-gray-900/80 to-black/60'
                }`}
                onClick={() => setState(prev => ({ ...prev, vaultInterest: !prev.vaultInterest }))}
              >
                <h3 className="text-xl font-playfair text-yellow-400 mb-2">
                  Digital Vault Preservation
                </h3>
                <p className="text-gray-300">
                  Lifetime storage and multi-generational family access
                </p>
              </Card>
            </div>

            <div className="flex justify-center gap-4">
              <Button
                variant="outline"
                onClick={prevStep}
                className="border-yellow-400/30 text-yellow-400 hover:bg-yellow-400/10"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <Button
                onClick={completeConsultation}
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black"
              >
                See Your Recommendations
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const renderResults = () => {
    const recommendations = getRecommendations();
    const dignitasEligible = isDignitasEligible();

    return (
      <div className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-5xl font-playfair gold-text-gradient">
            Your Personalized Recommendations
          </h2>
          <p className="text-gray-300 text-xl max-w-3xl mx-auto">
            Based on your consultation, here are the perfect packages to preserve your precious moments
          </p>
        </div>

        {dignitasEligible && (
          <Card className="p-8 border-yellow-400 bg-gradient-to-br from-yellow-900/20 via-black/60 to-yellow-900/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/10 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="h-8 w-8 text-yellow-400" />
                <h3 className="text-3xl font-playfair text-yellow-400">
                  You're Dignitas Eligible
                </h3>
              </div>
              <p className="text-gray-200 text-lg mb-6">
                Based on your interests, you qualify for our premium Dignitas experience—a comprehensive three-pillar offering combining The Atelier, The Encounters, and The Digital Vault.
              </p>
              <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black">
                Explore Dignitas Premium
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </Card>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          {recommendations.map((rec, index) => (
            <Card 
              key={index}
              className={`p-8 bg-gradient-to-br from-gray-900/80 to-black/60 border transition-all duration-300 hover:scale-105 ${
                rec.dignitasEligible 
                  ? 'border-yellow-400 shadow-2xl shadow-yellow-400/20' 
                  : 'border-yellow-400/30 hover:border-yellow-400/60'
              }`}
            >
              {rec.dignitasEligible && (
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="h-5 w-5 text-yellow-400" />
                  <span className="text-yellow-400 text-sm font-semibold">DIGNITAS ELIGIBLE</span>
                </div>
              )}
              
              <h3 className="text-3xl font-playfair text-yellow-400 mb-2">
                {rec.tier}
              </h3>
              <p className="text-2xl font-bold text-white mb-4">
                {rec.investment}
              </p>
              <p className="text-gray-300 mb-6 italic">
                {rec.description}
              </p>
              
              <div className="space-y-3 mb-6">
                {rec.includes.map((item, idx) => (
                  <div key={idx} className="flex items-start text-gray-300">
                    <span className="text-yellow-400 mr-3">✦</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <Button 
                className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black"
              >
                Request This Package
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            variant="outline"
            onClick={() => {
              setShowResults(false);
              setStep(0);
              setState({
                type: null,
                budgetRange: null,
                ceremonies: [],
                timeline: null,
                atelierInterest: false,
                vaultInterest: false,
                encountersInterest: false
              });
            }}
            className="border-yellow-400/30 text-yellow-400 hover:bg-yellow-400/10"
          >
            Start New Consultation
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div
              key="consultation"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {renderStep()}
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {renderResults()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
