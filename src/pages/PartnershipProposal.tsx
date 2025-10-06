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
  FileText
} from 'lucide-react';

const PartnershipProposal = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      <Helmet>
        <title>HSxTECH Partnership Proposal - Odoo & Website Implementation | Alveena's Photography</title>
        <meta name="description" content="HSxTECH Odoo implementation partnership confirmed. PKR 500K investment for CRM, website, and marketing automation. 7-10 week implementation roadmap with complete digital transformation." />
        <meta property="og:title" content="Partnership Confirmed: Building the Future Together" />
        <meta property="og:description" content="Comprehensive digital transformation: Odoo CRM integration and custom marketing website. Milestone-based investment structure." />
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
            Partnership Confirmed: Building the Future Together
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-300 font-manrope mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            HSxTECH and Sacred Moments Photography have partnered to deliver a complete digital transformation: Odoo CRM integration and a custom-built marketing website.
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
              View Partnership Details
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
              Meet Our Technology Partner: HSxTECH
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Specialists in cost-effective innovation and Odoo customization, delivering digital growth solutions.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-gray-900/80 to-black/60 border border-yellow-400/30 rounded-2xl p-8"
            >
              <h3 className="text-3xl font-playfair text-yellow-400 mb-6">About HSxTECH</h3>
              <div className="space-y-4 text-gray-300">
                <p>
                  HSxTECH specializes in Odoo implementation services with a mission to empower businesses through efficient, customized solutions.
                </p>
                <p>
                  Their team includes business functional consultants, technical experts, web designers, developers, and digital marketing specialists.
                </p>
                <p className="text-yellow-400 italic">
                  "Cost-effective innovation with integrity and teamwork at the core."
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-gray-900/80 to-black/60 border border-yellow-400/30 rounded-2xl p-8"
            >
              <h3 className="text-3xl font-playfair text-yellow-400 mb-6">Their Expertise</h3>
              <ul className="space-y-4">
                {[
                  "Odoo ERP Implementation & Customization",
                  "CRM System Design & Integration",
                  "SEO-Optimized Website Development",
                  "Digital Marketing & Analytics",
                  "Comprehensive Training & Support",
                  "Post-Live Maintenance & Updates"
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-gray-300">
                    <CheckCircle className="h-5 w-5 text-yellow-400 mr-3 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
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
              The Solution: Two Integrated Systems
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Odoo CRM for operations and a custom marketing website for client engagement.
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
                <h3 className="text-2xl font-playfair text-yellow-400">Odoo CRM System</h3>
              </div>
              
              <p className="text-gray-300 mb-6 text-lg">Operational Backbone</p>
              
              <div className="space-y-4">
                {[
                  'Custom Lead Pipeline with Status Tracking',
                  'Multi-Level Referral Tracking System',
                  'Custom Fields for Client Categorization',
                  'Integrated Inquiry Form Capture',
                  'Automated Reporting & Analytics',
                  'Full Team Training & Documentation'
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
                <h3 className="text-2xl font-playfair text-yellow-400">Marketing Website</h3>
              </div>
              
              <p className="text-gray-300 mb-6 text-lg">SEO-Ready Digital Presence</p>
              
              <div className="space-y-4">
                {[
                  'Modern React/Next.js Architecture',
                  'SEO Optimization & Performance Tuning',
                  'Integrated Lead Capture Forms',
                  'Analytics & Conversion Tracking',
                  'Mobile-Responsive Design',
                  'Comprehensive Code Documentation'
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

      {/* Investment & Pricing Section */}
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
              Investment & Pricing
            </h2>
            <p className="text-xl text-gray-300">
              Transparent, milestone-based investment structure.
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
              <h3 className="text-3xl font-playfair text-yellow-400 mb-6">One-Time Implementation</h3>
              <p className="text-5xl font-bold text-white mb-4">PKR 500,000</p>
              <p className="text-gray-300 mb-6">Comprehensive implementation covering:</p>
              <ul className="space-y-3">
                {[
                  'Initial consultation & requirements gathering',
                  'System analysis & design',
                  'Odoo CRM configuration & customization',
                  'Website development & SEO optimization',
                  'Team training & documentation',
                  'Deployment & go-live support'
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-gray-300">
                    <CheckCircle className="h-5 w-5 text-yellow-400 mr-3 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-gradient-to-br from-gray-900/80 to-black/60 border border-yellow-400/30 rounded-2xl p-8"
            >
              <h3 className="text-3xl font-playfair text-yellow-400 mb-6">Monthly Licensing</h3>
              <p className="text-4xl font-bold text-white mb-4">$10.90 <span className="text-xl text-gray-400">per user/month</span></p>
              <p className="text-gray-300 mb-6">Odoo custom user license includes:</p>
              <ul className="space-y-3">
                {[
                  'Full Odoo CRM access',
                  'Custom module maintenance',
                  'System updates & upgrades',
                  'Technical support',
                  'Cloud hosting & security',
                  'Weekly performance reports'
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-gray-300">
                    <CheckCircle className="h-5 w-5 text-yellow-400 mr-3 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              
              <div className="mt-6 p-4 bg-yellow-400/10 border border-yellow-400/30 rounded-lg">
                <p className="text-yellow-400 text-sm font-semibold">Payment by Milestone</p>
                <ul className="text-gray-300 text-sm mt-2 space-y-1">
                  <li>• 50% advance payment</li>
                  <li>• 40% before go-live</li>
                  <li>• 10% one week post-implementation</li>
                </ul>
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
              Implementation Roadmap
            </h2>
            <p className="text-xl text-gray-300">
              7-10 week structured implementation process
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute top-8 left-0 right-0 h-1 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 hidden md:block"></div>
            
            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  phase: 'Phase 1',
                  title: 'Discovery',
                  description: 'Requirements gathering, system analysis, and project kickoff meeting.'
                },
                {
                  phase: 'Phase 2', 
                  title: 'Design',
                  description: 'System design, workflow mapping, and high-fidelity mockups.'
                },
                {
                  phase: 'Phase 3',
                  title: 'Build-Out',
                  description: 'Odoo configuration, website development, and integration testing.'
                },
                {
                  phase: 'Phase 4',
                  title: 'Polish & Launch',
                  description: 'Training, documentation, deployment, and post-live support.'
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
            Partnership in Progress
          </motion.h2>
          
          <motion.p 
            className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            HSxTECH and Sacred Moments Photography are building the digital foundation for a new era of heritage documentation. Current phase: Discovery & Design.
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
              View Partnership Details
            </Button>
            
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-yellow-400/50 bg-transparent text-yellow-400 hover:bg-yellow-400/10 hover:border-yellow-400 px-8 py-4 text-lg font-semibold transition-all duration-300"
              onClick={() => window.open('https://wa.me/18323664983?text=I%27d%20like%20to%20discuss%20the%20partnership%20progress', '_blank')}
            >
              <Mail className="mr-2 h-5 w-5" />
              Contact Partnership Team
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
    </div>
  );
};

export default PartnershipProposal;