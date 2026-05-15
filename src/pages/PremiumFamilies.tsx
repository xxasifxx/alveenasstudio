import React, { useState, useEffect } from 'react';
import SEO from '@/components/SEO';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Users, Award, Calendar } from 'lucide-react';
import { nehalPlatinumWedding } from '../content/HardcodedStories';

const PremiumFamilies: React.FC = () => {
  const [showHesitationOptions, setShowHesitationOptions] = useState(false);
  const [selectedHesitation, setSelectedHesitation] = useState<string | null>(null);
  const [showLastChance, setShowLastChance] = useState(false);

  // Scroll detection for hesitation disambiguation
  useEffect(() => {
    const handleScroll = () => {
      const primaryCTA = document.getElementById('primary-cta');
      if (primaryCTA) {
        const rect = primaryCTA.getBoundingClientRect();
        // If user scrolled past primary CTA, show hesitation options
        if (rect.bottom < 0 && !selectedHesitation) {
          setShowHesitationOptions(true);
        }
      }

      // If user scrolled past hesitation content or selected content, show last chance
      const hesitationSection = document.getElementById('hesitation-section');
      if (hesitationSection) {
        const rect = hesitationSection.getBoundingClientRect();
        if (rect.bottom < -200) {
          setShowLastChance(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [selectedHesitation]);

  const handleHesitationSelect = (hesitation: string) => {
    setSelectedHesitation(hesitation);
    // Smooth scroll to the generated content
    setTimeout(() => {
      const contentElement = document.getElementById('dynamic-content');
      if (contentElement) {
        contentElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const premiumProofPoints = [
    {
      icon: Users,
      title: "14 Creative Professionals",
      description: "Managed complete team coordination",
      proof: "6 photographers + 4 videographers + 4 specialists"
    },
    {
      icon: Award,
      title: "Premium Celebration Mastery",
      description: "Proven luxury investment handling",
      proof: "5-day exclusive wedding execution"
    },
    {
      icon: Calendar,
      title: "Cultural Excellence",
      description: "Complete Pakistani tradition mastery",
      proof: "8+ years premium family trust"
    }
  ];

  const hesitationOptions = [
    {
      id: 'investment-concern',
      title: "I'm concerned about the investment",
      description: "Understanding premium photography value"
    },
    {
      id: 'family-approval',
      title: "I need to discuss with family first",
      description: "Family decision support and validation"
    },
    {
      id: 'more-examples',
      title: "I want to see more premium examples",
      description: "Additional premium portfolio showcase"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
      <SEO
        title="Premium Family Photography Pakistan | Photo Studio"
        description="Heirloom-quality family portraits and multi-generational sessions for premium families across Lahore, Islamabad and Rawalpindi."
        canonical="/premium-families"
      />
      {/* SINGLE FOCUS SECTION - Minimal Content Only */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Hero - Question-focused with immediate credibility */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-playfair gold-text-gradient mb-6">
              Is Alveena Right for Our Premium Wedding?
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              The answer is yes. Here's proof from a family who trusted us with their premium celebration.
            </p>
          </motion.div>

          {/* Story Showcase - Nehal's Complete Premium Story */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid lg:grid-cols-2 gap-12 items-center mb-16"
          >
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-400/20 rounded-xl p-2 inline-block">
                <span className="text-yellow-400 font-semibold px-4 py-2">Premium Success Story</span>
              </div>
              <h2 className="text-4xl font-playfair text-yellow-400 mb-4">
                {nehalPlatinumWedding.title}
              </h2>
              <p className="text-gray-300 mb-6 leading-relaxed text-lg">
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
            <div className="relative">
              <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 rounded-2xl p-8 border border-yellow-400/30 ornate-border">
                <div className="text-center">
                  <div className="text-6xl font-playfair text-yellow-400 mb-2">Premium</div>
                  <div className="text-xl text-gray-300 mb-4">5-Day Exclusive Celebration</div>
                  <div className="text-lg text-yellow-400/80">14 Creative Professionals Managed</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Three Premium Competency Proof Points */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid md:grid-cols-3 gap-8 mb-16"
          >
            {premiumProofPoints.map((point, index) => (
              <div
                key={index}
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
              </div>
            ))}
          </motion.div>

          {/* Primary CTA - Single, Clear Action */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center"
            id="primary-cta"
          >
            <a
              href="https://wa.me/923001234567?text=I'm interested in a premium wedding consultation. I saw Nehal's story and want to discuss our celebration."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-12 py-4 rounded-full text-xl font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 ornate-border-deluxe"
            >
              Schedule Premium Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
            <p className="text-gray-400 mt-4 text-sm">
              WhatsApp consultation • Response within 2 hours
            </p>
          </motion.div>
        </div>
      </section>

      {/* HESITATION DISAMBIGUATION - Only appears if user scrolls past CTA */}
      {showHesitationOptions && !selectedHesitation && (
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="py-16 px-4 bg-gradient-to-r from-gray-900/50 to-black/50"
          id="hesitation-section"
        >
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-4xl font-playfair gold-text-gradient mb-8">
              What's holding you back from booking?
            </h3>
            <p className="text-xl text-gray-300 mb-12">
              Let's address your specific concern about choosing Alveena for your premium celebration.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {hesitationOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleHesitationSelect(option.id)}
                  className="bg-gradient-to-br from-black/60 to-gray-900/60 border border-yellow-400/20 rounded-xl p-6 text-left hover:border-yellow-400/40 transition-all duration-300 transform hover:scale-105"
                >
                  <h4 className="text-lg font-semibold text-yellow-400 mb-3">{option.title}</h4>
                  <p className="text-gray-300 text-sm">{option.description}</p>
                </button>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* DYNAMIC CONTENT GENERATION - Based on hesitation selection */}
      {selectedHesitation && (
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="py-16 px-4"
          id="dynamic-content"
        >
          <div className="max-w-4xl mx-auto">
            {selectedHesitation === 'investment-concern' && (
              <div className="text-center">
                <h3 className="text-4xl font-playfair gold-text-gradient mb-8">
                  Understanding Premium Photography Investment
                </h3>
                <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 ornate-border">
                  <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                    "We initially hesitated about the investment, but when we saw how Alveena captured every precious moment of our celebration, we realized it was the best decision we made. These photos are our family's legacy."
                  </p>
                  <p className="text-yellow-400 text-lg mb-8">- Nehal's Family</p>
                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div className="text-left">
                      <h4 className="text-xl text-yellow-400 mb-4">Investment Breakdown:</h4>
                      <ul className="space-y-2 text-gray-300">
                        <li>• 5 days of complete coverage</li>
                        <li>• 14 professional team members</li>
                        <li>• 2000+ edited premium photos</li>
                        <li>• Cinematic wedding film</li>
                        <li>• Lifetime digital gallery</li>
                      </ul>
                    </div>
                    <div className="text-left">
                      <h4 className="text-xl text-yellow-400 mb-4">Value Delivered:</h4>
                      <ul className="space-y-2 text-gray-300">
                        <li>• Priceless family memories preserved</li>
                        <li>• Professional team coordination</li>
                        <li>• Cultural tradition documentation</li>
                        <li>• Multi-generational legacy</li>
                        <li>• Peace of mind on your special day</li>
                      </ul>
                    </div>
                  </div>
                  <a
                    href="https://wa.me/923001234567?text=I understand the premium investment value. Let's discuss my celebration details and pricing."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-3 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300"
                  >
                    Discuss Investment Details
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </div>
              </div>
            )}

            {selectedHesitation === 'family-approval' && (
              <div className="text-center">
                <h3 className="text-4xl font-playfair gold-text-gradient mb-8">
                  Family Decision Support
                </h3>
                <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 ornate-border">
                  <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                    "Our parents were initially hesitant about the investment, but when they saw how Alveena honored every tradition and captured three generations of joy, they said it was the best decision we made."
                  </p>
                  <p className="text-yellow-400 text-lg mb-8">- Multi-Generational Premium Family</p>
                  <div className="space-y-6 mb-8">
                    <div className="border-l-4 border-yellow-400/30 pl-6 text-left">
                      <h4 className="text-lg text-yellow-400 mb-2">What Families Say:</h4>
                      <p className="text-gray-300 italic mb-2">
                        "Alveena understood our family dynamics perfectly. She captured moments we didn't even know were happening."
                      </p>
                      <p className="text-yellow-400/80 text-sm">- Premium Family Elder</p>
                    </div>
                    <div className="border-l-4 border-yellow-400/30 pl-6 text-left">
                      <h4 className="text-lg text-yellow-400 mb-2">Family Consultation Process:</h4>
                      <ul className="text-gray-300 space-y-1">
                        <li>• Meet with all decision-makers</li>
                        <li>• Discuss cultural requirements</li>
                        <li>• Review family tradition priorities</li>
                        <li>• Flexible payment planning</li>
                      </ul>
                    </div>
                  </div>
                  <a
                    href="https://wa.me/923001234567?text=I'd like to arrange a family consultation to discuss our premium wedding with all decision-makers."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-3 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300"
                  >
                    Schedule Family Consultation
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </div>
              </div>
            )}

            {selectedHesitation === 'more-examples' && (
              <div className="text-center">
                <h3 className="text-4xl font-playfair gold-text-gradient mb-8">
                  Premium Portfolio Showcase
                </h3>
                <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 ornate-border">
                  <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                    Beyond Nehal's celebration, here are more premium families who trusted Alveena with their most precious moments.
                  </p>
                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div className="bg-black/40 rounded-lg p-6 border border-yellow-400/10">
                      <h4 className="text-xl text-yellow-400 mb-3">Dr. Faisa's Premium Wedding</h4>
                      <p className="text-gray-300 mb-4">Professional family celebration with cultural sophistication and technical excellence.</p>
                      <div className="text-yellow-400/80 text-sm">
                        <p>• 3-day premium celebration</p>
                        <p>• Professional family dynamics</p>
                        <p>• Cultural tradition mastery</p>
                      </div>
                    </div>
                    <div className="bg-black/40 rounded-lg p-6 border border-yellow-400/10">
                      <h4 className="text-xl text-yellow-400 mb-3">Elite Family Celebrations</h4>
                      <p className="text-gray-300 mb-4">Multiple premium weddings showcasing consistent excellence and cultural authenticity.</p>
                      <div className="text-yellow-400/80 text-sm">
                        <p>• Exclusive celebrations</p>
                        <p>• Multi-day coverage</p>
                        <p>• Premium team coordination</p>
                      </div>
                    </div>
                  </div>
                  <a
                    href="https://wa.me/923001234567?text=I'd like to see the complete premium portfolio and discuss how you can capture our celebration."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-3 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300"
                  >
                    View Complete Premium Portfolio
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </motion.section>
      )}

      {/* LAST CHANCE COMPONENT - Social media follow if no engagement */}
      {showLastChance && (
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="py-16 px-4 bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border-t border-yellow-400/20"
        >
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-3xl font-playfair gold-text-gradient mb-6">
              Stay Connected with Alveena
            </h3>
            <p className="text-lg text-gray-300 mb-8">
              Follow our journey and see more premium celebrations on social media.
            </p>
            <div className="flex justify-center space-x-6">
              <a
                href="https://instagram.com/alveena_photography"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:from-pink-400 hover:to-purple-500 transition-all duration-300"
              >
                Follow on Instagram
              </a>
              <a
                href="https://facebook.com/alveena.photography"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:from-blue-400 hover:to-blue-500 transition-all duration-300"
              >
                Follow on Facebook
              </a>
            </div>
          </div>
        </motion.section>
      )}
    </div>
  );
};

export default PremiumFamilies;

