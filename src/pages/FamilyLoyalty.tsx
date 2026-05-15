import React, { useState, useEffect } from 'react';
import SEO from '@/components/SEO';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Heart, Camera, Calendar } from 'lucide-react';
import { zainabFamilyNetwork } from '../content/HardcodedStories';

const FamilyLoyalty: React.FC = () => {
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

  const loyaltyBenefits = [
    {
      icon: Heart,
      title: "Deeper Family Understanding",
      description: "I already know your family's story",
      proof: "16-month relationship with Zainab's family network"
    },
    {
      icon: Camera,
      title: "Consistent Quality Legacy",
      description: "Same artistic vision across all celebrations",
      proof: "4 successful events, same excellence standard"
    },
    {
      icon: Calendar,
      title: "Family Story Continuity",
      description: "Building your multi-generational legacy",
      proof: "Brothers, anniversaries, sisters - complete family arc"
    }
  ];

  const hesitationOptions = [
    {
      id: 'try-someone-new',
      title: "Maybe we should try someone new for variety?",
      description: "Understanding the value of consistency vs novelty"
    },
    {
      id: 'remember-preferences',
      title: "Will you remember our family's preferences?",
      description: "Family knowledge retention and personalized service"
    },
    {
      id: 'loyalty-benefits',
      title: "Are there loyalty discounts available?",
      description: "Multi-event value and family loyalty advantages"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
      <SEO
        title="Returning Family Clients Loyalty Program | Photo Studio"
        description="Loyalty pricing and priority booking for returning families. From newborn to nikah — one trusted photographer across the generations."
        canonical="/family-loyalty"
      />
      {/* SINGLE FOCUS SECTION - Minimal Content Only */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Hero - Family continuity promise with immediate credibility */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-playfair gold-text-gradient mb-6">
              Continue Your Family Story with Alveena
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              The best family stories have chapters. Here's how Zainab's family created their 16-month legacy with us.
            </p>
          </motion.div>

          {/* Story Showcase - Zainab's Complete Family Network Story */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid lg:grid-cols-2 gap-12 items-center mb-16"
          >
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-400/20 rounded-xl p-2 inline-block">
                <span className="text-yellow-400 font-semibold px-4 py-2">Family Legacy Story</span>
              </div>
              <h2 className="text-4xl font-playfair text-yellow-400 mb-4">
                {zainabFamilyNetwork.title}
              </h2>
              <p className="text-gray-300 mb-6 leading-relaxed text-lg">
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
            <div className="relative">
              <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 rounded-2xl p-8 border border-yellow-400/30 ornate-border">
                <div className="text-center">
                  <div className="text-6xl font-playfair text-yellow-400 mb-2">4</div>
                  <div className="text-xl text-gray-300 mb-4">Family Celebrations</div>
                  <div className="text-lg text-yellow-400/80">16-Month Family Arc</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Three Loyalty Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid md:grid-cols-3 gap-8 mb-16"
          >
            {loyaltyBenefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-black/60 to-gray-900/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-6 text-center ornate-border"
              >
                <div className="flex items-center justify-center mb-4">
                  <div className="p-3 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-full border border-yellow-400/30">
                    <benefit.icon className="w-6 h-6 text-yellow-400" />
                  </div>
                </div>
                <h4 className="text-xl font-playfair text-yellow-400 mb-3">{benefit.title}</h4>
                <p className="text-gray-300 mb-3">{benefit.description}</p>
                <p className="text-sm text-yellow-400/80 italic">{benefit.proof}</p>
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
              href="https://wa.me/923460346072?text=Our family has worked with Alveena before and we want to book our next celebration. I saw Zainab's family story and want to continue our family legacy."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-12 py-4 rounded-full text-xl font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 ornate-border-deluxe"
            >
              Book Your Next Family Celebration
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
            <p className="text-gray-400 mt-4 text-sm">
              WhatsApp consultation • Family loyalty benefits included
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
              Considering other options for your next celebration?
            </h3>
            <p className="text-xl text-gray-300 mb-12">
              Let's address any concerns about continuing your family story with Alveena.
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
            {selectedHesitation === 'try-someone-new' && (
              <div className="text-center">
                <h3 className="text-4xl font-playfair gold-text-gradient mb-8">
                  The Value of Family Story Continuity
                </h3>
                <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 ornate-border">
                  <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                    "We thought about trying someone new for variety, but when we saw how beautifully Alveena captured our family's evolution across four celebrations, we realized consistency creates legacy."
                  </p>
                  <p className="text-yellow-400 text-lg mb-8">- Zainab's Family</p>
                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div className="text-left">
                      <h4 className="text-xl text-yellow-400 mb-4">Consistency Benefits:</h4>
                      <ul className="space-y-2 text-gray-300">
                        <li>• Same artistic vision across events</li>
                        <li>• Cohesive family photo collection</li>
                        <li>• Familiar comfort on special days</li>
                        <li>• Predictable quality standards</li>
                        <li>• Multi-generational legacy building</li>
                      </ul>
                    </div>
                    <div className="text-left">
                      <h4 className="text-xl text-yellow-400 mb-4">Family Story Evolution:</h4>
                      <ul className="space-y-2 text-gray-300">
                        <li>• Brother's wedding foundation</li>
                        <li>• Anniversary milestone celebration</li>
                        <li>• Sister's wedding continuation</li>
                        <li>• Future celebrations planned</li>
                        <li>• Complete family narrative</li>
                      </ul>
                    </div>
                  </div>
                  <a
                    href="https://wa.me/923460346072?text=I understand the value of consistency. Let's discuss how continuing with Alveena will build our family's photographic legacy."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-3 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300"
                  >
                    Continue Our Family Legacy
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </div>
              </div>
            )}

            {selectedHesitation === 'remember-preferences' && (
              <div className="text-center">
                <h3 className="text-4xl font-playfair gold-text-gradient mb-8">
                  Family Knowledge & Personalized Service
                </h3>
                <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 ornate-border">
                  <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                    After 16 months and 4 celebrations, I know your family better than any new photographer ever could.
                  </p>
                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div className="bg-black/40 rounded-lg p-6 border border-yellow-400/10">
                      <h4 className="text-xl text-yellow-400 mb-3">What I Remember</h4>
                      <ul className="text-gray-300 space-y-2 text-left">
                        <li>✓ Your family's cultural preferences</li>
                        <li>✓ Who likes candid vs posed shots</li>
                        <li>✓ Important family relationships</li>
                        <li>✓ Traditional ceremony priorities</li>
                        <li>✓ Family dynamics and personalities</li>
                      </ul>
                    </div>
                    <div className="bg-black/40 rounded-lg p-6 border border-yellow-400/10">
                      <h4 className="text-xl text-yellow-400 mb-3">Personalized Approach</h4>
                      <ul className="text-gray-300 space-y-2 text-left">
                        <li>✓ No re-explaining family structure</li>
                        <li>✓ Immediate comfort and familiarity</li>
                        <li>✓ Consistent style across events</li>
                        <li>✓ Anticipated special moments</li>
                        <li>✓ Streamlined planning process</li>
                      </ul>
                    </div>
                  </div>
                  <div className="border-l-4 border-yellow-400/30 pl-6 text-left mb-8">
                    <p className="text-gray-300 italic mb-2">
                      "Alveena knew exactly where to be for our family's special moments. She didn't need instructions - she already understood our story."
                    </p>
                    <p className="text-yellow-400/80 text-sm">- Returning Family</p>
                  </div>
                  <a
                    href="https://wa.me/923460346072?text=I want to discuss how you'll personalize our next celebration based on our family's history and preferences."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-3 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300"
                  >
                    Discuss Personalized Service
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </div>
              </div>
            )}

            {selectedHesitation === 'loyalty-benefits' && (
              <div className="text-center">
                <h3 className="text-4xl font-playfair gold-text-gradient mb-8">
                  Family Loyalty Benefits
                </h3>
                <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 ornate-border">
                  <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                    Loyal families deserve special recognition. Here's how we value your continued trust.
                  </p>
                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div className="text-left">
                      <h4 className="text-xl text-yellow-400 mb-4">Loyalty Advantages:</h4>
                      <ul className="space-y-2 text-gray-300">
                        <li>• Priority booking for special dates</li>
                        <li>• Multi-event package discounts</li>
                        <li>• Complimentary engagement sessions</li>
                        <li>• Extended coverage hours</li>
                        <li>• Family album compilation services</li>
                      </ul>
                    </div>
                    <div className="text-left">
                      <h4 className="text-xl text-yellow-400 mb-4">Value Additions:</h4>
                      <ul className="space-y-2 text-gray-300">
                        <li>• Streamlined planning process</li>
                        <li>• Flexible payment arrangements</li>
                        <li>• Bonus family portrait sessions</li>
                        <li>• Legacy photo book creation</li>
                        <li>• Referral family benefits</li>
                      </ul>
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-400/20 rounded-lg p-6 mb-8">
                    <h4 className="text-xl text-yellow-400 mb-3">Special Offer for Returning Families</h4>
                    <p className="text-gray-300 mb-4">
                      Book your next celebration within 6 months and receive a 15% loyalty discount plus complimentary family legacy album.
                    </p>
                    <p className="text-yellow-400/80 text-sm italic">
                      *Offer valid for families with previous Alveena photography experience
                    </p>
                  </div>
                  <a
                    href="https://wa.me/923001234567?text=I'm interested in the family loyalty benefits and want to discuss the special offer for our next celebration."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-3 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300"
                  >
                    Claim Loyalty Benefits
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
              Follow our journey and see more family legacy celebrations.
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

export default FamilyLoyalty;

