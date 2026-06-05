import React, { useState } from 'react';
import Hero from '@/components/Hero';
import HeroPortfolioTeaser from '@/components/HeroPortfolioTeaser';
import PackageBuilder from '@/components/PackageBuilder';
import EnhancedContactSection from '@/components/EnhancedContactSection';
import FloatingContactButton from '@/components/FloatingContactButton';
import SEO from '@/components/SEO';
import SiteFooter from '@/components/SiteFooter';
import ClientTypeRail from '@/components/ClientTypeRail';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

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
      <SEO
        title="Wedding Photographer in Lahore, Islamabad & Rawalpindi | Photo Studio"
        description="Pakistan's Golden Triangle wedding photographer — Mehndi, Nikkah, Barat & Walima coverage in Lahore, Islamabad and Rawalpindi. Ladies-only and halal-friendly options available."
        canonical="/"
        keywords="wedding photographer Lahore, wedding photographer Islamabad, wedding photographer Rawalpindi, shaadi photographer, mehndi photographer, barat photographer, nikkah photographer, walima photographer, ladies only wedding photographer, halal friendly wedding photographer, DHA Lahore, Bahria Town, F-7 Islamabad"
      />
      <FloatingContactButton onContactClick={handleContactClick} />

      {/* Hero */}
      <Hero />

      {/* Portfolio teaser — instant visual proof + single CTA */}
      <HeroPortfolioTeaser />

      {/* Are you here for something else? — exposes other pillars */}
      <ClientTypeRail excludeId="wedding" />

      {/* City quick-links — keyword-rich internal linking */}
      <section aria-label="Service areas" className="bg-black/60 border-y border-yellow-400/10 py-10 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-yellow-400/80 text-xs uppercase tracking-widest font-playfair mb-3">Now booking</p>
          <h2 className="font-playfair text-2xl md:text-3xl text-white mb-6">
            Wedding & Family Photography across the Golden Triangle
          </h2>
          <div className="flex flex-wrap justify-center gap-3 text-sm">
            <Link to="/lahore-wedding-photographer" className="px-4 py-2 border border-yellow-400/30 rounded-full text-gray-200 hover:bg-yellow-400/10 hover:text-yellow-400 transition">
              Wedding Photographer · Lahore
            </Link>
            <Link to="/islamabad-wedding-photographer" className="px-4 py-2 border border-yellow-400/30 rounded-full text-gray-200 hover:bg-yellow-400/10 hover:text-yellow-400 transition">
              Wedding Photographer · Islamabad
            </Link>
            <Link to="/rawalpindi-wedding-photographer" className="px-4 py-2 border border-yellow-400/30 rounded-full text-gray-200 hover:bg-yellow-400/10 hover:text-yellow-400 transition">
              Wedding Photographer · Rawalpindi
            </Link>
            <Link to="/family-photographer-lahore" className="px-4 py-2 border border-yellow-400/30 rounded-full text-gray-200 hover:bg-yellow-400/10 hover:text-yellow-400 transition">
              Family Portraits · Lahore
            </Link>
            <Link to="/family-photographer-islamabad" className="px-4 py-2 border border-yellow-400/30 rounded-full text-gray-200 hover:bg-yellow-400/10 hover:text-yellow-400 transition">
              Family Portraits · Islamabad
            </Link>
            <Link to="/real-estate-photography-islamabad" className="px-4 py-2 border border-yellow-400/30 rounded-full text-gray-200 hover:bg-yellow-400/10 hover:text-yellow-400 transition">
              Real Estate · Islamabad
            </Link>
          </div>
        </div>
      </section>

      {/* Package Builder — straight to the point */}
      <section id="packages" className="py-16 px-4 md:px-8 bg-gradient-to-b from-background to-background/95">
        <div className="max-w-6xl mx-auto">
          <PackageBuilder
            audience="general"
            context={{ sourcePath: '/' }}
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
            clientType="wedding"
            packageSelection={selectedPackage}
          />
        </div>
      )}

      <SiteFooter />
    </div>
  );
};

export default Index;
