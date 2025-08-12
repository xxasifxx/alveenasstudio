import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Video, Edit, Plus, Check, Star, Heart, Users, Calendar, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

// Real business data from business_analysis.csv
const PRICING_DATA = {
  Bronze: {
    range: { min: 35000, max: 210000 },
    average: 141304,
    median: 170000,
    bookings: 23,
    popularity: 'Most Popular',
    description: 'Unlimited photos • 1-2 photographers • Essential coverage',
    teamSize: '1-2 photographers',
    features: ['Unlimited digital photos', 'Professional editing', 'Online gallery']
  },
  Silver: {
    range: { min: 80000, max: 220000 },
    average: 168154,
    median: 160000,
    bookings: 13,
    popularity: 'Great Value',
    description: 'Unlimited photos • 2-3 team members • Videography included',
    teamSize: '2-3 team members',
    features: ['Everything in Bronze', 'Videography coverage', 'Same-day highlights', 'Premium editing']
  },
  Gold: {
    range: { min: 120000, max: 245000 },
    average: 197500,
    median: 212500,
    bookings: 4,
    popularity: 'Premium',
    description: 'Unlimited photos • 3-4 team members • White glove service',
    teamSize: '3-4 team members',
    features: ['Everything in Silver', 'Drone coverage', 'Extended hours', 'Priority editing', 'Dedicated coordinator']
  },
  Platinum: {
    range: { min: 135000, max: 370000 },
    average: 263750,
    median: 275000,
    bookings: 4,
    popularity: 'Ultimate',
    description: 'Unlimited photos • 4+ team members • Complete luxury experience',
    teamSize: '4+ team members',
    features: ['Everything in Gold', 'Multiple videographers', 'Premium album', 'Live streaming', '24/7 support']
  }
};

const EVENT_PRICING = {
  Wedding: { average: 186417, bookings: 36, percentage: 80 },
  Engagement: { average: 66250, bookings: 4, percentage: 9 },
  Nikkah: { average: 90000, bookings: 3, percentage: 7 },
  Anniversary: { average: 35000, bookings: 1, percentage: 2 }
};

interface PackageBuilderProps {
  audience?: string;
  onPackageSelect?: (packageData: PackageSelection) => void;
  variant?: 'full' | 'compact' | 'embedded';
}

interface PackageSelection {
  eventType: string;
  tier: string;
  days: number;
  services: string[];
  estimatedPrice: number;
  priceRange: { min: number; max: number };
}

