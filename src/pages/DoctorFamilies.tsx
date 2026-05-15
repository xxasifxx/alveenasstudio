import React, { useState, Suspense, lazy } from 'react';
import SEO from '@/components/SEO';
import PhotographerStory from '../components/PhotographerStory';
import EmotionalBridge from '../components/EmotionalBridge';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { ComponentSkeleton } from '../components/LoadingFallbacks';
import { drFaisaPlatinumWedding } from '../content/HardcodedStories';
import { motion } from 'framer-motion';
import { Stethoscope, GraduationCap, Award, CheckCircle, ArrowRight, Users } from 'lucide-react';

// Lazy load components maintaining the same pattern as Index
const CulturalCredentials = lazy(() => import('../components/CulturalCredentials'));
const FilmReelPortfolio = lazy(() => import('../components/FilmReelPortfolio'));
const ContactSection = lazy(() => import('../components/ContactSection'));
const TrustIndicators = lazy(() => import('../components/TrustIndicators'));

const DoctorFamilies = () => {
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

  const professionalCompetencies = [
    {
      icon: Stethoscope,
      title: "Professional Community Trust",
      description: "Respected by Gujranwala's medical professionals for cultural sensitivity and discretion",
      proof: "Dr. Faisa's colleagues' participation"
    },
    {
      icon: GraduationCap,
      title: "Educational Excellence Balance",
      description: "Perfect harmony between professional achievements and traditional Pakistani values",
      proof: "Modern elegance meets heritage"
    },
    {
      icon: Award,
      title: "Quality Standards Met",
      description: "The same meticulous attention to detail that medical professionals expect in their work",
      proof: "11 creative professionals coordinated"
    }
  ];

  const hesitationOptions = [
    {
      id: 'professional-dynamics',
      title: "Will you understand our professional dynamics?",
      description: "Medical community expectations and protocols"
    },
    {
      id: 'community-expectations',
      title: "Can you handle our community's expectations?",
      description: "Professional and traditional community balance"
    },
    {
      id: 'quality-standards',
      title: "Do you meet our quality standards?",
      description: "Professional-grade service and results"
    },
    {
      id: 'discretion-privacy',
      title: "Will our privacy and discretion be maintained?",
      description: "Professional confidentiality and respect"
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      
      <SEO
        title="Doctor Family Photographer Lahore & Islamabad"
        description="Photography for doctor families: tight timelines, on-call sensitivity, dignified portraits. Lahore, Islamabad and Rawalpindi."
        canonical="/doctor-families"
      />
      {/* Professional Trust Hero - Maintaining Index page aesthetic */}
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
                <Stethoscope className="w-8 h-8 text-yellow-400" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-playfair gold-text-gradient mb-6">
              Doctor Families Trust Alveena - Here's Why
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 font-playfair italic">
              Where Professional Excellence Meets Cultural Tradition
            </p>
          </motion.div>

          {/* Dr. Faisa's Professional Wedding Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 mb-8 ornate-border"
          >
            <div className="flex items-center justify-center mb-4">
              <img 
                src={drFaisaPlatinumWedding.featuredImages[0].src}
                alt="Dr. Faisa's Professional Wedding"
                className="w-24 h-24 rounded-full object-cover border-2 border-yellow-400/30"
              />
            </div>
            <h3 className="text-2xl font-playfair text-yellow-400 mb-2">
              {drFaisaPlatinumWedding.title}
            </h3>
            <p className="text-gray-300 mb-4">
              ₨{drFaisaPlatinumWedding.bookingPrice.toLocaleString()} • {drFaisaPlatinumWedding.duration} Days • Medical Professional Celebration
            </p>
            <p className="text-gray-400 italic">
              "Professional dignity meets cultural authenticity"
            </p>
          </motion.div>

          {/* Primary CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-12 py-4 rounded-full text-xl font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 ornate-border-deluxe">
              Schedule Professional Consultation
              <ArrowRight className="inline-block ml-2 w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Single Focus Section: Dr. Faisa's Complete Professional Celebration */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-playfair gold-text-gradient mb-6">
              Trusted by Gujranwala's Medical Community
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              See how we honored Dr. Faisa's professional status while celebrating her cultural heritage with the respect and excellence medical families expect
            </p>
          </motion.div>

          {/* Dr. Faisa's Complete Story Showcase */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src={drFaisaPlatinumWedding.featuredImages[1].src}
                alt={drFaisaPlatinumWedding.featuredImages[1].title}
                className="w-full h-96 object-cover rounded-xl border border-yellow-400/20"
              />
            </div>
            <div>
              <h3 className="text-3xl font-playfair text-yellow-400 mb-4">
                {drFaisaPlatinumWedding.title}
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                {drFaisaPlatinumWedding.narrativeDescription}
              </p>
              <div className="space-y-3">
                {drFaisaPlatinumWedding.familyMoments.slice(0, 3).map((moment, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                    <p className="text-gray-400">{moment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Three Professional Competency Proof Points */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {professionalCompetencies.map((competency, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-gradient-to-br from-black/60 to-gray-900/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-6 text-center ornate-border"
              >
                <div className="flex items-center justify-center mb-4">
                  <div className="p-3 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-full border border-yellow-400/30">
                    <competency.icon className="w-6 h-6 text-yellow-400" />
                  </div>
                </div>
                <h4 className="text-xl font-playfair text-yellow-400 mb-3">{competency.title}</h4>
                <p className="text-gray-300 mb-3">{competency.description}</p>
                <p className="text-sm text-yellow-400/80 italic">{competency.proof}</p>
              </motion.div>
            ))}
          </div>

          {/* Primary CTA Repeat */}
          <div className="text-center">
            <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-12 py-4 rounded-full text-xl font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 ornate-border-deluxe">
              Yes, Schedule My Professional Consultation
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
              What professional concerns do you have?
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
            {selectedHesitation === 'professional-dynamics' && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="text-4xl font-playfair gold-text-gradient text-center mb-8">
                  We Understand Professional Dynamics
                </h3>
                <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 ornate-border">
                  <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                    "{drFaisaPlatinumWedding.familyTestimonial}"
                  </p>
                  <p className="text-gray-400 mb-6">
                    We understand that medical professionals need photographers who can navigate both professional colleagues and traditional family members with equal respect and cultural sensitivity.
                  </p>
                  <div className="text-center">
                    <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-3 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300">
                      Discuss Professional Needs
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {selectedHesitation === 'quality-standards' && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="text-4xl font-playfair gold-text-gradient text-center mb-8">
                  Professional-Grade Quality Standards
                </h3>
                <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 ornate-border">
                  <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                    Just as you maintain the highest standards in your medical practice, we maintain the same meticulous attention to detail in preserving your family's sacred moments.
                  </p>
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-3">
                      <h4 className="text-lg font-playfair text-yellow-400">Our Professional Standards:</h4>
                      <ul className="space-y-2 text-gray-300">
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-yellow-400" />
                          <span>11 creative professionals coordinated</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-yellow-400" />
                          <span>Cultural and professional protocol mastery</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-yellow-400" />
                          <span>Discretion and confidentiality maintained</span>
                        </li>
                      </ul>
                    </div>
                    <img 
                      src={drFaisaPlatinumWedding.featuredImages[2].src}
                      alt="Professional Quality"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                  <div className="text-center">
                    <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-3 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300">
                      See Our Professional Portfolio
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

      {/* Cultural Credentials - maintaining Index pattern */}
      <div id="credentials" className={`transition-all duration-1000 ${isVisible['credentials'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <Suspense fallback={<ComponentSkeleton />}>
          <CulturalCredentials />
        </Suspense>
      </div>

      {/* Film Reel Portfolio - maintaining Index pattern */}
      <div id="portfolio" className={`transition-all duration-1000 ${isVisible['portfolio'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <Suspense fallback={<ComponentSkeleton />}>
          <FilmReelPortfolio />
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
              sectionTitle: "Ready for Your Professional Consultation?",
              subtitle: "Let's discuss how we'll honor your professional status and cultural heritage with the discretion you expect",
              contactMethods: [],
              quickBookingTitle: "Schedule Professional Consultation",
              quickBookingDescription: "Join the medical professionals who've trusted us with their most precious celebrations.",
              whatsappButtonText: "WhatsApp for Professional Consultation",
              callButtonText: "Call for Professional Discussion",
              userLocation: "Gujranwala",
              referralSource: "doctor-families",
              culturalContext: "Professional Pakistani Wedding"
            }}
          />
        </Suspense>
      </div>
    </div>
  );
};

export default DoctorFamilies;
