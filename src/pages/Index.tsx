import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Camera, ArrowRight, Star, CheckCircle, MessageCircle, X, ChevronLeft, ChevronRight } from 'lucide-react';
import ScrollAwareNavbar from '../components/ScrollAwareNavbar';
import ImprovedHero from '../components/ImprovedHero';
import PackageBuilder from '../components/PackageBuilder';
import EnhancedContactSection from '../components/EnhancedContactSection';
import FilmReel, { ReelImageItem } from '../components/FilmReel';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { heroContent } from '../content';

interface PackageSelection {
  eventType: string;
  tier: string;
  days: number;
  services: string[];
  estimatedPrice: number;
  priceRange: { min: number; max: number };
}

const Index: React.FC = () => {
  const [selectedPackage, setSelectedPackage] = useState<PackageSelection | undefined>();
  const [showPackageBuilder, setShowPackageBuilder] = useState(false);
  const [selectedStory, setSelectedStory] = useState<{title: string; content: string; image: string; alt: string} | null>(null);
  const [selectedCollage, setSelectedCollage] = useState<{title: string; image: string; alt: string} | null>(null);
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

  const handlePackageSelect = (packageData: PackageSelection) => {
    setSelectedPackage(packageData);
    setShowPackageBuilder(false);
    
    // Show contact modal instead of scrolling
    toast({
      title: "Package Selected! 📸",
      description: `${packageData.tier} package for ${packageData.eventType}. Let's get your contact details to proceed.`,
    });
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

  const navigateStory = (direction: 'prev' | 'next') => {
    if (!selectedStory) return;
    
    const currentIndex = weddingStories.findIndex(story => story.title === selectedStory.title);
    let newIndex;
    
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : weddingStories.length - 1;
    } else {
      newIndex = currentIndex < weddingStories.length - 1 ? currentIndex + 1 : 0;
    }
    
    setSelectedStory(weddingStories[newIndex]);
  };
  
  const navigateCollage = (direction: 'prev' | 'next') => {
    if (!selectedCollage) return;
    
    const currentIndex = weddingCollages.findIndex(collage => collage.title === selectedCollage.title);
    let newIndex;
    
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : weddingCollages.length - 1;
    } else {
      newIndex = currentIndex < weddingCollages.length - 1 ? currentIndex + 1 : 0;
    }
    
    setSelectedCollage(weddingCollages[newIndex]);
  };
  
  // Handle keyboard navigation for modals
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedStory) {
        if (e.key === 'ArrowLeft') navigateStory('prev');
        else if (e.key === 'ArrowRight') navigateStory('next');
        else if (e.key === 'Escape') setSelectedStory(null);
      } else if (selectedCollage) {
        if (e.key === 'ArrowLeft') navigateCollage('prev');
        else if (e.key === 'ArrowRight') navigateCollage('next');
        else if (e.key === 'Escape') setSelectedCollage(null);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedStory, selectedCollage]);

  // Wedding story images with full context
  const weddingStories = [
    {
      title: "Chandelier light, quiet prayer",
      image: "/lovable-uploads/1120b572-8095-4055-90ae-7b16ccbaab69.png",
      alt: "Bride in ivory and gold under crystal chandelier during Nikah day portrait",
      content: "Under the chandelier's warm glow, I paused to breathe and center my heart for the Nikah. I kept the light soft and respectful—this is how I guide bridal portraits: composed, luminous, and true to our tradition."
    },
    {
      title: "Heritage room, timeless pose",
      image: "/lovable-uploads/6fbe2a12-38fd-4aa1-a350-1b177f1128e2.png",
      alt: "Bride seated in vintage room with chandeliers, gramophone and carved furniture, ivory‑gold lehnga",
      content: "This set felt like stepping into family history. I chose a calm, regal pose so the embroidery, heirloom jewelry, and textures could tell their story without a single word."
    },
    {
      title: "Signing the Nikah Nama",
      image: "/lovable-uploads/464ab3a0-6c28-423c-9773-8b56f56c1688.png",
      alt: "Bride signing Nikah Nama surrounded by family witnesses",
      content: "The most sacred lines are sometimes written on paper. I work quietly here—respecting space, framing the witnesses, and preserving the tenderness of a life‑defining moment."
    },
    {
      title: "His turn to sign",
      image: "/lovable-uploads/8323d76c-5fc0-4470-9e58-60f0e38d3d2c.png",
      alt: "Groom signing Nikah documents with family present",
      content: "Two signatures, one promise. I waited for the small smile and steady hands—details that say more than any pose ever could."
    },
    {
      title: "Under the phoolon ki chadar",
      image: "/lovable-uploads/00b5b710-897e-4a17-9e54-1c3f38c1b6ea.png",
      alt: "Couple beneath floral canopy after Nikah, hands clasped with family nearby",
      content: "Right after the Nikah, our family gathered with a phoolon ki chadar. I watch for the gentle handholds and shy smiles—moments that feel like home."
    },
    {
      title: "Calm after the vows",
      image: "/lovable-uploads/0a1dfd8a-67d2-4a1a-b363-4d5a8e57af6d.png",
      alt: "Formal couple portrait at green‑and‑gold venue with chandeliers",
      content: "When the hall quieted, we took a simple, elegant portrait. I let the warm lights breathe so skin tones stay soft and the jewelry glows, just like we remember it."
    },
    {
      title: "Classic post‑Nikah portrait",
      image: "/lovable-uploads/67cc87f6-958a-4f84-a5da-5918c5651ecd.png",
      alt: "Seated groom and standing bride, classic post‑Nikah pose",
      content: "This is our timeless frame—seated groom, standing bride, hands resting with ease. I guide gently, keeping posture graceful while the connection stays natural."
    },
    {
      title: "Groom's quiet confidence",
      image: "/lovable-uploads/c4b482b0-893c-4fae-a938-271d845339ff.png",
      alt: "Groom solo portrait seated on pink chair at reception venue",
      content: "A calm, confident portrait finishes the story. Clean lines, warm light, and a relaxed pose—because grooms deserve editorial moments too."
    }
  ];
  
  // Wedding album collage images with detailed descriptions
  const weddingCollages = [
    {
      title: "Bride's Quiet Reverie",
      image: "/lovable-uploads/35efef7e-ce55-45a5-9c8d-396f5358e171.png",
      alt: "Bride in taupe/silver outfit with artistic close-ups of ring, mehndi, and emotional moments",
      content: "This collage captures the quiet moments before our ceremony. The taupe and silver outfit was chosen to reflect both tradition and modernity."
    },
    {
      title: "Family Blessings",
      image: "/lovable-uploads/c9a9c6a0-8c8c-4e0d-a5e1-e5b9e7b9c8c9.png",
      alt: "Collage of family members giving blessings to the bride and groom",
      content: "The blessings of our elders carry us forward. These moments with our parents and grandparents were especially meaningful."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      <ScrollAwareNavbar />
      
      {/* Hero with bubbles - keeping this as requested */}
      <ImprovedHero content={heroContent} onBubbleClick={(category) => {
        // Scroll to portfolio section to show relevant content
        const portfolioElement = document.getElementById('portfolio');
        if (portfolioElement) {
          portfolioElement.scrollIntoView({ behavior: 'smooth' });
        }
      }} />
      
      {/* Main Content - Directly from FamilyReturn */}
      <main className="py-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <section className="mb-20">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h1 className="text-5xl md:text-7xl font-ballet gold-text-gradient mb-6">
                Nikah Photography
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 font-playfair italic max-w-3xl mx-auto mb-8">
                Authentic moments captured with cultural understanding and deep respect for Pakistani family values
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button 
                  onClick={() => setShowPackageBuilder(true)}
                  size="lg" 
                  className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105"
                >
                  <Camera className="mr-2 h-5 w-5" />
                  Create Your Package
                </Button>
                <Button 
                  onClick={() => {
                    const storiesElement = document.getElementById('stories');
                    if (storiesElement) {
                      storiesElement.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  size="lg" 
                  variant="outline"
                  className="border-yellow-400 text-yellow-400 hover:bg-yellow-500/10 px-8 py-6 text-lg font-semibold"
                >
                  <Heart className="mr-2 h-5 w-5" />
                  View Stories
                </Button>
              </div>
            </motion.div>
          </section>

          {/* Trust Indicators */}
          <section className="mb-20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-900 to-black border border-yellow-500/20 rounded-lg p-6 text-center"
              >
                <div className="w-16 h-16 bg-yellow-400/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-yellow-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">44+ Happy Families</h3>
                <p className="text-gray-300">Trusted by families across Gujranwala for capturing life's most precious moments</p>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-900 to-black border border-yellow-500/20 rounded-lg p-6 text-center"
              >
                <div className="w-16 h-16 bg-yellow-400/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Camera className="h-8 w-8 text-yellow-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Cultural Understanding</h3>
                <p className="text-gray-300">Photography that honors Islamic traditions and respects family values</p>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-900 to-black border border-yellow-500/20 rounded-lg p-6 text-center"
              >
                <div className="w-16 h-16 bg-yellow-400/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-yellow-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">100% Satisfaction</h3>
                <p className="text-gray-300">Our commitment to quality and service ensures your complete satisfaction</p>
              </motion.div>
            </div>
          </section>

          {/* Wedding Stories Section */}
          <section id="stories" className="mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-ballet gold-text-gradient mb-4">Wedding Stories</h2>
              <p className="text-gray-300 font-playfair text-lg max-w-3xl mx-auto">
                Authentic moments from real Pakistani weddings, captured with cultural understanding and respect
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {weddingStories.slice(0, 4).map((story, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group cursor-pointer relative overflow-hidden rounded-lg"
                  onClick={() => setSelectedStory(story)}
                >
                  <div className="aspect-[3/4] overflow-hidden">
                    <img 
                      src={story.image} 
                      alt={story.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy" decoding="async"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="text-lg font-playfair text-yellow-400 group-hover:text-yellow-300 transition-colors duration-300">{story.title}</h3>
                    <p className="text-sm text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-2">{story.content.substring(0, 60)}...</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="text-center mt-8">
              <Button 
                onClick={() => {
                  if (weddingStories.length > 0) {
                    setSelectedStory(weddingStories[0]);
                  }
                }}
                variant="outline"
                className="border-yellow-400/30 text-yellow-400 hover:bg-yellow-400/10"
              >
                View All Stories
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </section>

          {/* Package Builder Section */}
          <section id="packages" className="mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-ballet gold-text-gradient mb-4">Custom Packages</h2>
              <p className="text-gray-300 font-playfair text-lg max-w-3xl mx-auto">
                Create a photography package tailored to your specific needs and budget
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {['Bronze', 'Silver', 'Gold'].map((tier, index) => (
                <motion.div
                  key={tier}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`bg-gradient-to-br ${
                    tier === 'Bronze' ? 'from-amber-900/20 to-amber-700/20 border-amber-700/30' :
                    tier === 'Silver' ? 'from-gray-700/20 to-gray-500/20 border-gray-500/30' :
                    'from-yellow-700/20 to-yellow-500/20 border-yellow-500/30'
                  } rounded-lg border p-6`}
                >
                  <h3 className={`text-2xl font-semibold mb-2 ${
                    tier === 'Bronze' ? 'text-amber-500' :
                    tier === 'Silver' ? 'text-gray-300' :
                    'text-yellow-400'
                  }`}>{tier} Package</h3>
                  
                  <div className="mb-4">
                    <span className={`text-3xl font-bold ${
                      tier === 'Bronze' ? 'text-amber-500' :
                      tier === 'Silver' ? 'text-gray-300' :
                      'text-yellow-400'
                    }`}>
                      {tier === 'Bronze' ? '₨15,000' : tier === 'Silver' ? '₨30,000' : '₨50,000'}
                    </span>
                    <span className="text-gray-400"> starting</span>
                  </div>
                  
                  <ul className="space-y-2 mb-6">
                    {[
                      tier === 'Bronze' ? '4 hours coverage' : tier === 'Silver' ? '8 hours coverage' : 'Full day coverage',
                      tier === 'Bronze' ? '100 edited photos' : tier === 'Silver' ? '200 edited photos' : 'Unlimited edited photos',
                      tier === 'Bronze' ? 'Digital delivery' : tier === 'Silver' ? 'Digital delivery + prints' : 'Digital delivery + premium album',
                      tier === 'Gold' ? 'Second photographer' : null,
                      tier === 'Gold' ? 'Same-day preview images' : null
                    ].filter(Boolean).map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <CheckCircle className={`h-5 w-5 mr-2 mt-0.5 ${
                          tier === 'Bronze' ? 'text-amber-500' :
                          tier === 'Silver' ? 'text-gray-300' :
                          'text-yellow-400'
                        }`} />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    onClick={() => setShowPackageBuilder(true)}
                    className={`w-full ${
                      tier === 'Bronze' ? 'bg-amber-700 hover:bg-amber-600' :
                      tier === 'Silver' ? 'bg-gray-600 hover:bg-gray-500' :
                      'bg-yellow-600 hover:bg-yellow-500'
                    } text-white`}
                  >
                    Customize Package
                  </Button>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-ballet gold-text-gradient mb-4">Get In Touch</h2>
              <p className="text-gray-300 font-playfair text-lg max-w-3xl mx-auto">
                Ready to preserve your precious moments? Let's discuss how we can bring your vision to life.
              </p>
            </motion.div>
            
            <EnhancedContactSection 
              onSubmit={handleContactSubmit}
              selectedPackage={selectedPackage}
            />
          </section>
        </div>
      </main>
      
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
      
      {/* Story Modal with Enhanced Navigation and Detailed Content */}
      {selectedStory && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto relative"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedStory(null)}
              className="absolute top-4 right-4 text-white hover:text-yellow-400 z-10"
              aria-label="Close modal"
            >
              <X className="h-6 w-6" />
            </button>
            
            {/* Navigation Arrows with Preview */}
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center z-10">
              <button
                onClick={() => navigateStory('prev')}
                className="text-white hover:text-yellow-400 bg-black/50 rounded-full p-2 group relative"
                aria-label="Previous story"
              >
                <ChevronLeft className="h-6 w-6" />
                
                {/* Preview of previous image */}
                {(() => {
                  const currentIndex = weddingStories.findIndex(story => story.title === selectedStory.title);
                  const prevIndex = currentIndex > 0 ? currentIndex - 1 : weddingStories.length - 1;
                  const prevStory = weddingStories[prevIndex];
                  
                  return (
                    <div className="absolute right-full mr-2 top-1/2 -translate-y-1/2 w-24 h-24 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                      <img 
                        src={prevStory.image} 
                        alt="Previous image preview" 
                        className="w-full h-full object-cover rounded border border-yellow-400/30"
                      />
                    </div>
                  );
                })()}
              </button>
            </div>
            
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center z-10">
              <button
                onClick={() => navigateStory('next')}
                className="text-white hover:text-yellow-400 bg-black/50 rounded-full p-2 group relative"
                aria-label="Next story"
              >
                <ChevronRight className="h-6 w-6" />
                
                {/* Preview of next image */}
                {(() => {
                  const currentIndex = weddingStories.findIndex(story => story.title === selectedStory.title);
                  const nextIndex = currentIndex < weddingStories.length - 1 ? currentIndex + 1 : 0;
                  const nextStory = weddingStories[nextIndex];
                  
                  return (
                    <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 w-24 h-24 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                      <img 
                        src={nextStory.image} 
                        alt="Next image preview" 
                        className="w-full h-full object-cover rounded border border-yellow-400/30"
                      />
                    </div>
                  );
                })()}
              </button>
            </div>
            
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <div>
                  <img
                    src={selectedStory.image}
                    alt={selectedStory.alt}
                    className="w-full h-64 md:h-80 object-cover rounded-lg"
                    loading="lazy" decoding="async"
                  />
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-ballet gold-text-gradient mb-6">
                    {selectedStory.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed font-playfair text-lg">
                    {selectedStory.content}
                  </p>
                  
                  {/* Story Progress Indicator */}
                  <div className="mt-6 flex items-center space-x-2">
                    {weddingStories.map((_, index) => {
                      const currentIndex = weddingStories.findIndex(story => story.title === selectedStory.title);
                      return (
                        <div
                          key={index}
                          className={`h-2 w-2 rounded-full ${
                            index === currentIndex ? 'bg-yellow-400' : 'bg-gray-600'
                          }`}
                        />
                      );
                    })}
                    <span className="text-gray-400 text-sm ml-2">
                      {weddingStories.findIndex(story => story.title === selectedStory.title) + 1} of {weddingStories.length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Keyboard navigation instructions */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-gray-400 text-xs">
              Use arrow keys to navigate • Esc to close
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Index;
