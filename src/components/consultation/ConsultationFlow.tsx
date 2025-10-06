import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Heart, Calendar, Shield, Users, Sparkles, ArrowRight, Check, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FilmReel from '@/components/FilmReel';
import ContinuousImageStrip from '@/components/ContinuousImageStrip';
import { sacredMomentVisuals, budgetTierVisuals, dignitasPillarVisuals } from '@/content/ConsultationVisuals';
import { weddingImages } from '@/content/WeddingImageAssets';
type ConsultationStep = 'welcome' | 'service-type' | 'budget' | 'timeline' | 'values' | 'recommendation';
interface UserSelections {
  serviceType?: string;
  budget?: string;
  timeline?: string;
  values?: string[];
}
const ConsultationFlow: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<ConsultationStep>('welcome');
  const [selections, setSelections] = useState<UserSelections>({});
  const handleSelection = (key: keyof UserSelections, value: string) => {
    setSelections(prev => ({
      ...prev,
      [key]: value
    }));
  };
  const progressSteps = ['welcome', 'service-type', 'budget', 'timeline', 'recommendation'];
  const currentStepIndex = progressSteps.indexOf(currentStep);
  const progress = (currentStepIndex + 1) / progressSteps.length * 100;
  const isDignatasEligible = selections.budget === 'premium' || selections.budget === 'gold' && selections.values?.includes('multi-pillar');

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

      <Button size="lg" onClick={() => setCurrentStep('service-type')} className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-6 text-lg font-playfair font-semibold">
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
              setCurrentStep('budget');
            }} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Explore This Journey
                  <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </motion.div>)}
        </div>
      </motion.div>;
  };

  // Budget Step with Service-Specific Context
  const BudgetStep = () => {
    // Dynamic content based on service type
    const getBudgetContent = () => {
      const serviceType = selections.serviceType || 'wedding';
      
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
          headline: "What's your wedding investment?",
          subtitle: "Your sacred ceremonies deserve documentation that honors every tradition",
          tiers: [{
            id: 'bronze',
            title: 'Bronze Dignity',
            range: '₨70,000 - ₨120,000',
            description: 'Budget-conscious families deserve the same respect. Single-ceremony coverage—Nikah or Walima—with professional excellence.',
            features: ['1-2 Ceremonies', 'Professional Photos', 'Digital Delivery', 'Prayer Time Honored'],
            visuals: {
              stripImages: imageSets.bronze.stripImages,
              narratives: imageSets.bronze.narratives
            }
          }, {
            id: 'gold',
            title: 'Gold Excellence',
            range: '₨150,000 - ₨250,000',
            description: 'Complete wedding journey across ceremonies—from Mehndi to Baraat to Walima. Artistic albums and video highlights included.',
            features: ['3-4 Ceremonies', 'Premium Album', 'Video Highlights', 'Cultural Styling Support'],
            visuals: {
              stripImages: imageSets.gold.stripImages,
              narratives: imageSets.gold.narratives
            }
          }, {
            id: 'premium',
            title: 'Platinum Perfection',
            range: '₨300,000 - ₨500,000',
            description: 'Ultimate wedding investment—complete documentation from atelier preparation through final celebration. Dignitas eligibility included.',
            features: ['All Wedding Events', 'Pre-Wedding Atelier', 'Luxury Heritage Albums', 'Dignitas Access'],
            highlight: true,
            visuals: {
              stripImages: imageSets.premium.stripImages,
              narratives: imageSets.premium.narratives
            }
          }]
        },
        atelier: {
          headline: "Your portrait session investment?",
          subtitle: "Baroque elegance and timeless portraits for your family's legacy",
          tiers: [{
            id: 'bronze',
            title: 'Bronze Session',
            range: '₨35,000 - ₨60,000',
            description: 'Classic studio session with professional styling. Perfect for professional headshots or couple portraits.',
            features: ['1 Session (2-3 Hours)', '2 Outfit Changes', 'Studio Backdrops', 'Digital Gallery'],
            visuals: {
              stripImages: imageSets.bronze.stripImages,
              narratives: imageSets.bronze.narratives
            }
          }, {
            id: 'gold',
            title: 'Gold Session',
            range: '₨80,000 - ₨120,000',
            description: 'Extended family session with baroque staging. Includes family groupings, multiple backdrop options, and artistic direction.',
            features: ['Extended Session', 'Family Groupings', 'Premium Backdrops', 'Printed Portraits'],
            visuals: {
              stripImages: imageSets.gold.stripImages,
              narratives: imageSets.gold.narratives
            }
          }, {
            id: 'premium',
            title: 'Platinum Experience',
            range: '₨150,000 - ₨200,000',
            description: 'Complete atelier experience with wardrobe consultation, hair/makeup, and luxury framing options. Dignitas eligible.',
            features: ['Full-Day Session', 'Styling Consultation', 'Luxury Framing', 'Dignitas Access'],
            highlight: true,
            visuals: {
              stripImages: imageSets.premium.stripImages,
              narratives: imageSets.premium.narratives
            }
          }]
        },
        family: {
          headline: "Your family heritage investment?",
          subtitle: "Multi-generational memories preserved with artistic care",
          tiers: [{
            id: 'bronze',
            title: 'Bronze Heritage',
            range: '₨45,000 - ₨75,000',
            description: 'Essential family session capturing core family unit. Perfect for annual family portraits up to 8 members.',
            features: ['Up to 8 Members', 'Single Location', 'Digital Gallery', '2-Hour Session'],
            visuals: {
              stripImages: imageSets.bronze.stripImages,
              narratives: imageSets.bronze.narratives
            }
          }, {
            id: 'gold',
            title: 'Gold Heritage',
            range: '₨100,000 - ₨150,000',
            description: 'Extended family documentation including grandparents. Multiple groupings and location options with artistic composition.',
            features: ['Up to 15 Members', 'Multi-Generational', 'Multiple Settings', 'Premium Album'],
            visuals: {
              stripImages: imageSets.gold.stripImages,
              narratives: imageSets.gold.narratives
            }
          }, {
            id: 'premium',
            title: 'Platinum Legacy',
            range: '₨180,000 - ₨250,000',
            description: 'Complete family legacy project—from Dadi to grandchildren. Includes individual portraits, groupings, and heirloom albums.',
            features: ['Unlimited Family', 'Legacy Project', 'Heirloom Albums', 'Dignitas Archive'],
            highlight: true,
            visuals: {
              stripImages: imageSets.premium.stripImages,
              narratives: imageSets.premium.narratives
            }
          }]
        },
        cultural: {
          headline: "Your celebration investment?",
          subtitle: "Ladies-only events documented with privacy and cultural respect",
          tiers: [{
            id: 'bronze',
            title: 'Bronze Event',
            range: '₨50,000 - ₨80,000',
            description: 'Essential ladies-only event coverage. Professional female photographer with cultural sensitivity and privacy guaranteed.',
            features: ['4-Hour Coverage', 'Female Photographer', 'Privacy Guaranteed', 'Digital Delivery'],
            visuals: {
              stripImages: imageSets.bronze.stripImages,
              narratives: imageSets.bronze.narratives
            }
          }, {
            id: 'gold',
            title: 'Gold Event',
            range: '₨110,000 - ₨160,000',
            description: 'Complete ladies celebration—Mehndi, Dholki, or family gatherings. Extended coverage with video highlights.',
            features: ['Full-Day Coverage', 'Video Highlights', 'Prayer Time Breaks', 'Premium Album'],
            visuals: {
              stripImages: imageSets.gold.stripImages,
              narratives: imageSets.gold.narratives
            }
          }, {
            id: 'premium',
            title: 'Platinum Celebration',
            range: '₨200,000 - ₨300,000',
            description: 'Ultimate ladies event experience with complete documentation, artistic direction, and luxury presentation options.',
            features: ['Multi-Day Coverage', 'Artistic Direction', 'Luxury Presentation', 'Cultural Consultation'],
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
              <div className="p-6 flex items-start justify-between border-b border-primary/20">
                <div>
                  <h3 className="text-2xl font-playfair text-primary mb-1">{tier.title}</h3>
                  <p className="text-xl text-primary/80 font-semibold">{tier.range}</p>
                </div>
                {tier.highlight && <span className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold">
                    Dignitas Eligible
                  </span>}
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
              setCurrentStep('timeline');
            }} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" size="lg">
                  Continue with {tier.title} for Your {selections.serviceType === 'wedding' ? 'Wedding' : selections.serviceType === 'atelier' ? 'Session' : selections.serviceType === 'family' ? 'Family' : 'Event'}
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
        setCurrentStep('recommendation');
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

  // Immersive Recommendation with Visual Showcase
  const RecommendationStep = () => {
    const getRecommendation = () => {
      if (isDignatasEligible) {
        return {
          title: 'You\'re Eligible for Dignitas Premium',
          subtitle: 'An exclusive experience beyond traditional photography',
          description: 'Based on your investment level and vision, you qualify for Dignitas—our integrated luxury experience combining The Atelier studio sessions, curated Encounters, and perpetual Digital Vault heritage preservation.',
          cta: 'Explore Dignitas Experience',
          secondary: 'Or schedule standard consultation',
          type: 'dignitas'
        };
      }
      
      const serviceType = selections.serviceType || 'wedding';
      const budget = selections.budget || 'gold';
      
      // Service-specific recommendations
      const recommendationMap: Record<string, Record<string, any>> = {
        wedding: {
          bronze: {
            title: 'Bronze Dignity Wedding Package',
            subtitle: 'Budget-conscious with professional excellence',
            description: 'Perfect for families who value quality within constraints. Your sacred Nikah or Walima deserves professional documentation that honors both your celebration and your budget with dignity.',
            cta: 'Schedule Your Wedding Consultation'
          },
          gold: {
            title: 'Gold Excellence Wedding Package',
            subtitle: 'Comprehensive multi-ceremony coverage',
            description: 'Complete wedding journey from Mehndi to Walima. Artistic albums, video highlights, and cultural styling support ensure every sacred tradition is beautifully preserved.',
            cta: 'Schedule Your Wedding Consultation'
          },
          premium: {
            title: 'Platinum Wedding Perfection',
            subtitle: 'Ultimate wedding investment',
            description: 'Your complete wedding journey—from pre-wedding atelier sessions through every ceremony. Luxury heritage albums, unlimited coverage, and Dignitas access for perpetual preservation.',
            cta: 'Schedule Your Platinum Consultation'
          }
        },
        atelier: {
          bronze: {
            title: 'Bronze Atelier Session',
            subtitle: 'Classic studio elegance',
            description: 'Professional studio session in our baroque setting. Perfect for executive portraits, couple moments, or family memories with artistic direction and timeless styling.',
            cta: 'Book Your Atelier Session'
          },
          gold: {
            title: 'Gold Atelier Experience',
            subtitle: 'Extended family portrait session',
            description: 'Extended session with premium backdrops and family groupings. Artistic direction ensures every generation is beautifully captured in our ornate studio setting.',
            cta: 'Book Your Atelier Experience'
          },
          premium: {
            title: 'Platinum Atelier Journey',
            subtitle: 'Complete portrait artistry',
            description: 'Full-day atelier experience with wardrobe consultation, professional styling, and luxury framing. Your family legacy preserved with museum-quality artistry.',
            cta: 'Book Your Platinum Session'
          }
        },
        family: {
          bronze: {
            title: 'Bronze Family Heritage',
            subtitle: 'Essential family portraits',
            description: 'Core family session capturing up to 8 members. Beautiful portraits honoring your family bonds with professional artistry and cultural sensitivity.',
            cta: 'Schedule Your Family Session'
          },
          gold: {
            title: 'Gold Family Heritage',
            subtitle: 'Multi-generational documentation',
            description: 'Extended family session including grandparents. Multiple groupings and settings ensure every family connection is beautifully preserved.',
            cta: 'Schedule Your Family Session'
          },
          premium: {
            title: 'Platinum Family Legacy',
            subtitle: 'Complete heritage project',
            description: 'From Dadi to grandchildren—complete family legacy project. Individual portraits, groupings, and heirloom albums create treasured family archives.',
            cta: 'Schedule Your Legacy Project'
          }
        },
        cultural: {
          bronze: {
            title: 'Bronze Ladies Event',
            subtitle: 'Private celebration coverage',
            description: 'Ladies-only event coverage with female photographer. Privacy guaranteed while professionally documenting your Mehndi, Dholki, or family gathering.',
            cta: 'Schedule Your Event Coverage'
          },
          gold: {
            title: 'Gold Ladies Celebration',
            subtitle: 'Complete ladies event',
            description: 'Full-day ladies celebration coverage with video highlights. Prayer time honored, privacy respected, and every joyful moment beautifully preserved.',
            cta: 'Schedule Your Celebration Coverage'
          },
          premium: {
            title: 'Platinum Ladies Experience',
            subtitle: 'Ultimate ladies event',
            description: 'Multi-day ladies celebration with artistic direction. Complete documentation with luxury presentation and cultural consultation throughout.',
            cta: 'Schedule Your Premium Event'
          }
        }
      };
      
      return {
        ...recommendationMap[serviceType][budget],
        type: 'standard'
      };
    };
    const recommendation = getRecommendation();
    const handleWhatsAppContact = () => {
      const message = isDignatasEligible ? `Hi Alveena! I completed the consultation and I am interested in learning more about the Dignitas Premium experience. My timeline is ${selections.timeline}.` : `Hi Alveena! I am interested in the ${recommendation.title} for my ${selections.serviceType}. Timeline: ${selections.timeline}. I would love to discuss how you can capture our family's special moments.`;
      const whatsappUrl = `https://wa.me/923460346072?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    };

    // Dignitas Cinematic Reveal
    if (recommendation.type === 'dignitas') {
      return <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} exit={{
        opacity: 0
      }} className="min-h-screen -mt-20 pt-20">
          {/* Golden Frame Reveal */}
          <motion.div initial={{
          scale: 0.8,
          opacity: 0
        }} animate={{
          scale: 1,
          opacity: 1
        }} transition={{
          duration: 1,
          type: "spring"
        }} className="relative max-w-7xl mx-auto">
            {/* Dignitas Badge */}
            <div className="text-center mb-12">
              <motion.div initial={{
              scale: 0
            }} animate={{
              scale: 1
            }} transition={{
              delay: 0.3,
              type: "spring",
              duration: 0.8
            }} className="inline-block p-8 rounded-2xl bg-gradient-to-br from-primary/30 via-primary/20 to-transparent border-2 border-primary/60">
                <Award className="w-20 h-20 text-primary mx-auto mb-4" />
                <span className="text-primary font-playfair text-lg font-semibold uppercase tracking-wider">
                  Exclusive Invitation
                </span>
              </motion.div>
              
              <h2 className="text-4xl md:text-6xl font-playfair text-primary mt-8 mb-4 font-semibold">
                {recommendation.title}
              </h2>
              <p className="text-xl md:text-2xl text-primary/80 font-playfair italic mb-6">
                {recommendation.subtitle}
              </p>
              <p className="text-lg text-foreground/80 font-playfair leading-relaxed max-w-3xl mx-auto mb-12">
                {recommendation.description}
              </p>
            </div>

            {/* Three Pillars Visual Showcase */}
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <motion.div initial={{
              opacity: 0,
              y: 30
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: 0.5
            }} className="bg-black/40 backdrop-blur-sm border border-primary/30 rounded-2xl p-6">
                <h3 className="text-2xl font-playfair text-primary mb-6 text-center">The Atelier</h3>
                <FilmReel title="Private Baroque Studio" images={dignitasPillarVisuals.atelier.filmReelData} speed={15} direction="right" />
                <p className="text-sm text-foreground/70 font-playfair italic mt-4 text-center">
                  Intimate preparation sessions in our ornate studio
                </p>
              </motion.div>

              <motion.div initial={{
              opacity: 0,
              y: 30
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: 0.7
            }} className="bg-black/40 backdrop-blur-sm border border-primary/30 rounded-2xl p-6">
                <h3 className="text-2xl font-playfair text-primary mb-6 text-center">Romantic Encounters</h3>
                <FilmReel title="Curated Love Stories" images={dignitasPillarVisuals.encounters.filmReelData} speed={15} direction="left" />
                <p className="text-sm text-foreground/70 font-playfair italic mt-4 text-center">
                  Personalized couple sessions at iconic locations
                </p>
              </motion.div>

              <motion.div initial={{
              opacity: 0,
              y: 30
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: 0.9
            }} className="bg-black/40 backdrop-blur-sm border border-primary/30 rounded-2xl p-6">
                <h3 className="text-2xl font-playfair text-primary mb-6 text-center">Digital Vault</h3>
                <div className="space-y-3">
                  {dignitasPillarVisuals.vault.map((img, idx) => <motion.img key={idx} src={img} alt={`Vault preview ${idx + 1}`} className="w-full h-24 object-cover rounded-lg border border-primary/20" whileHover={{
                  scale: 1.05
                }} />)}
                </div>
                <p className="text-sm text-foreground/70 font-playfair italic mt-4 text-center">
                  Perpetual heritage preservation for your family
                </p>
              </motion.div>
            </div>

            {/* CTA */}
            <div className="text-center">
              <p className="text-2xl font-playfair italic text-primary/80 mb-8">
                Your family's investment and cultural depth qualify you for the complete experience
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" onClick={handleWhatsAppContact} className="bg-green-600 hover:bg-green-700 text-white px-12 py-7 text-lg font-playfair font-semibold">
                  Schedule Dignitas Consultation
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>;
    }

    // Standard Recommendation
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

          <p className="text-lg text-foreground/80 font-playfair leading-relaxed mb-12 max-w-2xl mx-auto">
            {recommendation.description}
          </p>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mb-8">
          <Button size="lg" onClick={handleWhatsAppContact} className="bg-green-600 hover:bg-green-700 text-white px-12 py-7 text-lg font-playfair font-semibold">
            {recommendation.cta} via WhatsApp
          </Button>
        </div>

        {/* Start Over Button */}
        <div className="text-center">
          <button onClick={() => setCurrentStep('welcome')} className="text-muted-foreground hover:text-primary font-playfair text-sm transition-colors">
            ← Start over
          </button>
        </div>
      </motion.div>;
  };
  return <section className="relative min-h-screen bg-gradient-to-br from-background via-charcoal to-background overflow-hidden flex items-center py-20 px-6">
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
          {currentStep === 'service-type' && <ServiceTypeStep key="service-type" />}
          {currentStep === 'budget' && <BudgetStep key="budget" />}
          {currentStep === 'timeline' && <TimelineStep key="timeline" />}
          {currentStep === 'recommendation' && <RecommendationStep key="recommendation" />}
        </AnimatePresence>
      </div>

      {/* Back Button for Non-Welcome Steps */}
      {currentStep !== 'welcome' && currentStep !== 'recommendation' && <button onClick={() => {
      const stepOrder: ConsultationStep[] = ['welcome', 'service-type', 'budget', 'timeline'];
      const currentIndex = stepOrder.indexOf(currentStep);
      if (currentIndex > 0) {
        setCurrentStep(stepOrder[currentIndex - 1]);
      }
    }} className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-muted-foreground hover:text-primary font-playfair text-sm transition-colors z-20">
          ← Go back
        </button>}
    </section>;
};
export default ConsultationFlow;