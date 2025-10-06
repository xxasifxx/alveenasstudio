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
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900">
      <ScrollAwareNavbar />
      
      <div className="pt-20">
        {/* Hero Section: The Invitation */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        {/* Background overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/40 to-black/60"></div>
        
        {/* Subtle decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-yellow-600 rounded-full animate-pulse"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-yellow-700 rounded-full animate-pulse animation-delay-300"></div>
          <div className="absolute bottom-1/3 left-1/2 w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse animation-delay-600"></div>
        </div>

        <div className="relative z-10 text-center max-w-5xl">
          <motion.h1 
            className="text-6xl md:text-8xl font-serif text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Host a Dignitas Encounter
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-300 font-sans mb-8 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            An invitation to premium hospitality partners: Provide the venue for our curated cultural gatherings where UHNW families experience Dignitas values while we generate profitable client acquisition.
          </motion.p>

          <motion.p 
            className="text-sm text-yellow-400/80 mb-12 italic"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            The Encounter Model: Where Event Sponsorship Meets Heritage Documentation
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-12 py-6 text-xl font-semibold transition-all duration-300 hover:scale-105"
              onClick={() => scrollToSection('core-idea')}
            >
              Explore The Encounter Model
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Core Idea Section */}
      <section id="core-idea" className="py-20 px-6 bg-gray-950/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-4xl md:text-5xl font-serif text-white mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            What is a Dignitas Encounter?
          </motion.h2>
          
          <motion.p 
            className="text-lg md:text-xl text-gray-300 leading-relaxed font-sans"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            A Dignitas Encounter is a curated cultural gathering—exclusive dinners, private exhibitions, heritage celebrations—where we introduce UHNW families to our values and aesthetic. These events are <span className="font-semibold text-yellow-400">profitable through sponsorship and corporate ticket sales</span> while simultaneously building qualified client pipelines.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 p-8 bg-black/40 border-l-4 border-yellow-600 rounded-r-lg"
          >
            <p className="text-gray-300 italic text-lg leading-relaxed">
              "The modern luxury client acquisition model: Events that generate revenue while building trust with families who value cultural heritage documentation."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Two Pillars Section */}
      <section className="py-20 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
              The Encounter Revenue Model
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              How these cultural gatherings achieve negative Customer Acquisition Cost
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div 
              className="bg-gray-900 border border-yellow-400/20 rounded-2xl p-8 hover:shadow-lg hover:shadow-yellow-400/10 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center mb-6">
                <TrendingUp className="h-12 w-12 text-yellow-400 mr-4" />
                <h3 className="text-2xl font-serif text-white">Event Sponsorship</h3>
              </div>
              
              <p className="text-gray-300 leading-relaxed">
                Corporate sponsors underwrite the event costs, transforming marketing spend into profitable gatherings that build brand prestige.
              </p>
            </motion.div>

            <motion.div 
              className="bg-yellow-500/10 border-2 border-yellow-300 rounded-2xl p-8 hover:shadow-lg hover:shadow-yellow-400/20 transition-all duration-300 scale-105"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <div className="flex items-center mb-6">
                <Star className="h-12 w-12 text-yellow-400 mr-4" />
                <h3 className="text-2xl font-serif text-white">Ticket Sales</h3>
              </div>
              
              <p className="text-gray-300 leading-relaxed">
                Premium ticket pricing for exclusive cultural experiences generates immediate revenue while ensuring only qualified prospects attend.
              </p>
            </motion.div>

            <motion.div 
              className="bg-gray-900 border border-yellow-400/20 rounded-2xl p-8 hover:shadow-lg hover:shadow-yellow-400/10 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="flex items-center mb-6">
                <Calendar className="h-12 w-12 text-yellow-400 mr-4" />
                <h3 className="text-2xl font-serif text-white">Future Bookings</h3>
              </div>
              
              <p className="text-gray-300 leading-relaxed">
                Families who experience Dignitas values firsthand become qualified leads for heritage documentation services - documented in Odoo's referral tracking system.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 bg-gradient-to-r from-yellow-500/20 to-gray-900/50 border border-yellow-400/30 rounded-xl p-8 text-center"
          >
            <p className="text-2xl font-serif text-white mb-3">The Result: Negative CAC</p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Each Encounter event generates profit while simultaneously building qualified client pipelines. Marketing becomes a <span className="font-semibold text-yellow-400">revenue center</span>, not a cost center.
            </p>
          </motion.div>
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
              Your Role as Venue Partner
            </h2>
            <p className="text-xl text-stone-700 max-w-3xl mx-auto">
              Premium hospitality spaces that embody cultural heritage and luxury
            </p>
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