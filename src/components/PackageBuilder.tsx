import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Video, Edit, Plus, Check, Star, Heart, Users, Calendar, Sparkles, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

// Real business data from business_analysis.csv
const PRICING_DATA = {
  Bronze: {
    basePrice: 50000, // Base price per day
    range: { min: 35000, max: 210000 },
    bookings: 23,
    popularity: 'Most Popular',
    description: 'Unlimited photos • 1-2 photographers • Essential coverage',
    teamSize: '1-2 photographers',
    features: ['Unlimited digital photos', 'Professional editing', 'Online gallery'],
    includedServices: ['Photography', 'Basic Editing', 'Online Gallery']
  },
  Silver: {
    basePrice: 75000, // Base price per day
    range: { min: 80000, max: 220000 },
    bookings: 13,
    popularity: 'Great Value',
    description: 'Unlimited photos • 2-3 team members • Videography included',
    teamSize: '2-3 team members',
    features: ['Everything in Bronze', 'Videography coverage', 'Same-day highlights', 'Premium editing'],
    includedServices: ['Photography', 'Videography', 'Basic Editing', 'Online Gallery', 'Same-day Highlights']
  },
  Gold: {
    basePrice: 100000, // Base price per day
    range: { min: 120000, max: 245000 },
    bookings: 4,
    popularity: 'Premium',
    description: 'Unlimited photos • 3-4 team members • White glove service',
    teamSize: '3-4 team members',
    features: ['Everything in Silver', 'Drone coverage', 'Extended hours', 'Priority editing', 'Dedicated coordinator'],
    includedServices: ['Photography', 'Videography', 'Advanced Editing', 'Online Gallery', 'Same-day Highlights', 'Drone Coverage', 'Extended Coverage']
  },
  Platinum: {
    basePrice: 150000, // Base price per day
    range: { min: 135000, max: 370000 },
    bookings: 4,
    popularity: 'Ultimate',
    description: 'Unlimited photos • 4+ team members • Complete luxury experience',
    teamSize: '4+ team members',
    features: ['Everything in Gold', 'Multiple videographers', 'Premium album', 'Live streaming', '24/7 support'],
    includedServices: ['Photography', 'Videography', 'Advanced Editing', 'Online Gallery', 'Same-day Highlights', 'Drone Coverage', 'Extended Coverage', 'Premium Album', 'Multiple Videographers']
  }
};

// Add-on pricing (these are additional costs)
const ADDON_PRICING = {
  'Drone Coverage': 15000,
  'Same-day Highlights': 10000,
  'Premium Album': 25000,
  'Extended Family Portraits': 8000,
  'Bridal Preparation Coverage': 12000
};

const EVENT_PRICING = {
  Wedding: { average: 186417, bookings: 36, percentage: 80 },
  Engagement: { average: 66250, bookings: 4, percentage: 9 },
  Nikkah: { average: 90000, bookings: 3, percentage: 7 },
  Anniversary: { average: 35000, bookings: 1, percentage: 2 }
};

// Event-driven config — single source of truth for what shows downstream.
// Prevents nonsense combos like "5 Days · Mehndi/Nikah/Walima" for an Anniversary,
// or "Bridal Preparation Coverage" for a Nikkah-only ceremony.
type DayOption = {
  days: number;
  title: string;
  description: string;
  image: string;
  recommended?: boolean;
};

