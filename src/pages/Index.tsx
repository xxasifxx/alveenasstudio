import React, { useState } from 'react';
import Hero from '@/components/Hero';
import PackageBuilder from '@/components/PackageBuilder';
import EnhancedContactSection from '@/components/EnhancedContactSection';
import FloatingContactButton from '@/components/FloatingContactButton';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';

interface PackageSelection {
  eventType: string;
  tier: string;
  days: number;
  services: string[];
  estimatedPrice: number;
  originalPrice?: number;
  discount?: {
    type: string;
    percentage: number;
    savings: number;
  };
  priceRange: { min: number; max: number };
}

const Index = () => {
  const [selectedPackage, setSelectedPackage] = useState<PackageSelection | undefined>();
  const [showContactForm, setShowContactForm] = useState(false);

  const handlePackageSelect = (packageData: PackageSelection) => {
    setSelectedPackage(packageData);
  };

  const handleConsultationRequest = () => {
    setShowContactForm(true);
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 300);
  };

  const handleContactClick = () => {
    if (selectedPackage) {
      handleConsultationRequest();
    } else {
      setShowContactForm(true);
      setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }, 300);
    }
  };

  return (
    <div className="min-h-screen">
      <FloatingContactButton onContactClick={handleContactClick} />

      {/* Hero */}
      <Hero />

      {/* Package Builder — straight to the point */}
      <section id="packages" className="py-16 px-4 md:px-8 bg-gradient-to-b from-background to-background/95">
        <div className="max-w-6xl mx-auto">
          <PackageBuilder
            audience="general"
            onPackageSelect={handlePackageSelect}
          />
        </div>
      </section>

      {/* Gentle CTA after package selection */}
      {selectedPackage && !showContactForm && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12 px-4"
        >
          <div className="max-w-2xl mx-auto mb-8">
            <h3 className="text-2xl font-playfair text-foreground mb-4">
              Ready to Discuss Your Vision?
            </h3>
            <p className="text-muted-foreground mb-6">
              Share these details with your family, and when you're ready,
              we'd love to schedule a consultation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={handleConsultationRequest}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg font-semibold"
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Schedule Consultation
            </Button>
            <Button
              variant="ghost"
              className="text-muted-foreground hover:text-primary"
              onClick={() => window.print()}
            >
              Save These Details
            </Button>
          </div>
        </motion.section>
      )}

      {/* Contact Section */}
      {showContactForm && (
        <div id="contact">
          <EnhancedContactSection
            audience="general"
            packageSelection={selectedPackage}
          />
        </div>
      )}
    </div>
  );
};

export default Index;
