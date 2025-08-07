import React, { useState, useEffect } from 'react';
import { Heart, Crown, Star, Users, Briefcase, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { servicesContent } from '@/content/ServicesContent';
import OptimizedImage from './OptimizedImage';

interface ServicePackage {
  id: string;
  name: string;
  category?: 'cultural-celebrations' | 'commercial' | 'family-portraits' | 'product';
  tier: 'budget' | 'luxury' | 'premium';
  price: string;
  priceRange?: string;
  description: string;
  features: string[];
  poeticPhrase: string;
  culturalSpecialty?: string[];
  timelineSteps: {
    step: string;
    duration: string;
    description: string;
    image: string;
  }[];
}

const EnhancedServicesSection = () => {
  const [selectedPackage, setSelectedPackage] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Get packages from content and filter by category
  const allPackages = servicesContent.packages;
  const filteredPackages = selectedCategory === 'all' 
    ? allPackages 
    : allPackages.filter(pkg => pkg.category === selectedCategory);
  
  const packages = filteredPackages;

  // Auto-advance slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      const currentPackage = packages[selectedPackage];
      setCurrentImageIndex(prev => 
        (prev + 1) % currentPackage.timelineSteps.length
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [selectedPackage, packages]);

  // Reset image index when package changes
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [selectedPackage]);

  // Reset selected package when category changes
  useEffect(() => {
    setSelectedPackage(0);
    setCurrentImageIndex(0);
  }, [selectedCategory]);

  const currentPackage = packages[selectedPackage];
  const currentStep = currentPackage?.timelineSteps[currentImageIndex];

  // Don't render if no packages available
  if (!packages.length) {
    return (
      <section className="py-20 px-8 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-ballet gold-text-gradient mb-6">
            {servicesContent.sectionTitle}
          </h2>
          <p className="text-xl text-gray-300 font-playfair italic">
            No services available in this category yet.
          </p>
        </div>
      </section>
    );
  }
  
  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'budget': return Star;
      case 'luxury': return Heart;
      case 'premium': return Crown;
      default: return Star;
    }
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'budget': return 'text-blue-400';
      case 'luxury': return 'text-yellow-400';
      case 'premium': return 'text-purple-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <section className="py-20 px-8 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-ballet gold-text-gradient mb-6">
            {servicesContent.sectionTitle}
          </h2>
          <p className="text-xl text-gray-300 font-playfair italic max-w-3xl mx-auto">
            {servicesContent.sectionSubtitle}
          </p>
          
          {/* Service Category Filters */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-6 py-3 rounded-full border-2 transition-all duration-300 flex items-center gap-2 ${
                selectedCategory === 'all'
                  ? 'border-yellow-400 bg-yellow-400/10 text-yellow-400'
                  : 'border-gray-600 text-gray-400 hover:border-gray-400'
              }`}
            >
              <Camera className="w-4 h-4" />
              All Services
            </button>
            <button
              onClick={() => setSelectedCategory('cultural-celebrations')}
              className={`px-6 py-3 rounded-full border-2 transition-all duration-300 flex items-center gap-2 ${
                selectedCategory === 'cultural-celebrations'
                  ? 'border-yellow-400 bg-yellow-400/10 text-yellow-400'
                  : 'border-gray-600 text-gray-400 hover:border-gray-400'
              }`}
            >
              <Heart className="w-4 h-4" />
              Cultural Celebrations
            </button>
            <button
              onClick={() => setSelectedCategory('family-portraits')}
              className={`px-6 py-3 rounded-full border-2 transition-all duration-300 flex items-center gap-2 ${
                selectedCategory === 'family-portraits'
                  ? 'border-yellow-400 bg-yellow-400/10 text-yellow-400'
                  : 'border-gray-600 text-gray-400 hover:border-gray-400'
              }`}
            >
              <Users className="w-4 h-4" />
              Family Heritage
            </button>
            <button
              onClick={() => setSelectedCategory('commercial')}
              className={`px-6 py-3 rounded-full border-2 transition-all duration-300 flex items-center gap-2 ${
                selectedCategory === 'commercial'
                  ? 'border-yellow-400 bg-yellow-400/10 text-yellow-400'
                  : 'border-gray-600 text-gray-400 hover:border-gray-400'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              Professional
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side: Package Timeline */}
          <div className="space-y-8">
            {/* Package Selection */}
            <div className="flex flex-col space-y-4">
              {packages.map((pkg, index) => {
                const Icon = getTierIcon(pkg.tier);
                return (
                  <button
                    key={pkg.id}
                    onClick={() => setSelectedPackage(index)}
                    className={`p-6 rounded-2xl border-2 transition-all duration-300 text-left ${
                      selectedPackage === index
                        ? 'border-yellow-400 bg-yellow-400/10'
                        : 'border-gray-600 bg-gray-800/50 hover:border-gray-500'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <Icon className={`w-6 h-6 ${getTierColor(pkg.tier)}`} />
                          <h3 className="text-xl font-playfair text-white">{pkg.name}</h3>
                        </div>
                        <p className="text-2xl font-bold text-yellow-400">{pkg.price}</p>
                      </div>
                    </div>
                    <p className="text-gray-300 text-sm mb-4">{pkg.description}</p>
                    <div className="grid grid-cols-2 gap-2">
                      {pkg.features.slice(0, 4).map((feature, idx) => (
                        <span key={idx} className="text-xs text-gray-400">• {feature}</span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Timeline for Selected Package */}
            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-600">
              <h4 className="text-xl font-playfair text-yellow-400 mb-6">Process Timeline</h4>
              <div className="space-y-4">
                {currentPackage.timelineSteps.map((step, index) => (
                  <div 
                    key={index} 
                    className={`flex items-start gap-4 p-3 rounded-lg transition-all duration-300 ${
                      index === currentImageIndex ? 'bg-yellow-400/10 border border-yellow-400/30' : ''
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-black font-bold text-sm ${
                      index === currentImageIndex ? 'bg-yellow-400' : 'bg-gray-600'
                    }`}>
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h5 className="font-semibold text-white">{step.step}</h5>
                        <span className="text-xs text-yellow-400">({step.duration})</span>
                      </div>
                      <p className="text-gray-400 text-sm">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Image Slideshow with Poetic Phrases */}
          <div className="relative">
            <div className="relative h-96 rounded-2xl overflow-hidden mb-6">
              <OptimizedImage
                src={currentStep.image}
                alt={`${currentStep.step} process`}
                className="w-full h-full object-cover transition-opacity duration-1000"
                priority={true}
                onLoad={() => {}}
              />
              
              {/* Floating Poetic Phrase */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-black/70 backdrop-blur-md rounded-xl p-6 border border-yellow-400/30">
                  <p className="text-lg font-playfair italic text-yellow-200 leading-relaxed">
                    "{currentPackage.poeticPhrase}"
                  </p>
                </div>
              </div>

              {/* Step indicator */}
              <div className="absolute top-4 left-4">
                <div className="bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-semibold">
                  {currentStep.step}
                </div>
              </div>

              {/* Timeline indicators */}
              <div className="absolute top-4 right-4 flex gap-2">
                {currentPackage.timelineSteps.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentImageIndex ? 'bg-yellow-400' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Package Features */}
            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-600 mb-6">
              <h4 className="text-lg font-playfair text-white mb-4">What's Included</h4>
              <div className="grid grid-cols-1 gap-2">
                {currentPackage.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <Button 
              size="lg"
              className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-semibold py-4"
            >
              Inquire About {currentPackage.name}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnhancedServicesSection;
