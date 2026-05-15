import React, { useState, useEffect } from 'react';
import SEO from '@/components/SEO';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Stethoscope, Award, Users } from 'lucide-react';
import { drFaisaPlatinumWedding } from '../content/HardcodedStories';

const ProfessionalFamilies: React.FC = () => {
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

  const professionalCompetencies = [
    {
      icon: Stethoscope,
      title: "Technical Excellence",
      description: "Precision that matches professional standards",
      proof: "Trusted by doctors, engineers, and business leaders"
    },
    {
      icon: Award,
      title: "Cultural Sophistication",
      description: "Understanding of professional family dynamics",
      proof: "8+ years serving professional communities"
    },
    {
      icon: Users,
      title: "Community Reputation",
      description: "Established trust within professional networks",
      proof: "Referrals from medical and business communities"
    }
  ];

  const hesitationOptions = [
    {
      id: 'family-dynamics',
      title: "Do you understand professional family dynamics?",
      description: "Cultural sophistication and professional etiquette"
    },
    {
      id: 'community-expectations',
      title: "Can you handle our community's expectations?",
      description: "Professional network reputation and standards"
    },
    {
      id: 'quality-standards',
      title: "Will the quality meet our standards?",
      description: "Technical excellence and professional portfolio"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
      <SEO
        title="Doctor & Professional Family Photographer | Photo Studio"
        description="Discreet, time-efficient photography for doctor and professional families. Multi-generational portraits across Lahore, Islamabad and Rawalpindi."
        canonical="/professional-families"
      />
      {/* SINGLE FOCUS SECTION - Minimal Content Only */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Hero - Professional trust with immediate credibility */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-playfair gold-text-gradient mb-6">
              Professional Families Trust Alveena
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              Here's why doctors, engineers, and business leaders choose Alveena for their most important celebrations.
            </p>
          </motion.div>

          {/* Story Showcase - Dr. Faisa's Complete Professional Story */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid lg:grid-cols-2 gap-12 items-center mb-16"
          >
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-400/20 rounded-xl p-2 inline-block">
                <span className="text-yellow-400 font-semibold px-4 py-2">Professional Family Success</span>
              </div>
              <h2 className="text-4xl font-playfair text-yellow-400 mb-4">
                {drFaisaPlatinumWedding.title}
              </h2>
              <p className="text-gray-300 mb-6 leading-relaxed text-lg">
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
            <div className="relative">
              <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 rounded-2xl p-8 border border-yellow-400/30 ornate-border">
                <div className="text-center">
                  <div className="text-4xl font-playfair text-yellow-400 mb-2">Dr. Faisa</div>
                  <div className="text-xl text-gray-300 mb-4">Professional Family</div>
                  <div className="text-lg text-yellow-400/80">Cultural Sophistication</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Three Professional Competencies */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid md:grid-cols-3 gap-8 mb-16"
          >
            {professionalCompetencies.map((competency, index) => (
              <div
                key={index}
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
              href="https://wa.me/923001234567?text=I'm a professional family interested in discussing our wedding photography needs. I saw Dr. Faisa's story and want to learn more."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-12 py-4 rounded-full text-xl font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 ornate-border-deluxe"
            >
              Schedule Professional Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
            <p className="text-gray-400 mt-4 text-sm">
              WhatsApp consultation • Professional discretion guaranteed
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
              What concerns do you have as a professional family?
            </h3>
            <p className="text-xl text-gray-300 mb-12">
              Let's address your specific professional requirements and expectations.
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
            {selectedHesitation === 'family-dynamics' && (
              <div className="text-center">
                <h3 className="text-4xl font-playfair gold-text-gradient mb-8">
                  Professional Family Expertise
                </h3>
                <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 ornate-border">
                  <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                    "Alveena understood our family's professional dynamics perfectly. She knew when to be formal with our colleagues and when to capture our intimate family moments."
                  </p>
                  <p className="text-yellow-400 text-lg mb-8">- Dr. Faisa's Family</p>
                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div className="text-left">
                      <h4 className="text-xl text-yellow-400 mb-4">Professional Understanding:</h4>
                      <ul className="space-y-2 text-gray-300">
                        <li>• Workplace hierarchy respect</li>
                        <li>• Professional colleague interactions</li>
                        <li>• Cultural sophistication</li>
                        <li>• Discretion with sensitive moments</li>
                        <li>• Multi-generational family dynamics</li>
                      </ul>
                    </div>
                    <div className="text-left">
                      <h4 className="text-xl text-yellow-400 mb-4">Professional Families Served:</h4>
                      <ul className="space-y-2 text-gray-300">
                        <li>• Medical professionals</li>
                        <li>• Engineering families</li>
                        <li>• Business leaders</li>
                        <li>• Academic professionals</li>
                        <li>• Government officials</li>
                      </ul>
                    </div>
                  </div>
                  <a
                    href="https://wa.me/923001234567?text=I want to discuss how you handle professional family dynamics and understand our specific cultural and professional requirements."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-3 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300"
                  >
                    Discuss Professional Requirements
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </div>
              </div>
            )}

            {selectedHesitation === 'community-expectations' && (
              <div className="text-center">
                <h3 className="text-4xl font-playfair gold-text-gradient mb-8">
                  Professional Community Reputation
                </h3>
                <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 ornate-border">
                  <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                    Professional families trust Alveena because she understands the importance of reputation and community standing.
                  </p>
                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div className="bg-black/40 rounded-lg p-6 border border-yellow-400/10">
                      <h4 className="text-xl text-yellow-400 mb-3">Community Trust</h4>
                      <ul className="text-gray-300 space-y-2 text-left">
                        <li>✓ Referrals from medical community</li>
                        <li>✓ Engineering family recommendations</li>
                        <li>✓ Business leader testimonials</li>
                        <li>✓ Professional network validation</li>
                        <li>✓ 8+ years community service</li>
                      </ul>
                    </div>
                    <div className="bg-black/40 rounded-lg p-6 border border-yellow-400/10">
                      <h4 className="text-xl text-yellow-400 mb-3">Professional Standards</h4>
                      <ul className="text-gray-300 space-y-2 text-left">
                        <li>✓ Punctuality and reliability</li>
                        <li>✓ Professional communication</li>
                        <li>✓ Confidentiality respect</li>
                        <li>✓ Quality consistency</li>
                        <li>✓ Cultural sensitivity</li>
                      </ul>
                    </div>
                  </div>
                  <div className="border-l-4 border-yellow-400/30 pl-6 text-left mb-8">
                    <p className="text-gray-300 italic mb-2">
                      "When Dr. Faisa recommended Alveena, we knew we were in good hands. The medical community doesn't recommend lightly."
                    </p>
                    <p className="text-yellow-400/80 text-sm">- Professional Family Network</p>
                  </div>
                  <a
                    href="https://wa.me/923001234567?text=I want to understand how you maintain professional standards and community reputation. Can you share references from our professional community?"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-3 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300"
                  >
                    Request Professional References
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </div>
              </div>
            )}

            {selectedHesitation === 'quality-standards' && (
              <div className="text-center">
                <h3 className="text-4xl font-playfair gold-text-gradient mb-8">
                  Technical Excellence Showcase
                </h3>
                <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 ornate-border">
                  <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                    "As professionals, we have high standards. Alveena's technical excellence and attention to detail exceeded our expectations."
                  </p>
                  <p className="text-yellow-400 text-lg mb-8">- Professional Family Testimonial</p>
                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div className="text-left">
                      <h4 className="text-xl text-yellow-400 mb-4">Technical Standards:</h4>
                      <ul className="space-y-2 text-gray-300">
                        <li>• Professional-grade equipment</li>
                        <li>• Advanced lighting techniques</li>
                        <li>• Precision composition</li>
                        <li>• Color accuracy mastery</li>
                        <li>• Post-processing excellence</li>
                      </ul>
                    </div>
                    <div className="text-left">
                      <h4 className="text-xl text-yellow-400 mb-4">Quality Assurance:</h4>
                      <ul className="space-y-2 text-gray-300">
                        <li>• Multiple backup systems</li>
                        <li>• Quality control processes</li>
                        <li>• Professional editing standards</li>
                        <li>• Delivery timeline adherence</li>
                        <li>• Client satisfaction guarantee</li>
                      </ul>
                    </div>
                  </div>
                  <a
                    href="https://wa.me/923001234567?text=I want to see examples of your technical work and understand your quality assurance processes for professional families."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-8 py-3 rounded-full text-lg font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300"
                  >
                    Review Technical Portfolio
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
              Follow our journey and see more professional family celebrations.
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

export default ProfessionalFamilies;