const WEDDING_DAY_OPTIONS: DayOption[] = [
  { days: 1, title: 'Single Day Coverage', description: 'One key event (e.g. Walima only)', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop&crop=center' },
  { days: 2, title: 'Two-Day Journey', description: 'Mehndi & Main Event', image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400&h=300&fit=crop&crop=center' },
  { days: 3, title: 'Traditional Trilogy', description: 'Mehndi, Nikah & Walima', image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400&h=300&fit=crop&crop=center', recommended: true },
  { days: 4, title: 'Extended Celebration', description: 'Complete wedding festivities', image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=300&fit=crop&crop=center' },
  { days: 5, title: 'Grand Celebration', description: 'Ultimate wedding experience', image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=300&fit=crop&crop=center' },
];

const SINGLE_DAY_OPTION = (description: string): DayOption => ({
  days: 1,
  title: 'Single Day Coverage',
  description,
  image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop&crop=center',
  recommended: true,
});

interface EventConfig {
  defaultTier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  defaultDays: number;
  dayOptions: DayOption[];
  allowedAddons: string[];
}

const EVENT_CONFIG: Record<string, EventConfig> = {
  Wedding: {
    defaultTier: 'Silver',
    defaultDays: 3,
    dayOptions: WEDDING_DAY_OPTIONS,
    allowedAddons: ['Drone Coverage', 'Same-day Highlights', 'Premium Album', 'Extended Family Portraits', 'Bridal Preparation Coverage'],
  },
  Engagement: {
    defaultTier: 'Bronze',
    defaultDays: 1,
    dayOptions: [SINGLE_DAY_OPTION('Engagement ceremony coverage')],
    allowedAddons: ['Same-day Highlights', 'Premium Album', 'Extended Family Portraits'],
  },
  Nikkah: {
    defaultTier: 'Bronze',
    defaultDays: 1,
    dayOptions: [SINGLE_DAY_OPTION('Nikkah ceremony coverage')],
    allowedAddons: ['Same-day Highlights', 'Premium Album', 'Extended Family Portraits'],
  },
  Anniversary: {
    defaultTier: 'Bronze',
    defaultDays: 1,
    dayOptions: [SINGLE_DAY_OPTION('Intimate anniversary session')],
    allowedAddons: ['Premium Album', 'Extended Family Portraits'],
  },
};

const getEventConfig = (event: string): EventConfig | null =>
  EVENT_CONFIG[event] ?? null;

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
  originalPrice: number;
  discount: { type: string; percentage: number; savings: number };
  priceRange: { min: number; max: number };
}

const PackageBuilder: React.FC<PackageBuilderProps> = ({ 
  audience = 'general',
  onPackageSelect,
  variant = 'full'
}) => {
  const [selectedEvent, setSelectedEvent] = useState<string>('');
  const [selectedTier, setSelectedTier] = useState<string>('');
  const [selectedDays, setSelectedDays] = useState<number>(0);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [showEstimateModal, setShowEstimateModal] = useState(false);
  const [showConsultationModal, setShowConsultationModal] = useState(false);
  const { toast } = useToast();

  // Refs to scroll the newly revealed step into view so the user actually
  // notices that their click advanced the flow.
  const tierStepRef = useRef<HTMLDivElement>(null);
  const customizeStepRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedEvent && tierStepRef.current) {
      tierStepRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [selectedEvent]);

  useEffect(() => {
    if (selectedTier && customizeStepRef.current) {
      customizeStepRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [selectedTier]);

  const handleReset = () => {
    setSelectedEvent('');
    setSelectedTier('');
    setSelectedDays(0);
    setSelectedServices([]);
    // Scroll back to the top of the builder.
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };


  // Calculate estimate based on selections
  const calculateEstimate = (): PackageSelection | null => {
    if (!selectedEvent || !selectedTier) return null;

    const tierData = PRICING_DATA[selectedTier as keyof typeof PRICING_DATA];
    
    // Start with tier base price per day
    let basePrice = tierData.basePrice * selectedDays;
    
    // Event type adjustments (some events are more complex)
    const eventMultipliers = {
      'Wedding': 1.0,      // Full price - most complex
      'Engagement': 0.7,   // Simpler event
      'Nikkah': 0.8,       // Religious ceremony
      'Anniversary': 0.6   // Usually smaller, intimate
    };

    const multiplier = eventMultipliers[selectedEvent as keyof typeof eventMultipliers];
    if (multiplier === undefined && import.meta.env.DEV) {
      // Surfaces drift if a new event type is added without pricing logic.
      // eslint-disable-next-line no-console
      console.warn(`[PackageBuilder] No event multiplier configured for "${selectedEvent}"`);
    }
    basePrice = basePrice * (multiplier || 1.0);

    // Add cost for selected add-ons (but don't show the breakdown)
    let addOnCost = 0;
    const availableAddOns = selectedServices.filter(service => 
      ADDON_PRICING[service as keyof typeof ADDON_PRICING]
    );
    
    availableAddOns.forEach(service => {
      const serviceCost = ADDON_PRICING[service as keyof typeof ADDON_PRICING];
      if (serviceCost) {
        const isIncluded = tierData.includedServices.includes(service);
        if (!isIncluded) {
          addOnCost += serviceCost;
        }
      }
    });

    const totalPrice = basePrice + addOnCost;
    
    // Apply 10% referral discount automatically
    const discountedPrice = totalPrice * 0.9;

    // Round to respectful estimates
    const roundToRespectfulEstimate = (price: number) => {
      if (price >= 100000) {
        return Math.round(price / 25000) * 25000;
      } else if (price >= 50000) {
        return Math.round(price / 10000) * 10000;
      } else {
        return Math.round(price / 5000) * 5000;
      }
    };

    const finalPrice = roundToRespectfulEstimate(discountedPrice);
    const originalPrice = roundToRespectfulEstimate(totalPrice);
    
    // All services included (tier services + selected add-ons)
    const allServices = [...tierData.includedServices, ...selectedServices];
    
    return {
      eventType: selectedEvent,
      tier: selectedTier,
      days: selectedDays,
      services: allServices,
      estimatedPrice: finalPrice,
      originalPrice: originalPrice,
      discount: {
        type: 'Referral Bonus',
        percentage: 10,
        savings: originalPrice - finalPrice
      },
      priceRange: {
        min: roundToRespectfulEstimate(discountedPrice * 0.95),
        max: roundToRespectfulEstimate(discountedPrice * 1.05)
      }
    };
  };

  const handleEventSelect = (event: string) => {
    const cfg = getEventConfig(event);
    setSelectedEvent(event);
    if (cfg) {
      // Reset downstream selections to the new event's sensible defaults so
      // stale wedding choices (e.g. Platinum + 5 days + Drone) don't carry
      // over into an Anniversary or Nikkah flow.
      setSelectedTier(cfg.defaultTier);
      setSelectedDays(cfg.defaultDays);
      setSelectedServices((prev) => prev.filter((s) => cfg.allowedAddons.includes(s)));
    } else {
      setSelectedTier('');
      setSelectedDays(0);
      setSelectedServices([]);
    }
  };

  const handleTierSelect = (tier: string) => {
    setSelectedTier(tier);
  };

  const handleGetEstimate = () => {
    const estimate = calculateEstimate();
    if (estimate) {
      setShowEstimateModal(true);
      onPackageSelect?.(estimate);
    }
  };

  const generateShareableLink = () => {
    const estimate = calculateEstimate();
    if (!estimate) return '';
    
    const params = new URLSearchParams({
      event: selectedEvent,
      tier: selectedTier,
      days: selectedDays.toString(),
      services: selectedServices.join(',')
    });
    
    const shareableUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    
    // Copy to clipboard
    navigator.clipboard.writeText(shareableUrl);
    
    toast({
      title: "Link Copied! 🔗",
      description: "Your package configuration has been saved and copied to clipboard",
    });
    
    return shareableUrl;
  };
  
  // Calculate tier comparisons for upselling
  const getTierComparisons = () => {
    if (!selectedTier || !selectedEvent) return null;
    
    const tiers = ['Bronze', 'Silver', 'Gold', 'Platinum'];
    const currentIndex = tiers.indexOf(selectedTier);
    
    const comparisons = [];
    
    // Lower tier (if exists)
    if (currentIndex > 0) {
      const lowerTier = tiers[currentIndex - 1];
      const lowerEstimate = calculateTierEstimate(lowerTier);
      if (lowerEstimate) {
        comparisons.push({
          tier: lowerTier,
          price: lowerEstimate.estimatedPrice,
          originalPrice: lowerEstimate.originalPrice,
          type: 'lower'
        });
      }
    }
    
    // Higher tier (if exists)
    if (currentIndex < tiers.length - 1) {
      const higherTier = tiers[currentIndex + 1];
      const higherEstimate = calculateTierEstimate(higherTier);
      if (higherEstimate) {
        comparisons.push({
          tier: higherTier,
          price: higherEstimate.estimatedPrice,
          originalPrice: higherEstimate.originalPrice,
          type: 'higher'
        });
      }
    }
    
    return comparisons;
  };
  
  const calculateTierEstimate = (tier: string) => {
    const tierData = PRICING_DATA[tier as keyof typeof PRICING_DATA];
    if (!tierData) return null;
    
    let basePrice = tierData.basePrice * selectedDays;
    
    const eventMultipliers = {
      'Wedding': 1.0,
      'Engagement': 0.7,
      'Nikkah': 0.8,
      'Anniversary': 0.6
    };
    
    basePrice = basePrice * (eventMultipliers[selectedEvent as keyof typeof eventMultipliers] || 1.0);
    
    // Add-ons cost (simplified for comparison)
    let addOnCost = 0;
    selectedServices.forEach(service => {
      const serviceCost = ADDON_PRICING[service as keyof typeof ADDON_PRICING];
      if (serviceCost && !tierData.includedServices.includes(service)) {
        addOnCost += serviceCost;
      }
    });
    
    const totalPrice = basePrice + addOnCost;
    const discountedPrice = totalPrice * 0.9;
    
    const roundToRespectfulEstimate = (price: number) => {
      if (price >= 100000) {
        return Math.round(price / 25000) * 25000;
      } else if (price >= 50000) {
        return Math.round(price / 10000) * 10000;
      } else {
        return Math.round(price / 5000) * 5000;
      }
    };
    
    return {
      estimatedPrice: roundToRespectfulEstimate(discountedPrice),
      originalPrice: roundToRespectfulEstimate(totalPrice)
    };
  };
  
  const estimate = calculateEstimate();
  const tierComparisons = getTierComparisons();

  const getAudienceMessage = () => {
    switch (audience) {
      case 'bronze-dignity':
        return "Every celebration deserves dignified documentation, regardless of budget.";
      case 'doctor-families':
        return "Professional families trust us with their most important moments.";
      case 'family-return':
        return "Welcome back! Let's capture your extended family's next chapter.";
      case 'alveena-referral':
        return "Based on what I learned from my own wedding, here's what I recommend for you.";
      case 'islamic-values':
        return "Respectful coverage that honors Islamic traditions and family values.";
      default:
        return "Build your perfect photography package with transparent pricing.";
    }
  };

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

      {/* Event Type Selection */}
      <div className="space-y-6 mb-8">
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
                  className={`cursor-pointer transition-all duration-300 hover:scale-105 ${
                    selectedEvent === event
                      ? 'bg-yellow-500/10 border-yellow-500 ring-2 ring-yellow-500'
                      : 'bg-gray-800 border-gray-700 hover:border-yellow-500'
                  }`}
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
        </div>

      {/* Tier Selection - Shows when event is selected */}
      {selectedEvent && (
        <div ref={tierStepRef} className="space-y-6 mb-8 scroll-mt-24">
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
              <span className="text-gray-400">Event:</span>
              <span className="px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/40 font-medium">
                {selectedEvent}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleReset}
                className="text-gray-400 hover:text-yellow-400 h-7 px-2"
              >
                <RotateCcw className="h-3 w-3 mr-1" />
                Change event
              </Button>
            </div>
            <h3 className="text-2xl font-playfair text-center text-white mb-6">
              Choose your {selectedEvent} package tier
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(PRICING_DATA).map(([tier, data]) => (
                <Card
                  key={tier}
                  className={`cursor-pointer transition-all duration-300 hover:scale-105 ${
                    selectedTier === tier
                      ? 'bg-yellow-500/10 border-yellow-500 ring-2 ring-yellow-500'
                      : tier === (getEventConfig(selectedEvent)?.defaultTier ?? 'Bronze')
                        ? 'bg-gray-800 border-gray-700 hover:border-yellow-500 ring-2 ring-yellow-500/50'
                        : 'bg-gray-800 border-gray-700 hover:border-yellow-500'
                  }`}
                  onClick={() => handleTierSelect(tier)}
                >
                  <CardHeader className="pb-3">
                    <div className="text-center">
                      <CardTitle className="text-white mb-1">{tier}</CardTitle>
                      <Badge 
                        variant="secondary" 
                        className={`${
                          tier === (getEventConfig(selectedEvent)?.defaultTier ?? 'Bronze')
                            ? 'bg-yellow-500/20 text-yellow-400'
                            : 'bg-gray-600/20 text-gray-400'
                        }`}
                      >
                        {tier === (getEventConfig(selectedEvent)?.defaultTier ?? 'Bronze')
                          ? 'Most Popular'
                          : data.popularity}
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
        </div>
      )}

      {/* Customization - Shows when tier is selected */}
      {selectedTier && (
        <div ref={customizeStepRef} className="space-y-6 mb-8 scroll-mt-24">
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
              <span className="px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/40 font-medium">
                {selectedEvent}
              </span>
              <span className="px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/40 font-medium">
                {selectedTier}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setSelectedTier('')}
                className="text-gray-400 hover:text-yellow-400 h-7 px-2"
              >
                <RotateCcw className="h-3 w-3 mr-1" />
                Change tier
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleReset}
                className="text-gray-400 hover:text-yellow-400 h-7 px-2"
              >
                <RotateCcw className="h-3 w-3 mr-1" />
                Start over
              </Button>
            </div>
            <h3 className="text-2xl font-playfair text-center text-white mb-6">
              Customize your {selectedTier} {selectedEvent} package
            </h3>
            
            {/* Visual Days Selection */}
            <div className="mb-8">
              <h4 className="text-xl font-playfair text-white text-center mb-6">Choose Your Celebration Journey</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {(getEventConfig(selectedEvent)?.dayOptions ?? []).map((option) => (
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
                  {([
                    {
                      service: 'Drone Coverage',
                      description: 'Breathtaking aerial perspectives',
                      image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&h=300&fit=crop&crop=center',
                      icon: <Video className="h-5 w-5" />,
                      price: ADDON_PRICING['Drone Coverage']
                    },
                    {
                      service: 'Same-day Highlights',
                      description: 'Share the magic immediately',
                      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&h=300&fit=crop&crop=center',
                      icon: <Star className="h-5 w-5" />,
                      price: ADDON_PRICING['Same-day Highlights']
                    },
                    {
                      service: 'Premium Album',
                      description: 'Luxury keepsake for generations',
                      image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=300&fit=crop&crop=center',
                      icon: <Heart className="h-5 w-5" />,
                      price: ADDON_PRICING['Premium Album']
                    },
                    {
                      service: 'Extended Family Portraits',
                      description: 'Multi-generational memories',
                      image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400&h=300&fit=crop&crop=center',
                      icon: <Users className="h-5 w-5" />,
                      price: ADDON_PRICING['Extended Family Portraits']
                    },
                    {
                      service: 'Bridal Preparation Coverage',
                      description: 'Behind-the-scenes moments',
                      image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=300&fit=crop&crop=center',
                      icon: <Camera className="h-5 w-5" />,
                      price: ADDON_PRICING['Bridal Preparation Coverage']
                    }
                  ])
                    .filter((addon) => {
                      const allowed = getEventConfig(selectedEvent)?.allowedAddons;
                      return !allowed || allowed.includes(addon.service);
                    })
                    .map((addon) => {
                    const tierData = PRICING_DATA[selectedTier as keyof typeof PRICING_DATA];
                    const isIncluded = tierData?.includedServices.includes(addon.service);
                    
                    return (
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
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center">
                            <div className="text-yellow-500 mr-2">
                              {addon.icon}
                            </div>
                            <h5 className="text-white font-semibold text-sm">{addon.service}</h5>
                          </div>
                          {isIncluded && (
                            <Badge className="bg-green-500/20 text-green-400 text-xs">
                              Included
                            </Badge>
                          )}
                        </div>
                        <p className="text-gray-400 text-xs">{addon.description}</p>
                      </CardContent>
                    </Card>
                    );
                  })}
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
        </div>
      )}

      {/* Estimate Modal */}
      <Dialog open={showEstimateModal} onOpenChange={setShowEstimateModal}>
        <DialogContent className="max-w-4xl bg-gray-900 border-gray-700">
          <DialogHeader>
            <DialogTitle className="text-2xl font-playfair text-white">
              Your Package Estimate
            </DialogTitle>
          </DialogHeader>
          
          {estimate && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 p-6 bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-500/30 rounded-lg"
          >
            <div className="text-center">
              <h4 className="text-2xl font-playfair text-white mb-4">
                Your {estimate.tier} {estimate.eventType} Celebration
              </h4>
              
              {/* Discount Display */}
              {estimate.discount && (
                <div className="mb-4">
                  <div className="inline-flex items-center bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm mb-2">
                    <Sparkles className="h-4 w-4 mr-1" />
                    {estimate.discount.type} - {estimate.discount.percentage}% OFF
                  </div>
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-gray-400 line-through text-lg">
                      ₨{estimate.originalPrice?.toLocaleString()}
                    </span>
                    <span className="text-3xl font-bold gold-text-gradient">
                      ₨{estimate.estimatedPrice.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-green-400 text-sm mt-1">
                    You save ₨{estimate.discount.savings.toLocaleString()}!
                  </p>
                </div>
              )}
              
              <p className="text-gray-300 mb-6 italic">
                Final investment determined during consultation based on your specific vision and requirements
              </p>

              {/* Tier Comparison */}
              {tierComparisons && tierComparisons.length > 0 && (
                <div className="mb-6">
                  <h5 className="text-white font-semibold mb-3 text-center">Compare Tiers</h5>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {tierComparisons.map((comparison) => (
                      <Card 
                        key={comparison.tier}
                        className={`bg-gray-800/50 border-gray-700 ${
                          comparison.type === 'higher' ? 'ring-1 ring-yellow-500/30' : ''
                        }`}
                      >
                        <CardContent className="p-4 text-center">
                          <h6 className="text-white font-medium mb-1">{comparison.tier}</h6>
                          <div className="flex items-center justify-center gap-2">
                            <span className="text-gray-400 line-through text-sm">
                              ₨{comparison.originalPrice?.toLocaleString()}
                            </span>
                            <span className="text-yellow-400 font-semibold">
                              ₨{comparison.price.toLocaleString()}
                            </span>
                          </div>
                          {comparison.type === 'higher' && (
                            <p className="text-xs text-gray-400 mt-1">Upgrade available</p>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                    
                    {/* Current Tier */}
                    <Card className="bg-yellow-500/10 border-yellow-500 ring-2 ring-yellow-500">
                      <CardContent className="p-4 text-center">
                        <h6 className="text-yellow-400 font-medium mb-1">{estimate.tier} ⭐</h6>
                        <div className="flex items-center justify-center gap-2">
                          <span className="text-gray-400 line-through text-sm">
                            ₨{estimate.originalPrice?.toLocaleString()}
                          </span>
                          <span className="text-yellow-400 font-semibold">
                            ₨{estimate.estimatedPrice.toLocaleString()}
                          </span>
                        </div>
                        <p className="text-xs text-yellow-400 mt-1">Your Selection</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <h5 className="text-white font-semibold mb-2">Celebration Details:</h5>
                  <ul className="text-gray-300 text-sm space-y-1">
                    <li>• {estimate.days} {estimate.days === 1 ? 'Day' : 'Days'} Coverage</li>
                    <li>• {estimate.tier} Tier Service</li>
                    <li>• {estimate.eventType} Specialist</li>
                  </ul>
                </div>
                
                <div>
                  <h5 className="text-white font-semibold mb-2">Included Services:</h5>
                  <ul className="text-gray-300 text-sm space-y-1">
                    {estimate.services.slice(0, 5).map((service, index) => (
                      <li key={index}>• {service}</li>
                    ))}
                    {estimate.services.length > 5 && (
                      <li>• +{estimate.services.length - 5} more services</li>
                    )}
                  </ul>
                </div>
              </div>

              {/* Modal Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-yellow-500 text-yellow-400 hover:bg-yellow-500/10"
                  onClick={generateShareableLink}
                >
                  <Sparkles className="mr-2 h-5 w-5" />
                  Save These Details
                </Button>
                
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black"
                  onClick={() => {
                    setShowEstimateModal(false);
                    setShowConsultationModal(true);
                  }}
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  Schedule Consultation
                </Button>
              </div>
            </div>
          </motion.div>
          )}
        </DialogContent>
      </Dialog>

      {/* Consultation Modal */}
      <Dialog open={showConsultationModal} onOpenChange={setShowConsultationModal}>
        <DialogContent className="max-w-2xl bg-gray-900 border-gray-700">
          <DialogHeader>
            <DialogTitle className="text-2xl font-playfair text-white">
              Schedule Your Consultation
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <p className="text-gray-300">
              Let's discuss your {estimate?.tier} {estimate?.eventType} package in detail.
            </p>
            
            {/* Pre-filled form would go here */}
            <div className="bg-gray-800 p-4 rounded-lg">
              <p className="text-yellow-400 font-medium mb-2">Package Summary:</p>
              {estimate && (
                <ul className="text-gray-300 text-sm space-y-1">
                  <li>• {estimate.tier} {estimate.eventType} Package</li>
                  <li>• {estimate.days} Days Coverage</li>
                  <li>• Investment: ₨{estimate.estimatedPrice.toLocaleString()}</li>
                  {estimate.discount && (
                    <li>• {estimate.discount.type}: {estimate.discount.percentage}% OFF</li>
                  )}
                </ul>
              )}
            </div>
            
            <div className="text-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black"
                onClick={() => {
                  toast({
                    title: "Consultation Scheduled! 📅",
                    description: "We'll contact you within 24 hours to confirm your appointment.",
                  });
                  setShowConsultationModal(false);
                }}
              >
                <Calendar className="mr-2 h-5 w-5" />
                Confirm Consultation Request
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PackageBuilder;
