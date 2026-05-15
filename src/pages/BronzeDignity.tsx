import React, { useState, Suspense, lazy } from 'react';
import SEO from '@/components/SEO';
import PhotographerStory from '../components/PhotographerStory';
import EmotionalBridge from '../components/EmotionalBridge';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { ComponentSkeleton } from '../components/LoadingFallbacks';
import { atiqaSacredJourney } from '../content/HardcodedStories';
import { motion } from 'framer-motion';
import { Heart, Shield, Star, CheckCircle, ArrowRight, Award } from 'lucide-react';

// Lazy load components maintaining the same pattern as Index
const CommunityTestimonials = lazy(() => import('../components/CommunityTestimonials'));
const ContactSection = lazy(() => import('../components/ContactSection'));
const TrustIndicators = lazy(() => import('../components/TrustIndicators'));

const BronzeDignity = () => {
  const isVisible = useIntersectionObserver({ threshold: 0.1 });
  const [showHesitationOptions, setShowHesitationOptions] = useState(false);
  const [selectedHesitation, setSelectedHesitation] = useState<string | null>(null);

  // Scroll trigger for hesitation disambiguation
  React.useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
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

  const dignityPromises = [
    {
      icon: Heart,
      title: "Same Cultural Honor",
      description: "Every Pakistani tradition respected with the same reverence, regardless of budget",
      proof: "Bronze families treated like royalty"
    },
    {
      icon: Star,
      title: "Beautiful Intimate Results",
      description: "Stunning photography that captures authentic family love and cultural beauty",
      proof: "Accessible celebrations, priceless memories"
    },
    {
      icon: Shield,
      title: "Family Treated with Respect",
      description: "Your dignity and cultural values honored throughout every moment of your celebration",
      proof: "Same care as any Platinum family"
    }
  ];

  const hesitationOptions = [
    {
      id: 'photo-quality',
      title: "Will the photos really be as beautiful?",
      description: "Bronze portfolio showcase with quality emphasis"
    },
    {
      id: 'service-comparison',
      title: "Are we missing out on important services?",
      description: "Bronze vs higher tier value comparison"
    },
    {
      id: 'respect-treatment',
      title: "Will our family be treated with respect?",
      description: "Dignity testimonials from Bronze families"
    },
    {
      id: 'celebration-significance',
      title: "Is Bronze enough for our special day?",
      description: "Bronze celebration cultural honor emphasis"
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      
      <SEO
        title="Bronze Dignity Wedding Coverage | Photo Studio"
        description="Single-event nikah and walima coverage with full editorial dignity. Entry-tier wedding photography from PKR 85,000 across the Golden Triangle."
        canonical="/bronze-dignity"
      />
      {/* Dignity Promise Hero - Maintaining Index page aesthetic */}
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
                <Heart className="w-8 h-8 text-yellow-400" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-playfair gold-text-gradient mb-6">
              Beautiful Bronze Weddings That Honor Tradition
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 font-playfair italic">
              Every Family Deserves Dignity - Your Budget Doesn't Determine Your Worth
            </p>
          </motion.div>

          {/* Atiqa's Bronze Wedding Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 mb-8 ornate-border"
          >
            <div className="flex items-center justify-center mb-4">
              <img 
                src={atiqaSacredJourney.featuredImages[0].src}
                alt="Atiqa's Bronze Wedding"
                className="w-24 h-24 rounded-full object-cover border-2 border-yellow-400/30"
              />
            </div>
            <h3 className="text-2xl font-playfair text-yellow-400 mb-2">
              {atiqaSacredJourney.title}
            </h3>
            <p className="text-gray-300 mb-4">
              ₨{(atiqaSacredJourney.bookingPrice / 4).toLocaleString()} Bronze Package • {atiqaSacredJourney.duration} Days • Intimate but Dignified
            </p>
            <p className="text-gray-400 italic">
              "{atiqaSacredJourney.inspirationQuote.substring(1, 120)}..."
            </p>
          </motion.div>

          {/* Primary CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-12 py-4 rounded-full text-xl font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 ornate-border-deluxe">
              Book Your Dignified Bronze Celebration
              <ArrowRight className="inline-block ml-2 w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Single Focus Section: Atiqa's Complete Bronze Journey */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-playfair gold-text-gradient mb-6">
              Bronze Tier Doesn't Mean Bronze Treatment
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              See how we honored Atiqa's intimate celebration with the same cultural respect and beautiful results as any grand wedding
            </p>
          </motion.div>

          {/* Atiqa's Complete Story Showcase */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src={atiqaSacredJourney.featuredImages[1].src}
                alt={atiqaSacredJourney.featuredImages[1].title}
                className="w-full h-96 object-cover rounded-xl border border-yellow-400/20"
              />
            </div>
            <div>
              <h3 className="text-3xl font-playfair text-yellow-400 mb-4">
                {atiqaSacredJourney.title}
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                {atiqaSacredJourney.narrativeDescription}
              </p>
              <div className="space-y-3">
                {atiqaSacredJourney.familyMoments.slice(0, 3).map((moment, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                    <p className="text-gray-400">{moment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Three Dignity Guarantees */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {dignityPromises.map((promise, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-gradient-to-br from-black/60 to-gray-900/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-6 text-center ornate-border"
              >
                <div className="flex items-center justify-center mb-4">
                  <div className="p-3 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-full border border-yellow-400/30">
                    <promise.icon className="w-6 h-6 text-yellow-400" />
                  </div>
                </div>
                <h4 className="text-xl font-playfair text-yellow-400 mb-3">{promise.title}</h4>
                <p className="text-gray-300 mb-3">{promise.description}</p>
                <p className="text-sm text-yellow-400/80 italic">{promise.proof}</p>
              </motion.div>
            ))}
          </div>

          {/* Primary CTA Repeat */}
          <div className="text-center">
            <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-12 py-4 rounded-full text-xl font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 ornate-border-deluxe">
              Yes, Book My Dignified Bronze Wedding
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
              Still worried about choosing Bronze?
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
            {selectedHesitation === 'photo-quality' && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="text-4xl font-playfair gold-text-gradient text-center mb-8">
                  Bronze Photos Are Just as Beautiful
                </h3>
                <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 ornate-border">
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <img 
                      src={atiqaSacredJourney.featuredImages[2].src}
                      alt="Beautiful Bronze Wedding"
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    <div>
                      <p className="text-xl text-gray-300 mb-4 leading-relaxed">
                        The same artistic eye, the same cultural understanding, the same commitment to beauty - just tailored to your intimate celebration.
                      </p>
                      <p className="text-gray-400 mb-4">
                        "{atiqaSacredJourney.familyTestimonial}"
                      </p>
                    </div>
                  </div>
                  <div className="text-center">
                    <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-3 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300">
                      See More Bronze Beauty
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {selectedHesitation === 'respect-treatment' && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="text-4xl font-playfair gold-text-gradient text-center mb-8">
                  Every Family Deserves Respect
                </h3>
                <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 ornate-border">
                  <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                    Your budget doesn't determine your dignity. Every Pakistani family - regardless of investment level - deserves to feel valued and respected.
                  </p>
                  <div className="space-y-4 mb-6">
                    <div className="border-l-4 border-yellow-400/30 pl-4">
                      <p className="text-gray-300 italic">
                        "{atiqaSacredJourney.familyTestimonial}"
                      </p>
                      <p className="text-yellow-400 text-sm mt-2">- Atiqa's Parents</p>
                    </div>
                  </div>
                  <div className="text-center">
                    <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-3 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300">
                      Experience Our Respect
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

      {/* Community Testimonials - maintaining Index pattern */}
      <div id="testimonials" className={`transition-all duration-1000 ${isVisible['testimonials'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <Suspense fallback={<ComponentSkeleton />}>
          <CommunityTestimonials />
        </Suspense>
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
              sectionTitle: "Ready to Honor Your Bronze Celebration?",
              subtitle: "Every family deserves dignity - let's create beautiful memories together with the respect you deserve",
              contactMethods: [],
              quickBookingTitle: "Book Your Dignified Bronze Wedding",
              quickBookingDescription: "Join the families who've discovered that respect and beauty aren't determined by budget.",
              whatsappButtonText: "WhatsApp for Bronze Consultation",
              callButtonText: "Call for Bronze Discussion",
              userLocation: "Gujranwala",
              referralSource: "bronze-dignity",
              culturalContext: "Pakistani Wedding"
            }}
          />
        </Suspense>
      </div>
    </div>
  );
};

export default BronzeDignity;