const PackageBuilder: React.FC<PackageBuilderProps> = ({ 
  audience = 'general',
  onPackageSelect,
  variant = 'full'
}) => {
  const [selectedEvent, setSelectedEvent] = useState<string>('');
  const [selectedTier, setSelectedTier] = useState<string>('');
  const [selectedDays, setSelectedDays] = useState<number>(3);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [showEstimate, setShowEstimate] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const { toast } = useToast();

  // Calculate estimate based on selections
  const calculateEstimate = (): PackageSelection | null => {
    if (!selectedEvent || !selectedTier) return null;

    const tierData = PRICING_DATA[selectedTier as keyof typeof PRICING_DATA];
    const eventData = EVENT_PRICING[selectedEvent as keyof typeof EVENT_PRICING];
    
    // Base price calculation using tier median and event adjustment
    let basePrice = tierData.median;
    
    // Adjust for event type
    if (selectedEvent === 'Engagement') {
      basePrice = Math.min(basePrice, eventData.average * 1.2);
    } else if (selectedEvent === 'Nikkah') {
      basePrice = Math.min(basePrice, eventData.average * 1.3);
    } else if (selectedEvent === 'Anniversary') {
      basePrice = Math.min(basePrice, eventData.average * 1.5);
    }

    // Adjust for days (3 days is baseline)
    const dayMultiplier = selectedDays / 3;
    basePrice = basePrice * dayMultiplier;

    // Service inclusions based on tier
    const baseServices = ['Photography', 'Basic Editing'];
    if (selectedTier !== 'Bronze') baseServices.push('Videography');
    if (selectedTier === 'Gold' || selectedTier === 'Platinum') {
      baseServices.push('Advanced Editing', 'Same-day Highlights');
    }
    if (selectedTier === 'Platinum') {
      baseServices.push('Drone Coverage', 'Premium Album', 'Extended Coverage');
    }

    // Round to respectful estimates (nearest 25k for amounts over 100k, nearest 10k for smaller amounts)
    const roundToRespectfulEstimate = (price: number) => {
      if (price >= 100000) {
        return Math.round(price / 25000) * 25000;
      } else if (price >= 50000) {
        return Math.round(price / 10000) * 10000;
      } else {
        return Math.round(price / 5000) * 5000;
      }
    };

    const roundedPrice = roundToRespectfulEstimate(basePrice);
    
    return {
      eventType: selectedEvent,
      tier: selectedTier,
      days: selectedDays,
      services: [...baseServices, ...selectedServices],
      estimatedPrice: roundedPrice,
      priceRange: {
        min: roundToRespectfulEstimate(basePrice * 0.85),
        max: roundToRespectfulEstimate(basePrice * 1.15)
      }
    };
  };

  const handleEventSelect = (event: string) => {
    setSelectedEvent(event);
    setCurrentStep(2);
  };

  const handleTierSelect = (tier: string) => {
    setSelectedTier(tier);
    setCurrentStep(3);
  };

  const handleGetEstimate = () => {
    const estimate = calculateEstimate();
    if (estimate) {
      setShowEstimate(true);
      onPackageSelect?.(estimate);
      
      toast({
        title: "Package Estimate Ready! 📋",
        description: `${estimate.tier} ${estimate.eventType} package: ₨${estimate.estimatedPrice.toLocaleString()}`,
      });
    }
  };

  const getAudienceMessage = () => {
    switch (audience) {
      case 'bronze-dignity':
        return "Every celebration deserves dignified documentation, regardless of budget.";
      case 'doctor-families':
        return "Professional families trust us with their most important moments.";
      case 'family-return':
        return "Welcome back! Let's capture your extended family's next chapter.";
      case 'islamic-values':
        return "Respectful coverage that honors Islamic traditions and family values.";
      default:
        return "Build your perfect photography package with transparent pricing.";
    }
  };

  const estimate = calculateEstimate();

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-gradient-to-br from-black via-gray-900 to-black rounded-lg">
      {/* Header */}
      <div className="text-center mb-8">
        <motion.h2 
          className="text-3xl md:text-4xl font-ballet gold-text-gradient mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Build Your Perfect Package
        </motion.h2>
        <p className="text-gray-300 text-lg font-playfair italic">
          {getAudienceMessage()}
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="flex justify-center mb-8">
        <div className="flex space-x-4">
          {[1, 2, 3].map((step) => (
            <div
              key={step}
              className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                currentStep >= step
                  ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-black'
                  : 'bg-gray-700 text-gray-400'
              }`}
            >
              {step}
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1: Event Type Selection */}
        {currentStep === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-playfair text-center text-white mb-6">
              What type of event are you planning?
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(EVENT_PRICING).map(([event, data]) => (
                <Card
                  key={event}
                  className="bg-gray-800 border-gray-700 hover:border-yellow-500 cursor-pointer transition-all duration-300 hover:scale-105"
                  onClick={() => handleEventSelect(event)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white flex items-center gap-2">
                        {event === 'Wedding' && <Heart className="h-5 w-5 text-red-400" />}
                        {event === 'Engagement' && <Star className="h-5 w-5 text-yellow-400" />}
                        {event === 'Nikkah' && <Users className="h-5 w-5 text-green-400" />}
                        {event === 'Anniversary' && <Calendar className="h-5 w-5 text-purple-400" />}
                        {event}
                      </CardTitle>
                      <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-400">
                        {data.percentage}% of bookings
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 text-sm mb-2">
                      Average: ₨{data.average.toLocaleString()}
                    </p>
                    <p className="text-gray-400 text-xs">
                      {data.bookings} recent bookings
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 2: Tier Selection */}
        {currentStep === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-playfair text-center text-white mb-6">
              Choose your {selectedEvent} package tier
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(PRICING_DATA).map(([tier, data]) => (
                <Card
                  key={tier}
                  className={`bg-gray-800 border-gray-700 hover:border-yellow-500 cursor-pointer transition-all duration-300 hover:scale-105 ${
                    tier === 'Bronze' ? 'ring-2 ring-yellow-500/50' : ''
                  }`}
                  onClick={() => handleTierSelect(tier)}
                >
                  <CardHeader className="pb-3">
                    <div className="text-center">
                      <CardTitle className="text-white mb-1">{tier}</CardTitle>
                      <Badge 
                        variant="secondary" 
                        className={`${
                          tier === 'Bronze' 
                            ? 'bg-yellow-500/20 text-yellow-400' 
                            : 'bg-gray-600/20 text-gray-400'
                        }`}
                      >
                        {data.popularity}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-xl font-bold text-white mb-2">
                      {data.teamSize}
                    </p>
                    <p className="text-gray-400 text-sm mb-3">
                      ₨{data.range.min.toLocaleString()} - ₨{data.range.max.toLocaleString()}
                    </p>
                    <p className="text-gray-300 text-xs mb-3">
                      {data.description}
                    </p>
                    <div className="text-left space-y-1 mb-3">
                      {data.features.slice(0, 3).map((feature, idx) => (
                        <p key={idx} className="text-gray-400 text-xs flex items-center">
                          <Check className="h-3 w-3 mr-1 text-yellow-500" />
                          {feature}
                        </p>
                      ))}
                    </div>
                    <p className="text-gray-500 text-xs">
                      {data.bookings} recent bookings
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 3: Customization */}
        {currentStep === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-playfair text-center text-white mb-6">
              Customize your {selectedTier} {selectedEvent} package
            </h3>
            
            {/* Visual Days Selection */}
            <div className="mb-8">
              <h4 className="text-xl font-playfair text-white text-center mb-6">Choose Your Celebration Journey</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {[
                  { 
                    days: 1, 
                    title: "Single Day Magic", 
                    description: "Perfect for intimate celebrations",
                    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop&crop=center"
                  },
                  { 
                    days: 2, 
                    title: "Two-Day Journey", 
                    description: "Mehndi & Main Event",
                    image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400&h=300&fit=crop&crop=center"
                  },
                  { 
                    days: 3, 
                    title: "Traditional Trilogy", 
                    description: "Mehndi, Nikah & Walima",
                    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400&h=300&fit=crop&crop=center",
                    recommended: true
                  },
                  { 
                    days: 4, 
                    title: "Extended Celebration", 
                    description: "Complete wedding festivities",
                    image: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=300&fit=crop&crop=center"
                  },
                  { 
                    days: 5, 
                    title: "Grand Celebration", 
                    description: "Ultimate wedding experience",
                    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=300&fit=crop&crop=center"
                  }
                ].map((option) => (
                  <Card
                    key={option.days}
                    className={`cursor-pointer transition-all duration-300 hover:scale-105 ${
                      selectedDays === option.days 
                        ? 'ring-2 ring-yellow-500 bg-yellow-500/10 border-yellow-500' 
                        : 'bg-gray-800 border-gray-700 hover:border-yellow-500/50'
                    }`}
                    onClick={() => setSelectedDays(option.days)}
                  >
                    <div className="relative">
                      <img 
                        src={option.image} 
                        alt={option.title}
                        className="w-full h-32 object-cover rounded-t-lg"
                      />
                      {option.recommended && (
                        <Badge className="absolute top-2 right-2 bg-yellow-500 text-black">
                          Recommended
                        </Badge>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <h5 className="text-white font-semibold text-sm mb-1">{option.title}</h5>
                      <p className="text-gray-400 text-xs mb-2">{option.description}</p>
                      <p className="text-yellow-400 text-xs font-medium">
                        {option.days} {option.days === 1 ? 'Day' : 'Days'}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {/* Additional Services - will be updated next */}

              {/* Visual Add-ons Selection */}
              <div>
                <h4 className="text-xl font-playfair text-white text-center mb-6">Enhance Your Story</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    {
                      service: 'Drone Coverage',
                      description: 'Breathtaking aerial perspectives',
                      image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&h=300&fit=crop&crop=center',
                      icon: <Video className="h-5 w-5" />
                    },
                    {
                      service: 'Same-day Highlights',
                      description: 'Share the magic immediately',
                      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&h=300&fit=crop&crop=center',
                      icon: <Star className="h-5 w-5" />
                    },
                    {
                      service: 'Premium Album',
                      description: 'Luxury keepsake for generations',
                      image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=300&fit=crop&crop=center',
                      icon: <Heart className="h-5 w-5" />
                    },
                    {
                      service: 'Extended Family Portraits',
                      description: 'Multi-generational memories',
                      image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400&h=300&fit=crop&crop=center',
                      icon: <Users className="h-5 w-5" />
                    },
                    {
                      service: 'Bridal Preparation Coverage',
                      description: 'Behind-the-scenes moments',
                      image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=300&fit=crop&crop=center',
                      icon: <Camera className="h-5 w-5" />
                    }
                  ].map((addon) => (
                    <Card
                      key={addon.service}
                      className={`cursor-pointer transition-all duration-300 hover:scale-105 ${
                        selectedServices.includes(addon.service)
                          ? 'ring-2 ring-yellow-500 bg-yellow-500/10 border-yellow-500'
                          : 'bg-gray-800 border-gray-700 hover:border-yellow-500/50'
                      }`}
                      onClick={() => {
                        if (selectedServices.includes(addon.service)) {
                          setSelectedServices(selectedServices.filter(s => s !== addon.service));
                        } else {
                          setSelectedServices([...selectedServices, addon.service]);
                        }
                      }}
                    >
                      <div className="relative">
                        <img 
                          src={addon.image} 
                          alt={addon.service}
                          className="w-full h-32 object-cover rounded-t-lg"
                        />
                        {selectedServices.includes(addon.service) && (
                          <div className="absolute top-2 right-2 bg-yellow-500 text-black rounded-full p-1">
                            <Check className="h-4 w-4" />
                          </div>
                        )}
                      </div>
                      <CardContent className="p-4">
                        <div className="flex items-center mb-2">
                          <div className="text-yellow-500 mr-2">
                            {addon.icon}
                          </div>
                          <h5 className="text-white font-semibold text-sm">{addon.service}</h5>
                        </div>
                        <p className="text-gray-400 text-xs">{addon.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {/* Get Estimate Button */}
            <div className="text-center">
              <Button
                onClick={handleGetEstimate}
                size="lg"
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-8 py-4 text-lg font-semibold"
              >
                <Camera className="mr-2 h-5 w-5" />
                Get My Package Estimate
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Estimate Display */}
      <AnimatePresence>
        {showEstimate && estimate && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 p-6 bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-500/30 rounded-lg"
          >
            <div className="text-center">
              <h4 className="text-2xl font-playfair text-white mb-4">
                Your {estimate.tier} {estimate.eventType} Celebration
              </h4>
              
              <div className="text-3xl font-bold gold-text-gradient mb-2">
                Investment Range
              </div>
              
              <div className="text-2xl text-white mb-4">
                ₨{estimate.priceRange.min.toLocaleString()} - ₨{estimate.priceRange.max.toLocaleString()}
              </div>
              
              <p className="text-gray-300 mb-4 italic">
                Final investment determined during consultation based on your specific vision and requirements
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <h5 className="text-white font-semibold mb-2">Package Details:</h5>
                  <ul className="text-gray-300 text-sm space-y-1">
                    <li>• {estimate.days} {estimate.days === 1 ? 'Day' : 'Days'} Coverage</li>
                    <li>• {estimate.tier} Tier Service</li>
                    <li>• {estimate.eventType} Specialist</li>
                  </ul>
                </div>
                
                <div>
                  <h5 className="text-white font-semibold mb-2">Included Services:</h5>
                  <ul className="text-gray-300 text-sm space-y-1">
                    {estimate.services.slice(0, 4).map((service, index) => (
                      <li key={index}>• {service}</li>
                    ))}
                    {estimate.services.length > 4 && (
                      <li>• +{estimate.services.length - 4} more services</li>
                    )}
                  </ul>
                </div>
              </div>

              <Button
                size="lg"
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-8 py-4 text-lg font-semibold"
                onClick={() => {
                  // Call the parent component's callback with the package selection
                  onPackageSelect?.(estimate);
                  
                  toast({
                    title: "Package Details Saved ✨",
                    description: "Take your time to discuss with family. We're here when you're ready.",
                  });
                }}
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Save These Details
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PackageBuilder;
