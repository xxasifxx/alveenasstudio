import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import ProposalNavbar from '@/components/ProposalNavbar';
import { 
  Settings, 
  Code, 
  CheckCircle, 
  Database, 
  Component, 
  Clock,
  Star,
  ArrowRight,
  Mail,
  FileText
} from 'lucide-react';

const PartnershipProposal = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      <ProposalNavbar />
      
      {/* Hero Section: The Vision */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        {/* Background particles effect */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full animate-pulse"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-gradient-to-r from-yellow-500 to-yellow-700 rounded-full animate-pulse animation-delay-200"></div>
          <div className="absolute bottom-1/3 left-1/2 w-1.5 h-1.5 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full animate-pulse animation-delay-500"></div>
          <div className="absolute bottom-1/4 right-1/4 w-2 h-2 bg-gradient-to-r from-yellow-600 to-yellow-400 rounded-full animate-pulse animation-delay-700"></div>
        </div>

        <div className="relative z-10 text-center max-w-4xl">
          <motion.h1 
            className="text-6xl md:text-8xl font-playfair gold-text-gradient mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            A Partnership to Build the Future of Celebration
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-300 font-manrope mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            We have the vision. We have the brand. We seek an expert technical partner to build a world-class digital foundation for Sacred Moments Photography.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-12 py-6 text-xl font-semibold transition-all duration-300 hover:scale-105"
              onClick={() => scrollToSection('brand-ethos')}
            >
              Explore the Blueprint
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Brand Ethos Section */}
      <section id="brand-ethos" className="py-20 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="aspect-square bg-gradient-to-br from-yellow-600/20 to-yellow-400/10 rounded-2xl border border-yellow-400/20 flex items-center justify-center">
                <div className="text-center text-yellow-400">
                  <Star className="h-24 w-24 mx-auto mb-4" />
                  <p className="text-lg font-playfair">Traditional Pakistani Gold Jewelry</p>
                  <p className="text-sm text-gray-400 mt-2">Cultural Heritage & Premium Elegance</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl font-playfair pure-gold-text mb-8">
                Our Brand Ethos: Where Culture Meets Craft
              </h2>
              
              <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                <p>
                  <span className="pure-gold-text font-semibold">Sacred Moments.</span> Our brand is an homage to the sacred traditions of Pakistani families. The black and gold palette is not just a design choice; it's a reflection of cultural heritage, the elegance of wedding jewelry, and the premium, respectful service we provide.
                </p>
                
                <p>
                  We are building more than a business; we are preserving legacies. Every photograph captures not just a moment, but the continuation of generations of love, tradition, and celebration.
                </p>
                
                <p className="text-yellow-400 font-playfair italic">
                  "In every frame, we honor the past while creating memories for the future."
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Project Blueprint Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-playfair gold-text-gradient mb-6">
              The Project Blueprint: A Dual Foundation
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Two powerful systems working in harmony to create the ultimate client experience.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* The Engine Card */}
            <motion.div 
              className="bg-gradient-to-br from-gray-900/80 to-black/60 border border-yellow-400/30 rounded-2xl p-8 hover:border-yellow-400/60 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="flex items-center mb-6">
                <Database className="h-12 w-12 text-yellow-600 mr-4" />
                <h3 className="text-2xl font-playfair text-yellow-400">The Engine (Odoo CRM)</h3>
              </div>
              
              <p className="text-gray-300 mb-6 text-lg">Lean & Powerful CRM</p>
              
              <div className="space-y-4">
                {[
                  'Lean Odoo Configuration',
                  'Single Custom Module for Upgrade Safety',
                  'Automated Lead & Referral Tracking',
                  'Full Handover & Training'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-yellow-400 mr-3 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* The Experience Card */}
            <motion.div 
              className="bg-gradient-to-br from-gray-900/80 to-black/60 border border-yellow-400/30 rounded-2xl p-8 hover:border-yellow-400/60 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="flex items-center mb-6">
                <Code className="h-12 w-12 text-yellow-600 mr-4" />
                <h3 className="text-2xl font-playfair text-yellow-400">The Experience (Marketing Website)</h3>
              </div>
              
              <p className="text-gray-300 mb-6 text-lg">Component-Driven Website</p>
              
              <div className="space-y-4">
                {[
                  'Next.js, TypeScript, Tailwind Stack',
                  'Reusable Component Design System',
                  'Full Code Ownership (No Builders)',
                  'Focus on Performance & Accessibility'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-yellow-400 mr-3 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partnership Philosophy Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-playfair gold-text-gradient mb-6">
              Our Partnership Philosophy
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We believe the best products are built through collaborative partnerships. We aren't looking for a vendor; we're looking for a partner in quality.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-3xl font-playfair text-yellow-400 mb-6">What We Bring to the Table</h3>
              <div className="space-y-4 text-gray-300 text-lg">
                <div className="flex items-start">
                  <Star className="h-5 w-5 text-yellow-400 mr-3 mt-1 flex-shrink-0" />
                  <span>A crystal-clear project brief with defined scope</span>
                </div>
                <div className="flex items-start">
                  <Star className="h-5 w-5 text-yellow-400 mr-3 mt-1 flex-shrink-0" />
                  <span>A fully-defined brand and design system</span>
                </div>
                <div className="flex items-start">
                  <Star className="h-5 w-5 text-yellow-400 mr-3 mt-1 flex-shrink-0" />
                  <span>Decisive feedback and clear communication</span>
                </div>
                <div className="flex items-start">
                  <Star className="h-5 w-5 text-yellow-400 mr-3 mt-1 flex-shrink-0" />
                  <span>A passion for excellence and attention to detail</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="text-3xl font-playfair text-yellow-400 mb-6">What We Seek in a Partner</h3>
              <div className="space-y-4 text-gray-300 text-lg">
                <div className="flex items-start">
                  <Star className="h-5 w-5 text-yellow-400 mr-3 mt-1 flex-shrink-0" />
                  <span>Technical mastery in modern web technologies</span>
                </div>
                <div className="flex items-start">
                  <Star className="h-5 w-5 text-yellow-400 mr-3 mt-1 flex-shrink-0" />
                  <span>A commitment to lean and clean code</span>
                </div>
                <div className="flex items-start">
                  <Star className="h-5 w-5 text-yellow-400 mr-3 mt-1 flex-shrink-0" />
                  <span>Strong communication and project management</span>
                </div>
                <div className="flex items-start">
                  <Star className="h-5 w-5 text-yellow-400 mr-3 mt-1 flex-shrink-0" />
                  <span>Pride in craftsmanship and user experience</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-playfair gold-text-gradient mb-6">
              The Deliverables & Timeline
            </h2>
            <p className="text-xl text-gray-300">
              A focused 4-week sprint to excellence
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute top-8 left-0 right-0 h-1 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 hidden md:block"></div>
            
            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  week: 'Week 1',
                  title: 'Discovery & Design System Foundations',
                  description: 'Requirements analysis, brand integration, and technical architecture planning.'
                },
                {
                  week: 'Week 2', 
                  title: 'High-Fidelity Designs & API Integration',
                  description: 'Complete UI/UX designs and backend system integration setup.'
                },
                {
                  week: 'Week 3',
                  title: 'Full Page Build-out & Testing',
                  description: 'Complete development, responsive design, and comprehensive testing.'
                },
                {
                  week: 'Week 4',
                  title: 'Final Polish, Documentation & Launch',
                  description: 'Performance optimization, documentation, and production deployment.'
                }
              ].map((milestone, index) => (
                <motion.div 
                  key={index}
                  className="relative"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <div className="relative z-10 bg-gradient-to-br from-gray-900 to-black border border-yellow-400/30 rounded-xl p-6 hover:border-yellow-400/60 transition-all duration-300">
                    <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mb-4 mx-auto">
                      <Clock className="h-6 w-6 text-black" />
                    </div>
                    <h3 className="text-xl font-playfair text-yellow-400 mb-2 text-center">{milestone.week}</h3>
                    <h4 className="text-lg font-semibold text-gray-200 mb-3 text-center">{milestone.title}</h4>
                    <p className="text-gray-400 text-sm text-center leading-relaxed">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative py-20 px-6 overflow-hidden">
        {/* Background with overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-yellow-900/20"></div>
        <div className="absolute inset-0 bg-black/60"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 border border-yellow-400/20 rounded-full animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-16 h-16 border-2 border-yellow-400/30 rounded-full animate-pulse animation-delay-500"></div>
        <div className="absolute top-1/2 left-1/4 w-12 h-12 border border-yellow-400/15 rounded-full animate-pulse animation-delay-700"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-5xl md:text-6xl font-playfair gold-text-gradient mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Ready to Create Something Exceptional?
          </motion.h2>
          
          <motion.p 
            className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            If our vision resonates with your expertise and passion for quality, we invite you to review the full technical brief and begin the conversation.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button 
              size="lg"
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105"
              onClick={() => window.open('#', '_blank')}
            >
              <FileText className="mr-2 h-5 w-5" />
              View Full Technical Brief
            </Button>
            
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-yellow-400/50 bg-transparent text-yellow-400 hover:bg-yellow-400/10 hover:border-yellow-400 px-8 py-4 text-lg font-semibold transition-all duration-300"
              onClick={() => window.open('mailto:ooasifoo@gmail.com?subject=Partnership Proposal - Sacred Moments Photography', '_blank')}
            >
              <Mail className="mr-2 h-5 w-5" />
              Contact Us to Propose
            </Button>
          </motion.div>

          <motion.p 
            className="text-sm text-gray-500 mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Let's build something beautiful together • Sacred Moments Photography
          </motion.p>
        </div>
      </section>
    </div>
  );
};

export default PartnershipProposal;