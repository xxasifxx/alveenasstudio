import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import ScrollAwareNavbar from '@/components/ScrollAwareNavbar';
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
  FileText,
  Users
} from 'lucide-react';

const PartnershipProposal = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      <Helmet>
        <title>Digital Heritage OS Partnership - Building the Governed System | Dignitas</title>
        <meta name="description" content="Strategic partnership to architect the Digital Heritage OS - an integrated system coupling philosophical governance, technology backbone, and human capital development to create a defensible competitive moat in luxury heritage documentation." />
        <meta property="og:title" content="Building the Digital Heritage OS: A Strategic Partnership" />
        <meta property="og:description" content="Architecting Dignitas - where Canon governance, Odoo infrastructure, and PCP certification converge to create an unprecedented luxury heritage system." />
        <meta property="og:url" content="https://alveenastudio.vercel.app/partnership-proposal" />
        <link rel="canonical" href="https://alveenastudio.vercel.app/partnership-proposal" />
      </Helmet>
      <ScrollAwareNavbar />
      
      <div className="pt-20">
        {/* Hero Section: Partnership Confirmed */}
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
            Architecting the Digital Heritage OS
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-300 font-manrope mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            A strategic partnership to build Dignitas - where philosophical governance, technology infrastructure, and human capital converge into an integrated luxury heritage system with a defensible competitive moat.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-12 py-6 text-xl font-semibold transition-all duration-300 hover:scale-105"
              onClick={() => scrollToSection('hsxtech')}
            >
              Explore the System Architecture
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* HSxTECH Section */}
      <section id="hsxtech" className="py-20 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-playfair gold-text-gradient mb-6">
              The Strategic Vision
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Dignitas represents a paradigm shift from traditional artisan studio to a governed heritage system - creating a formidable and defensible competitive moat through the tight integration of three foundational components.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-gray-900/80 to-black/60 border border-yellow-400/30 rounded-2xl p-8"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-8 w-8 text-black" />
                </div>
                <h3 className="text-2xl font-playfair text-yellow-400">The Canon</h3>
                <p className="text-sm text-gray-400 mt-2">Philosophical Governance</p>
              </div>
              <div className="space-y-3 text-gray-300 text-sm">
                <p>The PCP certification framework provides standardized professional validation, creating quality control mechanisms independent of founder involvement.</p>
                <p className="text-yellow-400 italic">"Governance through principles, not personalities"</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 border-2 border-yellow-400/50 rounded-2xl p-8 scale-105"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Database className="h-8 w-8 text-black" />
                </div>
                <h3 className="text-2xl font-playfair text-yellow-400">Odoo Infrastructure</h3>
                <p className="text-sm text-gray-400 mt-2">Technology Backbone</p>
              </div>
              <div className="space-y-3 text-gray-300 text-sm">
                <p>Multi-level referral tracking system enabling negative CAC through viral client propagation - the technological lynchpin of scalable growth.</p>
                <p className="text-yellow-400 italic">"Marketing transformed from cost center to profit center"</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-gradient-to-br from-gray-900/80 to-black/60 border border-yellow-400/30 rounded-2xl p-8"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-black" />
                </div>
                <h3 className="text-2xl font-playfair text-yellow-400">Human Capital</h3>
                <p className="text-sm text-gray-400 mt-2">Talent Development</p>
              </div>
              <div className="space-y-3 text-gray-300 text-sm">
                <p>Systematic talent development through the 90-day apprenticeship model, creating scalable quality control and mitigating founder bottleneck risk.</p>
                <p className="text-yellow-400 italic">"Excellence through systems, not heroics"</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-gradient-to-r from-yellow-400/10 to-yellow-600/10 border border-yellow-400/30 rounded-xl p-8 text-center"
          >
            <p className="text-xl text-gray-300 leading-relaxed">
              These are not independent pillars but a <span className="text-yellow-400 font-semibold">deeply integrated system</span> where each component structurally reinforces the others, creating a <span className="text-yellow-400 font-semibold">formidable and defensible competitive moat</span>.
            </p>
          </motion.div>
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
              The System Architecture
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Odoo serves as the central nervous system, enabling viral client propagation, systematic quality control, and scalable operations - all governed by the Canon framework.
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
                <h3 className="text-2xl font-playfair text-yellow-400">Multi-Level Referral Engine</h3>
              </div>
              
              <p className="text-gray-300 mb-6 text-lg">The Technological Lynchpin</p>
              
              <div className="space-y-4">
                {[
                  'Viral Client Propagation Tracking',
                  'Negative CAC Through Referral Rewards',
                  'Automated Event Sponsorship Coordination',
                  'Family Network Mapping & Analytics',
                  'Multi-Generation Relationship Tracking',
                  'ROI-Driven Marketing Intelligence'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-yellow-400 mr-3 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-yellow-400/10 border border-yellow-400/30 rounded-lg">
                <p className="text-yellow-400 text-sm font-semibold">Strategic Impact</p>
                <p className="text-gray-300 text-sm mt-2">Transforms marketing from cost center to profit center through systematic viral propagation</p>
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
                <h3 className="text-2xl font-playfair text-yellow-400">Heritage Documentation</h3>
              </div>
              
              <p className="text-gray-300 mb-6 text-lg">Digital Presence Layer</p>
              
              <div className="space-y-4">
                {[
                  'Affluent US Diaspora Market Targeting',
                  'Premium Positioning & Storytelling',
                  'SEO-Optimized Content Architecture',
                  'Conversion-Driven Lead Capture',
                  'Analytics-Powered Optimization',
                  'Mobile-First Heritage Experience'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-yellow-400 mr-3 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-yellow-400/10 border border-yellow-400/30 rounded-lg">
                <p className="text-yellow-400 text-sm font-semibold">Market Strategy</p>
                <p className="text-gray-300 text-sm mt-2">Targeting documented high-income diaspora to validate premium pricing model</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Competitive Moat Section */}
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
              The Defensible Competitive Moat
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Why this system architecture creates structural advantages that are difficult for competitors to replicate.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-gray-900/80 to-black/60 border border-yellow-400/30 rounded-2xl p-8"
            >
              <h3 className="text-3xl font-playfair text-yellow-400 mb-6">Network Effects</h3>
              <div className="space-y-4 text-gray-300">
                <p>The referral system creates exponential value: each satisfied client becomes a marketing channel, with their family network tracked and engaged systematically.</p>
                <p className="text-yellow-400 italic text-sm">"Client acquisition cost approaches negative as the network matures"</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-gradient-to-br from-gray-900/80 to-black/60 border border-yellow-400/30 rounded-2xl p-8"
            >
              <h3 className="text-3xl font-playfair text-yellow-400 mb-6">Systematic Quality Control</h3>
              <div className="space-y-4 text-gray-300">
                <p>PCP certification framework enables quality validation independent of founder presence, solving the scalability problem endemic to creative services.</p>
                <p className="text-yellow-400 italic text-sm">"Excellence through governance, not individual genius"</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-gradient-to-br from-gray-900/80 to-black/60 border border-yellow-400/30 rounded-2xl p-8"
            >
              <h3 className="text-3xl font-playfair text-yellow-400 mb-6">Data-Driven Intelligence</h3>
              <div className="space-y-4 text-gray-300">
                <p>Odoo infrastructure captures family relationships, event histories, and referral patterns - creating proprietary market intelligence that compounds over time.</p>
                <p className="text-yellow-400 italic text-sm">"Each booking strengthens the competitive position"</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="bg-gradient-to-br from-gray-900/80 to-black/60 border border-yellow-400/30 rounded-2xl p-8"
            >
              <h3 className="text-3xl font-playfair text-yellow-400 mb-6">Talent Pipeline</h3>
              <div className="space-y-4 text-gray-300">
                <p>The apprenticeship model creates systematic talent development, mitigating founder bottleneck while maintaining quality standards through Canon governance.</p>
                <p className="text-yellow-400 italic text-sm">"Scalable excellence through institutional knowledge"</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-12 bg-gradient-to-r from-yellow-400/10 to-yellow-600/10 border border-yellow-400/30 rounded-xl p-8 text-center"
          >
            <p className="text-2xl font-playfair text-yellow-400 mb-4">The Strategic Result</p>
            <p className="text-lg text-gray-300 leading-relaxed">
              A system that becomes <span className="text-yellow-400 font-semibold">more valuable</span> with each client, <span className="text-yellow-400 font-semibold">more defensible</span> with each certification, and <span className="text-yellow-400 font-semibold">more intelligent</span> with each data point.
            </p>
          </motion.div>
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
              System Evolution Roadmap
            </h2>
            <p className="text-xl text-gray-300">
              Building the Digital Heritage OS in strategic phases
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute top-8 left-0 right-0 h-1 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 hidden md:block"></div>
            
            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  phase: 'Phase 1',
                  title: 'Foundation',
                  description: 'Odoo infrastructure deployment with multi-level referral system architecture.'
                },
                {
                  phase: 'Phase 2', 
                  title: 'Intelligence',
                  description: 'Analytics layer enabling viral propagation tracking and market intelligence.'
                },
                {
                  phase: 'Phase 3',
                  title: 'Governance',
                  description: 'Canon integration for systematic quality control and talent development.'
                },
                {
                  phase: 'Phase 4',
                  title: 'Scale',
                  description: 'US diaspora market entry with premium positioning and negative CAC model.'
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
                    <h3 className="text-xl font-playfair text-yellow-400 mb-2 text-center">{milestone.phase}</h3>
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
            Partnership in Evolution
          </motion.h2>
          
          <motion.p 
            className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Building the Digital Heritage OS - where technology, governance, and human capital converge to create an unprecedented luxury heritage documentation system.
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
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Explore System Architecture
            </Button>
            
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-yellow-400/50 bg-transparent text-yellow-400 hover:bg-yellow-400/10 hover:border-yellow-400 px-8 py-4 text-lg font-semibold transition-all duration-300"
              onClick={() => window.open('https://wa.me/923460346072?text=I%27d%20like%20to%20discuss%20the%20Digital%20Heritage%20OS%20vision', '_blank')}
            >
              <Mail className="mr-2 h-5 w-5" />
              Contact Strategic Team
            </Button>
          </motion.div>

          <motion.p 
            className="text-sm text-gray-500 mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Architecting excellence through integrated systems • Dignitas
          </motion.p>
        </div>
      </section>
      </div>
    </div>
  );
};

export default PartnershipProposal;