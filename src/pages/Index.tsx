import React, { useState, Suspense, lazy, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Camera, ArrowRight, Star, CheckCircle, MessageCircle } from 'lucide-react';
import ScrollAwareNavbar from '../components/ScrollAwareNavbar';
import ImprovedHero from '../components/ImprovedHero';
import FilmReel, { ReelImageItem } from '../components/FilmReel';
import EnhancedContactSection from '../components/EnhancedContactSection';
import PackageBuilder from '../components/PackageBuilder';
import { heroContent, contactContent, servicesContent } from '../content';
import { ComponentSkeleton } from '../components/LoadingFallbacks';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

// Lazy load only essential components
const ClientSuccessStories = lazy(() => import('../components/ClientSuccessStories'));
const EnhancedServicesSection = lazy(() => import('../components/EnhancedServicesSection'));

interface PackageSelection {
  eventType: string;
  tier: string;
  days: number;
  services: string[];
  estimatedPrice: number;
  priceRange: { min: number; max: number };
}

const Index = () => {
  const [selectedPackage, setSelectedPackage] = useState<PackageSelection | undefined>();
  const [showPackageBuilder, setShowPackageBuilder] = useState(false);
  const [userJourneyType, setUserJourneyType] = useState<string | null>(null);
  const { toast } = useToast();

  // SEO: Title, meta description, canonical
  useEffect(() => {
    document.title = "Alveena's Nikah Story Gallery | Professional Photography";
    const description = "Authentic Nikah photos and personal stories by Alveena — Pakistani wedding traditions captured with heart.";
    let meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute('content', description);
    } else {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      meta.setAttribute('content', description);
      document.head.appendChild(meta);
    }
    const href = `${window.location.origin}`;
    const canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (canonical) {
      canonical.href = href;
    } else {
      const link = document.createElement('link');
      link.rel = 'canonical';
      link.href = href;
      document.head.appendChild(link);
    }
  }, []);

  // Handle bubble clicks for entry point personalization
  const handleBubbleClick = (category: string) => {
    setUserJourneyType(category);
    // Scroll to portfolio section to show relevant content
    const portfolioElement = document.getElementById('portfolio');
    if (portfolioElement) {
      portfolioElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePackageSelect = (packageData: PackageSelection) => {
    setSelectedPackage(packageData);
    setShowPackageBuilder(false);
    
    // Show contact modal instead of scrolling
    toast({
      title: "Package Selected! 📸",
      description: `${packageData.tier} package for ${packageData.eventType}. Let's get your contact details to proceed.`,
    });
    
    // Scroll to contact section
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactSubmit = (formData: any) => {
    // Only proceed if we have actual contact information
    if (!formData.name || (!formData.phone && !formData.email)) {
      toast({
        title: "Missing Information",
        description: "Please provide your name and either phone or email to proceed.",
        variant: "destructive"
      });
      return;
    }

    console.log('Contact form submitted:', formData);
    console.log('Selected package:', selectedPackage);
    
    // Now we can show success since we have real contact info
    toast({
      title: "Thank you for your trust! 💕",
      description: `I'll personally reach out within 24 hours to discuss your ${selectedPackage?.tier || 'photography'} needs.`,
    });
  };

  // Sample wedding images for the film reel
  const weddingImages: ReelImageItem[] = [
    {
      src: "/lovable-uploads/1120b572-8095-4055-90ae-7b16ccbaab69.png",
      alt: "Bride in ivory and gold under crystal chandelier",
      caption: "Chandelier light, quiet prayer"
    },
    {
      src: "/lovable-uploads/6fbe2a12-38fd-4aa1-a350-1b177f1128e2.png",
      alt: "Bride seated in vintage room with chandeliers",
      caption: "Heritage room, timeless pose"
    },
    {
      src: "/lovable-uploads/464ab3a0-6c28-423c-9773-8b56f56c1688.png",
      alt: "Signing the Nikah Nama",
      caption: "Sacred moments"
    },
    {
      src: "/lovable-uploads/00b5b710-897e-4a17-9e54-1c3f38c1b6ea.png",
      alt: "Couple beneath floral canopy after Nikah",
      caption: "Under the phoolon ki chadar"
    },
    {
      src: "/lovable-uploads/0a1dfd8a-67d2-4a1a-b363-4d5a8e57af6d.png",
      alt: "Formal couple portrait at venue",
      caption: "Calm after the vows"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      <ScrollAwareNavbar />
      
      {/* Hero with bubbles - keeping this as requested */}
      <ImprovedHero content={heroContent} onBubbleClick={handleBubbleClick} />
      
      {/* Portfolio Section - Simplified from FamilyReturn */}
      <section id="portfolio" className="py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-ballet gold-text-gradient mb-4">Our Wedding Stories</h2>
            <p className="text-gray-300 font-playfair text-lg max-w-3xl mx-auto">
              Every image captures a moment of connection, tradition, and celebration in Pakistani weddings.
            </p>
          </motion.div>
          
          {/* Film Reel - Simplified version */}
          <FilmReel images={weddingImages} speed={30} />
          
          {/* Call to Action */}
          <div className="mt-12 text-center">
            <Button 
              onClick={() => setShowPackageBuilder(true)}
              size="lg" 
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              <Camera className="mr-2 h-5 w-5" />
              Create Your Custom Package
            </Button>
          </div>
        </div>
      </section>
      
      {/* Services Section - Simplified */}
      <section id="services" className="py-16 px-4 md:px-8 bg-black/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-ballet gold-text-gradient mb-4">Our Services</h2>
            <p className="text-gray-300 font-playfair text-lg max-w-3xl mx-auto">
              Tailored photography packages for every important moment in your family's journey.
            </p>
          </motion.div>
          
          {/* Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {servicesContent.services.slice(0, 3).map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-50px" }}
              >
                <Card className="bg-gray-900/80 border border-yellow-500/20 overflow-hidden h-full">
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={service.image || "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600"}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                  <CardHeader>
                    <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 mb-2 self-start">
                      {service.category}
                    </Badge>
                    <CardTitle className="text-xl text-white">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 mb-4">{service.description}</p>
                    <Button 
                      variant="outline" 
                      className="border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10"
                      onClick={() => setShowPackageBuilder(true)}
                    >
                      Explore Package
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Testimonials Section - Simplified */}
      <section id="testimonials" className="py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-ballet gold-text-gradient mb-4">Family Stories</h2>
            <p className="text-gray-300 font-playfair text-lg max-w-3xl mx-auto">
              Hear from families who trusted us with their precious moments.
            </p>
          </motion.div>
          
          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            {[
              {
                name: "Fatima & Ahmed",
                event: "Nikah Ceremony",
                quote: "Alveena understood our family's values and captured our Nikah with such respect and beauty. The photos tell our story perfectly.",
                image: "/lovable-uploads/0a1dfd8a-67d2-4a1a-b363-4d5a8e57af6d.png"
              },
              {
                name: "Saira Family",
                event: "Family Portraits",
                quote: "Three generations of our family, captured with dignity and joy. Alveena's cultural understanding made all the difference.",
                image: "/lovable-uploads/35efef7e-ce55-45a5-9c8d-396f5358e171.png"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-50px" }}
                className="bg-gradient-to-br from-gray-900 to-black border border-yellow-500/20 rounded-lg overflow-hidden"
              >
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-1/3">
                    <img 
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 md:w-2/3 flex flex-col justify-between">
                    <div>
                      <div className="flex mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>
                      <p className="text-gray-300 italic mb-4 font-playfair">"{testimonial.quote}"</p>
                    </div>
                    <div>
                      <p className="text-white font-semibold">{testimonial.name}</p>
                      <p className="text-gray-400 text-sm">{testimonial.event}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Package Builder Modal */}
      {showPackageBuilder && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          >
            <PackageBuilder 
              onClose={() => setShowPackageBuilder(false)}
              onPackageSelect={handlePackageSelect}
            />
          </motion.div>
        </div>
      )}
      
      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 md:px-8 bg-black/50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-ballet gold-text-gradient mb-4">Begin Your Story</h2>
            <p className="text-gray-300 font-playfair text-lg max-w-3xl mx-auto">
              Let's create beautiful memories together. Reach out to discuss your vision.
            </p>
          </motion.div>
          
          <EnhancedContactSection 
            onSubmit={handleContactSubmit}
            selectedPackage={selectedPackage}
          />
        </div>
      </section>
    </div>
  );
};

export default Index;
