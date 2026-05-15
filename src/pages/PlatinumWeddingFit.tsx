import React, { useState, Suspense, lazy } from 'react';
import SEO from '@/components/SEO';
import PhotographerStory from '../components/PhotographerStory';
import EmotionalBridge from '../components/EmotionalBridge';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { ComponentSkeleton } from '../components/LoadingFallbacks';
import { nehalPlatinumWedding } from '../content/HardcodedStories';
import { motion } from 'framer-motion';
import { Crown, Users, Camera, Star, CheckCircle, ArrowRight } from 'lucide-react';

// Lazy load components maintaining the same pattern as Index
const FilmReelPortfolio = lazy(() => import('../components/FilmReelPortfolio'));
const ContactSection = lazy(() => import('../components/ContactSection'));
const TrustIndicators = lazy(() => import('../components/TrustIndicators'));

const PlatinumWeddingFit = () => {
  const isVisible = useIntersectionObserver({ threshold: 0.1 });
  const [showHesitationOptions, setShowHesitationOptions] = useState(false);
  const [selectedHesitation, setSelectedHesitation] = useState<string | null>(null);

  // Scroll trigger for hesitation disambiguation
  React.useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      // Show hesitation options when user scrolls past primary CTA without clicking
      if (scrollPosition > windowHeight * 1.5 && !selectedHesitation) {
        setShowHesitationOptions(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [selectedHesitation]);

  const handleHesitationSelect = (hesitation: string) => {
    setSelectedHesitation(hesitation);
    setShowHesitationOptions(false);
    
    // Smooth scroll to resolution section
    setTimeout(() => {
      const resolutionElement = document.getElementById('hesitation-resolution');
      if (resolutionElement) {
        resolutionElement.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const platinumCompetencyPoints = [
    {
      icon: Users,
      title: "14 Creative Professionals Managed",
      description: "Successfully coordinated 6 photographers, 4 videographers, and 4 editors across 5 intensive days",
      proof: "Nehal's premium celebration"
    },
    {
      icon: Crown,
      title: "Platinum-Tier Cultural Mastery",
      description: "8+ years honoring Pakistani traditions while delivering artistic excellence for affluent families",
      proof: "Trusted by Gujranwala's elite"
    },
    {
      icon: Star,
      title: "Premium Results Guaranteed",
      description: "Every sacred moment preserved with the dignity and beauty your significant investment deserves",
      proof: "Three generations of joy captured"
    }
  ];

  const hesitationOptions = [
    {
      id: 'investment',
      title: "I'm concerned about the investment",
      description: "Understanding the value of your Platinum celebration"
    },
    {
      id: 'family-approval',
      title: "I need to discuss with family first",
      description: "Family decision support and testimonials"
    },
    {
      id: 'portfolio-depth',
      title: "I want to see more Platinum examples",
      description: "Additional Platinum portfolio showcase"
    },
    {
      id: 'availability',
      title: "I'm worried about availability",
      description: "Availability check and booking urgency"
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      
      <SEO
        title="Platinum Wedding Photography Lahore & Islamabad"
        description="Platinum-tier wedding coverage for nikah, mehndi, baraat and walima. Two photographers, cinematic film and editorial album included."
        canonical="/platinum-wedding-fit"
      />
      {/* Question-Focused Hero - Maintaining Index page aesthetic */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black">
        {/* Background elements maintaining the same style */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-gray-900/60 to-black/80"></div>
        
        {/* Decorative elements matching Index page */}
        <div className="absolute top-20 left-20 w-32 h-32 border border-yellow-400/20 rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 border border-yellow-400/10 rounded-full"></div>
        
        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className="flex items-center justify-center mb-6">
              <div className="p-4 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-full border border-yellow-400/30">
                <Crown className="w-8 h-8 text-yellow-400" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-playfair gold-text-gradient mb-6">
              Is Alveena Right for Our Platinum Wedding?
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 font-playfair italic">
              When your celebration deserves nothing less than perfection
            </p>
          </motion.div>

          {/* Nehal's Platinum Credentials Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 mb-8 ornate-border"
          >
            <div className="flex items-center justify-center mb-4">
              <img 
                src={nehalPlatinumWedding.featuredImages[0].src}
                alt="Nehal's Platinum Wedding"
                className="w-24 h-24 rounded-full object-cover border-2 border-yellow-400/30"
              />
            </div>
            <h3 className="text-2xl font-playfair text-yellow-400 mb-2">
              {nehalPlatinumWedding.title}
            </h3>
            <p className="text-gray-300 mb-4">
              ₨{nehalPlatinumWedding.bookingPrice.toLocaleString()} • {nehalPlatinumWedding.duration} Days • {nehalPlatinumWedding.teamSize.photographers + nehalPlatinumWedding.teamSize.videographers} Creative Professionals
            </p>
            <p className="text-gray-400 italic">
              "{nehalPlatinumWedding.inspirationQuote.substring(1, 120)}..."
            </p>
          </motion.div>

          {/* Primary CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-12 py-4 rounded-full text-xl font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 ornate-border-deluxe">
              Schedule Platinum Consultation
              <ArrowRight className="inline-block ml-2 w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Single Focus Section: Nehal's Complete Story */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-playfair gold-text-gradient mb-6">
              The Answer: Yes, Absolutely
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Here's exactly how we handled a five-day Platinum celebration with the cultural mastery and professional excellence your family deserves
            </p>
          </motion.div>

          {/* Nehal's Complete Story Showcase */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src={nehalPlatinumWedding.featuredImages[1].src}
                alt={nehalPlatinumWedding.featuredImages[1].title}
                className="w-full h-96 object-cover rounded-xl border border-yellow-400/20"
              />
            </div>
            <div>
              <h3 className="text-3xl font-playfair text-yellow-400 mb-4">
                {nehalPlatinumWedding.title}
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                {nehalPlatinumWedding.narrativeDescription}
              </p>
              <div className="space-y-3">
                {nehalPlatinumWedding.familyMoments.slice(0, 3).map((moment, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                    <p className="text-gray-400">{moment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Three Platinum Competency Proof Points */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {platinumCompetencyPoints.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-gradient-to-br from-black/60 to-gray-900/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-6 text-center ornate-border"
              >
                <div className="flex items-center justify-center mb-4">
                  <div className="p-3 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-full border border-yellow-400/30">
                    <point.icon className="w-6 h-6 text-yellow-400" />
                  </div>
                </div>
                <h4 className="text-xl font-playfair text-yellow-400 mb-3">{point.title}</h4>
                <p className="text-gray-300 mb-3">{point.description}</p>
                <p className="text-sm text-yellow-400/80 italic">{point.proof}</p>
              </motion.div>
            ))}
          </div>

          {/* Primary CTA Repeat */}
          <div className="text-center">
            <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-12 py-4 rounded-full text-xl font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 ornate-border-deluxe">
              Yes, Schedule My Platinum Consultation
              <ArrowRight className="inline-block ml-2 w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Scroll-Triggered Hesitation Disambiguation */}
      {showHesitationOptions && !selectedHesitation && (
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="py-16 bg-gradient-to-r from-gray-900 to-black border-t border-yellow-400/20"
        >
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h3 className="text-3xl font-playfair gold-text-gradient mb-8">
              What's holding you back from booking?
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {hesitationOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleHesitationSelect(option.id)}
                  className="bg-gradient-to-br from-black/60 to-gray-900/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-6 text-left hover:border-yellow-400/40 transition-all duration-300 ornate-border"
                >
                  <h4 className="text-lg font-playfair text-yellow-400 mb-2">{option.title}</h4>
                  <p className="text-gray-400 text-sm">{option.description}</p>
                </button>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* Dynamic Hesitation Resolution Section */}
      {selectedHesitation && (
        <section id="hesitation-resolution" className="py-20 bg-gradient-to-br from-black to-gray-900">
          <div className="max-w-4xl mx-auto px-6">
            {selectedHesitation === 'investment' && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="text-4xl font-playfair gold-text-gradient text-center mb-8">
                  Understanding Your Platinum Investment
                </h3>
                <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 ornate-border">
                  <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                    "{nehalPlatinumWedding.familyTestimonial}"
                  </p>
                  <p className="text-gray-400 mb-6">
                    When Nehal's family made this investment, they weren't just paying for photography - they were investing in preserving their family's most sacred chapter for generations to come.
                  </p>
                  <div className="text-center">
                    <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-3 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300">
                      Let's Discuss Your Investment
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {selectedHesitation === 'family-approval' && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="text-4xl font-playfair gold-text-gradient text-center mb-8">
                  Family Decision Support
                </h3>
                <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 ornate-border">
                  <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                    We understand that Platinum celebrations are family decisions. Here's what other families said when making this choice:
                  </p>
                  <div className="space-y-4 mb-6">
                    <div className="border-l-4 border-yellow-400/30 pl-4">
                      <p className="text-gray-300 italic">
                        "Our parents were initially hesitant about the investment, but when they saw how Alveena honored every tradition and captured three generations of joy, they said it was the best decision we made."
                      </p>
                      <p className="text-yellow-400 text-sm mt-2">- Similar Platinum Family</p>
                    </div>
                  </div>
                  <div className="text-center">
                    <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-3 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300">
                      Schedule Family Consultation
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Add other hesitation resolution content... */}
          </div>
        </section>
      )}

      {/* Photographer Story - Services Variant (maintaining Index pattern) */}
      <div className="py-12">
        <PhotographerStory variant="services" />
      </div>

      {/* Emotional Bridge */}
      <EmotionalBridge bridgeType="services-to-contact" />

      {/* Trust Indicators - maintaining Index pattern */}
      <div id="trust" className={`transition-all duration-1000 ${isVisible['trust'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <Suspense fallback={<ComponentSkeleton />}>
          <TrustIndicators />
        </Suspense>
      </div>

      {/* Final CTA - Contact Section */}
      <div id="contact" className={`transition-all duration-1000 ${isVisible['contact'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <Suspense fallback={<ComponentSkeleton />}>
          <ContactSection 
            content={{
              sectionTitle: "Ready for Your Platinum Consultation?",
              subtitle: "Let's discuss how we'll honor your family's most precious celebration with the excellence your investment deserves",
              contactMethods: [],
              quickBookingTitle: "Schedule Platinum Consultation",
              quickBookingDescription: "Join the families who've trusted us with their most significant investments in preserving sacred moments.",
              whatsappButtonText: "WhatsApp for Platinum Consultation",
              callButtonText: "Call for Platinum Discussion",
              userLocation: "Gujranwala",
              referralSource: "platinum-wedding-fit",
              culturalContext: "Pakistani Wedding"
            }}
          />
        </Suspense>
      </div>
    </div>
  );
};

export default PlatinumWeddingFit;
