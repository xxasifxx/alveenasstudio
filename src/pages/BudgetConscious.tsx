import React, { useState, useEffect } from 'react';
import SEO from '@/components/SEO';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Heart, Shield, Crown } from 'lucide-react';
import { atiqaSacredJourney } from '../content/HardcodedStories';

const BudgetConscious: React.FC = () => {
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

  const dignityPromises = [
    {
      icon: Heart,
      title: "Same Cultural Honor",
      description: "Every tradition respected equally",
      proof: "Bronze families receive identical cultural reverence"
    },
    {
      icon: Shield,
      title: "Beautiful Intimate Results",
      description: "Quality never compromised",
      proof: "Intimate celebrations, premium-quality photos"
    },
    {
      icon: Crown,
      title: "Family Treated Like Royalty",
      description: "Dignity in every interaction",
      proof: "Personal attention regardless of budget"
    }
  ];

  const hesitationOptions = [
    {
      id: 'photo-quality',
      title: "Will the photos really be as beautiful?",
      description: "Quality assurance for budget-conscious families"
    },
    {
      id: 'missing-services',
      title: "Are we missing out on important services?",
      description: "Understanding what's included in budget packages"
    },
    {
      id: 'respect-treatment',
      title: "Will our family be treated with respect?",
      description: "Dignity guarantee for all celebration sizes"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
      <SEO
        title="Affordable Wedding & Family Photography | Photo Studio"
        description="Honest, dignified wedding and family photography packages from PKR 85,000 across Pakistan’s Golden Triangle. No hidden fees."
        canonical="/budget-conscious"
      />
      {/* SINGLE FOCUS SECTION - Minimal Content Only */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Hero - Dignity promise with immediate credibility */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-playfair gold-text-gradient mb-6">
              Every Family Deserves Dignity
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              Your budget doesn't determine your dignity. Here's proof from Atiqa's beautiful intimate celebration.
            </p>
          </motion.div>

          {/* Story Showcase - Atiqa's Complete Bronze Journey */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid lg:grid-cols-2 gap-12 items-center mb-16"
          >
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-400/20 rounded-xl p-2 inline-block">
                <span className="text-yellow-400 font-semibold px-4 py-2">Dignified Bronze Story</span>
              </div>
              <h2 className="text-4xl font-playfair text-yellow-400 mb-4">
                {atiqaSacredJourney.title}
              </h2>
              <p className="text-gray-300 mb-6 leading-relaxed text-lg">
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
            <div className="relative">
              <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 rounded-2xl p-8 border border-yellow-400/30 ornate-border">
                <div className="text-center">
                  <div className="text-6xl font-playfair text-yellow-400 mb-2">Intimate</div>
                  <div className="text-xl text-gray-300 mb-4">Yet Dignified</div>
                  <div className="text-lg text-yellow-400/80">Same Cultural Honor</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Three Dignity Promises */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid md:grid-cols-3 gap-8 mb-16"
          >
            {dignityPromises.map((promise, index) => (
              <div
                key={index}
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
              href="https://wa.me/923460346072?text=I'm interested in a dignified bronze celebration. I saw Atiqa's story and want to discuss our budget-conscious wedding."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-12 py-4 rounded-full text-xl font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 ornate-border-deluxe"
            >
              Book Your Dignified Bronze Celebration
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
            <p className="text-gray-400 mt-4 text-sm">
              WhatsApp consultation • Dignity guaranteed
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
              Still worried about choosing Bronze?
            </h3>
            <p className="text-xl text-gray-300 mb-12">
              Let's address your specific concern about budget-conscious celebrations.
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
            {selectedHesitation === 'photo-quality' && (
              <div className="text-center">
                <h3 className="text-4xl font-playfair gold-text-gradient mb-8">
                  Bronze Quality Guarantee
                </h3>
                <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 ornate-border">
                  <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                    "We were worried about photo quality with our smaller budget, but Alveena's Bronze photos are absolutely stunning. The same artistic eye, the same cultural sensitivity - just a more intimate celebration."
                  </p>
                  <p className="text-yellow-400 text-lg mb-8">- Atiqa's Family</p>
                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div className="text-left">
                      <h4 className="text-xl text-yellow-400 mb-4">Quality Standards:</h4>
                      <ul className="space-y-2 text-gray-300">
                        <li>• Same professional equipment</li>
                        <li>• Same artistic vision</li>
                        <li>• Same editing standards</li>
                        <li>• Same cultural respect</li>
                        <li>• Same attention to detail</li>
                      </ul>
                    </div>
                    <div className="text-left">
                      <h4 className="text-xl text-yellow-400 mb-4">Bronze Includes:</h4>
                      <ul className="space-y-2 text-gray-300">
                        <li>• 300+ edited photos</li>
                        <li>• Full ceremony coverage</li>
                        <li>• Family portrait session</li>
                        <li>• Digital gallery access</li>
                        <li>• Cultural tradition focus</li>
                      </ul>
                    </div>
                  </div>
                  <a
                    href="https://wa.me/923460346072?text=I want to see more Bronze quality examples and discuss how you maintain the same standards for budget-conscious families."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-3 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300"
                  >
                    See Bronze Quality Examples
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </div>
              </div>
            )}

            {selectedHesitation === 'missing-services' && (
              <div className="text-center">
                <h3 className="text-4xl font-playfair gold-text-gradient mb-8">
                  Bronze Package Value
                </h3>
                <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 ornate-border">
                  <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                    Bronze doesn't mean less love or attention. It means focused on what matters most - your family's joy and cultural traditions.
                  </p>
                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div className="bg-black/40 rounded-lg p-6 border border-yellow-400/10">
                      <h4 className="text-xl text-yellow-400 mb-3">What's Included</h4>
                      <ul className="text-gray-300 space-y-2 text-left">
                        <li>✓ Complete ceremony coverage</li>
                        <li>✓ Family portrait session</li>
                        <li>✓ Cultural tradition focus</li>
                        <li>✓ 300+ edited photos</li>
                        <li>✓ Digital gallery</li>
                        <li>✓ Same artistic quality</li>
                      </ul>
                    </div>
                    <div className="bg-black/40 rounded-lg p-6 border border-yellow-400/10">
                      <h4 className="text-xl text-yellow-400 mb-3">What's Different</h4>
                      <ul className="text-gray-300 space-y-2 text-left">
                        <li>• Shorter coverage duration</li>
                        <li>• Smaller team size</li>
                        <li>• Focus on key moments</li>
                        <li>• Intimate celebration style</li>
                        <li>• Essential services only</li>
                        <li>• Budget-conscious approach</li>
                      </ul>
                    </div>
                  </div>
                  <a
                    href="https://wa.me/923460346072?text=I want to understand exactly what's included in the Bronze package and how it fits our budget-conscious celebration."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-3 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300"
                  >
                    Discuss Bronze Package Details
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </div>
              </div>
            )}

            {selectedHesitation === 'respect-treatment' && (
              <div className="text-center">
                <h3 className="text-4xl font-playfair gold-text-gradient mb-8">
                  Dignity Guarantee
                </h3>
                <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 ornate-border">
                  <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                    "Alveena treated our intimate celebration with the same respect and cultural honor as any premium wedding. We never felt like 'budget clients' - we felt like family."
                  </p>
                  <p className="text-yellow-400 text-lg mb-8">- Bronze Family Testimonial</p>
                  <div className="space-y-6 mb-8">
                    <div className="border-l-4 border-yellow-400/30 pl-6 text-left">
                      <h4 className="text-lg text-yellow-400 mb-2">Our Dignity Promise:</h4>
                      <ul className="text-gray-300 space-y-1">
                        <li>• Every family receives equal cultural respect</li>
                        <li>• Same professional courtesy regardless of budget</li>
                        <li>• Personal attention to your family's needs</li>
                        <li>• Cultural traditions honored equally</li>
                        <li>• No judgment about celebration size</li>
                      </ul>
                    </div>
                    <div className="border-l-4 border-yellow-400/30 pl-6 text-left">
                      <h4 className="text-lg text-yellow-400 mb-2">What Bronze Families Say:</h4>
                      <p className="text-gray-300 italic mb-2">
                        "She made our small celebration feel like the most important wedding in the world."
                      </p>
                      <p className="text-yellow-400/80 text-sm">- Budget-Conscious Family</p>
                    </div>
                  </div>
                  <a
                    href="https://wa.me/923460346072?text=I want to discuss how you ensure dignity and respect for budget-conscious families like ours."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-3 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300"
                  >
                    Discuss Dignity Guarantee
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
              Follow our journey and see more beautiful budget-conscious celebrations.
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

export default BudgetConscious;
