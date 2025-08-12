import React, { useState } from 'react';
import { motion } from 'framer-motion';
import PackageBuilder from '@/components/PackageBuilder';
import EnhancedContactSection from '@/components/EnhancedContactSection';
import { Button } from '@/components/ui/button';
import { ArrowDown, Sparkles } from 'lucide-react';

interface PackageSelection {
  eventType: string;
  tier: string;
  days: number;
  services: string[];
  estimatedPrice: number;
  priceRange: { min: number; max: number };
}

const PackageBuilderDemo: React.FC = () => {
  const [selectedPackage, setSelectedPackage] = useState<PackageSelection | undefined>();
  const [showContactForm, setShowContactForm] = useState(false);

  const handlePackageSelect = (packageData: PackageSelection) => {
    setSelectedPackage(packageData);
    setShowContactForm(true);
    
    // Smooth scroll to contact section
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }, 500);
  };

  const handleContactSubmit = (formData: any) => {
    console.log('Contact form submitted:', formData);
    console.log('Selected package:', selectedPackage);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Hero Section */}
      <section className="py-20 px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-ballet gold-text-gradient mb-6">
            Package Builder Demo
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 font-playfair italic mb-8">
            Experience the smart user journey from interest to booking
          </p>
          <div className="flex items-center justify-center gap-2 text-yellow-400 mb-8">
            <Sparkles className="h-5 w-5" />
            <span className="text-lg">Built with real business data from 44 bookings</span>
            <Sparkles className="h-5 w-5" />
          </div>
        </motion.div>
      </section>

      {/* Package Builder Section */}
      <section className="py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <PackageBuilder
            audience="general"
            onPackageSelect={handlePackageSelect}
          />
        </div>
      </section>

      {/* Scroll Indicator */}
      {selectedPackage && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-8"
        >
          <Button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            variant="ghost"
            className="text-yellow-400 hover:text-yellow-300"
          >
            <ArrowDown className="h-5 w-5 mr-2 animate-bounce" />
            Continue to Contact Form
          </Button>
        </motion.div>
      )}

      {/* Enhanced Contact Section */}
      {showContactForm && (
        <EnhancedContactSection
          audience="general"
          packageSelection={selectedPackage}
          onSubmit={handleContactSubmit}
        />
      )}

      {/* Demo Information */}
      <section className="py-20 px-8 bg-gray-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-playfair text-white mb-6">
            Smart User Journey Features
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-400 mb-3">
                Real Business Data
              </h3>
              <p className="text-gray-300">
                Pricing based on 44 actual bookings with authentic tier ranges and event type analysis.
              </p>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-400 mb-3">
                Smart Integration
              </h3>
              <p className="text-gray-300">
                Package selection automatically pre-fills contact form with user preferences and estimates.
              </p>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-yellow-400 mb-3">
                Conversion Focused
              </h3>
              <p className="text-gray-300">
                Smooth flow from interest to qualified lead with WhatsApp integration and pre-filled messages.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-500/30 rounded-lg p-6">
            <h3 className="text-2xl font-playfair text-white mb-4">
              Ready for 12-Page Implementation
            </h3>
            <p className="text-gray-300 mb-4">
              This package builder can be customized for each of your 12 landing page audiences:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-gray-400">
              <span>• BronzeDignity</span>
              <span>• DoctorFamilies</span>
              <span>• FamilyReturn</span>
              <span>• IslamicValues</span>
              <span>• LadiesOnlyEvents</span>
              <span>• TimePressures</span>
              <span>• FamilyLoyalty</span>
              <span>• BudgetConstraints</span>
              <span>• AuthenticTraditions</span>
              <span>• FamilyApproval</span>
              <span>• ServiceComparisons</span>
              <span>• VenueChallenges</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PackageBuilderDemo;

