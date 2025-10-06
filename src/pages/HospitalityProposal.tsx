import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import ScrollAwareNavbar from '@/components/ScrollAwareNavbar';
import { 
  TrendingUp, 
  Shield, 
  Calendar, 
  Utensils, 
  Camera,
  CheckCircle,
  ArrowRight,
  Mail,
  Clock,
  Star
} from 'lucide-react';

const HospitalityProposal = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 to-stone-100">
      <ScrollAwareNavbar />
      
      <div className="pt-20">
        {/* Hero Section: The Invitation */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        {/* Background overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-stone-900/40 to-stone-800/60"></div>
        
        {/* Subtle decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-amber-600 rounded-full animate-pulse"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-amber-700 rounded-full animate-pulse animation-delay-300"></div>
          <div className="absolute bottom-1/3 left-1/2 w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse animation-delay-600"></div>
        </div>

        <div className="relative z-10 text-center max-w-5xl">
          <motion.h1 
            className="text-6xl md:text-8xl font-serif text-stone-800 mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            An Integrated Honeymoon Experience
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-stone-700 font-sans mb-8 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            A partnership proposal to elevate your premium packages with exclusive dining and luxury portrait sessions.
          </motion.p>

          <motion.p 
            className="text-sm text-stone-600 mb-12 italic"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Prepared for: Premium Hospitality Partners
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button 
              size="lg" 
              className="bg-amber-700 hover:bg-amber-800 text-stone-50 px-12 py-6 text-xl font-semibold transition-all duration-300 hover:scale-105"
              onClick={() => scrollToSection('core-idea')}
            >
              Explore the Proposal
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Core Idea Section */}
      <section id="core-idea" className="py-20 px-6 bg-stone-50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-4xl md:text-5xl font-serif text-stone-800 mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            The Modern Honeymoon is an Experience, Not Just a Stay
          </motion.h2>
          
          <motion.p 
            className="text-lg md:text-xl text-stone-700 leading-relaxed font-sans"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            We propose a simple, high-impact partnership. By integrating our reservation-only dining and professional couple's photography into your existing honeymoon packages, you instantly differentiate your offering, increase perceived value, and create powerful, shareable memories that drive referrals. This is a turnkey solution to elevate your brand story without expanding your operations.
          </motion.p>
        </div>
      </section>

      {/* Two Pillars Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif text-stone-800 mb-6">
              What We Bring: The Two Pillars
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div 
              className="bg-stone-50 border border-stone-200 rounded-2xl p-8 hover:shadow-lg transition-all duration-300"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center mb-6">
                <Utensils className="h-12 w-12 text-amber-700 mr-4" />
                <h3 className="text-2xl font-serif text-stone-800">The Private Table</h3>
              </div>
              
              <h4 className="text-xl font-semibold text-amber-700 mb-4">Reservation-Only Dining</h4>
              
              <p className="text-stone-700 text-lg leading-relaxed">
                An intimate, celebratory atmosphere with a consistently excellent prix fixe menu. Limited access creates an aura of prestige and exclusivity.
              </p>
            </motion.div>

            <motion.div 
              className="bg-stone-50 border border-stone-200 rounded-2xl p-8 hover:shadow-lg transition-all duration-300"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="flex items-center mb-6">
                <Camera className="h-12 w-12 text-amber-700 mr-4" />
                <h3 className="text-2xl font-serif text-stone-800">The Timeless Portrait</h3>
              </div>
              
              <h4 className="text-xl font-semibold text-amber-700 mb-4">Luxury Photo Studio</h4>
              
              <p className="text-stone-700 text-lg leading-relaxed">
                An editorial-style session with fast delivery of high-quality images. We capture the moments they will share for a lifetime.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Guest Journey Section */}
      <section className="py-20 px-6 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif text-stone-800 mb-6">
              An Effortless Celebration
            </h2>
          </motion.div>

          <div className="relative">
            <div className="absolute top-8 left-0 right-0 h-1 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 hidden md:block"></div>
            
            <div className="grid md:grid-cols-5 gap-8">
              {[
                {
                  step: '1',
                  title: 'Booking',
                  description: 'Guest selects the enhanced "Signature" package on your website.'
                },
                {
                  step: '2',
                  title: 'Anticipation',
                  description: 'They receive confirmation with dinner time and photo session pre-arranged.'
                },
                {
                  step: '3',
                  title: 'The Experience',
                  description: 'They enjoy their highlight dinner on Night 1 and relaxed photo session on Day 2.'
                },
                {
                  step: '4',
                  title: 'The Memory',
                  description: 'A digital gallery link arrives in their inbox just after they return home.'
                },
                {
                  step: '5',
                  title: 'The Return',
                  description: 'An anniversary reminder arrives a year later, featuring one of their photos.'
                }
              ].map((milestone, index) => (
                <motion.div 
                  key={index}
                  className="relative"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.15 }}
                >
                  <div className="relative z-10 bg-white border border-stone-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                    <div className="w-12 h-12 bg-amber-700 text-white rounded-full flex items-center justify-center mb-4 mx-auto font-semibold">
                      {milestone.step}
                    </div>
                    <h3 className="text-lg font-serif text-stone-800 mb-2 text-center">{milestone.title}</h3>
                    <p className="text-stone-600 text-sm text-center leading-relaxed">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif text-stone-800 mb-6">
              Clear Value. Zero Build-Out.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div 
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="w-16 h-16 bg-amber-700 text-white rounded-full flex items-center justify-center mb-6 mx-auto">
                <TrendingUp className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-serif text-stone-800 mb-4">Higher Yield</h3>
              <p className="text-stone-700 leading-relaxed">
                Immediately justify top-tier package pricing, increasing the average revenue per honeymoon booking.
              </p>
            </motion.div>

            <motion.div 
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="w-16 h-16 bg-amber-700 text-white rounded-full flex items-center justify-center mb-6 mx-auto">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-serif text-stone-800 mb-4">Stronger Brand</h3>
              <p className="text-stone-700 leading-relaxed">
                Turn a "nice stay" into a signature story. The professional photos become powerful, organic marketing content.
              </p>
            </motion.div>

            <motion.div 
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="w-16 h-16 bg-amber-700 text-white rounded-full flex items-center justify-center mb-6 mx-auto">
                <Calendar className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-serif text-stone-800 mb-4">Increased Retention</h3>
              <p className="text-stone-700 leading-relaxed">
                Create a powerful reason for couples to return for anniversaries, driving repeat bookings and direct-to-brand loyalty.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pilot Program Section */}
      <section className="py-20 px-6 bg-stone-50">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif text-stone-800 mb-8">
              A 90-Day Pilot Plan
            </h2>
            <p className="text-lg text-stone-700 leading-relaxed mb-12">
              We propose a straightforward, low-risk 90-day pilot to prove the model. We'll start with your "Signature" tier, carefully manage capacity, and review the data together—adoption rates, guest satisfaction, and margin contribution.
            </p>
          </motion.div>

          <motion.div 
            className="bg-white border border-stone-200 rounded-2xl p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-serif text-stone-800 mb-8 text-center">Key Milestones</h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { period: 'Weeks 1-2', task: 'Finalize pricing & materials' },
                { period: 'Weeks 4-8', task: 'Live pilot with limited packages' },
                { period: 'Week 9', task: 'Review data and guest feedback' },
                { period: 'Weeks 10-12', task: 'Decide on expansion' }
              ].map((milestone, index) => (
                <div key={index} className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-amber-700 mr-3 flex-shrink-0" />
                  <span className="text-stone-700">
                    <strong className="text-amber-700">{milestone.period}:</strong> {milestone.task}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-stone-800 to-stone-900">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-4xl md:text-5xl font-serif text-stone-100 mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Let's Schedule a 30-Minute Alignment Call
          </motion.h2>
          
          <motion.p 
            className="text-lg text-stone-300 mb-12 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            We are prepared to share a sample capacity plan, draft pricing, and a simple integration framework. Let's find a time this week to discuss the next steps.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button 
              size="lg"
              className="bg-amber-700 hover:bg-amber-800 text-stone-50 px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105"
              onClick={() => window.open('mailto:ooasifoo@gmail.com?subject=Hospitality Partnership - Sacred Moments Photography', '_blank')}
            >
              <Mail className="mr-2 h-5 w-5" />
              Propose a Meeting Time
            </Button>
          </motion.div>

          <motion.p 
            className="text-sm text-stone-500 mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Creating exceptional experiences together • Sacred Moments Photography
          </motion.p>
        </div>
      </section>
      </div>
    </div>
  );
};

export default HospitalityProposal;