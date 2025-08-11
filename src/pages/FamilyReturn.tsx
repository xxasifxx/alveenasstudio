import React, { useState, Suspense, lazy } from 'react';
import ScrollAwareNavbar from '../components/ScrollAwareNavbar';
import PhotographerStory from '../components/PhotographerStory';
import EmotionalBridge from '../components/EmotionalBridge';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { ComponentSkeleton } from '../components/LoadingFallbacks';
import { zainabFamilyNetwork } from '../content/HardcodedStories';
import { motion } from 'framer-motion';
import { Users, Heart, Star, CheckCircle, ArrowRight, Calendar } from 'lucide-react';

// Lazy load components maintaining the same pattern as Index
const CommunityTestimonials = lazy(() => import('../components/CommunityTestimonials'));
const ContactSection = lazy(() => import('../components/ContactSection'));
const TrustIndicators = lazy(() => import('../components/TrustIndicators'));

const FamilyReturn = () => {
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

  const loyaltyAdvantages = [
    {
      icon: Heart,
      title: "Family Photographer Status",
      description: "We know your traditions, preferences, and family dynamics - no re-explaining needed",
      proof: "4 celebrations, 20 months of trust"
    },
    {
      icon: Users,
      title: "Multi-Generational Comfort",
      description: "Your elders already trust us, your children know us - we're part of your family story",
      proof: "Same aunties, same blessings, same love"
    },
    {
      icon: Star,
      title: "Evolving Excellence",
      description: "Each celebration builds on the last - we understand your family's growing story",
      proof: "From brother's wedding to sister's celebration"
    }
  ];

  const hesitationOptions = [
    {
      id: 'variety-desires',
      title: "We want something different this time",
      description: "Fresh approaches while maintaining family comfort"
    },
    {
      id: 'preference-retention',
      title: "Will you remember our preferences?",
      description: "Family-specific customization and memory"
    },
    {
      id: 'loyalty-benefits',
      title: "What are the benefits of returning?",
      description: "Family loyalty advantages and special treatment"
    },
    {
      id: 'celebration-versatility',
      title: "Can you handle different types of celebrations?",
      description: "Versatility across various family events"
    }
  ];

  return (
    <div className="min-h-screen">
      <ScrollAwareNavbar />
      
      {/* Family Loyalty Hero - Maintaining Index page aesthetic */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black">
        {/* Background elements maintaining the same style */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-20"></div>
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
                <Users className="w-8 h-8 text-yellow-400" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-playfair gold-text-gradient mb-6">
              Your Second Family Wedding with Alveena
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 font-playfair italic">
              When Trust Becomes Family Legacy
            </p>
          </motion.div>

          {/* Zainab's Family Network Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 mb-8 ornate-border"
          >
            <div className="flex items-center justify-center mb-4">
              <img 
                src={zainabFamilyNetwork.featuredImages[0].src}
                alt="Zainab's Family Network"
                className="w-24 h-24 rounded-full object-cover border-2 border-yellow-400/30"
              />
            </div>
            <h3 className="text-2xl font-playfair text-yellow-400 mb-2">
              {zainabFamilyNetwork.title}
            </h3>
            <p className="text-gray-300 mb-4">
              ₨{zainabFamilyNetwork.bookingPrice.toLocaleString()} Total • {zainabFamilyNetwork.duration} Days • 4 Family Celebrations
            </p>
            <p className="text-gray-400 italic">
              "We became more than photographers - we became family chroniclers"
            </p>
          </motion.div>

          {/* Primary CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-12 py-4 rounded-full text-xl font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 ornate-border-deluxe">
              Book Your Next Family Celebration
              <ArrowRight className="inline-block ml-2 w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Single Focus Section: Zainab's Complete Multi-Event Story */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-playfair gold-text-gradient mb-6">
              When Families Choose Us Again and Again
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              See how Zainab's family trusted us with four separate celebrations across 20 months - from brother's wedding to sister's celebration
            </p>
          </motion.div>

          {/* Zainab's Complete Story Showcase */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src={zainabFamilyNetwork.featuredImages[1].src}
                alt={zainabFamilyNetwork.featuredImages[1].title}
                className="w-full h-96 object-cover rounded-xl border border-yellow-400/20"
              />
            </div>
            <div>
              <h3 className="text-3xl font-playfair text-yellow-400 mb-4">
                {zainabFamilyNetwork.title}
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                {zainabFamilyNetwork.narrativeDescription}
              </p>
              <div className="space-y-3">
                {zainabFamilyNetwork.familyMoments.slice(0, 3).map((moment, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                    <p className="text-gray-400">{moment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Three Loyalty Advantages */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {loyaltyAdvantages.map((advantage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-gradient-to-br from-black/60 to-gray-900/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-6 text-center ornate-border"
              >
                <div className="flex items-center justify-center mb-4">
                  <div className="p-3 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-full border border-yellow-400/30">
                    <advantage.icon className="w-6 h-6 text-yellow-400" />
                  </div>
                </div>
                <h4 className="text-xl font-playfair text-yellow-400 mb-3">{advantage.title}</h4>
                <p className="text-gray-300 mb-3">{advantage.description}</p>
                <p className="text-sm text-yellow-400/80 italic">{advantage.proof}</p>
              </motion.div>
            ))}
          </div>

          {/* Family Timeline Showcase */}
          <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 mb-16 ornate-border">
            <h4 className="text-2xl font-playfair text-yellow-400 text-center mb-8">The Zainab Family Journey</h4>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-full flex items-center justify-center mx-auto mb-3 border border-yellow-400/30">
                  <Calendar className="w-6 h-6 text-yellow-400" />
                </div>
                <h5 className="text-yellow-400 font-playfair mb-2">Jan 2022</h5>
                <p className="text-gray-300 text-sm">Brother's Wedding</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-full flex items-center justify-center mx-auto mb-3 border border-yellow-400/30">
                  <Heart className="w-6 h-6 text-yellow-400" />
                </div>
                <h5 className="text-yellow-400 font-playfair mb-2">Mar 2022</h5>
                <p className="text-gray-300 text-sm">Anniversary Celebration</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-full flex items-center justify-center mx-auto mb-3 border border-yellow-400/30">
                  <Users className="w-6 h-6 text-yellow-400" />
                </div>
                <h5 className="text-yellow-400 font-playfair mb-2">Aug 2022</h5>
                <p className="text-gray-300 text-sm">Other Brother's Wedding</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-full flex items-center justify-center mx-auto mb-3 border border-yellow-400/30">
                  <Star className="w-6 h-6 text-yellow-400" />
                </div>
                <h5 className="text-yellow-400 font-playfair mb-2">Sep 2023</h5>
                <p className="text-gray-300 text-sm">Sister's Wedding</p>
              </div>
            </div>
          </div>

          {/* Primary CTA Repeat */}
          <div className="text-center">
            <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-12 py-4 rounded-full text-xl font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 ornate-border-deluxe">
              Yes, Book Our Next Family Celebration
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
              Any concerns about your next celebration?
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
            {selectedHesitation === 'variety-desires' && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="text-4xl font-playfair gold-text-gradient text-center mb-8">
                  Fresh Approaches, Familiar Comfort
                </h3>
                <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 ornate-border">
                  <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                    Each celebration in Zainab's family was unique - from the traditional brother's wedding to the modern sister's celebration. We adapt our approach while maintaining the family comfort you've come to trust.
                  </p>
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h4 className="text-lg font-playfair text-yellow-400 mb-3">What Stays the Same:</h4>
                      <ul className="space-y-2 text-gray-300">
                        <li>• Cultural understanding and respect</li>
                        <li>• Family dynamics knowledge</li>
                        <li>• Trusted relationship with elders</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-lg font-playfair text-yellow-400 mb-3">What We Customize:</h4>
                      <ul className="space-y-2 text-gray-300">
                        <li>• Photography style and approach</li>
                        <li>• Event-specific moments focus</li>
                        <li>• Fresh creative perspectives</li>
                      </ul>
                    </div>
                  </div>
                  <div className="text-center">
                    <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-3 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300">
                      Discuss Fresh Ideas
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {selectedHesitation === 'loyalty-benefits' && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="text-4xl font-playfair gold-text-gradient text-center mb-8">
                  Family Loyalty Advantages
                </h3>
                <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 ornate-border">
                  <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                    "{zainabFamilyNetwork.familyTestimonial}"
                  </p>
                  <div className="grid md:grid-cols-3 gap-6 mb-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold gold-text-gradient mb-2">No</div>
                      <p className="text-gray-300">Re-explaining needed</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold gold-text-gradient mb-2">Priority</div>
                      <p className="text-gray-300">Booking status</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold gold-text-gradient mb-2">Special</div>
                      <p className="text-gray-300">Family rates</p>
                    </div>
                  </div>
                  <div className="text-center">
                    <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-3 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300">
                      Learn About Family Benefits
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
              sectionTitle: "Ready for Your Next Family Celebration?",
              subtitle: "Let's continue your family's beautiful story together with the same care and excellence you've come to trust",
              contactMethods: [],
              quickBookingTitle: "Book Your Next Family Celebration",
              quickBookingDescription: "Join the families who've made us part of their ongoing legacy of love and tradition.",
              whatsappButtonText: "WhatsApp for Family Celebration",
              callButtonText: "Call for Family Discussion",
              userLocation: "Gujranwala",
              referralSource: "family-return",
              culturalContext: "Returning Pakistani Family"
            }}
          />
        </Suspense>
      </div>
    </div>
  );
};

export default FamilyReturn;
